# إنشاء الـ services واستخدامها

الـ services أجزاء من الشيفرة قابلة لإعادة الاستخدام يمكنك مشاركتها في تطبيق Angular كله. وتُستخدم عادةً لجلب البيانات أو منطق الأعمال أو غير ذلك من الوظائف التي تحتاج عدة components إلى الوصول إليها.

## إنشاء service {#creating-a-service}

يمكنك إنشاء service باستخدام [Angular CLI](tools/cli) بالأمر التالي:

```bash
ng generate service CUSTOM_NAME
```

ينشئ هذا الأمر ملفًا مخصصًا باسم `CUSTOM_NAME.ts` في مجلد `src`.

يمكنك أيضًا إنشاء service يدويًا بإضافة الـ decorator `@Service()` إلى صنف (class) TypeScript. وهذا يخبر Angular بأنه يمكنك استخدام الصنف بوصفه injectable dependency.

يعرّف المثال التالي service يتيح للمستخدمين إضافة البيانات واسترجاعها:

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

## كيف تصبح الـ services متاحة {#how-services-become-available}

تُوفَّر الـ services على مستوى الـ root افتراضيًا. وعندما يُوفَّر service على المستوى العام، يضمن Angular ثلاث فوائد رئيسية:

- **نسخة وحيدة (Singleton):** ينشئ نسخة واحدة مشتركة للتطبيق كله.
- **توفر عام:** يمكن الوصول إليه تلقائيًا من أي مكان دون تسجيل الـ provider يدويًا.
- **قابلية tree shaking:** تضمن استبعاد الـ service من الـ bundle النهائي للإنتاج إذا لم تستخدمه شيفرتك صراحةً.

### استخدام الـ decorator `@Service` مقابل `@Injectable` {#using-the-service-vs-injectable-decorator}

الـ decorator `@Service` صياغة (syntax) مختصرة حديثة ومريحة للصياغة التقليدية `@Injectable({ providedIn: 'root' })`.

استخدم هذا المرجع السريع لتحديد الـ decorator المناسب لحالتك:

| الميزة / المتطلب                              | `@Service` | `@Injectable`                           |
| --------------------------------------------- | ---------- | --------------------------------------- |
| **دعم دالة `inject()`**                       | نعم        | نعم                                     |
| **الـ dependency injection عبر الـ constructor** | ❌ لا   | نعم                                     |
| **توفير ضمني لنسخة وحيدة في الـ root**        | نعم        | ❌ لا (يتطلب `{providedIn: 'root'}`)    |
| **مفاتيح الـ provider المتقدمة (`useClass` وغيرها)** | ❌ لا | نعم                                     |
| **دوال factory مخصصة للتهيئة**                | نعم        | نعم                                     |
| **نطاقات غير الـ root (`platform` وغيرها)**   | ❌ لا      | نعم                                     |

### استبدال التنفيذ بدالة factory {#replacing-the-implementation-with-a-factory}

إذا احتجت إلى التحكم في كيفية إنشاء النسخة الوحيدة، مثلًا لاستخدام تنفيذ مختلف حسب البيئة، فمرّر دالة `factory`.

يعمل الـ factory في [injection context](guide/di/dependency-injection-context)، لذا يمكنك استخدام [`inject()`](api/core/inject) داخلها لقراءة dependencies أخرى.

الـ service `Analytics` التالي لا يفعل شيئًا في البيئة المحلية كي لا تملأ الأحداثُ (event) وحدةَ التحكم (console) أثناء التطوير. وفي الإنتاج، يقرأ الـ factory الـ token `ANALYTICS_ENABLED` ويُرجع الصنف الفرعي `GoogleAnalytics` الذي يمرر الأحداث إلى أداة التتبع الحقيقية:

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

يوفّر `@Service` الصنف (class) افتراضيًا في الـ root injector. وإذا أردت توفيره يدويًا، مثلًا لتقييد نطاقه بـ route أو component معين، فاضبط `autoProvided: false`:

```ts {header: "src/app/analytics-logger.ts"}
import {Service} from '@angular/core';

@Service({autoProvided: false})
export class AnalyticsLogger {
  trackEvent(name: string) {
    console.log('event:', name);
  }
}
```

تصبح عندئذ مسؤولًا عن إضافة الـ service إلى مصفوفة `providers`، تمامًا كما مع `@Injectable()` العادي:

### متى تستخدم `@Service` ومتى تستخدم `@Injectable` {#when-to-use-service-vs-injectable}

استخدم `@Service` عند إنشاء صنف (class) جديد ذي نسخة وحيدة يعتمد على `inject()` للحصول على الـ dependencies الخاصة به. وواصل استخدام `@Injectable` عندما تحتاج إلى أي مما يلي:

- **الـ dependency injection عبر الـ constructor.** لا يدعم `@Service` إلا دالة [`inject()`](api/core/inject).
- **إعدادات متقدمة للـ provider** مثل `useClass` أو `useValue` أو `useExisting` أو `useFactory`. يوفر `@Service` بدلًا منها خيارًا واحدًا هو `factory`.
- **نطاقات غير الـ root** مثل `providedIn: 'platform'`.

## حقن service {#injecting-a-service}

بعد إنشاء service باستخدام `providedIn: 'root'`، يمكنك حقنه في أي مكان في تطبيقك باستخدام دالة `inject()` من `@angular/core`.

### الحقن في component {#injecting-into-a-component}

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

### الحقن في service آخر {#injecting-into-another-service}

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

مع أن `providedIn: 'root'` يغطي معظم حالات الاستخدام، يوفر Angular أيضًا طرقًا إضافية لإعداد الـ services في السيناريوهات الأكثر تخصصًا:

- **نسخ خاصة بالـ component** - عندما تحتاج الـ components إلى نسخها المعزولة الخاصة من الـ service
- **الإعداد اليدوي** - للـ services التي تتطلب إعدادًا في وقت التشغيل (runtime)
- **الـ factory providers** - لإنشاء الـ services ديناميكيًا بناءً على ظروف وقت التشغيل
- **الـ value providers** - لتوفير كائنات (object) الإعدادات أو الثوابت (constant)

يمكنك معرفة المزيد عن هذه الأنماط المتقدمة في الدليل التالي: [تعريف الـ providers الخاصة بالـ dependencies](/guide/di/defining-dependency-providers).
