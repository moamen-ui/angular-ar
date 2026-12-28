# تحريك تطبيقاتك باستخدام `animate.enter` و`animate.leave`

يمكن للرسوم المتحركة المصمَّمة جيدًا أن تجعل تطبيقك أكثر بديهية وجاذبية، لكنها ليست تجميلية فحسب.
ويمكنها تحسين تطبيقك وتجربة المستخدم بطرق عدة:

- دون رسوم متحركة، قد تبدو انتقالات صفحات الويب مفاجئة ومزعجة
- تحسّن الحركة تجربة المستخدم كثيرًا، لذا تمنح الرسوم المتحركة المستخدمين فرصة ملاحظة استجابة التطبيق لأفعالهم
- يمكن للرسوم المتحركة الجيدة توجيه انتباه المستخدم بسلاسة طوال سير العمل

يوفّر Angular الميزتين `animate.enter` و`animate.leave` لتحريك عناصر تطبيقك. تطبّق هاتان الميزتان أصناف CSS الخاصة بالدخول والخروج في الأوقات المناسبة، أو تستدعيان دوال لتطبيق رسوم متحركة من مكتبات خارجية. ليست `animate.enter` و`animate.leave` موجّهات (directives). إنهما واجهة برمجية خاصة يدعمها مصرِّف Angular (compiler) مباشرةً. ويمكن استخدامهما على العناصر مباشرةً وأيضًا بوصفهما ربطًا على العنصر المضيف (host binding).

## `animate.enter`

يمكنك استخدام `animate.enter` لتحريك العناصر أثناء _دخولها_ إلى DOM. ويمكنك تعريف رسوم الدخول المتحركة باستخدام أصناف CSS إما بانتقالات (transitions) أو برسوم متحركة ذات إطارات رئيسية (keyframe).

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/enter.ts">
    <docs-code header="enter.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter.ts" />
    <docs-code header="enter.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter.html" />
    <docs-code header="enter.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter.css"/>
</docs-code-multifile>

عند اكتمال الرسوم المتحركة، يزيل Angular من DOM الصنف أو الأصناف التي حددتها في `animate.enter`. ولا توجد أصناف الرسوم المتحركة إلا أثناء نشاطها.

NOTE: عند استخدام عدة رسوم متحركة ذات إطارات رئيسية أو عدة خصائص انتقال على عنصر، لا يزيل Angular جميع الأصناف إلا _بعد_ اكتمال أطول رسم متحرك.

يمكنك استخدام `animate.enter` مع أي ميزات أخرى في Angular، مثل التحكم في التدفق أو التعابير الديناميكية. تقبل `animate.enter` إما سلسلة نصية واحدة للأصناف (تُفصل الأصناف المتعددة فيها بمسافات)، أو مصفوفة من سلاسل أسماء الأصناف.

ملاحظة سريعة حول استخدام انتقالات CSS: إذا اخترت استخدام الانتقالات بدلًا من رسوم الإطارات الرئيسية، فإن الأصناف المضافة إلى العنصر باستخدام `animate.enter` تمثل الحالة التي سيتحرك الانتقال _إليها_. أما CSS الأساسية للعنصر فهي ما سيبدو عليه العنصر عندما لا تعمل أي رسوم متحركة، وغالبًا ما تشبه الحالة النهائية لانتقال CSS. لذا ستظل بحاجة إلى إقرانها بـ `@starting-style` ليكون لانتقالك حالة _بداية_ مناسبة كي يعمل.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/enter-binding.ts">
    <docs-code header="enter-binding.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter-binding.ts" />
    <docs-code header="enter-binding.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter-binding.html" />
    <docs-code header="enter-binding.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/enter-binding.css"/>
</docs-code-multifile>

## `animate.leave`

يمكنك استخدام `animate.leave` لتحريك العناصر أثناء _مغادرتها_ DOM. ويمكنك تعريف رسوم الخروج المتحركة باستخدام أصناف CSS إما بتحويلات (transforms) أو برسوم متحركة ذات إطارات رئيسية.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/leave.ts">
    <docs-code header="leave.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave.ts" />
    <docs-code header="leave.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave.html" />
    <docs-code header="leave.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave.css"/>
</docs-code-multifile>

عند اكتمال الرسوم المتحركة، يزيل Angular تلقائيًا العنصر المتحرك من DOM.

NOTE: عند استخدام عدة رسوم متحركة ذات إطارات رئيسية أو عدة خصائص انتقال على عنصر، ينتظر Angular ولا يزيل العنصر إلا _بعد_ اكتمال أطول تلك الرسوم المتحركة.

يمكن أيضًا استخدام `animate.leave` مع الإشارات (signals) وأنواع الربط الأخرى. ويمكنك استخدام `animate.leave` مع صنف واحد أو عدة أصناف. حددها إما كسلسلة نصية بسيطة بمسافات أو كمصفوفة من السلاسل النصية.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-binding.ts">
    <docs-code header="leave-binding.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-binding.ts" />
    <docs-code header="leave-binding.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-binding.html" />
    <docs-code header="leave-binding.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-binding.css"/>
</docs-code-multifile>

### ترتيب إزالة العناصر {#element-removal-order}

هناك بعض التفاصيل الدقيقة في كيفية تشغيل رسوم `animate.leave` المتحركة ومتى تحدث. تعمل `animate.leave` إذا وُضعت على العنصر الجاري إزالته، وإذا وُضعت `animate.leave` على عنصر _سليل_ للعنصر الجاري إزالته _داخل قالب المكوّن نفسه_، فإن رسوم `animate.leave` المتحركة لتلك العناصر الأبناء تحدث _قبل_ إزالة العقدة الأب من DOM. يضمن ذلك أنه يمكنك تحريك العناصر الأبناء للخروج بثقة دون أن تختفي العقدة الأب قبل أوانها.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-parent.ts">
    <docs-code header="leave-parent.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-parent.ts" />
    <docs-code header="leave-parent.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-parent.html" />
    <docs-code header="leave-parent.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-parent.css"/>
</docs-code-multifile>

IMPORTANT: لا تنطلق رسوم الأبناء المتحركة إلا للعناصر الموجودة داخل قالب (template) المكوّن نفسه. فإذا كان العنصر الجاري إزالته يحتوي على مكوّنات (components) أبناء، فإن أي رسوم `animate.leave` متحركة معرّفة داخل قوالب تلك المكوّنات الأبناء **لن** تعمل قبل إزالة الأب. ولتحريك مكوّن ابن عند إزالته، طبّق `animate.leave` على العنصر المضيف للمكوّن الابن داخل قالب الأب مباشرةً بدلًا من ذلك، أو تولَّ برمجيًا تشغيل الرسم المتحرك في المكوّن الابن وتأخير إزالة الأب حتى يكتمل ذلك الرسم.

## ربط الأحداث والدوال والمكتبات الخارجية {#event-bindings-functions-and-third-party-libraries}

تدعم كل من `animate.enter` و`animate.leave` صيغة ربط الأحداث التي تسمح باستدعاء الدوال. يمكنك استخدام هذه الصيغة لاستدعاء دالة في شيفرة مكوّنك أو الاستفادة من مكتبات رسوم متحركة خارجية، مثل [GSAP](https://gsap.com/) أو [anime.js](https://animejs.com/) أو أي مكتبة رسوم متحركة أخرى بلغة JavaScript.

<docs-code-multifile preview path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-event.ts">
    <docs-code header="leave-event.ts" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-event.ts" />
    <docs-code header="leave-event.html" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-event.html" />
    <docs-code header="leave-event.css" path="adev/src/content/examples/animations/src/app/enter-and-leave/leave-event.css"/>
</docs-code-multifile>

نوع الكائن `$event` هو `AnimationCallbackEvent`. ويتضمن العنصر بوصفه `target`، ويوفر الدالة `animationComplete()` لإشعار إطار العمل عند انتهاء الرسوم المتحركة.

IMPORTANT: **يجب** عليك استدعاء الدالة `animationComplete()` عند استخدام `animate.leave` كي يزيل Angular العنصر.

إذا لم تستدعِ `animationComplete()` عند استخدام `animate.leave`، فإن Angular يستدعي الدالة تلقائيًا بعد تأخير قدره أربع ثوانٍ. يمكنك ضبط مدة التأخير بتوفير الرمز `MAX_ANIMATION_TIMEOUT` بالميلي ثانية.

```typescript
  { provide: MAX_ANIMATION_TIMEOUT, useValue: 6000 }
```

## التوافق مع رسوم Angular المتحركة القديمة {#compatibility-with-legacy-angular-animations}

لا يمكنك استخدام الرسوم المتحركة القديمة مع `animate.enter` و`animate.leave` داخل المكوّن نفسه. فسيؤدي ذلك إلى بقاء أصناف الدخول على العنصر أو عدم إزالة العقد المغادرة. وفيما عدا ذلك، لا بأس باستخدام الرسوم المتحركة القديمة ورسوم `animate.enter` و`animate.leave` الجديدة داخل _التطبيق_ نفسه. التحفظ الوحيد هو إسقاط المحتوى (content projection). فإذا أسقطت محتوى من مكوّن يستخدم الرسوم المتحركة القديمة إلى مكوّن آخر يستخدم `animate.enter` أو `animate.leave`، أو العكس، فسينتج السلوك نفسه كما لو استُخدما معًا في المكوّن نفسه. وهذا غير مدعوم.

## الاختبار {#testing}

يوفر TestBed دعمًا مدمجًا لتفعيل الرسوم المتحركة أو تعطيلها في بيئة الاختبار. تتطلب رسوم CSS المتحركة متصفحًا لتعمل، وكثير من الواجهات البرمجية غير متاحة في بيئة الاختبار. وافتراضيًا، يعطّل TestBed الرسوم المتحركة نيابةً عنك في بيئات الاختبار.

إذا أردت اختبار أن الرسوم المتحركة تتحرك فعلًا في اختبار داخل المتصفح، مثل اختبار من طرف إلى طرف، يمكنك ضبط TestBed لتفعيل الرسوم المتحركة بتحديد `animationsEnabled: true` في إعدادات الاختبار.

```typescript
TestBed.configureTestingModule({animationsEnabled: true});
```

سيضبط هذا الرسوم المتحركة في بيئة الاختبار لتتصرف بشكل طبيعي.

NOTE: لا تُصدر بعض بيئات الاختبار أحداث الرسوم المتحركة مثل `animationstart` و`animationend` وما يقابلها من أحداث الانتقال.

## المزيد عن رسوم Angular المتحركة {#more-on-angular-animations}

قد يهمك أيضًا ما يلي:

<docs-pill-row>
  <docs-pill href="guide/animations/css" title="الرسوم المتحركة المعقدة باستخدام CSS"/>
  <docs-pill href="guide/routing/route-transition-animations" title="رسوم انتقال المسارات المتحركة"/>
</docs-pill-row>
