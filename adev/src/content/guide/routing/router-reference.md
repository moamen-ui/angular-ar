# مرجع الموجِّه

تسلّط الأقسام التالية الضوء على بعض مفاهيم الموجِّه (Router) ومصطلحاته الأساسية.

## أحداث الموجِّه {#router-events}

أثناء كل تنقل، يُصدر `Router` أحداث التنقل (navigation events) عبر الخاصية `Router.events`.
ويعرض الجدول التالي هذه الأحداث.

| حدث الموجِّه                                              | التفاصيل                                                                                                                                                               |
| :-------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`NavigationStart`](api/router/NavigationStart)           | يُطلَق عند بدء التنقل.                                                                                                                                                 |
| [`RouteConfigLoadStart`](api/router/RouteConfigLoadStart) | يُطلَق قبل أن يحمّل `Router` إعداد مسار تحميلًا كسولًا (lazy loading).                                                                                                 |
| [`RouteConfigLoadEnd`](api/router/RouteConfigLoadEnd)     | يُطلَق بعد تحميل مسار تحميلًا كسولًا.                                                                                                                                  |
| [`RoutesRecognized`](api/router/RoutesRecognized)         | يُطلَق عندما يحلّل الموجِّه عنوان URL ويجري التعرّف على المسارات.                                                                                                      |
| [`GuardsCheckStart`](api/router/GuardsCheckStart)         | يُطلَق عندما يبدأ الموجِّه مرحلة الحرّاس (Guards) من التوجيه.                                                                                                           |
| [`ChildActivationStart`](api/router/ChildActivationStart) | يُطلَق عندما يبدأ الموجِّه بتفعيل المسارات الفرعية لمسار ما.                                                                                                           |
| [`ActivationStart`](api/router/ActivationStart)           | يُطلَق عندما يبدأ الموجِّه بتفعيل مسار.                                                                                                                                |
| [`GuardsCheckEnd`](api/router/GuardsCheckEnd)             | يُطلَق عندما ينهي الموجِّه مرحلة الحرّاس من التوجيه بنجاح.                                                                                                              |
| [`ResolveStart`](api/router/ResolveStart)                 | يُطلَق عندما يبدأ الموجِّه مرحلة الحلّ (Resolve) من التوجيه.                                                                                                           |
| [`ResolveEnd`](api/router/ResolveEnd)                     | يُطلَق عندما ينهي الموجِّه مرحلة الحلّ من التوجيه بنجاح.                                                                                                               |
| [`ActivationEnd`](api/router/ActivationEnd)               | يُطلَق عندما ينهي الموجِّه تفعيل مسار.                                                                                                                                 |
| [`ChildActivationEnd`](api/router/ChildActivationEnd)     | يُطلَق عندما ينهي الموجِّه تفعيل المسارات الفرعية لمسار ما.                                                                                                            |
| [`NavigationEnd`](api/router/NavigationEnd)               | يُطلَق عند انتهاء التنقل بنجاح.                                                                                                                                        |
| [`NavigationCancel`](api/router/NavigationCancel)         | يُطلَق عند إلغاء التنقل. يمكن أن يحدث ذلك عندما يُرجع حارس المسار (Route Guard) القيمة false أثناء التنقل، أو يعيد التوجيه بإرجاع `UrlTree` أو `RedirectCommand`.       |
| [`NavigationError`](api/router/NavigationError)           | يُطلَق عند فشل التنقل بسبب خطأ غير متوقع.                                                                                                                              |
| [`Scroll`](api/router/Scroll)                             | يمثّل حدث تمرير (scrolling).                                                                                                                                           |

عند تفعيل الميزة `withDebugTracing`، يسجّل Angular هذه الأحداث في وحدة التحكم (console).

## مصطلحات الموجِّه {#router-terminology}

إليك مصطلحات `Router` الأساسية ومعانيها:

| جزء الموجِّه          | التفاصيل                                                                                                                                                                                                                                  |
| :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Router`              | يعرض مكوّن (component) التطبيق الخاص بعنوان URL النشط. ويدير التنقل من مكوّن إلى التالي.                                                                                                                                                  |
| `provideRouter`       | يوفّر مزوّدي الخدمات (service providers) اللازمين للتنقل بين عروض (views) التطبيق.                                                                                                                                                        |
| `RouterModule`        | وحدة NgModule منفصلة توفّر مزوّدي الخدمات والموجّهات (directives) اللازمة للتنقل بين عروض التطبيق.                                                                                                                                        |
| `Routes`              | يعرّف مصفوفة من المسارات، يربط كلٌّ منها مسار عنوان URL بمكوّن.                                                                                                                                                                           |
| `Route`               | يعرّف كيف ينبغي للموجِّه الانتقال إلى مكوّن استنادًا إلى نمط عنوان URL. يمكن أن تتضمن المسارات مسارات URL ومكوّنات ومسارات فرعية وحرّاسًا ومحلِّلات (resolvers) وموارد.                                                                    |
| `RouterOutlet`        | الموجّه \(`<router-outlet>`\) الذي يحدد الموضع الذي يعرض فيه الموجِّه العرض.                                                                                                                                                              |
| `RouterLink`          | الموجّه الخاص بربط عنصر HTML قابل للنقر بمسار. يؤدي النقر على عنصر عليه الموجّه `routerLink` المربوط بـ _سلسلة نصية_ أو _مصفوفة معاملات الرابط_ إلى بدء تنقل.                                                                             |
| `RouterLinkActive`    | الموجّه الخاص بإضافة أصناف CSS إلى عنصر HTML أو إزالتها منه عندما يصبح `routerLink` المرتبط الموجود على العنصر أو داخله نشطًا أو غير نشط. ويمكنه أيضًا ضبط `aria-current` للرابط النشط لتحسين إمكانية الوصول.                             |
| `ActivatedRoute`      | خدمة تُقدَّم لكل مكوّن مسار، وتحتوي على معلومات خاصة بالمسار مثل معاملات المسار والبيانات الثابتة وبيانات الحلّ وموارد المسار ومعاملات الاستعلام العامة والجزء (fragment) العام.                                                          |
| `RouterState`         | الحالة الحالية للموجِّه، وتشمل شجرة المسارات المفعّلة حاليًا إلى جانب دوال مساعدة لاجتياز شجرة المسارات.                                                                                                                                 |
| مصفوفة معاملات الرابط | مصفوفة يفسّرها الموجِّه على أنها تعليمة توجيه. يمكنك ربط تلك المصفوفة بـ `RouterLink` أو تمريرها وسيطًا إلى الدالة `Router.navigate`.                                                                                                     |
| مكوّن التوجيه         | مكوّن Angular يحتوي على `RouterOutlet` ويعرض العروض استنادًا إلى تنقلات الموجِّه.                                                                                                                                                         |

## `<base href>`

يستخدم الموجِّه [history.pushState](https://developer.mozilla.org/docs/Web/API/History_API/Working_with_the_History_API#adding_and_modifying_history_entries 'HTML5 browser history push-state') في المتصفح للتنقل.
يتيح لك `pushState` تخصيص مسارات عناوين URL داخل التطبيق؛ مثل `localhost:4200/crisis-center`.
ويمكن أن تكون عناوين URL داخل التطبيق غير قابلة للتمييز عن عناوين URL الخاصة بالخادم.

كانت متصفحات HTML5 الحديثة أول من دعم `pushState`، ولهذا يشير كثيرون إلى هذه العناوين بوصفها عناوين URL «بأسلوب HTML5».

HELPFUL: التنقل بأسلوب HTML5 هو الافتراضي في الموجِّه.
في قسم [LocationStrategy وأنماط عناوين URL في المتصفح](guide/routing/common-router-tasks#locationstrategy-and-browser-url-styles)، تعرّف على سبب تفضيل أسلوب HTML5، وكيفية ضبط سلوكه، وكيفية التبديل إلى أسلوب hash الأقدم \(`#`\) عند الحاجة.

يجب عليك إضافة [عنصر `<base href>`](https://developer.mozilla.org/docs/Web/HTML/Element/base 'base href') إلى ملف `index.html` الخاص بالتطبيق حتى يعمل التوجيه بـ `pushState`.
يستخدم المتصفح قيمة `<base href>` بادئةً لعناوين URL النسبية عند الإشارة إلى ملفات CSS والسكربتات والصور.

أضف العنصر `<base>` مباشرةً بعد الوسم `<head>`.
إذا كان المجلد `app` هو جذر التطبيق، كما هو الحال في هذا التطبيق، فاضبط قيمة `href` في `index.html` كما هو موضّح هنا.

```html
<base href="/" />
```

### عناوين URL بأسلوب HTML5 و`<base href>` {#html5-urls-and-the-base-href}

تشير الإرشادات التالية إلى أجزاء مختلفة من عنوان URL.
يوضّح هذا المخطط ما تشير إليه تلك الأجزاء:

```text {hideCopy}
foo://example.com:8042/over/there?name=ferret#nose
\_/   \______________/\_________/ \_________/ \__/
 |           |            |            |        |
scheme    authority      path        query   fragment
```

مع أن الموجِّه يستخدم أسلوب [HTML5 pushState](https://developer.mozilla.org/docs/Web/API/History_API#Adding_and_modifying_history_entries 'Browser history push-state') افتراضيًا، يجب عليك ضبط تلك الاستراتيجية باستخدام `<base href>`.

الطريقة المفضّلة لضبط الاستراتيجية هي إضافة وسم [عنصر `<base href>`](https://developer.mozilla.org/docs/Web/HTML/Element/base 'base href') داخل `<head>` في `index.html`.

```angular-html
<base href="/" />
```

من دون ذلك الوسم، قد لا يتمكن المتصفح من تحميل الموارد \(الصور وCSS والسكربتات\) عند "الربط العميق" (deep linking) بالتطبيق.

قد لا يتمكن بعض المطورين من إضافة العنصر `<base>`، ربما لأنهم لا يملكون حق الوصول إلى `<head>` أو `index.html`.

لا يزال بإمكان هؤلاء المطورين استخدام عناوين URL بأسلوب HTML5 باتباع الخطوتين التاليتين:

1. زوّد الموجِّه بقيمة مناسبة لـ `APP_BASE_HREF`.
1. استخدم عناوين URL الجذرية \(عناوين URL ذات `authority`\) لجميع موارد الويب: CSS والصور والسكربتات وملفات HTML الخاصة بالقوالب.
   - ينبغي أن ينتهي `path` في `<base href>` بـ "/"، لأن المتصفحات تتجاهل المحارف في `path` التي تلي آخر "`/`"
   - إذا تضمّن `<base href>` جزء `query`، فلا يُستخدم `query` إلا إذا كان `path` الخاص برابط في الصفحة فارغًا ولا يحتوي على `query`.
     ويعني ذلك أن `query` في `<base href>` لا يُضمَّن إلا عند استخدام `HashLocationStrategy`.

   - إذا كان رابط في الصفحة عنوان URL جذريًا \(أي له `authority`\)، فلا يُستخدم `<base href>`.
     وبهذه الطريقة، فإن `APP_BASE_HREF` ذا `authority` يجعل جميع الروابط التي ينشئها Angular تتجاهل قيمة `<base href>`.

   - الجزء (fragment) الموجود في `<base href>` لا يُحتفَظ به _أبدًا_

للحصول على معلومات أكمل عن كيفية استخدام `<base href>` في بناء عناوين URI المستهدفة، راجع قسم [RFC](https://tools.ietf.org/html/rfc3986#section-5.2.2) الخاص بتحويل المراجع.

### `HashLocationStrategy`

استخدم `HashLocationStrategy` بتوفير `useHash: true` في كائن بوصفه الوسيط الثاني لـ `RouterModule.forRoot()` في `AppModule`.

```ts
providers: [provideRouter(appRoutes, withHashLocation())];
```

عند استخدام `RouterModule.forRoot`، يُهيَّأ ذلك باستخدام `useHash: true` في الوسيط الثاني: `RouterModule.forRoot(routes, {useHash: true})`.
