# الـ lazy loading للـ services

IMPORTANT: لكي يعمل الـ lazy loading، يجب أن يكون الـ service الذي تحمّله موفَّرًا تلقائيًا. زيّنه إما بـ `@Injectable({providedIn: 'root'})` أو بـ [`@Service()`](guide/di/creating-and-using-services#using-the-service-vs-injectable-decorator). من دون التوفير التلقائي، لا يملك Angular طريقة لبناء الـ service بعد تحميله.

تتيح لك الدالة `injectAsync` في Angular تحميل service عند الطلب، فقط عندما يكون مطلوبًا فعلًا. يفيد هذا عندما يعتمد الـ service على مكتبة كبيرة أو ميزة نادرة الاستخدام، ولا تريد تحمّل تكلفتها عند التحميل الأولي للصفحة.

عند استخدام `injectAsync`، يفصل الـ bundler شيفرة الـ service في جزء JavaScript منفصل يُنزَّل في أول مرة تطلب فيها النسخة. بعد التحميل، يحلّل Angular الـ service عبر نظام الـ dependency injection المعتاد، فيظل قادرًا على الاعتماد على injectables أخرى، ويتصرف كأي service آخر ذي نسخة وحيدة (singleton).

## حقن الـ service بأسلوب lazy {#lazily-injecting-a-service}

تخيّل `ReportExporter` يعتمد على مكتبة جداول بيانات ثقيلة. معظم المستخدمين يفتحون التقرير، وقليل منهم فقط ينقر **Export**. حمّل أداة التصدير عند الطلب:

```angular-ts
import {Component, injectAsync} from '@angular/core';

@Component({
  selector: 'app-report',
  template: `<button (click)="export()">Export</button>`,
})
export class Report {
  private exporter = injectAsync(() => import('./report-exporter').then((m) => m.ReportExporter));

  async export() {
    const exporter = await this.exporter();
    exporter.export();
  }
}
```

يؤدي أول استدعاء لـ `this.exporter()` إلى تشغيل الاستيراد الديناميكي وتحليل الـ service من نظام الـ dependency injection. وتعيد الاستدعاءات اللاحقة استخدام الـ promise نفسه، فلا يُجلب الجزء إلا مرة واحدة.

إذا كان الـ service الذي يُحمَّل بأسلوب lazy هو [التصدير الافتراضي](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/export#using_the_default_export)، فمرّر الاستيراد الديناميكي مباشرةً، وسيفك Angular غلاف `default` نيابةً عنك:

```ts {header: "report-exporter.ts"}
@Service()
export default class ReportExporter {
  /* … */
}
```

```ts {header: "report.ts"}
private exporter = injectAsync(() => import('./report-exporter'));
```

## الجلب المسبق للـ dependency {#prefetching-the-dependency}

افتراضيًا، لا يُجلب الجزء الذي يُحمَّل بأسلوب lazy إلا عندما تستدعي الدالة المُرجَعة (function). يمكنك بدء التنزيل مبكرًا بتمرير الـ trigger `prefetch` في الخيارات. الـ trigger هو أي دالة تُرجع `Promise`، وعندما يتحقق هذا الـ promise يبدأ Angular تشغيل المحمِّل.

يأتي Angular مع `onIdle`، وهو trigger مدمج ينتظر حتى يصبح المتصفح خاملًا:

```ts
import {Component, injectAsync, onIdle} from '@angular/core';

@Component({/* … */})
export class Report {
  private exporter = injectAsync(() => import('./report-exporter').then((m) => m.ReportExporter), {
    prefetch: onIdle,
  });
}
```

يمكنك أيضًا ضبط `onIdle` بحد أقصى لوقت الانتظار، حتى يحدث الجلب المسبق دائمًا خلال مدة معروفة، حتى في الصفحات المزدحمة:

```ts
injectAsync(loader, {prefetch: () => onIdle({timeout: 1_000})});
```

NOTE: يجري الجلب المسبق متى سنحت الفرصة. إذا استدعى المستخدم الميزة قبل أن ينطلق الجلب المسبق، فسيحمّل Angular الـ dependency فورًا على أي حال، ويكتمل `await` لديك بمجرد جاهزيتها.

## توفير prefetch trigger مخصص {#provide-a-custom-prefetch-trigger}

`PrefetchTrigger` هو ببساطة دالة (function) تُرجع promise، ويعمل المحمِّل بمجرد تحقق هذا الـ promise. استخدمه لمواءمة الجلب المسبق مع الـ signals، مثل مرور المؤشر أو نبضة المجدوِل:

```ts
import {PrefetchTrigger} from '@angular/core';

export function onHover(target: HTMLElement): PrefetchTrigger {
  return () =>
    new Promise<void>((resolve) => {
      target.addEventListener('pointerenter', () => resolve(), {once: true});
    });
}
```
