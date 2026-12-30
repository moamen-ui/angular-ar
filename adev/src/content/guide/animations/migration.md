# الانتقال من الـ package الخاص بالرسوم المتحركة في Angular

الـ package `@angular/animations` مهمل (deprecated) بدءًا من الإصدار v20.2، الذي قدّم أيضًا ميزتي `animate.enter` و`animate.leave` الجديدتين لإضافة الرسوم المتحركة إلى تطبيقك. باستخدام هاتين الميزتين الجديدتين، يمكنك استبدال جميع الرسوم المتحركة المبنية على `@angular/animations` بشيفرة CSS عادية أو بمكتبات رسوم متحركة بلغة JS. يمكن أن تؤدي إزالة `@angular/animations` من تطبيقك إلى تقليل حجم الـ JavaScript bundle بشكل ملحوظ. وتقدّم رسوم CSS المتحركة الأصلية أداءً أفضل عمومًا، لأنها تستفيد من التسريع العتادي. يشرح هذا الدليل عملية إعادة هيكلة شيفرتك من `@angular/animations` إلى رسوم CSS المتحركة الأصلية.

## كيفية كتابة الرسوم المتحركة بـ CSS الأصلية {#how-to-write-animations-in-native-css}

إذا لم يسبق لك كتابة رسوم متحركة بـ CSS الأصلية، فهناك عدد من الأدلة الممتازة التي تساعدك على البدء. إليك بعضها:  
[MDN's CSS Animations guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations)  
[W3Schools CSS3 Animations guide](https://www.w3schools.com/css/css3_animations.asp)  
[The Complete CSS Animations Tutorial](https://www.lambdatest.com/blog/css-animations-tutorial/)  
[CSS Animation for Beginners](https://thoughtbot.com/blog/css-animation-for-beginners)

وبعض مقاطع الفيديو:  
[Learn CSS Animation in 9 Minutes](https://www.youtube.com/watch?v=z2LQYsZhsFw)  
[Net Ninja CSS Animation Tutorial Playlist](https://www.youtube.com/watch?v=jgw82b5Y2MU&list=PL4cUxeGkcC9iGYgmEd2dm3zAKzyCGDtM5)

اطّلع على بعض هذه الأدلة والدروس، ثم عُد إلى هذا الدليل.

## إنشاء رسوم متحركة قابلة لإعادة الاستخدام {#creating-reusable-animations}

كما هو الحال مع الـ package الخاص بالرسوم المتحركة، يمكنك إنشاء رسوم متحركة قابلة لإعادة الاستخدام ومشاركتها في أنحاء تطبيقك. مع ذلك الـ package كنت تستخدم الدالة `animation()` في ملف typescript مشترك. أما مع CSS الأصلية فالطريقة مشابهة، لكن التعريف يوجد في ملف CSS مشترك.

#### باستخدام الـ package الخاص بالرسوم المتحركة {#with-animations-package}

<docs-code header="animations.ts" path="adev/src/content/examples/animations/src/app/animations.1.ts" region="animation-example"/>

#### باستخدام CSS الأصلية {#with-native-css}

<docs-code header="animations.css" path="adev/src/content/examples/animations/src/app/animations.css" region="animation-shared"/>

ستؤدي إضافة صنف CSS `animated-class` إلى أي عنصر (element) إلى تشغيل الرسوم المتحركة على ذلك العنصر.

## تحريك انتقال {#animating-a-transition}

### تحريك الحالة والأنماط {#animating-state-and-styles}

سمح لك الـ package الخاص بالرسوم المتحركة بتعريف حالات (state) مختلفة باستخدام الدالة [`state()`](api/animations/state) داخل component. من أمثلتها حالة `open` أو `closed` التي يحتوي تعريفها على أنماط كل حالة. على سبيل المثال:

#### باستخدام الـ package الخاص بالرسوم المتحركة {#animating-state-and-styles-with-animations-package}

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="state1"/>

يمكن تحقيق السلوك نفسه بشكل أصلي باستخدام أصناف CSS (CSS class)، إما برسوم متحركة ذات إطارات رئيسية (keyframe) أو بأنماط الانتقال (transition).

#### باستخدام CSS الأصلية {#animating-state-and-styles-with-native-css}

<docs-code header="animations.css" path="adev/src/content/examples/animations/src/app/animations.css" region="animation-states"/>

تُفعَّل الحالة `open` أو `closed` بتبديل أصناف CSS (CSS class) على العنصر (element) في الـ component. يمكنك العثور على أمثلة لكيفية فعل ذلك في [دليل الـ templates](guide/templates/binding#css-class-and-style-property-bindings).

يمكنك الاطلاع على أمثلة مشابهة في دليل الـ templates حول [تحريك الأنماط مباشرةً](guide/templates/binding#css-style-properties).

### الانتقالات والتوقيت ومنحنيات التسارع {#transitions-timing-and-easing}

تتيح الدالة `animate()` في الـ package الخاص بالرسوم المتحركة تحديد التوقيت، مثل المدة والتأخير ومنحنى التسارع (easing). ويمكن تحقيق ذلك بشكل أصلي باستخدام CSS عبر عدة خصائص CSS (CSS property) أو خصائص مختصرة.

حدّد `animation-duration` و`animation-delay` و`animation-timing-function` للرسوم المتحركة ذات الإطارات الرئيسية في CSS، أو استخدم بدلًا منها الخاصية المختصرة `animation`.

<docs-code header="animations.css" path="adev/src/content/examples/animations/src/app/animations.css" region="animation-timing"/>

وبالمثل، يمكنك استخدام `transition-duration` و`transition-delay` و`transition-timing-function` والخاصية المختصرة `transition` للرسوم المتحركة التي لا تستخدم `@keyframes`.

<docs-code header="animations.css" path="adev/src/content/examples/animations/src/app/animations.css" region="transition-timing"/>

### تشغيل رسوم متحركة {#triggering-an-animation}

كان الـ package الخاص بالرسوم المتحركة يتطلب تحديد الـ triggers باستخدام الدالة `trigger()` وتضمين جميع حالاتك (state) داخلها. أما مع CSS الأصلية فهذا غير ضروري. يمكن تشغيل الرسوم المتحركة بتبديل أنماط CSS أو أصنافها (class). بمجرد وجود صنف CSS على عنصر (element) ما، تحدث الرسوم المتحركة. وتؤدي إزالة الصنف إلى إعادة العنصر إلى ما هو معرّف له من CSS. ينتج عن هذا شيفرة أقل بكثير لتنفيذ الرسوم المتحركة نفسها. إليك مثالًا:

#### باستخدام الـ package الخاص بالرسوم المتحركة {#triggering-an-animation-with-animations-package}

<docs-code-multifile>
    <docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/animations-package/open-close.ts" />
    <docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/animations-package/open-close.html" />
    <docs-code header="open-close.css" path="adev/src/content/examples/animations/src/app/animations-package/open-close.css"/>
</docs-code-multifile>

#### باستخدام CSS الأصلية {#triggering-an-animation-with-native-css}

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/open-close.ts">
    <docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/native-css/open-close.ts" />
    <docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/native-css/open-close.html" />
    <docs-code header="open-close.css" path="adev/src/content/examples/animations/src/app/native-css/open-close.css"/>
</docs-code-multifile>

## الانتقالات والـ triggers {#transition-and-triggers}

### الحالات المعرّفة مسبقًا والمطابقة بمحرف البدل {#predefined-state-and-wildcard-matching}

يتيح الـ package الخاص بالرسوم المتحركة مطابقة حالاتك (state) المعرّفة مع انتقال باستخدام السلاسل النصية (string). على سبيل المثال، يكون التحريك من open إلى closed هو `open => closed`. يمكنك استخدام محارف البدل (wildcards) لمطابقة أي حالة مع حالة مستهدفة، مثل `* => closed`، ويمكن استخدام الكلمة المفتاحية `void` لحالتي الدخول والخروج. على سبيل المثال: `* => void` عند مغادرة عنصر (element) للـ view، أو `void => *` عند دخول العنصر إلى الـ view.

لا حاجة إطلاقًا إلى أنماط مطابقة الحالات هذه عند التحريك باستخدام CSS مباشرةً. يمكنك التحكم في الانتقالات ورسوم `@keyframes` المتحركة المطبَّقة بناءً على الأصناف (class) التي تعيّنها و/أو الأنماط التي تحددها على العناصر. ويمكنك أيضًا إضافة `@starting-style` للتحكم في مظهر العنصر فور دخوله إلى الـ DOM.

### الحساب التلقائي للخصائص باستخدام محارف البدل {#automatic-property-calculation-with-wildcards}

يتيح الـ package الخاص بالرسوم المتحركة تحريك أشياء طالما كان تحريكها صعبًا، مثل تحريك ارتفاع محدد إلى `height: auto`. يمكنك الآن فعل ذلك بـ CSS خالصة أيضًا.

#### باستخدام الـ package الخاص بالرسوم المتحركة {#automatic-property-calculation-with-animations-package}

<docs-code-multifile>
    <docs-code header="auto-height.ts" path="adev/src/content/examples/animations/src/app/animations-package/auto-height.ts" />
    <docs-code header="auto-height.html" path="adev/src/content/examples/animations/src/app/animations-package/auto-height.html" />
    <docs-code header="auto-height.css" path="adev/src/content/examples/animations/src/app/animations-package/auto-height.css" />
</docs-code-multifile>

يمكنك استخدام CSS Grid للتحريك إلى ارتفاع تلقائي.

#### باستخدام CSS الأصلية {#automatic-property-calculation-with-native-css}

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/auto-height.ts">
    <docs-code header="auto-height.ts" path="adev/src/content/examples/animations/src/app/native-css/auto-height.ts" />
    <docs-code header="auto-height.html" path="adev/src/content/examples/animations/src/app/native-css/auto-height.html" />
    <docs-code header="auto-height.css" path="adev/src/content/examples/animations/src/app/native-css/auto-height.css"  />
</docs-code-multifile>

إذا لم يكن عليك القلق بشأن دعم جميع المتصفحات، فيمكنك أيضًا الاطلاع على `calc-size()`، وهي الحل الحقيقي لتحريك الارتفاع التلقائي. راجع [توثيق MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/calc-size) و(هذا الدرس)[https://frontendmasters.com/blog/one-of-the-boss-battles-of-css-is-almost-won-transitioning-to-auto/] لمزيد من المعلومات.

### تحريك الدخول إلى الـ view والخروج منه {#animate-entering-and-leaving-a-view}

وفّر الـ package الخاص بالرسوم المتحركة مطابقة الأنماط المذكورة سابقًا للدخول والخروج، وتضمّن أيضًا الاختصارين `:enter` و`:leave`.

#### باستخدام الـ package الخاص بالرسوم المتحركة {#enter-and-leave-with-animations-package}

<docs-code-multifile>
    <docs-code header="insert-remove.ts" path="adev/src/content/examples/animations/src/app/animations-package/insert-remove.ts" />
    <docs-code header="insert-remove.html" path="adev/src/content/examples/animations/src/app/animations-package/insert-remove.html" />
    <docs-code header="insert-remove.css" path="adev/src/content/examples/animations/src/app/animations-package/insert-remove.css" />
</docs-code-multifile>

#### باستخدام CSS الأصلية {#enter-with-native-css}

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/insert.ts">
    <docs-code header="insert.ts" path="adev/src/content/examples/animations/src/app/native-css/insert.ts" />
    <docs-code header="insert.html" path="adev/src/content/examples/animations/src/app/native-css/insert.html" />
    <docs-code header="insert.css" path="adev/src/content/examples/animations/src/app/native-css/insert.css"  />
</docs-code-multifile>

#### باستخدام CSS الأصلية {#leave-with-native-css}

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/remove.ts">
    <docs-code header="remove.ts" path="adev/src/content/examples/animations/src/app/native-css/remove.ts" />
    <docs-code header="remove.html" path="adev/src/content/examples/animations/src/app/native-css/remove.html" />
    <docs-code header="remove.css" path="adev/src/content/examples/animations/src/app/native-css/remove.css"  />
</docs-code-multifile>

لمزيد من المعلومات عن `animate.enter` و`animate.leave`، راجع [دليل رسوم الدخول والخروج المتحركة](guide/animations).

### تحريك الزيادة والنقصان {#animating-increment-and-decrement}

إلى جانب `:enter` و`:leave` المذكورين آنفًا، هناك أيضًا `:increment` و`:decrement`. يمكنك تحريك هاتين الحالتين كذلك بإضافة أصناف CSS (CSS class) وإزالتها. وخلافًا للأسماء المستعارة المدمجة في الـ package الخاص بالرسوم المتحركة، لا تُطبَّق الأصناف تلقائيًا عند ارتفاع القيم أو انخفاضها. يمكنك تطبيق الأصناف المناسبة برمجيًا. إليك مثالًا:

#### باستخدام الـ package الخاص بالرسوم المتحركة {#increment-and-decrement-with-animations-package}

<docs-code-multifile>
    <docs-code header="increment-decrement.ts" path="adev/src/content/examples/animations/src/app/animations-package/increment-decrement.ts" />
    <docs-code header="increment-decrement.html" path="adev/src/content/examples/animations/src/app/animations-package/increment-decrement.html" />
    <docs-code header="increment-decrement.css" path="adev/src/content/examples/animations/src/app/animations-package/increment-decrement.css" />
</docs-code-multifile>

#### باستخدام CSS الأصلية {#increment-and-decrement-with-native-css}

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/increment-decrement.ts">
    <docs-code header="increment-decrement.ts" path="adev/src/content/examples/animations/src/app/native-css/increment-decrement.ts" />
    <docs-code header="increment-decrement.html" path="adev/src/content/examples/animations/src/app/native-css/increment-decrement.html" />
    <docs-code header="increment-decrement.css" path="adev/src/content/examples/animations/src/app/native-css/increment-decrement.css" />
</docs-code-multifile>

### رسوم الأب / الابن المتحركة {#parent---child-animations}

خلافًا للـ package الخاص بالرسوم المتحركة، عند تحديد عدة رسوم متحركة داخل component معين، لا تكون لأي منها أولوية على غيرها ولا يمنع شيء أيًّا منها من الانطلاق. ويجب أن تتولى أي تسلسل للرسوم المتحركة بنفسك عبر تعريف رسوم CSS المتحركة، باستخدام تأخير الرسوم المتحركة / الانتقال، و/أو باستخدام `animationend` أو `transitionend` لمعالجة إضافة CSS التالية المطلوب تحريكها.

لا تنطلق رسوم الأبناء (child) المتحركة إلا داخل الـ template الخاص بالـ component نفسه. في الـ package `@angular/animations`، كان بإمكان رسوم الأب (parent) المتحركة الاستعلام عن الرسوم المتحركة في الـ components الأبناء المتداخلة (nested) وتشغيلها باستخدام `query()` و`animateChild()`. أما مع `animate.leave` ورسوم CSS المتحركة الأصلية، فلن تنطلق الرسوم المتحركة المعرّفة داخل الـ templates الخاصة بالـ components الأبناء المتداخلة عندما يزيل component أب عنصرًا (element) أو view. ولن تُنفَّذ إلا الرسوم المتحركة المتداخلة داخل الـ template الخاص بالـ component نفسه في Angular. راجع [دليل رسوم الدخول والخروج المتحركة](guide/animations#element-removal-order) لمزيد من المعلومات حول ذلك.

### تعطيل رسم متحرك أو جميع الرسوم المتحركة {#disabling-an-animation-or-all-animations}

مع رسوم CSS المتحركة الأصلية، إذا أردت تعطيل الرسوم المتحركة التي حددتها، فلديك عدة خيارات.

1. أنشئ صنف CSS (CSS class) مخصصًا يفرض قيمة `none` على الرسوم المتحركة والانتقال.

```css
.no-animation {
  animation: none !important;
  transition: none !important;
}
```

يؤدي تطبيق هذا الصنف على عنصر (element) إلى منع انطلاق أي رسم متحرك عليه. ويمكنك بدلًا من ذلك تطبيقه على نطاق الـ DOM بأكمله أو على جزء منه لفرض هذا السلوك. لكن هذا يمنع انطلاق أحداث (event) الرسوم المتحركة. فإذا كنت تنتظر أحداث الرسوم المتحركة لإزالة عنصر، فلن ينجح هذا الحل. والحل البديل هو ضبط المدد على 1 ميلي ثانية.

2. استخدم استعلام الوسائط [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) لضمان عدم تشغيل أي رسوم متحركة للمستخدمين الذين يفضلون تقليلها.

3. امنع إضافة أصناف الرسوم المتحركة برمجيًا

### الـ callbacks الخاصة بالرسوم المتحركة {#animation-callbacks}

وفّر الـ package الخاص بالرسوم المتحركة callbacks تستخدمها عندما تريد تنفيذ شيء ما بعد انتهاء الرسوم المتحركة. ولرسوم CSS المتحركة الأصلية هذه الـ callbacks أيضًا.

[`OnAnimationStart`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animationstart_event)  
[`OnAnimationEnd`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animationend_event)  
[`OnAnimationIteration`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animationiteration_event)  
[`OnAnimationCancel`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animationcancel_event)

[`OnTransitionStart`](https://developer.mozilla.org/en-US/docs/Web/API/Element/transitionstart_event)  
[`OnTransitionRun`](https://developer.mozilla.org/en-US/docs/Web/API/Element/transitionrun_event)  
[`OnTransitionEnd`](https://developer.mozilla.org/en-US/docs/Web/API/Element/transitionend_event)  
[`OnTransitionCancel`](https://developer.mozilla.org/en-US/docs/Web/API/Element/transitioncancel_event)

يتضمن Web Animations API كثيرًا من الوظائف الإضافية. [ألقِ نظرة على التوثيق](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) للاطلاع على جميع الـ APIs المتاحة للرسوم المتحركة.

NOTE: انتبه إلى مشكلات انتشار الأحداث (event bubbling) مع هذه الـ callbacks. إذا كنت تحرّك الأبناء (child) والآباء (parent) معًا، فإن الأحداث تنتشر صعودًا من الأبناء إلى الآباء. فكّر في إيقاف الانتشار، أو افحص مزيدًا من تفاصيل الحدث لتحديد ما إذا كنت تستجيب للعنصر (element) المستهدف المطلوب وليس لحدث منتشر من عقدة (node) ابن. يمكنك فحص الخاصية `animationname` أو الخصائص (property) الجاري انتقالها للتأكد من أنك تتعامل مع العقد الصحيحة.

## التسلسلات المعقدة {#complex-sequences}

يتضمن الـ package الخاص بالرسوم المتحركة وظائف مدمجة لإنشاء تسلسلات معقدة. ويمكن تحقيق هذه التسلسلات كلها دون الـ package الخاص بالرسوم المتحركة.

### استهداف عناصر محددة {#targeting-specific-elements}

في الـ package الخاص بالرسوم المتحركة، كان بإمكانك استهداف عناصر (element) محددة باستخدام الدالة `query()` للعثور على عناصر معينة حسب اسم صنف CSS (CSS class)، على غرار [`document.querySelector()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/querySelector). وهذا غير ضروري في عالم رسوم CSS المتحركة الأصلية. بدلًا من ذلك، يمكنك استخدام الـ CSS selectors لاستهداف الأصناف الفرعية وتطبيق أي `transform` أو `animation` تريده.

لتبديل أصناف العقد (node) الأبناء (child) داخل template، يمكنك استخدام الـ class bindings والـ style bindings لإضافة الرسوم المتحركة في النقاط المناسبة.

### Stagger()

سمحت لك الدالة `stagger()` بتأخير تحريك كل عنصر في قائمة من العناصر بمدة محددة لإنشاء تأثير متتالٍ. يمكنك محاكاة هذا السلوك بـ CSS الأصلية باستخدام `animation-delay` أو `transition-delay`. إليك مثالًا على ما قد تبدو عليه شيفرة CSS تلك.

#### باستخدام الـ package الخاص بالرسوم المتحركة {#stagger-with-animations-package}

<docs-code-multifile>
    <docs-code header="stagger.ts" path="adev/src/content/examples/animations/src/app/animations-package/stagger.ts" />
    <docs-code header="stagger.html" path="adev/src/content/examples/animations/src/app/animations-package/stagger.html" />
    <docs-code header="stagger.css" path="adev/src/content/examples/animations/src/app/animations-package/stagger.css" />
</docs-code-multifile>

#### باستخدام CSS الأصلية {#stagger-with-native-css}

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/stagger.ts">
    <docs-code header="stagger.ts" path="adev/src/content/examples/animations/src/app/native-css/stagger.ts" />
    <docs-code header="stagger.html" path="adev/src/content/examples/animations/src/app/native-css/stagger.html" />
    <docs-code header="stagger.css" path="adev/src/content/examples/animations/src/app/native-css/stagger.css" />
</docs-code-multifile>

### الرسوم المتحركة المتوازية {#parallel-animations}

يتضمن الـ package الخاص بالرسوم المتحركة الدالة `group()` لتشغيل عدة رسوم متحركة في الوقت نفسه. أما في CSS فلديك تحكم كامل في توقيت الرسوم المتحركة. وإذا عرّفت عدة رسوم متحركة، يمكنك تطبيقها كلها دفعة واحدة.

```css
.target-element {
  animation:
    rotate 3s,
    fade-in 2s;
}
```

في هذا المثال، ينطلق الرسمان المتحركان `rotate` و`fade-in` في الوقت نفسه.

### تحريك عناصر قائمة يُعاد ترتيبها {#animating-the-items-of-a-reordering-list}

تعمل إعادة ترتيب العناصر في قائمة دون إعداد إضافي باستخدام التقنيات الموصوفة سابقًا. لا حاجة إلى أي عمل خاص. تُزال العناصر في حلقة `@for` وتُعاد إضافتها بشكل صحيح، مما يشغّل الرسوم المتحركة التي تستخدم `@starting-styles` لرسوم الدخول. ويمكنك بدلًا من ذلك استخدام `animate.enter` للحصول على السلوك نفسه. استخدم `animate.leave` لتحريك العناصر عند إزالتها، كما هو موضح في المثال أعلاه.

#### باستخدام الـ package الخاص بالرسوم المتحركة {#reordering-list-with-animations-package}

<docs-code-multifile>
    <docs-code header="reorder.ts" path="adev/src/content/examples/animations/src/app/animations-package/reorder.ts" />
    <docs-code header="reorder.html" path="adev/src/content/examples/animations/src/app/animations-package/reorder.html" />
    <docs-code header="reorder.css" path="adev/src/content/examples/animations/src/app/animations-package/reorder.css" />
</docs-code-multifile>

#### باستخدام CSS الأصلية {#reordering-list-with-native-css}

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/reorder.ts">
    <docs-code header="reorder.ts" path="adev/src/content/examples/animations/src/app/native-css/reorder.ts" />
    <docs-code header="reorder.html" path="adev/src/content/examples/animations/src/app/native-css/reorder.html" />
    <docs-code header="reorder.css" path="adev/src/content/examples/animations/src/app/native-css/reorder.css" />
</docs-code-multifile>

## الـ migration لاستخدامات AnimationPlayer {#migrating-usages-of-animationplayer}

يتيح الصنف `AnimationPlayer` الوصول إلى رسم متحرك للقيام بأمور أكثر تقدمًا مثل الإيقاف المؤقت والتشغيل وإعادة التشغيل وإنهاء الرسم المتحرك عبر الشيفرة. ويمكن معالجة كل هذه الأمور بشكل أصلي أيضًا.

يمكنك جلب الرسوم المتحركة من عنصر (element) مباشرةً باستخدام [`Element.getAnimations()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/getAnimations). تُرجع هذه الدالة مصفوفة (array) تضم كل كائنات [`Animation`](https://developer.mozilla.org/en-US/docs/Web/API/Animation) على ذلك العنصر. ويمكنك استخدام الـ `Animation` API للقيام بأكثر بكثير مما كان متاحًا مع `AnimationPlayer` من الـ package الخاص بالرسوم المتحركة. فمن هنا يمكنك استدعاء `cancel()` و`play()` و`pause()` و`reverse()` وغيرها الكثير. ينبغي أن يوفّر لك هذا الـ API الأصلي كل ما تحتاجه للتحكم في رسومك المتحركة.

## انتقالات الـ routes {#route-transitions}

يمكنك استخدام الـ view transitions للتحريك بين الـ routes. راجع [دليل رسوم انتقال الـ route المتحركة](guide/routing/route-transition-animations) للبدء.
