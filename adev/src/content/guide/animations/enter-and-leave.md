# تحريك تطبيقاتك باستخدام `animate.enter` و`animate.leave`

يمكن للرسوم المتحركة المصمَّمة جيدًا أن تجعل تطبيقك أكثر بديهية وجاذبية، لكنها ليست تجميلية فحسب.
ويمكنها تحسين تطبيقك وتجربة المستخدم بطرق عدة:

- دون رسوم متحركة، قد تبدو انتقالات صفحات الويب مفاجئة ومزعجة
- تحسّن الحركة تجربة المستخدم كثيرًا، لذا تمنح الرسوم المتحركة المستخدمين فرصة ملاحظة استجابة (response) التطبيق لأفعالهم
- يمكن للرسوم المتحركة الجيدة توجيه انتباه المستخدم بسلاسة طوال سير العمل

يوفّر Angular الميزتين `animate.enter` و`animate.leave` لتحريك عناصر (element) تطبيقك. تطبّق هاتان الميزتان أصناف CSS (CSS class) الخاصة بالدخول والخروج في الأوقات المناسبة، أو تستدعيان دوال (function) لتطبيق رسوم متحركة من مكتبات خارجية. لا تُعدّ `animate.enter` و`animate.leave` من الـ directives. إنهما API خاص يدعمه مصرِّف Angular (compiler) مباشرةً. ويمكن استخدامهما على العناصر مباشرةً وأيضًا بوصفهما host binding.

## `animate.enter`

يمكنك استخدام `animate.enter` لتحريك العناصر (element) أثناء _دخولها_ إلى الـ DOM. ويمكنك تعريف رسوم الدخول المتحركة باستخدام أصناف CSS (CSS class) إما بانتقالات (transitions) أو برسوم متحركة ذات إطارات رئيسية (keyframe).

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/enter.ts">
    <docs-code header="enter.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter.ts" />
    <docs-code header="enter.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter.html" />
    <docs-code header="enter.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter.css"/>
</docs-code-multifile>

عند اكتمال الرسوم المتحركة، يزيل Angular من الـ DOM الصنف أو الأصناف التي حددتها في `animate.enter`. ولا توجد أصناف الرسوم المتحركة إلا أثناء نشاطها.

NOTE: عند استخدام عدة رسوم متحركة ذات إطارات رئيسية أو عدة خصائص (property) انتقال على عنصر، لا يزيل Angular جميع الأصناف إلا _بعد_ اكتمال أطول رسم متحرك.

يمكنك استخدام `animate.enter` مع أي ميزات أخرى في Angular، مثل الـ control flow أو التعابير (expression) الديناميكية. تقبل `animate.enter` إما سلسلة نصية (string) واحدة للأصناف (تُفصل الأصناف المتعددة فيها بمسافات)، أو مصفوفة (array) من سلاسل أسماء الأصناف.

ملاحظة سريعة حول استخدام انتقالات CSS: إذا اخترت استخدام الانتقالات بدلًا من رسوم الإطارات الرئيسية، فإن الأصناف المضافة إلى العنصر باستخدام `animate.enter` تمثل الحالة (state) التي سيتحرك الانتقال _إليها_. أما CSS الأساسية للعنصر فهي ما سيبدو عليه العنصر عندما لا تعمل أي رسوم متحركة، وغالبًا ما تشبه الحالة النهائية لانتقال CSS. لذا ستظل بحاجة إلى إقرانها بـ `@starting-style` ليكون لانتقالك حالة _بداية_ مناسبة كي يعمل.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/enter-binding.ts">
    <docs-code header="enter-binding.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter-binding.ts" />
    <docs-code header="enter-binding.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter-binding.html" />
    <docs-code header="enter-binding.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter-binding.css"/>
</docs-code-multifile>

## `animate.leave`

يمكنك استخدام `animate.leave` لتحريك العناصر (element) أثناء _مغادرتها_ الـ DOM. ويمكنك تعريف رسوم الخروج المتحركة باستخدام أصناف CSS (CSS class) إما بتحويلات (transforms) أو برسوم متحركة ذات إطارات رئيسية.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/leave.ts">
    <docs-code header="leave.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave.ts" />
    <docs-code header="leave.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave.html" />
    <docs-code header="leave.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave.css"/>
</docs-code-multifile>

عند اكتمال الرسوم المتحركة، يزيل Angular تلقائيًا العنصر المتحرك من الـ DOM.

NOTE: عند استخدام عدة رسوم متحركة ذات إطارات رئيسية أو عدة خصائص (property) انتقال على عنصر، ينتظر Angular ولا يزيل العنصر إلا _بعد_ اكتمال أطول تلك الرسوم المتحركة.

يمكن أيضًا استخدام `animate.leave` مع الـ signals والـ bindings الأخرى. ويمكنك استخدام `animate.leave` مع صنف واحد أو عدة أصناف. حددها إما كسلسلة نصية (string) بسيطة بمسافات أو كمصفوفة (array) من السلاسل النصية.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-binding.ts">
    <docs-code header="leave-binding.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-binding.ts" />
    <docs-code header="leave-binding.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-binding.html" />
    <docs-code header="leave-binding.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-binding.css"/>
</docs-code-multifile>

### ترتيب إزالة العناصر {#element-removal-order}

هناك بعض التفاصيل الدقيقة في كيفية تشغيل رسوم `animate.leave` المتحركة ومتى تحدث. تعمل `animate.leave` إذا وُضعت على العنصر (element) الجاري إزالته، وإذا وُضعت `animate.leave` على عنصر _سليل_ للعنصر الجاري إزالته _داخل الـ template الخاص بالـ component نفسه_، فإن رسوم `animate.leave` المتحركة لتلك العناصر الأبناء (child) تحدث _قبل_ إزالة العقدة (node) الأب (parent) من الـ DOM. يضمن ذلك أنه يمكنك تحريك العناصر الأبناء للخروج بثقة دون أن تختفي العقدة الأب قبل أوانها.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-parent.ts">
    <docs-code header="leave-parent.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-parent.ts" />
    <docs-code header="leave-parent.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-parent.html" />
    <docs-code header="leave-parent.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-parent.css"/>
</docs-code-multifile>

IMPORTANT: لا تنطلق رسوم الأبناء المتحركة إلا للعناصر الموجودة داخل الـ template الخاص بالـ component نفسه. فإذا كان العنصر الجاري إزالته يحتوي على components أبناء، فإن أي رسوم `animate.leave` متحركة معرّفة داخل الـ templates الخاصة بتلك الـ components الأبناء **لن** تعمل قبل إزالة الأب. ولتحريك component ابن عند إزالته، طبّق `animate.leave` على الـ host element الخاص بالـ component الابن داخل الـ template الخاص بالأب مباشرةً بدلًا من ذلك، أو تولَّ برمجيًا تشغيل الرسم المتحرك في الـ component الابن وتأخير إزالة الأب حتى يكتمل ذلك الرسم.

## الـ event bindings والدوال والمكتبات الخارجية {#event-bindings-functions-and-third-party-libraries}

تدعم كل من `animate.enter` و`animate.leave` الصياغة (syntax) الخاصة بالـ event binding التي تسمح باستدعاء الدوال (function). يمكنك استخدام هذه الصياغة لاستدعاء دالة في شيفرة الـ component أو الاستفادة من مكتبات رسوم متحركة خارجية، مثل [GSAP](https://gsap.com/) أو [anime.js](https://animejs.com/) أو أي مكتبة رسوم متحركة أخرى بلغة JavaScript.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-event.ts">
    <docs-code header="leave-event.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-event.ts" />
    <docs-code header="leave-event.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-event.html" />
    <docs-code header="leave-event.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-event.css"/>
</docs-code-multifile>

نوع (type) الكائن `$event` هو `AnimationCallbackEvent`. ويتضمن العنصر (element) بوصفه `target`، ويوفر الدالة `animationComplete()` لإشعار إطار العمل (framework) عند انتهاء الرسوم المتحركة.

IMPORTANT: **يجب** عليك استدعاء الدالة `animationComplete()` عند استخدام `animate.leave` كي يزيل Angular العنصر.

إذا لم تستدعِ `animationComplete()` عند استخدام `animate.leave`، فإن Angular يستدعي الدالة تلقائيًا بعد تأخير قدره أربع ثوانٍ. يمكنك ضبط مدة التأخير بتوفير الـ token `MAX_ANIMATION_TIMEOUT` بالميلي ثانية.

```typescript
  { provide: MAX_ANIMATION_TIMEOUT, useValue: 6000 }
```

## التوافق مع رسوم Angular المتحركة القديمة {#compatibility-with-legacy-angular-animations}

لا يمكنك استخدام الرسوم المتحركة القديمة مع `animate.enter` و`animate.leave` داخل الـ component نفسه. فسيؤدي ذلك إلى بقاء أصناف (class) الدخول على العنصر (element) أو عدم إزالة العقد (node) المغادرة. وفيما عدا ذلك، لا بأس باستخدام الرسوم المتحركة القديمة ورسوم `animate.enter` و`animate.leave` الجديدة داخل _التطبيق_ نفسه. التحفظ الوحيد هو الـ content projection. فإذا أسقطت محتوى من component يستخدم الرسوم المتحركة القديمة إلى component آخر يستخدم `animate.enter` أو `animate.leave`، أو العكس، فسينتج السلوك نفسه كما لو استُخدما معًا في الـ component نفسه. وهذا غير مدعوم.

## الاختبار {#testing}

يوفر TestBed دعمًا مدمجًا لتفعيل الرسوم المتحركة أو تعطيلها في بيئة الاختبار. تتطلب رسوم CSS المتحركة متصفحًا لتعمل، وكثير من الـ APIs غير متاحة في بيئة الاختبار. وافتراضيًا، يعطّل TestBed الرسوم المتحركة نيابةً عنك في بيئات الاختبار.

إذا أردت اختبار أن الرسوم المتحركة تتحرك فعلًا في اختبار داخل المتصفح، مثل اختبار شامل (end-to-end test)، يمكنك ضبط TestBed لتفعيل الرسوم المتحركة بتحديد `animationsEnabled: true` في إعدادات الاختبار.

```typescript
TestBed.configureTestingModule({animationsEnabled: true});
```

سيضبط هذا الرسوم المتحركة في بيئة الاختبار لتتصرف بشكل طبيعي.

NOTE: لا تُصدر بعض بيئات الاختبار أحداث (event) الرسوم المتحركة مثل `animationstart` و`animationend` وما يقابلها من أحداث الانتقال.

## المزيد عن رسوم Angular المتحركة {#more-on-angular-animations}

قد يهمك أيضًا ما يلي:

<docs-pill-row>
  <docs-pill href="guide/animations/css" title="الرسوم المتحركة المعقدة باستخدام CSS"/>
  <docs-pill href="guide/routing/route-transition-animations" title="رسوم انتقال الـ route المتحركة"/>
</docs-pill-row>
