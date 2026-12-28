<docs-decorative-header title="حقن التبعيات في Angular" imgSrc="adev/src/assets/images/dependency_injection.svg"> <!-- markdownlint-disable-line -->

حقن التبعيات (Dependency Injection، واختصاره DI) هو نمط تصميم تستخدمه لتنظيم الشيفرة ومشاركتها في تطبيقك، وذلك بتزويد الصنف بالتبعيات بدلًا من إنشائها داخله.
</docs-decorative-header>

TIP: اطّلع على قسم [الأساسيات](essentials/dependency-injection) في Angular قبل التعمق في هذا الدليل الشامل.

مع نمو التطبيق، يحتاج المطورون غالبًا إلى إعادة استخدام الوظائف ومشاركتها بين أجزاء مختلفة من قاعدة الشيفرة. يساعدك [حقن التبعيات (DI)](https://en.wikipedia.org/wiki/Dependency_injection) على تحقيق ذلك، إذ يتيح لك تزويد الصنف بالتبعيات بدلًا من إنشائها مباشرة داخله. وهذا يجعل أجزاء التطبيق المختلفة أكثر قابلية لإعادة الاستخدام وأسهل في الإدارة.

حقن التبعيات نمط شائع لأنه يتيح للمطورين معالجة تحديات متكررة، مثل:

- **تحسين قابلية صيانة الشيفرة**: يشجع حقن التبعيات على فصل واضح بين المسؤوليات، مما يسهّل إعادة هيكلة الشيفرة ويقلل التكرار.
- **قابلية التوسع**: يمكنك إعادة استخدام وظائف معيارية في أجزاء مختلفة من التطبيق، مما يسهّل توسيعه.
- **اختبار أفضل**: يتيح حقن التبعيات لاختبارات الوحدة استخدام [بدائل الاختبار](https://en.wikipedia.org/wiki/Test_double) مكان التنفيذات الحقيقية عند الحاجة.

## كيف يعمل حقن التبعيات في Angular؟ {#how-does-dependency-injection-work-in-angular}

التبعية (dependency) هي أي كائن أو قيمة أو دالة أو خدمة يحتاجها الصنف ليعمل لكنه لا ينشئها بنفسه. بدلًا من ذلك، تزوّده بها من الخارج، فتنشأ علاقة واضحة بين أجزاء التطبيق المختلفة.

تتعامل مع نظام حقن التبعيات بطريقتين رئيسيتين:

- يمكنك أن _توفّر_ (provide) القيم، أي تجعلها متاحة.
- يمكنك أن _تحقن_ (inject) تلك القيم، أي تطلبها بوصفها تبعيات.

في هذا السياق، قد تشير "القيم" إلى أي قيمة في JavaScript، بما في ذلك الكائنات والدوال ونسخ (instances) الأصناف. ومن أنواع التبعيات المحقونة الشائعة:

- **قيم الإعدادات**: ثوابت خاصة بالبيئة، وعناوين URL لواجهات API، وأعلام الميزات، وما إلى ذلك.
- **دوال المصنع (Factories)**: دوال تنشئ كائنات أو قيمًا بناءً على ظروف وقت التشغيل
- **الخدمات (Services)**: أصناف توفر وظائف مشتركة أو منطق أعمال أو حالة

تشارك مكوّنات (components) Angular وموجّهاتها (directives) تلقائيًا في حقن التبعيات، أي إنه يمكنك حقن التبعيات فيها وجعلها متاحة للحقن.

## ما الخدمات؟ {#what-are-services}

_الخدمة_ (service) في Angular هي صنف TypeScript مزيّن بالمزخرِف (decorator) `@Service`، الذي يتيح لك حقن نسخة من الصنف بوصفها تبعية. والخدمات هي الطريقة الأكثر شيوعًا لمشاركة البيانات والوظائف في التطبيق.

من أنواع الخدمات الشائعة:

- **عملاء البيانات:** تخفي تفاصيل إرسال الطلبات إلى الخادم لجلب البيانات وتعديلها
- **إدارة الحالة:** تعرّف حالة مشتركة بين عدة مكوّنات أو صفحات
- **المصادقة والتفويض:** تدير مصادقة المستخدم وتخزين الرموز والتحكم في الوصول
- **التسجيل ومعالجة الأخطاء:** تنشئ واجهة برمجية موحدة لتسجيل الأحداث أو إبلاغ المستخدم بحالات الخطأ
- **معالجة الأحداث وإرسالها:** تتعامل مع الأحداث أو الإشعارات غير المرتبطة بمكوّن معين، أو ترسل الأحداث والإشعارات إلى المكوّنات وفق [نمط المراقِب](https://en.wikipedia.org/wiki/Observer_pattern)
- **الدوال المساعدة:** توفر دوال مساعدة قابلة لإعادة الاستخدام، مثل تنسيق البيانات أو التحقق منها أو إجراء الحسابات

يعرّف المثال التالي خدمة اسمها `AnalyticsLogger`:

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

NOTE: يجعل `@Service` هذه الخدمة متاحة في تطبيقك كله بوصفها نسخة وحيدة (singleton). وهذا هو النهج الموصى به لمعظم الخدمات.

HELPFUL: المزخرِف [`@Service`](guide/di/creating-and-using-services#using-the-service-vs-injectable-decorator) هو صياغة مختصرة ومريحة لـ `@Injectable({providedIn: 'root'})`.

## حقن التبعيات باستخدام `inject()` {#injecting-dependencies-with-inject}

يمكنك حقن التبعيات باستخدام دالة `inject()` في Angular.

إليك مثالًا على شريط تنقل يحقن `AnalyticsLogger` وخدمة الموجِّه (`Router`) في Angular ليتيح للمستخدمين الانتقال إلى صفحة أخرى مع تتبع الحدث.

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

يمكنك حقن التبعيات أثناء إنشاء مكوّن أو موجّه أو خدمة. ويمكن أن يأتي استدعاء [`inject`](/api/core/inject) إما في الدالة البانية (`constructor`) وإما في مُهيِّئ حقل. إليك بعض الأمثلة الشائعة:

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

يستخدم Angular مصطلح "سياق الحقن" (injection context) لوصف أي موضع في شيفرتك يمكنك فيه استدعاء [`inject`](/api/core/inject). ومع أن إنشاء المكوّنات والموجّهات والخدمات هو الأكثر شيوعًا، راجع [سياقات الحقن](/guide/di/dependency-injection-context) لمزيد من التفاصيل.

لمزيد من المعلومات، راجع [توثيق واجهة inject](api/core/inject#usage-notes).

## الخطوات التالية {#next-steps}

الآن وقد فهمت أساسيات حقن التبعيات في Angular، أصبحت مستعدًا لتعلم كيفية إنشاء خدماتك الخاصة.

سيعرض لك الدليل التالي، [إنشاء الخدمات واستخدامها](guide/di/creating-and-using-services):

- كيفية إنشاء خدمة باستخدام Angular CLI أو يدويًا
- كيف يعمل نمط `providedIn: 'root'`
- كيفية حقن الخدمات في المكوّنات وفي خدمات أخرى

يغطي هذا حالة الاستخدام الأكثر شيوعًا للخدمات في تطبيقات Angular.
