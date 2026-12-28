# التحميل الكسول للخدمات

IMPORTANT: لكي يعمل التحميل الكسول (lazy loading)، يجب أن تكون الخدمة (service) التي تحمّلها موفَّرة تلقائيًا. زيّنها إما بـ `@Injectable({providedIn: 'root'})` أو بـ [`@Service()`](guide/di/creating-and-using-services#using-the-service-vs-injectable-decorator). من دون التوفير التلقائي، لا يملك Angular طريقة لبناء الخدمة بعد تحميلها.

تتيح لك الدالة `injectAsync` في Angular تحميل خدمة عند الطلب، فقط عندما تكون مطلوبة فعلًا. يفيد هذا عندما تعتمد الخدمة على مكتبة كبيرة أو ميزة نادرة الاستخدام، ولا تريد تحمّل تكلفتها عند التحميل الأولي للصفحة.

عند استخدام `injectAsync`، تفصل أداة التحزيم شيفرة الخدمة في جزء JavaScript منفصل يُنزَّل في أول مرة تطلب فيها النسخة (instance). بعد التحميل، يحلّل Angular الخدمة عبر نظام حقن التبعيات المعتاد، فتظل قادرة على الاعتماد على عناصر أخرى قابلة للحقن، وتتصرف كأي خدمة أخرى ذات نسخة وحيدة (singleton).

## حقن خدمة بشكل كسول {#lazily-injecting-a-service}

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

يؤدي أول استدعاء لـ `this.exporter()` إلى تشغيل الاستيراد الديناميكي وتحليل الخدمة من نظام حقن التبعيات. وتُرجع الاستدعاءات اللاحقة استخدام الوعد نفسه، فلا يُجلب الجزء إلا مرة واحدة.

إذا كانت الخدمة المحمَّلة كسولًا هي [التصدير الافتراضي](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/export#using_the_default_export)، فمرّر الاستيراد الديناميكي مباشرةً، وسيفك Angular غلاف `default` نيابةً عنك:

```ts {header: "report-exporter.ts"}
@Service()
export default class ReportExporter {
  /* … */
}
```

```ts {header: "report.ts"}
private exporter = injectAsync(() => import('./report-exporter'));
```

## الجلب المسبق للتبعية {#prefetching-the-dependency}

افتراضيًا، لا يُجلب الجزء الكسول إلا عندما تستدعي الدالة المُرجَعة. يمكنك بدء التنزيل مبكرًا بتمرير مُشغِّل `prefetch` في الخيارات. المُشغِّل هو أي دالة تُرجع `Promise`، وعندما يتحقق هذا الوعد يبدأ Angular تشغيل المحمِّل.

يأتي Angular مع `onIdle`، وهو مُشغِّل مدمج ينتظر حتى يصبح المتصفح خاملًا:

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

NOTE: يجري الجلب المسبق متى سنحت الفرصة. إذا استدعى المستخدم الميزة قبل أن ينطلق الجلب المسبق، فسيحمّل Angular التبعية فورًا على أي حال، ويكتمل `await` لديك بمجرد جاهزيتها.

## توفير مُشغِّل مخصص للجلب المسبق {#provide-a-custom-prefetch-trigger}

`PrefetchTrigger` هو ببساطة دالة تُرجع وعدًا، ويعمل المحمِّل بمجرد تحقق هذا الوعد. استخدمه لمواءمة الجلب المسبق مع إشاراتك الخاصة، مثل مرور المؤشر أو نبضة المجدوِل:

```ts
import {PrefetchTrigger} from '@angular/core';

export function onHover(target: HTMLElement): PrefetchTrigger {
  return () =>
    new Promise<void>((resolve) => {
      target.addEventListener('pointerenter', () => resolve(), {once: true});
    });
}
```
