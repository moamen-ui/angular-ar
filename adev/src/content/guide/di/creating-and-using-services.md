# إنشاء الخدمات واستخدامها

الخدمات (services) أجزاء من الشيفرة قابلة لإعادة الاستخدام يمكنك مشاركتها في تطبيق Angular كله. وتُستخدم عادةً لجلب البيانات أو منطق الأعمال أو غير ذلك من الوظائف التي تحتاج عدة مكوّنات (components) إلى الوصول إليها.

## إنشاء خدمة {#creating-a-service}

يمكنك إنشاء خدمة باستخدام [Angular CLI](tools/cli) بالأمر التالي:

```bash
ng generate service CUSTOM_NAME
```

ينشئ هذا الأمر ملفًا مخصصًا باسم `CUSTOM_NAME.ts` في مجلد `src`.

يمكنك أيضًا إنشاء خدمة يدويًا بإضافة المزخرِف (decorator) `@Service()` إلى صنف TypeScript. وهذا يخبر Angular بأنه يمكنك استخدام الصنف بوصفه تبعية (dependency) قابلة للحقن.

يعرّف المثال التالي خدمة تتيح للمستخدمين إضافة البيانات واسترجاعها:

```ts {header: "src/app/basic-data-store.ts"}
import {Service} from '@angular/core';

@Service()
export class BasicDataStore {
  private data: string[] = [];

  addData(item: string): void {
    this.data.push(item);
  }

  getData(): string[] {
    return [...this.data];
  }
}
```

## كيف تصبح الخدمات متاحة {#how-services-become-available}

تُوفَّر الخدمات على مستوى الجذر (root) افتراضيًا. وعندما تُوفَّر خدمة على المستوى العام، يضمن Angular ثلاث فوائد رئيسية:

- **نسخة وحيدة (Singleton):** تنشئ نسخة (instance) واحدة مشتركة للتطبيق كله.
- **توفر عام:** يمكن الوصول إليها تلقائيًا من أي مكان دون تسجيل المزوّد (provider) يدويًا.
- **قابلية إزالة الشيفرة غير المستخدمة (tree shaking):** تضمن استبعاد الخدمة من حزمة الإنتاج النهائية إذا لم تستخدمها شيفرتك صراحةً.

### استخدام المزخرِف `@Service` مقابل `@Injectable` {#using-the-service-vs-injectable-decorator}

المزخرِف `@Service` صياغة مختصرة حديثة ومريحة للصياغة التقليدية `@Injectable({ providedIn: 'root' })`.

استخدم هذا المرجع السريع لتحديد المزخرِف المناسب لحالتك:

| الميزة / المتطلب                              | `@Service` | `@Injectable`                           |
| --------------------------------------------- | ---------- | --------------------------------------- |
| **دعم دالة `inject()`**                       | نعم        | نعم                                     |
| **حقن التبعيات عبر الدالة البانية (constructor)** | ❌ لا  | نعم                                     |
| **توفير ضمني لنسخة وحيدة في الجذر**           | نعم        | ❌ لا (يتطلب `{providedIn: 'root'}`)    |
| **مفاتيح المزوّد المتقدمة (`useClass` وغيرها)** | ❌ لا    | نعم                                     |
| **دوال مصنع مخصصة للتهيئة**                   | نعم        | نعم                                     |
| **نطاقات غير الجذر (`platform` وغيرها)**      | ❌ لا      | نعم                                     |

### استبدال التنفيذ بدالة مصنع {#replacing-the-implementation-with-a-factory}

إذا احتجت إلى التحكم في كيفية إنشاء النسخة الوحيدة، مثلًا لاستخدام تنفيذ مختلف حسب البيئة، فمرّر دالة `factory`.

تعمل دالة المصنع في [سياق حقن](guide/di/dependency-injection-context) (injection context)، لذا يمكنك استخدام [`inject()`](api/core/inject) داخلها لقراءة تبعيات أخرى.

خدمة `Analytics` التالية لا تفعل شيئًا في البيئة المحلية كي لا تملأ الأحداثُ وحدةَ التحكم أثناء التطوير. وفي الإنتاج، تقرأ دالة المصنع الرمز `ANALYTICS_ENABLED` وتُرجع الصنف الفرعي `GoogleAnalytics` الذي يمرر الأحداث إلى أداة التتبع الحقيقية:

```ts {header: "src/app/analytics.ts"}
import {inject, InjectionToken, Service} from '@angular/core';
import {ANALYTICS_ENABLED} from './token';

@Service({
  factory: () => (inject(ANALYTICS_ENABLED) ? new GoogleAnalytics() : new Analytics()),
})
export class Analytics {
  track(event: string, payload?: Record<string, unknown>) {
    // No-op by default.
  }
}

class GoogleAnalytics extends Analytics {
  override track(event: string, payload?: Record<string, unknown>) {
    // Dispatches an analytics event to Google Analytics
  }
}
```

NOTE: يحل الخيار `factory` محل الخيارات `useClass` و`useValue` و`useExisting` و`useFactory` في `@Injectable`. وإذا احتجت إلى أي منها، فواصل استخدام `@Injectable`.

### إلغاء التوفير التلقائي {#opting-out-of-automatic-provisioning}

يوفّر `@Service` الصنف افتراضيًا في الحاقن (injector) الجذري. وإذا أردت توفيره يدويًا، مثلًا لتقييد نطاقه بمسار (route) أو مكوّن معين، فاضبط `autoProvided: false`:

```ts {header: "src/app/analytics-logger.ts"}
import {Service} from '@angular/core';

@Service({autoProvided: false})
export class AnalyticsLogger {
  trackEvent(name: string) {
    console.log('event:', name);
  }
}
```

تصبح عندئذ مسؤولًا عن إضافة الخدمة إلى مصفوفة `providers`، تمامًا كما مع `@Injectable()` العادي:

### متى تستخدم `@Service` ومتى تستخدم `@Injectable` {#when-to-use-service-vs-injectable}

استخدم `@Service` عند إنشاء صنف جديد ذي نسخة وحيدة يعتمد على `inject()` للحصول على تبعياته. وواصل استخدام `@Injectable` عندما تحتاج إلى أي مما يلي:

- **حقن التبعيات عبر الدالة البانية.** لا يدعم `@Service` إلا دالة [`inject()`](api/core/inject).
- **إعدادات مزوّد متقدمة** مثل `useClass` أو `useValue` أو `useExisting` أو `useFactory`. يوفر `@Service` بدلًا منها خيارًا واحدًا هو `factory`.
- **نطاقات غير الجذر** مثل `providedIn: 'platform'`.

## حقن خدمة {#injecting-a-service}

بعد إنشاء خدمة باستخدام `providedIn: 'root'`، يمكنك حقنها في أي مكان في تطبيقك باستخدام دالة `inject()` من `@angular/core`.

### الحقن في مكوّن {#injecting-into-a-component}

```angular-ts
import {Component, inject} from '@angular/core';
import {BasicDataStore} from './basic-data-store';

@Component({
  selector: 'app-example',
  template: `
    <div>
      <p>{{ dataStore.getData() }}</p>
      <button (click)="dataStore.addData('More data')">Add more data</button>
    </div>
  `,
})
export class Example {
  dataStore = inject(BasicDataStore);
}
```

### الحقن في خدمة أخرى {#injecting-into-another-service}

```ts
import {inject, Service} from '@angular/core';
import {AdvancedDataStore} from './advanced-data-store';

@Service()
export class BasicDataStore {
  private advancedDataStore = inject(AdvancedDataStore);
  private data: string[] = [];

  addData(item: string): void {
    this.data.push(item);
  }

  getData(): string[] {
    return [...this.data, ...this.advancedDataStore.getData()];
  }
}
```

## الخطوات التالية {#next-steps}

مع أن `providedIn: 'root'` يغطي معظم حالات الاستخدام، يوفر Angular أيضًا طرقًا إضافية لإعداد الخدمات في السيناريوهات الأكثر تخصصًا:

- **نسخ خاصة بالمكوّن** - عندما تحتاج المكوّنات إلى نسخها المعزولة الخاصة من الخدمة
- **الإعداد اليدوي** - للخدمات التي تتطلب إعدادًا في وقت التشغيل
- **مزوّدات دوال المصنع** - لإنشاء الخدمات ديناميكيًا بناءً على ظروف وقت التشغيل
- **مزوّدات القيم** - لتوفير كائنات الإعدادات أو الثوابت

يمكنك معرفة المزيد عن هذه الأنماط المتقدمة في الدليل التالي: [تعريف مزوّدات التبعيات](/guide/di/defining-dependency-providers).
