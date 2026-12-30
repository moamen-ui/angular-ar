<docs-decorative-header title="الـ dependency injection في Angular" imgSrc="adev/src/assets/images/dependency_injection.svg"> <!-- markdownlint-disable-line -->

الـ dependency injection (واختصاره DI) هو نمط تصميم تستخدمه لتنظيم الشيفرة ومشاركتها في تطبيقك، وذلك بتزويد الصنف (class) بالـ dependencies بدلًا من إنشائها داخله.
</docs-decorative-header>

TIP: اطّلع على قسم [الأساسيات](essentials/dependency-injection) في Angular قبل التعمق في هذا الدليل الشامل.

مع نمو التطبيق، يحتاج المطورون غالبًا إلى إعادة استخدام الوظائف ومشاركتها بين أجزاء مختلفة من قاعدة الشيفرة. يساعدك [الـ dependency injection (DI)](https://en.wikipedia.org/wiki/Dependency_injection) على تحقيق ذلك، إذ يتيح لك تزويد الصنف بالـ dependencies بدلًا من إنشائها مباشرة داخله. وهذا يجعل أجزاء التطبيق المختلفة أكثر قابلية لإعادة الاستخدام وأسهل في الإدارة.

الـ dependency injection نمط شائع لأنه يتيح للمطورين معالجة تحديات متكررة، مثل:

- **تحسين قابلية صيانة الشيفرة**: يشجع الـ dependency injection على فصل واضح بين المسؤوليات، مما يسهّل إعادة هيكلة الشيفرة ويقلل التكرار.
- **قابلية التوسع**: يمكنك إعادة استخدام وظائف معيارية في أجزاء مختلفة من التطبيق، مما يسهّل توسيعه.
- **اختبار أفضل**: يتيح الـ DI لاختبارات الوحدة (unit test) استخدام [بدائل الاختبار](https://en.wikipedia.org/wiki/Test_double) مكان التنفيذات الحقيقية عند الحاجة.

## كيف يعمل الـ dependency injection في Angular؟ {#how-does-dependency-injection-work-in-angular}

الـ dependency هو أي كائن (object) أو قيمة أو دالة (function) أو service يحتاج إليه الصنف (class) ليعمل لكنه لا ينشئه بنفسه. بدلًا من ذلك، تزوّده به من الخارج، فتنشأ علاقة واضحة بين أجزاء التطبيق المختلفة.

تتعامل مع نظام الـ dependency injection بطريقتين رئيسيتين:

- يمكنك أن _توفّر_ (provide) القيم، أي تجعلها متاحة.
- يمكنك أن _تحقن_ (inject) تلك القيم، أي تطلبها بوصفها dependencies.

في هذا السياق، قد تشير "القيم" إلى أي قيمة في JavaScript، بما في ذلك الكائنات والدوال ونسخ الأصناف. ومن أنواع (type) الـ dependencies المحقونة الشائعة:

- **قيم الإعدادات**: ثوابت (constant) خاصة بالبيئة، وعناوين URL للـ APIs، والـ feature flags، وما إلى ذلك.
- **الـ factories**: دوال تنشئ كائنات أو قيمًا بناءً على ظروف وقت التشغيل (runtime)
- **الـ services**: أصناف توفر وظائف مشتركة أو منطق أعمال أو حالة (state)

تشارك الـ components والـ directives في Angular تلقائيًا في الـ DI، أي إنه يمكنك حقن الـ dependencies فيها وجعلها متاحة للحقن.

## ما الـ services؟ {#what-are-services}

الـ _service_ في Angular هو صنف (class) TypeScript مزيّن بالـ decorator `@Service`، الذي يتيح لك حقن نسخة من الصنف بوصفها dependency. والـ services هي الطريقة الأكثر شيوعًا لمشاركة البيانات والوظائف في التطبيق.

من أنواع الـ services الشائعة:

- **عملاء البيانات:** تخفي تفاصيل إرسال الطلبات (request) إلى الخادم (server) لجلب البيانات وتعديلها
- **إدارة الحالة:** تعرّف حالة (state) مشتركة بين عدة components أو صفحات
- **المصادقة والتفويض:** تدير مصادقة المستخدم وتخزين الـ tokens والتحكم في الوصول
- **التسجيل ومعالجة الأخطاء:** تنشئ API موحدًا لتسجيل الأحداث (event) أو إبلاغ المستخدم بحالات الخطأ
- **معالجة الأحداث وإرسالها:** تتعامل مع الأحداث أو الإشعارات غير المرتبطة بـ component معين، أو ترسل الأحداث والإشعارات إلى الـ components وفق [نمط المراقِب](https://en.wikipedia.org/wiki/Observer_pattern)
- **الدوال المساعدة:** توفر دوال (function) مساعدة قابلة لإعادة الاستخدام، مثل تنسيق البيانات أو التحقق (validation) منها أو إجراء الحسابات

يصرّح المثال التالي عن service اسمه `AnalyticsLogger`:

```ts
import {Service} from '@angular/core';

@Service()
export class AnalyticsLogger {
  trackEvent(category: string, value: string) {
    console.log('Analytics event logged:', {
      category,
      value,
      timestamp: new Date().toISOString(),
    });
  }
}
```

NOTE: يجعل `@Service` هذا الـ service متاحًا في تطبيقك كله بوصفه نسخة وحيدة (singleton). وهذا هو النهج الموصى به لمعظم الـ services.

HELPFUL: الـ decorator [`@Service`](guide/di/creating-and-using-services#using-the-service-vs-injectable-decorator) هو صياغة مختصرة ومريحة لـ `@Injectable({providedIn: 'root'})`.

## حقن الـ dependencies باستخدام `inject()` {#injecting-dependencies-with-inject}

يمكنك حقن الـ dependencies باستخدام دالة `inject()` في Angular.

إليك مثالًا على شريط تنقل يحقن `AnalyticsLogger` والـ service `Router` في Angular ليتيح للمستخدمين الانتقال إلى صفحة أخرى مع تتبع الحدث (event).

```angular-ts
import {Component, inject} from '@angular/core';
import {Router} from '@angular/router';
import {AnalyticsLogger} from './analytics-logger';

@Component({
  selector: 'app-navbar',
  template: `<a href="#" (click)="navigateToDetail($event)">Detail Page</a>`,
})
export class Navbar {
  private router = inject(Router);
  private analytics = inject(AnalyticsLogger);

  navigateToDetail(event: Event) {
    event.preventDefault();
    this.analytics.trackEvent('navigation', '/details');
    this.router.navigate(['/details']);
  }
}
```

### أين يمكن استخدام `inject()`؟ {#where-can-inject-be-used}

يمكنك حقن الـ dependencies أثناء إنشاء component أو directive أو service. ويمكن أن يأتي استدعاء [`inject`](/api/core/inject) إما في الـ `constructor` وإما في مُهيِّئ حقل. إليك بعض الأمثلة الشائعة:

```ts
@Component(/* ... */)
export class MyComponent {
  // ✅ In class field initializer
  private service = inject(MyService);

  // ✅ In constructor body
  private anotherService: MyService;

  constructor() {
    this.anotherService = inject(MyService);
  }
}
```

```ts
@Directive({...})
export class MyDirective {
  // ✅ In class field initializer
  private element = inject(ElementRef);
}
```

```ts
import {Service, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Service()
export class MyService {
  // ✅ In a service
  private http = inject(HttpClient);
}
```

```ts
export const authGuard = () => {
  // ✅ In a route guard
  const auth = inject(AuthService);
  return auth.isAuthenticated();
};
```

يستخدم Angular مصطلح "injection context" لوصف أي موضع في شيفرتك يمكنك فيه استدعاء [`inject`](/api/core/inject). ومع أن إنشاء الـ components والـ directives والـ services هو الأكثر شيوعًا، راجع [الـ injection contexts](/guide/di/dependency-injection-context) لمزيد من التفاصيل.

لمزيد من المعلومات، راجع [توثيق الـ API للدالة inject](api/core/inject#usage-notes).

## الخطوات التالية {#next-steps}

الآن وقد فهمت أساسيات الـ dependency injection في Angular، أصبحت مستعدًا لتعلم كيفية إنشاء الـ services الخاصة بك.

سيعرض لك الدليل التالي، [إنشاء الـ services واستخدامها](guide/di/creating-and-using-services):

- كيفية إنشاء service باستخدام Angular CLI أو يدويًا
- كيف يعمل نمط `providedIn: 'root'`
- كيفية حقن الـ services في الـ components وفي services أخرى

يغطي هذا حالة الاستخدام الأكثر شيوعًا للـ services في تطبيقات Angular.
