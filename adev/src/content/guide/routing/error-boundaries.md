# حدود الأخطاء في التوجيه

IMPORTANT: حدود الأخطاء في الموجِّه (Router error boundaries) في مرحلة [المعاينة للمطورين](reference/releases#developer-preview).

عند بناء تطبيقات الويب، قد تحدث أخطاء وقت التشغيل أثناء تهيئة المكوّنات أو تحميل البيانات أو العرض (rendering). يتيح لك موجِّه Angular عزل هذه الإخفاقات ضمن مسارات منفردة باستخدام **حدود الأخطاء** (error boundaries)، مما يمنع مكوّنًا واحدًا متعطلًا من إسقاط هيكل التطبيق بأكمله.

NOTE: يتناول هذا الدليل معالجة الأخطاء على مستوى المسار. ولالتقاط الأخطاء داخل أقسام محددة من قالب مكوّن، ارجع إلى [دليل كتلة `@boundary` في القوالب](/guide/templates/error-boundaries).

## ما حدود الأخطاء في الموجِّه؟ {#what-are-router-error-boundaries}

توفر حدود الأخطاء في الموجِّه معالجة تصريحية للأخطاء على مستوى منفذ المسار (route outlet). فعندما يرمي مكوّن داخل مسار خطأً - مثل فشل مورد من الشبكة، أو مرجع `null` غير متوقع في قالب، أو خطأ أثناء حقن التبعيات (dependency injection) - يلتقط موجِّه Angular الخطأ ويعرض مكوّنًا بديلًا مخصصًا (`errorComponent`) مكان العرض المتعطل.

وتظل المنافذ الشقيقة ومكوّنات التخطيط الأب وترويسات التنقل العامة تفاعلية بالكامل وسليمة.

## إعداد مكوّن الخطأ {#configure-an-error-component}

لعرض واجهة بديلة مخصصة عند فشل مسار، أضف الخاصية `errorComponent` إلى تعريف المسار:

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

عندما تنتقل إلى `/products/123`، إذا رمى `ProductDetails` خطأً أثناء الإنشاء أو العرض، فإن موجِّه Angular ينشئ نسخة (instance) من `ProductErrorFallback` داخل `<router-outlet>` بدلًا منه.

NOTE: لا يسري `errorComponent` إلا بعد تفعيل حدود الأخطاء. انظر [الإعداد العام لحدود الأخطاء](#global-error-boundary-configuration).

NOTE: بخلاف مكوّنات المسارات التي يمكن تحميلها تحميلًا كسولًا باستخدام `loadComponent`، يجب أن يكون `errorComponent` محمَّلًا تحميلًا مباشرًا (eagerly loaded) في إعداد المسار.

---

## إنشاء مكوّن بديل للأخطاء {#create-an-error-fallback-component}

المكوّن البديل للأخطاء هو مكوّن Angular عادي يمكنه استقبال تفاصيل الخطأ الملتقَط.

### الوصول إلى تفاصيل الخطأ عبر مُدخل {#access-error-details-with-an-input}

يمكنك استقبال كائن الخطأ الملتقَط بالإعلان عن مُدخل (input) باسم `error`:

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

NOTE: إذا تضمنت إعداد المسار معاملات، أو معاملات استعلام، أو بيانات مسار تحمل الاسم `error`، فإن خطأ وقت التشغيل `Error` الملتقَط تكون له الأولوية دائمًا على المُدخل `error` في مكوّن الخطأ.

IMPORTANT: إذا رمى `errorComponent` نفسه خطأً أثناء إنشائه أو عرضه، فلن يلتقطه `RouterOutlet` مرة أخرى. بل سيتصاعد الاستثناء خارج المنفذ إلى `ErrorHandler` الجذر (أو إلى [كتلة `@boundary` في القالب](/guide/templates/error-boundaries) المحيطة) لمنع حلقات الأخطاء اللانهائية.

## ربط معاملات المسار والبيانات {#route-parameter-and-data-binding}

عند استخدام `withComponentInputBinding()`، يربط موجِّه Angular معاملات المسار والبيانات الثابتة بمُدخلات `errorComponent` أيضًا. ويتيح لك هذا عرض معلومات سياقية في واجهة الخطأ:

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

فعّل حدود الأخطاء في الموجِّه لتطبيقك باستخدام الميزة `withErrorBoundaries` في `provideRouter`. فبدونها يُتجاهل `errorComponent` الخاص بالمسار:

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
| `defaultErrorComponent` | `Type<unknown>`                                  | المكوّن البديل الافتراضي الذي يُعرض عندما يرمي مسارٌ ليس له `errorComponent` خاص به خطأً.                                   |
| `onError`               | `(error: Error, details?: ErrorDetails) => void` | دالة رد نداء عامة تُستدعى كلما التقط أحد حدود الأخطاء في الموجِّه خطأً. وهي مثالية لإرسال بيانات القياس إلى خدمات المراقبة. |

---

## إعادة التوجيه باستخدام `RedirectCommand` {#redirecting-with-redirectcommand}

عندما يستلزم فشل المصادقة أو حالة ما في البيانات الانتقال إلى صفحة أخرى، يمكن للمكوّنات وموارد المسار أن ترمي `RedirectCommand`:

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

يخزّن `resource()` الخاص بالمكوّن الخطأ الصادر من دالة التحميل (loader)، ويرميه عند قراءة `value()`، ولذلك لا تحدث إعادة التوجيه إلا إذا قرأ القالب القيمة. أما التحقق من `hasValue()` أولًا فيمنع إعادة التوجيه، لأنه يُرجع `false` للمورد الذي فشل.

عند رمي `RedirectCommand`:

- يلتقط `RouterOutlet` الأمر ويبدأ التنقل إلى وجهة إعادة التوجيه المحددة.
- يُعرض مكوّن الخطأ (إن كان مهيَّأ) أثناء الانتقال.

NOTE: إذا رُمي `RedirectCommand` ولم يكن هناك `errorComponent` مهيَّأ، فإن الموجِّه يبدأ التنقل ويبتلع الخطأ عمدًا لمنع `ErrorHandler` العام من تسجيله على أنه تعطل.

## نطاق حدود الأخطاء مقابل أخطاء التنقل {#error-boundary-scope-vs-navigation-errors}

من المفيد فهم الفرق بين **أخطاء طبقة العرض** و**أخطاء خط معالجة التنقل**:

- **أخطاء طبقة العرض (حدود الأخطاء)**: تحدث داخل الدوال البانية (constructors) الخاصة بالمكوّنات، وحقن التبعيات، وخطّافات دورة الحياة (`ngOnInit`)، وتعبيرات القالب، بما في ذلك قراءة `value()` لمورد `resource()` فاشل. ويلتقط `RouterOutlet` هذه الأخطاء ويعرض `errorComponent`.
- **أخطاء خط معالجة التنقل (`NavigationError`)**: تحدث قبل تفعيل المسار، مثل فشل حرّاس `canActivate` / `canMatch` أو دوال بيانات `resolve` الخاصة بالمسار. وهي توقف عملية التنقل قبل الوصول إلى المنفذ، ويمكن تخصيصها باستخدام `withNavigationErrorHandler`.

NOTE: عندما يعرض أحد حدود الأخطاء `errorComponent`، فإن حرّاس `canDeactivate` المهيأة لذلك المسار تعمل عند الانتقال بعيدًا عنه. ويستقبل الحارس نسخة `errorComponent` النشطة بوصفها المعامل `component`. إذا كان حارسك يصل إلى خصائص أو دوال خاصة بمكوّن معين، فتحقق من نوع المكوّن أو تعامل مع نسخة مكوّن الخطأ بأمان.

## الخطوات التالية {#next-steps}

<docs-pill-row>
  <docs-pill href="/guide/templates/error-boundaries" title="حدود الأخطاء في القوالب"/>
  <docs-pill href="/guide/routing/show-routes-with-outlets" title="عرض المسارات باستخدام المنافذ"/>
  <docs-pill href="/guide/routing/redirecting-routes" title="إعادة توجيه المسارات"/>
  <docs-pill href="/guide/routing/data-fetching-with-resources" title="جلب البيانات باستخدام الموارد"/>
</docs-pill-row>
