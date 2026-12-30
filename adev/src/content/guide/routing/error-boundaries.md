# حدود الأخطاء في الـ routing

IMPORTANT: حدود الأخطاء (error boundaries) في الـ router في مرحلة [المعاينة للمطورين](reference/releases#developer-preview).

عند بناء تطبيقات الويب، قد تحدث أخطاء وقت التشغيل (runtime) أثناء تهيئة الـ components أو تحميل البيانات أو العرض (rendering). يتيح لك الـ router في Angular عزل هذه الإخفاقات ضمن routes منفردة باستخدام **حدود الأخطاء**، مما يمنع component واحد متعطل من إسقاط هيكل التطبيق بأكمله.

NOTE: يتناول هذا الدليل معالجة الأخطاء على مستوى الـ route. ولالتقاط الأخطاء داخل أقسام محددة من الـ template الخاص بـ component، ارجع إلى [دليل كتلة `@boundary` في الـ templates](/guide/templates/error-boundaries).

## ما حدود الأخطاء في الـ router؟ {#what-are-router-error-boundaries}

توفر حدود الأخطاء في الـ router معالجة تصريحية (declarative) للأخطاء على مستوى الـ route outlet. فعندما يرمي component داخل route خطأً - مثل فشل مورد من الشبكة، أو مرجع `null` غير متوقع في template، أو خطأ أثناء الـ dependency injection - يلتقط الـ router في Angular الخطأ ويعرض component بديلًا مخصصًا (`errorComponent`) مكان الـ view المتعطل.

وتظل الـ outlets الشقيقة والـ components الأب (parent) الخاصة بالتخطيط وترويسات التنقل العامة تفاعلية بالكامل وسليمة.

## إعداد component الخطأ {#configure-an-error-component}

لعرض واجهة بديلة مخصصة عند فشل route، أضف الخاصية `errorComponent` إلى تعريف الـ route:

```ts {header:"app.routes.ts"}
import {Routes} from '@angular/router';
import {ProductDetails} from './product-details';
import {ProductErrorFallback} from './product-error-fallback';

export const routes: Routes = [
  {
    path: 'products/:id',
    component: ProductDetails,
    errorComponent: ProductErrorFallback,
  },
];
```

عندما تنتقل إلى `/products/123`، إذا رمى `ProductDetails` خطأً أثناء الإنشاء أو العرض، فإن الـ router في Angular ينشئ نسخة من `ProductErrorFallback` داخل `<router-outlet>` بدلًا منه.

NOTE: لا يسري `errorComponent` إلا بعد تفعيل حدود الأخطاء. انظر [الإعداد العام لحدود الأخطاء](#global-error-boundary-configuration).

NOTE: بخلاف الـ components الخاصة بالـ routes التي يمكن تحميلها بأسلوب lazy باستخدام `loadComponent`، يجب أن يكون `errorComponent` محمَّلًا بأسلوب eager في إعداد الـ route.

---

## إنشاء component بديل للأخطاء {#create-an-error-fallback-component}

الـ component البديل للأخطاء هو component Angular عادي يمكنه استقبال تفاصيل الخطأ الملتقَط.

### الوصول إلى تفاصيل الخطأ عبر input {#access-error-details-with-an-input}

يمكنك استقبال كائن (object) الخطأ الملتقَط بالتصريح عن input باسم `error`:

```angular-ts {header:"product-error-fallback.ts"}
import {Component, input} from '@angular/core';

@Component({
  selector: 'app-product-error-fallback',
  template: `
    <div class="error-card">
      <h3>Failed to load product</h3>
      <p>{{ error()?.message }}</p>
    </div>
  `,
})
export class ProductErrorFallback {
  readonly error = input<Error>();
}
```

NOTE: إذا تضمن إعداد الـ route الـ route parameters، أو الـ query parameters، أو بيانات route تحمل الاسم `error`، فإن خطأ وقت التشغيل (runtime) `Error` الملتقَط تكون له الأولوية دائمًا على الـ input `error` في component الخطأ.

IMPORTANT: إذا رمى `errorComponent` نفسه خطأً أثناء إنشائه أو عرضه، فلن يلتقطه `RouterOutlet` مرة أخرى. بل سيتصاعد الاستثناء خارج الـ outlet إلى `ErrorHandler` الجذر (أو إلى [كتلة `@boundary` في الـ template](/guide/templates/error-boundaries) المحيطة) لمنع حلقات الأخطاء اللانهائية.

## الـ binding للـ route parameters والبيانات {#route-parameter-and-data-binding}

عند استخدام `withComponentInputBinding()`، يربط الـ router في Angular الـ route parameters والبيانات الثابتة (static) بالـ inputs في `errorComponent` أيضًا. ويتيح لك هذا عرض معلومات سياقية في واجهة الخطأ:

```angular-ts {header:"product-error-fallback.ts"}
import {Component, input} from '@angular/core';

@Component({
  selector: 'app-product-error-fallback',
  template: `
    <div class="error-card">
      <h3>Failed to load product #{{ id() }}</h3>
      <p>{{ error()?.message }}</p>
    </div>
  `,
})
export class ProductErrorFallback {
  readonly id = input<string>();
  readonly error = input<Error>();
}
```

## الإعداد العام لحدود الأخطاء {#global-error-boundary-configuration}

فعّل حدود الأخطاء في الـ router لتطبيقك باستخدام الميزة `withErrorBoundaries` في `provideRouter`. فبدونها يُتجاهل `errorComponent` الخاص بالـ route:

```ts {header:"app.config.ts"}
import {ApplicationConfig, inject} from '@angular/core';
import {provideRouter, withComponentInputBinding, withErrorBoundaries} from '@angular/router';
import {routes} from './app.routes';
import {GlobalErrorFallback} from './global-error-fallback';
import {AnalyticsService} from './analytics.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withComponentInputBinding(),
      withErrorBoundaries({
        // Default fallback component for routes that do not define their own errorComponent
        defaultErrorComponent: GlobalErrorFallback,

        // Global telemetry hook invoked whenever a route error is caught
        onError: (error, details) => {
          inject(AnalyticsService).logException(error, details);
        },
      }),
    ),
  ],
};
```

### الخيارات {#options}

| الخيار                  | النوع                                            | الوصف                                                                                                                       |
| ----------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `defaultErrorComponent` | `Type<unknown>`                                  | الـ component البديل الافتراضي الذي يُعرض عندما يرمي route ليس له `errorComponent` خاص به خطأً.                                   |
| `onError`               | `(error: Error, details?: ErrorDetails) => void` | callback عام يُستدعى كلما التقط أحد حدود الأخطاء في الـ router خطأً. وهو مثالي لإرسال بيانات القياس إلى خدمات المراقبة. |

---

## الـ redirect باستخدام `RedirectCommand` {#redirecting-with-redirectcommand}

عندما يستلزم فشل المصادقة أو حالة ما في البيانات الانتقال إلى صفحة أخرى، يمكن للـ components والـ route resources أن ترمي `RedirectCommand`:

```angular-ts {header:"user-profile.ts"}
import {Component, inject, resource} from '@angular/core';
import {Router, RedirectCommand} from '@angular/router';

@Component({
  selector: 'app-user-profile',
  template: `<p>Name: {{ userData.value()?.name }}</p>`,
})
export class UserProfile {
  private router = inject(Router);

  userData = resource({
    loader: async () => {
      const response = await fetch('/api/user');
      if (response.status === 401) {
        // Redirects to /login once the template reads `userData.value()`
        throw new RedirectCommand(this.router.parseUrl('/login'));
      }
      return response.json();
    },
  });
}
```

يخزّن `resource()` الخاص بالـ component الخطأ الصادر من دالة التحميل (loader)، ويرميه عند قراءة `value()`، ولذلك لا يحدث الـ redirect إلا إذا قرأ الـ template القيمة. أما التحقق من `hasValue()` أولًا فيمنع الـ redirect، لأنه يُرجع `false` للـ resource الذي فشل.

عند رمي `RedirectCommand`:

- يلتقط `RouterOutlet` الأمر ويبدأ التنقل إلى وجهة الـ redirect المحددة.
- يُعرض component الخطأ (إن كان مهيَّأ) أثناء الانتقال.

NOTE: إذا رُمي `RedirectCommand` ولم يكن هناك `errorComponent` مهيَّأ، فإن الـ router يبدأ التنقل ويبتلع الخطأ عمدًا لمنع `ErrorHandler` العام من تسجيله على أنه تعطل.

## نطاق حدود الأخطاء مقابل أخطاء التنقل {#error-boundary-scope-vs-navigation-errors}

من المفيد فهم الفرق بين **أخطاء طبقة العرض** و**أخطاء خط معالجة التنقل**:

- **أخطاء طبقة الـ view (حدود الأخطاء)**: تحدث داخل الـ constructors الخاصة بالـ components، والـ dependency injection، والـ lifecycle hooks (`ngOnInit`)، وتعبيرات (expression) في الـ template، بما في ذلك قراءة `value()` لـ `resource()` فاشل. ويلتقط `RouterOutlet` هذه الأخطاء ويعرض `errorComponent`.
- **أخطاء خط معالجة التنقل (`NavigationError`)**: تحدث قبل تفعيل الـ route، مثل فشل الـ guards `canActivate` / `canMatch` أو دوال (function) بيانات `resolve` الخاصة بالـ route. وهي توقف عملية التنقل قبل الوصول إلى الـ outlet، ويمكن تخصيصها باستخدام `withNavigationErrorHandler`.

NOTE: عندما يعرض أحد حدود الأخطاء `errorComponent`، فإن الـ guards `canDeactivate` المهيأة لذلك الـ route تعمل عند الانتقال بعيدًا عنه. ويستقبل الـ guard نسخة `errorComponent` النشطة بوصفها المعامل `component`. إذا كان الـ guard يصل إلى خصائص (property) أو دوال الصنف (method) خاصة بـ component معين، فتحقق من نوع (type) الـ component أو تعامل مع نسخة component الخطأ بأمان.

## الخطوات التالية {#next-steps}

<docs-pill-row>
  <docs-pill href="/guide/templates/error-boundaries" title="حدود الأخطاء في الـ templates"/>
  <docs-pill href="/guide/routing/show-routes-with-outlets" title="عرض الـ routes باستخدام الـ outlets"/>
  <docs-pill href="/guide/routing/redirecting-routes" title="عمل redirect للـ routes"/>
  <docs-pill href="/guide/routing/data-fetching-with-resources" title="جلب البيانات باستخدام الـ resources"/>
</docs-pill-row>
