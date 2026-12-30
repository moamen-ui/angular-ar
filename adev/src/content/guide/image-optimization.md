# البدء مع NgOptimizedImage

يُسهّل الـ directive `NgOptimizedImage` اعتماد أفضل ممارسات الأداء في تحميل الصور.

يضمن هذا الـ directive إعطاء الأولوية لتحميل صورة [أكبر رسم للمحتوى (LCP)](https://web.dev/lcp) عن طريق:

- ضبط السمة `fetchpriority` تلقائيًا على الوسم `<img>`
- تطبيق الـ lazy loading على الصور الأخرى افتراضيًا
- توليد وسم رابط preconnect تلقائيًا في رأس المستند (head)
- توليد السمة `srcset` تلقائيًا
- توليد [تلميح تحميل مسبق (preload hint)](https://developer.mozilla.org/docs/Web/HTML/Link_types/preload) إذا كان التطبيق يستخدم الـ SSR

إلى جانب تحسين تحميل صورة LCP، يفرض `NgOptimizedImage` عددًا من أفضل الممارسات المتعلقة بالصور، مثل:

- استخدام [عناوين URL من شبكة توصيل المحتوى (CDN) للصور لتطبيق تحسينات الصور](https://web.dev/image-cdns/#how-image-cdns-use-urls-to-indicate-optimization-options)
- منع إزاحة التخطيط باشتراط `width` و`height`
- التحذير إذا ضُبط `width` أو `height` بشكل خاطئ
- التحذير إذا كانت الصورة ستظهر مشوهة بصريًا عند عرضها

إذا كنت تستخدم صورة خلفية في CSS، [فابدأ من هنا](#how-to-migrate-your-background-image).

NOTE: مع أن الـ directive `NgOptimizedImage` أصبح ميزة مستقرة (stable) في الإصدار 15 من Angular، فقد نُقل إلى الإصدارات السابقة، وهو متاح أيضًا ميزةً مستقرة في الإصدارين 13.4.0 و14.3.0.

## البدء {#getting-started}

<docs-workflow>
<docs-step title="استيراد الـ directive `NgOptimizedImage` {#import-ngoptimizedimage-directive}">
استورد الـ directive `NgOptimizedImage` من `@angular/common`:

```ts
import {NgOptimizedImage} from '@angular/common';
```

ثم أضفه إلى المصفوفة `imports` في الـ standalone component أو في NgModule:

```ts
imports: [
  NgOptimizedImage,
  // ...
],
```

</docs-step>
<docs-step title="(اختياري) إعداد دالة تحميل {#optional-set-up-a-loader}">
دالة تحميل الصور ليست **مطلوبة** لاستخدام NgOptimizedImage، لكنّ استخدامها مع CDN للصور يتيح ميزات أداء قوية، منها توليد `srcset` لصورك تلقائيًا.

تجد دليلًا موجزًا لإعداد دالة التحميل في قسم [إعداد دالة تحميل الصور](#configuring-an-image-loader-for-ngoptimizedimage) في نهاية هذه الصفحة.
</docs-step>
<docs-step title="تفعيل الـ directive {#enable-the-directive}">
لتفعيل الـ directive `NgOptimizedImage`، استبدل السمة `src` في صورتك بالسمة `ngSrc`.

```html
<img ngSrc="cat.jpg" />
```

إذا كنت تستخدم [دالة تحميل مدمجة لطرف ثالث](#built-in-loaders)، فتأكد من حذف مسار عنوان URL الأساسي من `src`، لأن دالة التحميل ستضيفه في البداية تلقائيًا.
</docs-step>
<docs-step title="تمييز الصور بالسمة `priority` {#mark-images-as-priority}">
ميّز دائمًا [صورة LCP](https://web.dev/lcp/#what-elements-are-considered) في صفحتك بالسمة `priority` لإعطاء الأولوية لتحميلها.

```html
<img ngSrc="cat.jpg" width="400" height="200" priority />
```

يطبّق تمييز الصورة بالسمة `priority` التحسينات التالية:

- يضبط `fetchpriority=high` (اقرأ المزيد عن تلميحات الأولوية [هنا](https://web.dev/priority-hints))
- يضبط `loading=eager` (اقرأ المزيد عن الـ lazy loading الأصلي في المتصفح [هنا](https://web.dev/browser-level-image-lazy-loading))
- يولّد تلقائيًا [عنصر (element) رابط للتحميل المسبق](https://developer.mozilla.org/docs/Web/HTML/Link_types/preload) عند [الـ server-side rendering](guide/ssr).

يعرض Angular تحذيرًا أثناء التطوير إذا كان عنصر LCP صورة لا تحمل السمة `priority`. قد يختلف عنصر LCP في الصفحة بناءً على عدة عوامل، منها أبعاد شاشة المستخدم، لذلك قد تحتوي الصفحة على عدة صور ينبغي تمييزها بالسمة `priority`. انظر [CSS لمؤشرات Web Vitals](https://web.dev/css-web-vitals/#images-and-largest-contentful-paint-lcp) لمزيد من التفاصيل.
</docs-step>
<docs-step title="تحديد العرض والارتفاع {#include-width-and-height}">
لمنع [إزاحات التخطيط المرتبطة بالصور](https://web.dev/css-web-vitals/#images-and-layout-shifts)، يشترط NgOptimizedImage أن تحدد ارتفاع صورتك وعرضها، على النحو التالي:

```html
<img ngSrc="cat.jpg" width="400" height="200" />
```

في **الصور المتجاوبة** (وهي الصور التي نسّقتها لتكبر وتصغر بحسب الـ viewport)، يجب أن تكون قيمتا السمتين `width` و`height` هما الحجم الأصلي لملف الصورة. ومن المهم أيضًا في الصور المتجاوبة [ضبط قيمة لـ `sizes`.](#responsive-images)

أما **الصور ثابتة الحجم**، فيجب أن تعبّر السمتان `width` و`height` عن الحجم المطلوب للصورة عند عرضها. ويجب أن تطابق نسبة العرض إلى الارتفاع في هاتين السمتين دائمًا النسبة الأصلية للصورة.

NOTE: إذا كنت لا تعرف أحجام صورك، ففكّر في استخدام «وضع التعبئة» لترث الصورة حجم الحاوية الأب (parent)، كما هو موضح أدناه.
</docs-step>
</docs-workflow>

## استخدام وضع `fill` {#using-fill-mode}

في الحالات التي تريد فيها أن تملأ الصورة العنصر (element) الحاوي لها، يمكنك استخدام السمة `fill`. وهذا مفيد غالبًا عندما تريد الحصول على سلوك «صورة الخلفية». وقد يفيدك أيضًا عندما لا تعرف عرض صورتك وارتفاعها بدقة، لكن لديك حاوية أب (parent) معروفة الحجم تريد أن تلائم صورتك داخلها (انظر «object-fit» أدناه).

عند إضافة السمة `fill` إلى صورتك، لا تحتاج إلى `width` و`height` ولا ينبغي أن تضيفهما، كما في هذا المثال:

```html
<img ngSrc="cat.jpg" fill />
```

يمكنك استخدام خاصية (property) CSS [object-fit](https://developer.mozilla.org/docs/Web/CSS/object-fit) لتغيير الطريقة التي تملأ بها الصورة حاويتها. إذا نسّقت صورتك باستخدام `object-fit: "contain"`، فستحافظ الصورة على نسبة أبعادها وتظهر مع أشرطة فارغة (letterboxing) لتلائم العنصر. وإذا ضبطت `object-fit: "cover"`، فسيحتفظ العنصر بنسبة أبعاده وتملؤه الصورة بالكامل، وقد يُقتطع بعض المحتوى.

شاهد أمثلة مرئية لما سبق في [توثيق object-fit على MDN.](https://developer.mozilla.org/docs/Web/CSS/object-fit)

يمكنك أيضًا تنسيق صورتك باستخدام [الخاصية object-position](https://developer.mozilla.org/docs/Web/CSS/object-position) لضبط موضعها داخل العنصر الحاوي لها.

IMPORTANT: لكي تُعرض صورة «fill» بشكل صحيح، **يجب** تنسيق العنصر الأب لها باستخدام `position: "relative"` أو `position: "fixed"` أو `position: "absolute"`.

## كيفية نقل صورة الخلفية {#how-to-migrate-your-background-image}

فيما يلي خطوات بسيطة للانتقال من `background-image` إلى `NgOptimizedImage`. وسنشير في هذه الخطوات إلى العنصر (element) الذي له صورة خلفية باسم «العنصر الحاوي»:

1. أزل نمط `background-image` من العنصر الحاوي.
2. تأكد من أن العنصر الحاوي يحمل `position: "relative"` أو `position: "fixed"` أو `position: "absolute"`.
3. أنشئ عنصر صورة جديدًا ابنًا (child) للعنصر الحاوي، مستخدمًا `ngSrc` لتفعيل الـ directive `NgOptimizedImage`.
4. أعطِ ذلك العنصر السمة `fill`. لا تضف `height` و`width`.
5. إذا كنت تعتقد أن هذه الصورة قد تكون [عنصر LCP](https://web.dev/lcp/) لديك، فأضف السمة `priority` إلى عنصر الصورة.

يمكنك ضبط طريقة ملء صورة الخلفية للحاوية كما هو موضح في قسم [استخدام وضع التعبئة](#using-fill-mode).

## استخدام الـ placeholders {#using-placeholders}

### الـ placeholders التلقائية {#automatic-placeholders}

يستطيع NgOptimizedImage عرض placeholder منخفض الدقة تلقائيًا لصورتك إذا كنت تستخدم CDN أو مضيف صور يوفّر تغيير حجم الصور تلقائيًا. استفد من هذه الميزة بإضافة السمة `placeholder` إلى صورتك:

```html
<img ngSrc="cat.jpg" width="400" height="200" placeholder />
```

تؤدي إضافة هذه السمة (attribute) إلى طلب (request) نسخة ثانية أصغر من الصورة تلقائيًا باستخدام دالة تحميل الصور التي حددتها. وتُطبَّق هذه الصورة الصغيرة بوصفها نمط `background-image` مع تمويه CSS ريثما تُحمَّل صورتك. وإذا لم تُوفَّر دالة تحميل صور، فلا يمكن توليد صورة placeholder وسيُرمى خطأ.

العرض الافتراضي للـ placeholders المولّدة هو 30px. يمكنك تغيير هذا الحجم بتحديد قيمة بالبكسل في الـ provider `IMAGE_CONFIG`، كما يظهر أدناه:

```ts
providers: [
  {
    provide: IMAGE_CONFIG,
    useValue: {
      placeholderResolution: 40
    }
  },
],
```

إذا أردت حوافَّ حادة حول الـ placeholder المموّه، فيمكنك تغليف صورتك بعنصر `<div>` حاوٍ يحمل النمط `overflow: hidden`. وطالما كان حجم `<div>` مساويًا لحجم الصورة (مثلًا باستخدام النمط `width: fit-content`)، فستُخفى «الحواف الضبابية» للـ placeholder.

### الـ placeholders باستخدام Data URL {#data-url-placeholders}

يمكنك أيضًا تحديد placeholder باستخدام [data URL](https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/Data_URLs) بترميز base64 دون دالة تحميل صور. صيغة data url هي `data:image/[imagetype];[data]`، حيث `[imagetype]` هو تنسيق الصورة، مثل `png`، و`[data]` هو ترميز base64 للصورة. ويمكن إجراء هذا الترميز باستخدام سطر الأوامر أو JavaScript. للاطلاع على أوامر محددة، انظر [توثيق MDN](https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/Data_URLs#encoding_data_into_base64_format). يظهر أدناه مثال على placeholder من نوع data URL ببيانات مقتطعة:

```html
<img ngSrc="cat.jpg" width="400" height="200" placeholder="data:image/png;base64,iVBORw0K..." />
```

لكنّ عناوين data URL الكبيرة تزيد حجم الـ bundles الخاصة بتطبيق Angular وتبطئ تحميل الصفحة. إذا تعذّر عليك استخدام دالة تحميل صور، فيوصي فريق Angular بإبقاء صور الـ placeholder بترميز base64 أصغر من 4KB واستخدامها حصرًا مع الصور المهمة. وإلى جانب تصغير أبعاد الـ placeholder، فكّر في تغيير تنسيقات الصور أو المعاملات (parameter) المستخدمة عند حفظها. ففي الدقة المنخفضة جدًا، قد يكون لهذه المعاملات أثر كبير في حجم الملف.

### الـ placeholders غير المموّهة {#non-blurred-placeholders}

يطبّق NgOptimizedImage افتراضيًا تأثير تمويه CSS على الـ placeholders الخاصة بالصور. لعرض placeholder دون تمويه، مرّر الوسيط `placeholderConfig` بكائن (object) يتضمن الخاصية `blur` مضبوطة على false. على سبيل المثال:

```html
<img ngSrc="cat.jpg" width="400" height="200" placeholder [placeholderConfig]="{blur: false}" />
```

## ضبط تنسيق الصورة {#adjusting-image-styling}

بحسب تنسيق الصورة، قد تؤدي إضافة السمتين `width` و`height` إلى عرض الصورة بشكل مختلف. ويحذّرك `NgOptimizedImage` إذا أدى تنسيق صورتك إلى عرضها بنسبة أبعاد مشوهة.

يمكنك عادةً إصلاح ذلك بإضافة `height: auto` أو `width: auto` إلى أنماط صورتك. لمزيد من المعلومات، انظر [مقالة web.dev عن الوسم `<img>`](https://web.dev/patterns/web-vitals-patterns/images/img-tag).

إذا كانت السمتان `width` و`height` على الصورة تمنعانك من ضبط حجمها بالطريقة التي تريدها باستخدام CSS، ففكّر في استخدام وضع `fill` بدلًا من ذلك، ونسّق العنصر (element) الأب (parent) للصورة.

## ميزات الأداء {#performance-features}

يتضمن NgOptimizedImage عددًا من الميزات المصممة لتحسين أداء التحميل في تطبيقك. ويشرح هذا القسم هذه الميزات.

### إضافة تلميحات الموارد {#add-resource-hints}

يضمن [تلميح المورد `preconnect`](https://web.dev/preconnect-and-dns-prefetch) الخاص بمصدر صورك تحميل صورة LCP بأسرع ما يمكن.

تُولَّد روابط preconnect تلقائيًا للنطاقات المقدَّمة وسيطًا (argument) إلى [دالة التحميل](#optional-set-up-a-loader). وإذا تعذّر التعرف تلقائيًا على مصدر الصورة، ولم يُكتشف رابط preconnect لصورة LCP، فسيحذّرك `NgOptimizedImage` أثناء التطوير. وفي هذه الحالة، ينبغي أن تضيف تلميح المورد يدويًا إلى `index.html`. أضف داخل `<head>` في المستند وسم `link` يحمل `rel="preconnect"`، كما يظهر أدناه:

```html
<link rel="preconnect" href="https://my.cdn.origin" />
```

لتعطيل تحذيرات preconnect، احقن الـ token `PRECONNECT_CHECK_BLOCKLIST`:

```ts

providers: [
{provide: PRECONNECT_CHECK_BLOCKLIST, useValue: 'https://your-domain.com'}
],

```

انظر مزيدًا من المعلومات عن التوليد التلقائي لروابط preconnect [هنا](#why-is-a-preconnect-element-not-being-generated-for-my-image-domain).

### طلب الصور بالحجم الصحيح باستخدام `srcset` التلقائي {#request-images-at-the-correct-size-with-automatic-srcset}

يضمن تعريف [السمة `srcset`](https://developer.mozilla.org/docs/Web/API/HTMLImageElement/srcset) أن يطلب المتصفح صورة بالحجم المناسب للـ viewport لدى المستخدم، فلا يضيع الوقت في تنزيل صورة كبيرة أكثر من اللازم. ويولّد `NgOptimizedImage` سمة `srcset` مناسبة للصورة، بناءً على وجود [السمة `sizes`](https://developer.mozilla.org/docs/Web/API/HTMLImageElement/sizes) على وسم الصورة وقيمتها.

#### الصور ثابتة الحجم {#fixed-size-images}

إذا كان ينبغي أن تكون صورتك «ثابتة» الحجم (أي بالحجم نفسه على جميع الأجهزة، باستثناء [كثافة البكسل](https://web.dev/codelab-density-descriptors/))، فلا حاجة إلى ضبط السمة `sizes`. إذ يمكن توليد `srcset` تلقائيًا من سمتي العرض والارتفاع للصورة دون أي مدخلات إضافية.

مثال على srcset المولّدة:

```html
<img ... srcset="image-400w.jpg 1x, image-800w.jpg 2x" />
```

#### الصور المتجاوبة {#responsive-images}

إذا كان ينبغي أن تكون صورتك متجاوبة (أي تكبر وتصغر بحسب حجم الـ viewport)، فستحتاج إلى تعريف [السمة `sizes`](https://developer.mozilla.org/docs/Web/API/HTMLImageElement/sizes) لتوليد `srcset`.

إذا لم يسبق لك استخدام `sizes`، فمن المناسب أن تبدأ بضبطها استنادًا إلى عرض الـ viewport. على سبيل المثال، إذا كانت CSS لديك تجعل الصورة تملأ 100% من عرض الـ viewport، فاضبط `sizes` على `100vw`، وسيختار المتصفح من `srcset` الصورة الأقرب إلى عرض الـ viewport (بعد مراعاة كثافة البكسل). وإذا كان من المرجح أن تشغل صورتك نصف الشاشة فقط (مثلًا: في شريط جانبي)، فاضبط `sizes` على `50vw` لضمان أن يختار المتصفح صورة أصغر. وهكذا.

إذا وجدت أن ما سبق لا يغطي سلوك الصورة الذي تريده، فانظر توثيق [قيم sizes المتقدمة](#advanced-sizes-values).

لاحظ أنه في الصور التي تُحمَّل بأسلوب lazy، يضيف `NgOptimizedImage` تلقائيًا `"auto"` إلى بداية قيمة `sizes` التي قدمتها. وهذا تحسين يزيد دقة اختيار srcset في المتصفحات التي تدعم `sizes="auto"`، وتتجاهله المتصفحات التي لا تدعمه. أما الصور التي لا تُحمَّل بأسلوب lazy، مثل الصور ذات `priority`، فتحتفظ بقيمة `sizes` كما قدمتها.

نقاط التوقف المتجاوبة الافتراضية هي:

`[16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840]`

إذا أردت تخصيص نقاط التوقف هذه، فيمكنك ذلك باستخدام الـ provider `IMAGE_CONFIG`:

```ts
providers: [
  {
    provide: IMAGE_CONFIG,
    useValue: {
      breakpoints: [16, 48, 96, 128, 384, 640, 750, 828, 1080, 1200, 1920]
    }
  },
],
```

إذا أردت تعريف السمة `srcset` يدويًا، فيمكنك تقديم قيمتك الخاصة باستخدام السمة `ngSrcset`:

```html
<img ngSrc="hero.jpg" ngSrcset="100w, 200w, 300w" />
```

إذا كانت السمة `ngSrcset` موجودة، فإن `NgOptimizedImage` يولّد `srcset` ويضبطها بناءً على الأحجام المضمّنة. لا تضمّن أسماء ملفات الصور في `ngSrcset`، فالـ directive يستنتج هذه المعلومة من `ngSrc`. ويدعم الـ directive واصفات العرض (مثل `100w`) وواصفات الكثافة (مثل `1x`).

```html
<img ngSrc="hero.jpg" ngSrcset="100w, 200w, 300w" sizes="50vw" />
```

### تعطيل التوليد التلقائي لـ srcset {#disabling-automatic-srcset-generation}

لتعطيل توليد srcset لصورة واحدة، أضف السمة `disableOptimizedSrcset` إلى الصورة:

```html
<img ngSrc="about.jpg" disableOptimizedSrcset />
```

يمكنك أيضًا الجمع بين `disableOptimizedSrcset` والـ binding `[srcset]` المعرَّف مسبقًا، كأن يُرجع الـ backend لديك عناوين URL للصور موقّعة مسبقًا. يمرّر `NgOptimizedImage` قيمة `[srcset]` كما هي إلى العنصر `<img>`، ويستخدمها في `imagesrcset` ضمن وسوم `<link>` للتحميل المسبق من جهة الخادم (server) للصور ذات `priority`:

```html
<img
  [ngSrc]="image.src"
  [srcset]="image.srcset"
  disableOptimizedSrcset
  sizes="100vw"
  priority
  fill
/>
```

### تعطيل الـ lazy loading للصور {#disabling-image-lazy-loading}

يضبط `NgOptimizedImage` افتراضيًا `loading=lazy` لجميع الصور غير المميزة بالسمة `priority`. يمكنك تعطيل هذا السلوك للصور التي ليست ذات أولوية بضبط السمة `loading`. وتقبل هذه السمة (attribute) القيم: `eager` و`auto` و`lazy`. [انظر توثيق سمة `loading` القياسية للصور للتفاصيل](https://developer.mozilla.org/docs/Web/API/HTMLImageElement/loading#value).

```html
<img ngSrc="cat.jpg" width="400" height="200" loading="eager" />
```

### التحكم في فك ترميز الصور {#controlling-image-decoding}

يضبط `NgOptimizedImage` افتراضيًا `decoding="auto"` لجميع الصور. وهذا يتيح للمتصفح تحديد الوقت الأمثل لفك ترميز الصورة بعد جلبها. وعندما تُميَّز الصورة بالسمة `priority`، يضبط Angular تلقائيًا `decoding="sync"` لضمان فك ترميز الصورة ورسمها في أبكر وقت ممكن، ما يساعد على تحسين أداء **أكبر رسم للمحتوى (LCP)**.

يمكنك تجاوز القيمة الافتراضية `auto` للصور التي ليست ذات أولوية بضبط السمة `decoding` صراحةً. أما الصور ذات الأولوية فتستخدم `decoding="sync"` دائمًا.  
[انظر توثيق سمة `decoding` القياسية للصور للتفاصيل](https://developer.mozilla.org/docs/Web/HTML/Element/img#decoding).

```html
<!-- Default: decoding is 'auto' -->
<img ngSrc="gallery/landscape.jpg" width="1200" height="800" />

<!-- Decode the image asynchronously to avoid blocking the main thread.-->
<img ngSrc="gallery/preview.jpg" width="600" height="400" decoding="async" />

<!-- Priority images automatically use decoding="sync" -->
<img ngSrc="awesome.jpg" width="500" height="625" priority />

<!-- Decode immediately (can block) when you need the pixels right away -->
<img ngSrc="hero.jpg" width="1600" height="900" decoding="sync" />
```

**القيم المسموح بها**

- `auto` (الافتراضي): يترك للمتصفح اختيار الاستراتيجية المثلى.
- `async`: يفك ترميز الصورة بشكل غير متزامن (asynchronously)، متجنبًا حجب الخيط الرئيسي قدر الإمكان.
- `sync`: يفك ترميز الصورة فورًا؛ وقد يحجب العرض (rendering)، لكنه يضمن أن تكون البكسلات جاهزة بمجرد توفر الصورة.

### قيم 'sizes' المتقدمة {#advanced-sizes-values}

قد ترغب في عرض الصور بقيم عرض متفاوتة على الشاشات المختلفة الأحجام. ومن الأمثلة الشائعة على هذا النمط تخطيط قائم على شبكة أو أعمدة يعرض عمودًا واحدًا على الأجهزة المحمولة، وعمودين على الأجهزة الأكبر. يمكنك التعبير عن هذا السلوك في السمة `sizes` باستخدام صياغة (syntax) «استعلام الوسائط» (media query)، على النحو التالي:

```html
<img ngSrc="cat.jpg" width="400" height="200" sizes="(max-width: 768px) 100vw, 50vw" />
```

تقول السمة `sizes` في المثال أعلاه: «أتوقع أن تكون هذه الصورة بنسبة 100 بالمئة من عرض الشاشة على الأجهزة التي يقل عرضها عن 768px. وإلا، فأتوقع أن تكون 50 بالمئة من عرض الشاشة».

لمزيد من المعلومات عن السمة `sizes`، انظر [web.dev](https://web.dev/learn/design/responsive-images/#sizes) أو [mdn](https://developer.mozilla.org/docs/Web/API/HTMLImageElement/sizes).

## إعداد دالة تحميل الصور لـ `NgOptimizedImage` {#configuring-an-image-loader-for-ngoptimizedimage}

«دالة التحميل» (loader) دالة (function) تولّد [عنوان URL لتحويل الصورة](https://web.dev/image-cdns/#how-image-cdns-use-urls-to-indicate-optimization-options) لملف صورة معين. وعند الاقتضاء، يضبط `NgOptimizedImage` تحويلات الحجم والتنسيق وجودة الصورة.

يوفّر `NgOptimizedImage` دالة تحميل عامة لا تطبّق أي تحويلات، ودوال تحميل لخدمات صور مختلفة من أطراف ثالثة. ويدعم أيضًا كتابة دالة تحميل مخصصة خاصة بك.

| نوع دالة التحميل                       | السلوك                                                                                                                                                                                                                         |
| :------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| دالة التحميل العامة                    | يطابق عنوان URL الذي ترجعه دالة التحميل العامة قيمة `src` دائمًا. أي إن دالة التحميل هذه لا تطبّق أي تحويلات. والمواقع التي تستخدم Angular لتقديم الصور هي حالة الاستخدام المقصودة أساسًا لهذه الدالة.                        |
| دوال التحميل لخدمات صور الأطراف الثالثة | يتبع عنوان URL الذي ترجعه دوال التحميل لخدمات صور الأطراف الثالثة أعراف الـ API التي تستخدمها خدمة الصور المعنية.                                                                                                      |
| دوال التحميل المخصصة                  | يحدد المطوّر سلوك دالة التحميل المخصصة. ينبغي أن تستخدم دالة تحميل مخصصة إذا كانت خدمة الصور لديك غير مدعومة من دوال التحميل المهيأة مسبقًا في `NgOptimizedImage`.                                                          |

استنادًا إلى خدمات الصور الشائع استخدامها مع تطبيقات Angular، يوفّر `NgOptimizedImage` دوال تحميل مهيأة مسبقًا للعمل مع خدمات الصور التالية:

| خدمة الصور                | الـ API في Angular        | التوثيق                                                                     |
| :------------------------ | :------------------------ | :-------------------------------------------------------------------------- |
| Cloudflare Image Resizing | `provideCloudflareLoader` | [التوثيق](https://developers.cloudflare.com/images/image-resizing/)         |
| Cloudinary                | `provideCloudinaryLoader` | [التوثيق](https://cloudinary.com/documentation/resizing_and_cropping)       |
| ImageKit                  | `provideImageKitLoader`   | [التوثيق](https://docs.imagekit.io/)                                        |
| Imgix                     | `provideImgixLoader`      | [التوثيق](https://docs.imgix.com/)                                          |
| Netlify                   | `provideNetlifyLoader`    | [التوثيق](https://docs.netlify.com/image-cdn/overview/)                     |

لاستخدام **دالة التحميل العامة** لا يلزم أي تغيير إضافي في الشيفرة. فهذا هو السلوك الافتراضي.

### دوال التحميل المدمجة {#built-in-loaders}

لاستخدام دالة تحميل موجودة لإحدى **خدمات صور الأطراف الثالثة**، أضف الـ provider factory الخاص بالخدمة التي اخترتها إلى المصفوفة `providers`. في المثال أدناه، تُستخدم دالة تحميل Imgix:

```ts
providers: [
  provideImgixLoader('https://my.base.url/'),
],
```

ينبغي تمرير عنوان URL الأساسي لملفات صورك وسيطًا (argument) إلى الـ provider factory. وفي معظم المواقع، ينبغي أن يطابق هذا العنوان أحد الأنماط التالية:

- <https://yoursite.yourcdn.com>
- <https://subdomain.yoursite.com>
- <https://subdomain.yourcdn.com/yoursite>

يمكنك معرفة المزيد عن بنية عنوان URL الأساسي في توثيق الشركة التي تقدّم خدمة CDN المعنية.

### دوال التحميل المخصصة {#custom-loaders}

لاستخدام **دالة تحميل مخصصة**، قدّم دالة (function) التحميل قيمةً للـ DI token `IMAGE_LOADER`. في المثال أدناه، ترجع دالة التحميل المخصصة عنوان URL يبدأ بـ `https://example.com` ويتضمن `src` و`width` و`height` بوصفها معاملات (parameter) URL.

```ts
providers: [
  {
    provide: IMAGE_LOADER,
    useValue: (config: ImageLoaderConfig) => {
      return `https://example.com/images?src=${config.src}&width=${config.width}&height=${config.height}`;
    },
  },
],
```

تأخذ دالة التحميل الخاصة بالـ directive `NgOptimizedImage` كائنًا (object) من النوع `ImageLoaderConfig` (من `@angular/common`) وسيطًا (argument) لها، وترجع عنوان URL المطلق لملف الصورة. ويحتوي الكائن `ImageLoaderConfig` على الخاصية `src`، والخصائص (property) الاختيارية `width` و`height` و`loaderParams`.

NOTE: مع أن الخاصية `width` قد لا تكون موجودة دائمًا، فإنه يجب على دالة التحميل المخصصة استخدامها لدعم طلب (request) الصور بقيم عرض مختلفة، كي تعمل `ngSrcset` بشكل صحيح.

### الخاصية `loaderParams` {#the-loaderparams-property}

هناك سمة (attribute) إضافية يدعمها الـ directive `NgOptimizedImage`، تُسمى `loaderParams`، وقد صُممت خصيصًا لدعم استخدام دوال التحميل المخصصة. تقبل السمة `loaderParams` قيمةً عبارة عن كائن (object) بأي خصائص (property)، ولا تفعل شيئًا بمفردها. وتُضاف البيانات في `loaderParams` إلى الكائن `ImageLoaderConfig` الممرَّر إلى دالة التحميل المخصصة، ويمكن استخدامها للتحكم في سلوك دالة التحميل.

من الاستخدامات الشائعة لـ `loaderParams` التحكم في الميزات المتقدمة لـ CDN الصور.

### استخدام الخاصية `transform` مع دوال التحميل المدمجة {#using-the-transform-property-with-built-in-loaders}

تدعم دوال التحميل المدمجة لكل من Cloudinary وCloudflare وImageKit وImgix خاصية (property) خاصة اسمها `transform` ضمن `loaderParams`. وتتيح لك هذه الخاصية تطبيق تحويلات مخصصة على الصور يوفرها CDN الذي تستخدمه.

تقبل الخاصية `transform` صيغتين:

#### صيغة السلسلة النصية {#string-format}

قدّم التحويلات في سلسلة نصية (string) مفصولة بفواصل باستخدام صياغة (syntax) التحويل الخاصة بـ CDN لديك:

```html
<img
  ngSrc="my-image.jpg"
  width="400"
  height="300"
  [loaderParams]="{transform: 'e_grayscale,r_10'}"
/>
```

#### صيغة الكائن {#object-format}

قدّم التحويلات في صورة كائن (object) من أزواج المفتاح والقيمة.

```html
<img
  ngSrc="my-image.jpg"
  width="400"
  height="300"
  [loaderParams]="{transform: {e: 'grayscale', r: 10}}"
/>
```

NOTE: دالة تحميل Netlify لا تدعم الخاصية `transform`، لأن CDN الصور الخاص بـ Netlify لا يوفر معاملات (parameter) تحويل مخصصة.

### مثال على دالة تحميل مخصصة {#example-custom-loader}

فيما يلي مثال على دالة (function) تحميل مخصصة. تدمج هذه الدالة `src` و`width` و`height`، وتستخدم `loaderParams` للتحكم في ميزة مخصصة في CDN للزوايا المستديرة:

```ts
const myCustomLoader = (config: ImageLoaderConfig) => {
  let url = `https://example.com/images/${config.src}?`;
  let queryParams = [];
  if (config.width) {
    queryParams.push(`w=${config.width}`);
  }
  if (config.height) {
    queryParams.push(`h=${config.height}`);
  }
  if (config.loaderParams?.roundedCorners) {
    queryParams.push('mask=corners&corner-radius=5');
  }
  return url + queryParams.join('&');
};
```

لاحظ أننا في المثال أعلاه ابتكرنا اسم الخاصية (property) 'roundedCorners' للتحكم في ميزة من ميزات دالة التحميل المخصصة. ويمكننا بعد ذلك استخدام هذه الميزة عند إنشاء صورة، على النحو التالي:

```html
<img ngSrc="profile.jpg" width="300" height="300" [loaderParams]="{roundedCorners: true}" />
```

## الأسئلة الشائعة {#frequently-asked-questions}

### هل يدعم NgOptimizedImage خاصية CSS `background-image`؟ {#does-ngoptimizedimage-support-the-background-image-css-property}

لا يدعم NgOptimizedImage خاصية (property) CSS `background-image` مباشرةً، لكنه مصمم لاستيعاب حالة استخدام صورةٍ خلفيةً لعنصر (element) آخر بسهولة.

للاطلاع على خطوات الـ migration من `background-image` إلى `NgOptimizedImage`، انظر قسم [كيفية نقل صورة الخلفية](#how-to-migrate-your-background-image) أعلاه.

### لماذا لا يمكنني استخدام `src` مع `NgOptimizedImage`؟ {#why-cant-i-use-src-with-ngoptimizedimage}

اختيرت السمة `ngSrc` لتكون المُشغِّل لـ NgOptimizedImage لاعتبارات تقنية تتعلق بطريقة تحميل المتصفح للصور. يُجري NgOptimizedImage تغييرات برمجية على السمة `loading`، فإذا رأى المتصفح السمة `src` قبل إجراء تلك التغييرات، فسيبدأ بتنزيل ملف الصورة فورًا، وستُتجاهل تغييرات التحميل.

### لماذا لا يُولَّد عنصر preconnect لنطاق صوري؟ {#why-is-a-preconnect-element-not-being-generated-for-my-image-domain}

يُولَّد preconnect بناءً على التحليل الثابت (static) لتطبيقك. وهذا يعني أنه يجب تضمين نطاق الصور مباشرةً في معامل (parameter) دالة التحميل، كما في المثال التالي:

```ts
providers: [
  provideImgixLoader('https://my.base.url/'),
],
```

إذا استخدمت متغيرًا (variable) لتمرير سلسلة النطاق إلى دالة التحميل، أو لم تكن تستخدم دالة تحميل، فلن يتمكن التحليل الثابت من التعرف على النطاق، ولن يُولَّد أي رابط preconnect. وفي هذه الحالة، ينبغي أن تضيف رابط preconnect يدويًا إلى رأس المستند، كما هو [موضح أعلاه](#add-resource-hints).

### هل يمكنني استخدام نطاقين مختلفين للصور في الصفحة نفسها؟ {#can-i-use-two-different-image-domains-in-the-same-page}

صُمم نمط الـ provider الخاص بـ [دوال تحميل الصور](#configuring-an-image-loader-for-ngoptimizedimage) ليكون أبسط ما يمكن في حالة الاستخدام الشائعة التي يُستخدم فيها CDN واحد للصور داخل الـ component. ومع ذلك، يظل من الممكن جدًا إدارة عدة شبكات CDN للصور باستخدام provider واحد.

لتحقيق ذلك، نوصي بكتابة [دالة تحميل صور مخصصة](#custom-loaders) تستخدم [الخاصية `loaderParams`](#the-loaderparams-property) لتمرير علامة تحدد CDN الصور الذي ينبغي استخدامه، ثم تستدعي دالة التحميل المناسبة بناءً على تلك العلامة.

### هل يمكنكم إضافة دالة تحميل مدمجة جديدة لـ CDN المفضل لدي؟ {#can-you-add-a-new-built-in-loader-for-my-preferred-cdn}

لأسباب تتعلق بالصيانة، لا نخطط حاليًا لدعم دوال تحميل مدمجة إضافية في مستودع Angular. وعوضًا عن ذلك، نشجّع المطورين على نشر أي دوال تحميل صور إضافية في صورة packages من أطراف ثالثة.

### هل يمكنني استخدام هذا مع الوسم `<picture>`؟ {#can-i-use-this-with-the-picture-tag}

لا، لكن هذا ضمن خارطة طريقنا، فترقّب.

إذا كنت تنتظر هذه الميزة، فيرجى التصويت لمشكلة GitHub [من هنا](https://github.com/angular/angular/issues/56594).

### كيف أعثر على صورة LCP باستخدام Chrome DevTools؟ {#how-do-i-find-my-lcp-image-with-chrome-devtools}

1. في تبويب الأداء ضمن Chrome DevTools، انقر زر «start profiling and reload page» في أعلى اليسار. ويبدو على شكل أيقونة تحديث الصفحة.

2. سيؤدي هذا إلى تشغيل التقاط لقطة تحليل الأداء لتطبيق Angular لديك.

3. بمجرد توفر نتيجة التحليل، حدد «LCP» في قسم التوقيتات.

4. ينبغي أن يظهر عنصر ملخّص في اللوحة السفلية. يمكنك العثور على عنصر (element) LCP في صف «related node». وسيؤدي النقر عليه إلى إظهار العنصر في لوحة Elements.

<img alt="LCP في Chrome DevTools" src="assets/images/guide/image-optimization/devtools-lcp.png">

NOTE: لا يحدد هذا إلا عنصر LCP ضمن الـ viewport للصفحة التي تختبرها. ويوصى أيضًا باستخدام محاكاة الأجهزة المحمولة لتحديد عنصر LCP في الشاشات الأصغر.
