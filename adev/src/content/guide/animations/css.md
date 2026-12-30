# تحريك تطبيقك باستخدام CSS

توفّر CSS مجموعة قوية من الأدوات لإنشاء رسوم متحركة جميلة وجذابة داخل تطبيقك.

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

يمكنك إنشاء رسوم متحركة قابلة لإعادة الاستخدام ومشاركتها في أنحاء تطبيقك باستخدام `@keyframes`. عرّف رسوم الإطارات الرئيسية (keyframe) المتحركة في ملف CSS مشترك، وستتمكن من إعادة استخدامها أينما تريد داخل تطبيقك.

<docs-code header="animations.css" path="adev/src/content/examples/animations/src/app/animations.css" region="animation-shared"/>

ستؤدي إضافة الصنف `animated-class` إلى أي عنصر (element) إلى تشغيل الرسوم المتحركة على ذلك العنصر.

## تحريك انتقال {#animating-a-transition}

### تحريك الحالة والأنماط {#animating-state-and-styles}

قد ترغب في التحريك بين حالتين (state) مختلفتين، مثلًا عند فتح عنصر (element) أو إغلاقه. يمكنك تحقيق ذلك باستخدام أصناف CSS (CSS class)، إما برسوم متحركة ذات إطارات رئيسية أو بأنماط الانتقال (transition).

<docs-code header="animations.css" path="adev/src/content/examples/animations/src/app/animations.css" region="animation-states"/>

تُشغَّل الحالة `open` أو `closed` بتبديل أصناف CSS على العنصر في الـ component. يمكنك العثور على أمثلة لكيفية فعل ذلك في [دليل الـ templates](guide/templates/binding#css-class-and-style-property-bindings).

يمكنك الاطلاع على أمثلة مشابهة في دليل الـ templates حول [تحريك الأنماط مباشرة](guide/templates/binding#css-style-properties).

### الانتقالات والتوقيت ومنحنيات التسارع {#transitions-timing-and-easing}

كثيرًا ما يتطلب التحريك ضبط التوقيت والتأخير وسلوك منحنيات التسارع (easing). ويمكن تحقيق ذلك باستخدام عدة خصائص (property) CSS أو خصائص مختصرة.

حدّد `animation-duration` و`animation-delay` و`animation-timing-function` للرسوم المتحركة ذات الإطارات الرئيسية في CSS، أو استخدم بدلًا منها الخاصية المختصرة `animation`.

<docs-code header="animations.css" path="adev/src/content/examples/animations/src/app/animations.css" region="animation-timing"/>

وبالمثل، يمكنك استخدام `transition-duration` و`transition-delay` و`transition-timing-function` والخاصية المختصرة `transition` للرسوم المتحركة التي لا تستخدم `@keyframes`.

<docs-code header="animations.css" path="adev/src/content/examples/animations/src/app/animations.css" region="transition-timing"/>

### تشغيل رسوم متحركة {#triggering-an-animation}

يمكن تشغيل الرسوم المتحركة بتبديل أنماط CSS أو أصنافها (class). بمجرد وجود صنف CSS على عنصر (element) ما، تحدث الرسوم المتحركة. وتؤدي إزالة الصنف إلى إعادة العنصر إلى ما هو معرّف له من CSS. إليك مثالًا:

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/open-close.ts">
    <docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/native-css/open-close.ts" />
    <docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/native-css/open-close.html" />
    <docs-code header="open-close.css" path="adev/src/content/examples/animations/src/app/native-css/open-close.css"/>
</docs-code-multifile>

## الانتقالات والـ triggers {#transition-and-triggers}

### تحريك الارتفاع التلقائي {#animating-auto-height}

يمكنك استخدام CSS Grid للتحريك إلى ارتفاع تلقائي.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/auto-height.ts">
    <docs-code header="auto-height.ts" path="adev/src/content/examples/animations/src/app/native-css/auto-height.ts" />
    <docs-code header="auto-height.html" path="adev/src/content/examples/animations/src/app/native-css/auto-height.html" />
    <docs-code header="auto-height.css" path="adev/src/content/examples/animations/src/app/native-css/auto-height.css"  />
</docs-code-multifile>

إذا لم يكن عليك القلق بشأن دعم جميع المتصفحات، فيمكنك أيضًا الاطلاع على `calc-size()`، وهي الحل الحقيقي لتحريك الارتفاع التلقائي. راجع [توثيق MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/calc-size) و[هذا الدرس](https://frontendmasters.com/blog/one-of-the-boss-battles-of-css-is-almost-won-transitioning-to-auto/) لمزيد من المعلومات.

### تحريك الدخول إلى الـ view والخروج منه {#animate-entering-and-leaving-a-view}

يمكنك إنشاء رسوم متحركة عند دخول عنصر (element) إلى الـ view أو مغادرته. لنبدأ بالنظر في كيفية تحريك عنصر يدخل إلى الـ view. سنفعل ذلك باستخدام `animate.enter`، التي تطبّق أصناف (class) الرسوم المتحركة عند دخول العنصر إلى الـ view.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/insert.ts">
    <docs-code header="insert.ts" path="adev/src/content/examples/animations/src/app/native-css/insert.ts" />
    <docs-code header="insert.html" path="adev/src/content/examples/animations/src/app/native-css/insert.html" />
    <docs-code header="insert.css" path="adev/src/content/examples/animations/src/app/native-css/insert.css"  />
</docs-code-multifile>

تحريك عنصر عند مغادرته الـ view مشابه لتحريكه عند دخوله إلى الـ view. استخدم `animate.leave` لتحديد أصناف CSS المطلوب تطبيقها عندما يغادر العنصر الـ view.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/remove.ts">
    <docs-code header="remove.ts" path="adev/src/content/examples/animations/src/app/native-css/remove.ts" />
    <docs-code header="remove.html" path="adev/src/content/examples/animations/src/app/native-css/remove.html" />
    <docs-code header="remove.css" path="adev/src/content/examples/animations/src/app/native-css/remove.css"  />
</docs-code-multifile>

NOTE: لا تنطلق رسوم `animate.leave` المتحركة للأبناء (child) إلا داخل الـ template الخاص بالـ component نفسه. ولن تنطلق رسوم `animate.leave` المتحركة في الـ components المتداخلة (nested) عند إزالة عنصر أب (parent).

لمزيد من المعلومات عن `animate.enter` و`animate.leave`، راجع [دليل رسوم الدخول والخروج المتحركة](guide/animations).

### تحريك الزيادة والنقصان {#animating-increment-and-decrement}

التحريك عند الزيادة والنقصان نمط شائع في التطبيقات. إليك مثالًا على كيفية تحقيق هذا السلوك.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/increment-decrement.ts">
    <docs-code header="increment-decrement.ts" path="adev/src/content/examples/animations/src/app/native-css/increment-decrement.ts" />
    <docs-code header="increment-decrement.html" path="adev/src/content/examples/animations/src/app/native-css/increment-decrement.html" />
    <docs-code header="increment-decrement.css" path="adev/src/content/examples/animations/src/app/native-css/increment-decrement.css" />
</docs-code-multifile>

### تعطيل رسم متحرك أو جميع الرسوم المتحركة {#disabling-an-animation-or-all-animations}

إذا أردت تعطيل الرسوم المتحركة التي حددتها، فلديك عدة خيارات.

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

إذا كانت لديك إجراءات تريد تنفيذها عند نقاط معينة أثناء الرسوم المتحركة، فهناك عدد من الأحداث (event) المتاحة التي يمكنك الاستماع إليها. إليك بعضها.

[`OnAnimationStart`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animationstart_event)  
[`OnAnimationEnd`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animationend_event)  
[`OnAnimationIteration`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animationiteration_event)  
[`OnAnimationCancel`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animationcancel_event)

[`OnTransitionStart`](https://developer.mozilla.org/en-US/docs/Web/API/Element/transitionstart_event)  
[`OnTransitionRun`](https://developer.mozilla.org/en-US/docs/Web/API/Element/transitionrun_event)  
[`OnTransitionEnd`](https://developer.mozilla.org/en-US/docs/Web/API/Element/transitionend_event)  
[`OnTransitionCancel`](https://developer.mozilla.org/en-US/docs/Web/API/Element/transitioncancel_event)

تتضمن Web Animations API كثيرًا من الوظائف الإضافية. [ألقِ نظرة على التوثيق](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) للاطلاع على جميع الـ APIs المتاحة للرسوم المتحركة.

NOTE: انتبه إلى مشكلات انتشار الأحداث (bubbling) مع هذه الـ callbacks. إذا كنت تحرّك الأبناء (child) والآباء (parent) معًا، فإن الأحداث تنتشر صعودًا من الأبناء إلى الآباء. فكّر في إيقاف الانتشار، أو افحص مزيدًا من تفاصيل الحدث لتحديد ما إذا كنت تستجيب للعنصر المستهدف المطلوب وليس لحدث منتشر من عقدة (node) ابن. يمكنك فحص الخاصية `animationname` أو الخصائص (property) الجاري انتقالها للتأكد من أنك تتعامل مع العقد الصحيحة.

## التسلسلات المعقدة {#complex-sequences}

غالبًا ما تكون الرسوم المتحركة أكثر تعقيدًا من مجرد ظهور أو اختفاء تدريجي بسيط. وقد تكون لديك تسلسلات معقدة كثيرة من الرسوم المتحركة تريد تشغيلها. لنلقِ نظرة على بعض هذه السيناريوهات الممكنة.

### التحريك المتتالي لعناصر قائمة {#staggering-animations-in-a-list}

من التأثيرات الشائعة جعل الرسوم المتحركة لعناصر القائمة متتالية (stagger) لإنشاء تأثير تتابعي. ويمكن تحقيق ذلك باستخدام `animation-delay` أو `transition-delay`. إليك مثالًا على ما قد تبدو عليه شيفرة CSS تلك.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/stagger.ts">
    <docs-code header="stagger.ts" path="adev/src/content/examples/animations/src/app/native-css/stagger.ts" />
    <docs-code header="stagger.html" path="adev/src/content/examples/animations/src/app/native-css/stagger.html" />
    <docs-code header="stagger.css" path="adev/src/content/examples/animations/src/app/native-css/stagger.css" />
</docs-code-multifile>

### الرسوم المتحركة المتوازية {#parallel-animations}

يمكنك تطبيق عدة رسوم متحركة على عنصر (element) دفعة واحدة باستخدام الخاصية `animation` المختصرة. ويمكن أن يكون لكل منها مدته وتأخيره الخاصان. يتيح لك ذلك تركيب الرسوم المتحركة معًا وإنشاء تأثيرات معقدة.

```css
.target-element {
  animation:
    rotate 3s,
    fade-in 2s;
}
```

في هذا المثال، ينطلق الرسمان المتحركان `rotate` و`fade-in` في الوقت نفسه، لكن بمدتين مختلفتين.

### تحريك عناصر قائمة يُعاد ترتيبها {#animating-the-items-of-a-reordering-list}

تُزال العناصر في حلقة `@for` وتُعاد إضافتها، مما يشغّل الرسوم المتحركة التي تستخدم `@starting-styles` لرسوم الدخول. ويمكنك بدلًا من ذلك استخدام `animate.enter` للحصول على السلوك نفسه. استخدم `animate.leave` لتحريك العناصر (element) عند إزالتها، كما هو موضح في المثال أدناه.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/native-css/reorder.ts">
    <docs-code header="reorder.ts" path="adev/src/content/examples/animations/src/app/native-css/reorder.ts" />
    <docs-code header="reorder.html" path="adev/src/content/examples/animations/src/app/native-css/reorder.html" />
    <docs-code header="reorder.css" path="adev/src/content/examples/animations/src/app/native-css/reorder.css" />
</docs-code-multifile>

## التحكم البرمجي في الرسوم المتحركة {#programmatic-control-of-animations}

يمكنك جلب الرسوم المتحركة من عنصر (element) مباشرةً باستخدام [`Element.getAnimations()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/getAnimations). تُرجع هذه الدالة مصفوفة (array) تضم كل كائنات [`Animation`](https://developer.mozilla.org/en-US/docs/Web/API/Animation) على ذلك العنصر. ويمكنك استخدام الـ API الخاص بـ `Animation` للقيام بأكثر بكثير مما كان متاحًا مع `AnimationPlayer` من الـ package الخاص بالرسوم المتحركة. فمن هنا يمكنك استدعاء `cancel()` و`play()` و`pause()` و`reverse()` وغيرها الكثير. ينبغي أن يوفر لك هذا الـ API الأصلي كل ما تحتاجه للتحكم في رسومك المتحركة.

## المزيد عن رسوم Angular المتحركة {#more-on-angular-animations}

قد يهمك أيضًا ما يلي:

<docs-pill-row>
  <docs-pill href="guide/animations" title="رسوم الدخول والخروج المتحركة"/>
  <docs-pill href="guide/routing/route-transition-animations" title="رسوم انتقال الـ routes المتحركة"/>
</docs-pill-row>
