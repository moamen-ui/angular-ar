# انتقالات الرسوم المتحركة والـ triggers

IMPORTANT: أصبح الـ package `@angular/animations` مهملًا (deprecated) الآن. يوصي فريق Angular باستخدام CSS الأصلية مع `animate.enter` و`animate.leave` للرسوم المتحركة في كل الشيفرة الجديدة. تعرّف على المزيد في [دليل الرسوم المتحركة](guide/animations) الجديد الخاص بالدخول والخروج. راجع أيضًا [الانتقال من الـ package الخاص بالرسوم المتحركة في Angular](guide/animations/migration) لتعرف كيف تبدأ الانتقال إلى رسوم CSS المتحركة الخالصة في تطبيقاتك.

يتعمّق هذا الدليل في حالات (state) الانتقال الخاصة مثل محرف البدل `*` و`void`. ويوضح أيضًا كيف تُستخدم هذه الحالات للعناصر (element) التي تدخل إلى الـ view أو تغادره.
ويستكشف هذا القسم أيضًا الـ triggers المتعددة للرسوم المتحركة، والـ callbacks الخاصة بالرسوم المتحركة، والتحريك القائم على التسلسل باستخدام الإطارات الرئيسية (keyframes).

## الحالات المعرّفة مسبقًا والمطابقة بمحرف البدل {#predefined-states-and-wildcard-matching}

في Angular، يمكن تعريف حالات (state) الانتقال صراحةً عبر الدالة [`state()`](api/animations/state)، أو باستخدام محرف البدل المعرّف مسبقًا `*` والحالة `void`.

### حالة محرف البدل {#wildcard-state}

تطابق النجمة `*` أو _محرف البدل_ (wildcard) أي حالة (state) للرسوم المتحركة.
ويفيد ذلك في تعريف انتقالات تنطبق بغض النظر عن الحالة الابتدائية لعنصر (element) HTML أو حالته النهائية.

على سبيل المثال، ينطبق الانتقال `open => *` عندما تتغير حالة العنصر من open إلى أي حالة أخرى.

<img alt="تعابير (expression) حالة محرف البدل" src="assets/images/guide/animations/wildcard-state-500.png">

فيما يلي عينة شيفرة أخرى تستخدم حالة محرف البدل مع المثال السابق الذي يستخدم الحالتين `open` و`closed`.
فبدلًا من تعريف كل زوج انتقال من حالة إلى حالة، يستغرق أي انتقال إلى `closed` ثانية واحدة، ويستغرق أي انتقال إلى `open` 0.5 ثانية.

يتيح هذا إضافة حالات جديدة دون الحاجة إلى تضمين انتقالات منفصلة لكل منها.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="trigger-wildcard1"/>

استخدم صياغة (syntax) السهم المزدوج لتحديد الانتقالات من حالة إلى حالة في كلا الاتجاهين.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="trigger-wildcard2"/>

### استخدام حالة محرف البدل مع حالات انتقال متعددة {#use-wildcard-state-with-multiple-transition-states}

في مثال الزر ذي الحالتين (state)، لا تفيد حالة محرف البدل كثيرًا لوجود حالتين ممكنتين فقط، هما `open` و`closed`.
استخدم عمومًا حالات محرف البدل عندما يكون للعنصر (element) عدة حالات محتملة يمكنه الانتقال إليها.
فإذا كان بإمكان الزر الانتقال من `open` إلى `closed` أو إلى شيء مثل `inProgress`، فقد يقلل استخدام حالة محرف البدل مقدار الشيفرة المطلوبة.

<img alt="حالة محرف البدل مع 3 حالات" src="assets/images/guide/animations/wildcard-3-states.png">

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="trigger-transition"/>

ينطبق الانتقال `* => *` عند حدوث أي تغيير بين حالتين.

تُطابَق الانتقالات بالترتيب الذي عُرِّفت به.
لذا يمكنك تطبيق انتقالات أخرى فوق الانتقال `* => *`.
على سبيل المثال، عرّف تغييرات أنماط أو رسومًا متحركة تنطبق على `open => closed` فقط، ثم استخدم `* => *` كخيار احتياطي لأزواج الحالات التي لم تُذكر على وجه التحديد.

ولفعل ذلك، ضع الانتقالات الأكثر تحديدًا _قبل_ `* => *`.

### استخدام محارف البدل مع الأنماط {#use-wildcards-with-styles}

استخدم محرف البدل `*` مع نمط لإخبار الرسوم المتحركة باستخدام قيمة النمط الحالية أيًّا كانت، والتحريك بها.
محرف البدل قيمة احتياطية تُستخدم إذا لم تكن الحالة (state) الجاري تحريكها معرَّفة داخل الـ trigger.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="transition4"/>

### حالة void {#void-state}

استخدم الحالة `void` لضبط انتقالات عنصر (element) يدخل إلى صفحة أو يغادرها.
راجع [تحريك الدخول إلى الـ view والخروج منه](guide/legacy-animations/transition-and-triggers#aliases-enter-and-leave).

### الجمع بين حالتي محرف البدل وvoid {#combine-wildcard-and-void-states}

اجمع بين حالتي (state) محرف البدل و`void` في انتقال لتشغيل الرسوم المتحركة عند دخول الصفحة ومغادرتها:

- ينطبق الانتقال `* => void` عندما يغادر العنصر (element) الـ view، بغض النظر عن حالته قبل مغادرته
- ينطبق الانتقال `void => *` عندما يدخل العنصر الـ view، بغض النظر عن الحالة التي يتخذها عند دخوله
- تطابق حالة محرف البدل `*` _أي_ حالة، بما فيها `void`

## تحريك الدخول إلى الـ view والخروج منه {#animate-entering-and-leaving-a-view}

يوضح هذا القسم كيفية تحريك العناصر (element) التي تدخل الصفحة أو تغادرها.

أضف سلوكًا جديدًا:

- عندما تضيف بطلًا إلى قائمة الأبطال، يبدو كأنه يطير إلى الصفحة من اليسار
- عندما تزيل بطلًا من القائمة، يبدو كأنه يطير خارجًا إلى اليمين

<docs-code header="hero-list-enter-leave.ts" path="adev/src/content/examples/animations/src/app/hero-list-enter-leave.ts" region="animationdef"/>

في الشيفرة السابقة، طبّقت الحالة `void` عندما لا يكون عنصر HTML مرفقًا بأي view.

## الاسمان المستعاران :enter و:leave {#aliases-enter-and-leave}

`:enter` و`:leave` اسمان مستعاران للانتقالين `void => *` و`* => void`.
وتستخدم هذه الأسماء المستعارة عدة دوال (function) للرسوم المتحركة.

```ts {hideCopy}

transition ( ':enter', [ … ] ); // alias for void => *
transition ( ':leave', [ … ] ); // alias for * => void

```

من الأصعب استهداف عنصر (element) يدخل إلى الـ view لأنه لم يصبح بعد في الـ DOM.
استخدم الاسمين المستعارين `:enter` و`:leave` لاستهداف عناصر HTML التي تُدرج في الـ view أو تُزال منه.

### استخدام `*ngIf` و`*ngFor` مع :enter و:leave {#use-ngif-and-ngfor-with-enter-and-leave}

يعمل الانتقال `:enter` عند وضع أي views من `*ngIf` أو `*ngFor` على الصفحة، ويعمل `:leave` عند إزالة تلك الـ views من الصفحة.

IMPORTANT: قد تكون سلوكيات الدخول والخروج مربكة أحيانًا.
كقاعدة عامة، اعتبر أن أي عنصر (element) يضيفه Angular إلى الـ DOM يمر عبر الانتقال `:enter`. أما الانتقال `:leave` فلا تمر به إلا العناصر التي يزيلها Angular من الـ DOM مباشرةً. على سبيل المثال، يُزال الـ view الخاص بعنصر من الـ DOM لأن العنصر الأب (parent) له يُزال من الـ DOM.

يحتوي هذا المثال على trigger خاص لرسوم الدخول والخروج المتحركة يسمى `myInsertRemoveTrigger`.
ويحتوي الـ HTML template على الشيفرة التالية.

<docs-code header="insert-remove.html" path="adev/src/content/examples/animations/src/app/insert-remove.html" region="insert-remove"/>

في ملف الـ component، يعيّن الانتقال `:enter` عتامة (opacity) أولية قيمتها 0. ثم يحرّك العنصر لتغيير تلك العتامة إلى 1 أثناء إدراج العنصر في الـ view.

<docs-code header="insert-remove.ts" path="adev/src/content/examples/animations/src/app/insert-remove.ts" region="enter-leave-trigger"/>

لاحظ أن هذا المثال لا يحتاج إلى استخدام [`state()`](api/animations/state).

## الانتقالان :increment و:decrement {#transition-increment-and-decrement}

تقبل الدالة `transition()` قيم selector أخرى، هي `:increment` و`:decrement`.
استخدمهما لبدء انتقال عند ارتفاع قيمة رقمية أو انخفاضها.

HELPFUL: يستخدم المثال التالي الدالتين `query()` و`stagger()`.
لمزيد من المعلومات عن هاتين الدالتين، راجع صفحة [التسلسلات المعقدة](guide/legacy-animations/complex-sequences).

<docs-code header="hero-list-page.ts" path="adev/src/content/examples/animations/src/app/hero-list-page.ts" region="increment"/>

## القيم المنطقية في الانتقالات {#boolean-values-in-transitions}

إذا احتوى trigger على قيمة منطقية (Boolean) كقيمة للـ binding، فيمكن مطابقة هذه القيمة باستخدام تعبير `transition()` يقارن `true` و`false`، أو `1` و`0`.

<docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/open-close.2.html" region="trigger-boolean"/>

في مقتطف الشيفرة أعلاه، يربط الـ HTML template عنصر `<div>` بـ trigger اسمه `openClose` بتعبير (expression) حالة هو `isOpen`، وبقيمتين ممكنتين هما `true` و`false`.
هذا النمط بديل لممارسة إنشاء حالتين (state) مسمّيتين مثل `open` و`close`.

داخل الـ metadata الخاص بـ `@Component` تحت الخاصية `animations:`، عندما تُقيَّم الحالة بأنها `true`، يكون ارتفاع عنصر (element) HTML المرتبط نمط محرف البدل أو الافتراضي.
وفي هذه الحالة، تستخدم الرسوم المتحركة أي ارتفاع كان للعنصر قبل أن تبدأ.
وعندما يكون العنصر `closed`، يُحرَّك إلى ارتفاع قيمته 0، مما يجعله غير مرئي.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.2.ts" region="trigger-boolean"/>

## الـ triggers المتعددة للرسوم المتحركة {#multiple-animation-triggers}

يمكنك تعريف أكثر من trigger للرسوم المتحركة في component واحد.
أرفق الـ triggers الخاصة بالرسوم المتحركة بعناصر (element) مختلفة، وستؤثر علاقات الأب (parent) والابن (child) بين العناصر في كيفية تشغيل الرسوم المتحركة وتوقيتها.

### رسوم الأب والابن المتحركة {#parent-child-animations}

في كل مرة تُشغَّل فيها رسوم متحركة في Angular، تحصل رسوم الأب (parent) المتحركة دائمًا على الأولوية وتُحجب رسوم الأبناء (child).
ولكي تعمل رسوم ابن متحركة، يجب أن تستعلم رسوم الأب عن كل عنصر (element) يحتوي على رسوم أبناء، ثم تسمح بتشغيلها باستخدام الدالة [`animateChild()`](api/animations/animateChild).

#### تعطيل الرسوم المتحركة على عنصر HTML {#disable-an-animation-on-an-html-element}

يمكن وضع binding خاص للتحكم في الرسوم المتحركة يسمى `@.disabled` على عنصر (element) HTML لإيقاف الرسوم المتحركة على ذلك العنصر وعلى أي عناصر متداخلة (nested) فيه.
وعندما تكون قيمته true، يمنع الـ binding `@.disabled` عرض جميع الرسوم المتحركة.

توضح عينة الشيفرة التالية كيفية استخدام هذه الميزة.

<docs-code-multifile>
    <docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/open-close.4.html" region="toggle-animation"/>
    <docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.4.ts" region="toggle-animation" language="typescript"/>
</docs-code-multifile>

عندما تكون قيمة الـ binding `@.disabled` هي true، لا ينطلق الـ trigger `@childAnimation`.

عندما تُوقَف الرسوم المتحركة على عنصر داخل الـ HTML template باستخدام الـ host binding `@.disabled`، تتوقف الرسوم المتحركة على جميع العناصر الداخلية أيضًا.
ولا يمكنك إيقاف عدة رسوم متحركة على عنصر واحد بشكل انتقائي.<!-- vale off -->

ومع ذلك، يمكن تشغيل رسوم أبناء (child) متحركة انتقائيًا على أب (parent) معطَّل بإحدى الطرق التالية:

- يمكن لرسوم الأب المتحركة استخدام الدالة [`query()`](api/animations/query) لجمع العناصر الداخلية الموجودة في مناطق معطَّلة من الـ HTML template.
ويمكن لتلك العناصر أن تتحرك رغم ذلك.
<!-- vale on -->

- يمكن للأب الاستعلام عن رسوم ابن متحركة ثم تحريكها لاحقًا باستخدام الدالة `animateChild()`

#### تعطيل جميع الرسوم المتحركة {#disable-all-animations}

لإيقاف جميع الرسوم المتحركة في تطبيق Angular، ضع الـ host binding `@.disabled` على الـ component الأعلى مستوى في Angular.

<docs-code header="app.ts" path="adev/src/content/examples/animations/src/app/app.ts" region="toggle-app-animations"/>

HELPFUL: يفيد تعطيل الرسوم المتحركة على مستوى التطبيق كله أثناء الاختبار الشامل (end-to-end test) \(E2E\).

## الـ callbacks الخاصة بالرسوم المتحركة {#animation-callbacks}

تُصدر دالة الرسوم المتحركة `trigger()` _callbacks_ عند بدئها وعند انتهائها.
يعرض المثال التالي component يحتوي على الـ trigger `openClose`.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="events1"/>

في الـ HTML template، يُمرَّر حدث (event) الرسوم المتحركة عبر `$event`، على صورة `@triggerName.start` و`@triggerName.done`، حيث `triggerName` هو اسم الـ trigger المستخدم.
في هذا المثال، يظهر الـ trigger `openClose` كما يلي.

<docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/open-close.3.html" region="callbacks"/>

من الاستخدامات المحتملة للـ callbacks الخاصة بالرسوم المتحركة التغطية على استدعاء بطيء للـ API، مثل البحث في قاعدة بيانات.
على سبيل المثال، يمكن إعداد زر **InProgress** ليكون له رسم متحرك متكرر خاص به ريثما تنتهي عملية الـ backend.

ويمكن استدعاء رسم متحرك آخر عند انتهاء الرسم المتحرك الحالي.
على سبيل المثال، ينتقل الزر من الحالة `inProgress` إلى الحالة `closed` عند اكتمال استدعاء الـ API.

يمكن للرسوم المتحركة أن تجعل المستخدم النهائي _يشعر_ بأن العملية أسرع، حتى وإن لم تكن كذلك.

يمكن أن تكون الـ callbacks أداة لتصحيح الأخطاء، مثلًا بالاقتران مع `console.warn()` لعرض تقدم التطبيق في وحدة التحكم (console) الخاصة بـ JavaScript للمطورين في المتصفح.
ينشئ مقتطف الشيفرة التالي مخرجات سجل في وحدة التحكم للمثال الأصلي، وهو زر له الحالتان `open` و`closed`.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="events"/>

## الإطارات الرئيسية {#keyframes}

لإنشاء رسم متحرك بعدة خطوات تُنفَّذ بالتتابع، استخدم _الإطارات الرئيسية_.

تتيح الدالة `keyframes()` في Angular إجراء عدة تغييرات على الأنماط داخل مقطع توقيت واحد.
على سبيل المثال، يمكن للزر، بدلًا من التلاشي، أن يغير لونه عدة مرات خلال مدة واحدة طولها ثانيتان.

<img alt="الإطارات الرئيسية" src="assets/images/guide/animations/keyframes-500.png">

قد تبدو شيفرة تغيير اللون هذا على النحو التالي.

<docs-code header="status-slider.ts" path="adev/src/content/examples/animations/src/app/status-slider.ts" region="keyframes"/>

### الإزاحة {#offset}

تتضمن الإطارات الرئيسية `offset` يحدد النقطة التي يحدث عندها كل تغيير في النمط أثناء الرسوم المتحركة.
الإزاحات (offset) قياسات نسبية من صفر إلى واحد، تشير إلى بداية الرسوم المتحركة ونهايتها. ويجب تطبيقها على كل خطوة من خطوات الإطارات الرئيسية إذا استُخدمت مرة واحدة على الأقل.

تعريف الإزاحات للإطارات الرئيسية اختياري.
فإذا أغفلتها، تُعيَّن تلقائيًا إزاحات متباعدة بالتساوي.
على سبيل المثال، تحصل ثلاثة إطارات رئيسية دون إزاحات معرّفة مسبقًا على الإزاحات 0 و0.5 و1.
وقد يبدو تحديد إزاحة قيمتها 0.8 للانتقال الأوسط في المثال السابق كما يلي.

<img alt="الإطارات الرئيسية مع الإزاحة" src="assets/images/guide/animations/keyframes-offset-500.png">

وستكون الشيفرة مع تحديد الإزاحات كما يلي.

<docs-code header="status-slider.ts" path="adev/src/content/examples/animations/src/app/status-slider.ts" region="keyframesWithOffsets"/>

يمكنك الجمع بين الإطارات الرئيسية و`duration` و`delay` و`easing` داخل رسم متحرك واحد.

### الإطارات الرئيسية مع النبض {#keyframes-with-a-pulsation}

استخدم الإطارات الرئيسية لإنشاء تأثير نبض في رسومك المتحركة بتعريف أنماط عند إزاحات محددة على امتداد الرسم المتحرك.

إليك مثالًا على استخدام الإطارات الرئيسية لإنشاء تأثير نبض:

- الحالتان الأصليتان `open` و`closed`، مع التغييرات الأصلية في الارتفاع واللون والعتامة، التي تحدث خلال إطار زمني طوله ثانية واحدة
- تسلسل إطارات رئيسية مُدرج في المنتصف يجعل الزر يبدو كأنه ينبض بشكل غير منتظم خلال الإطار الزمني نفسه البالغ ثانية واحدة

<img alt="الإطارات الرئيسية مع نبض غير منتظم" src="assets/images/guide/animations/keyframes-pulsation.png">

قد يبدو مقتطف شيفرة هذا الرسم المتحرك على النحو التالي.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.1.ts" region="trigger"/>

### الخصائص القابلة للتحريك والوحدات {#animatable-properties-and-units}

بُنيت رسوم Angular المتحركة فوق رسوم الويب المتحركة، لذا يمكنك تحريك أي خاصية (property) يعدّها المتصفح قابلة للتحريك.
ويشمل ذلك المواضع والأحجام والتحويلات والألوان والحدود وغير ذلك.
وتحتفظ W3C بقائمة بالخصائص القابلة للتحريك في صفحة [CSS Transitions](https://www.w3.org/TR/css-transitions-1).

بالنسبة إلى الخصائص ذات القيمة الرقمية، عرّف وحدة بتقديم القيمة كسلسلة نصية (string) بين علامتي اقتباس، مع اللاحقة المناسبة:

- 50 بكسل:
  `'50px'`

- حجم خط نسبي:
  `'3em'`

- نسبة مئوية:
  `'100%'`

يمكنك أيضًا تقديم القيمة كرقم. وفي هذه الحالة يفترض Angular وحدة افتراضية هي البكسل، أي `px`.
فالتعبير عن 50 بكسل بالقيمة `50` يماثل قولك `'50px'`.

HELPFUL: أما السلسلة النصية `"50"` فلا تُعد صالحة\).

### الحساب التلقائي للخصائص باستخدام محارف البدل {#automatic-property-calculation-with-wildcards}

أحيانًا لا تُعرف قيمة خاصية (property) نمط الأبعاد إلا في وقت التشغيل (runtime).
على سبيل المثال، كثيرًا ما يعتمد عرض العناصر (element) وارتفاعها على محتواها أو على حجم الشاشة.
وغالبًا ما يكون تحريك هذه الخصائص باستخدام CSS صعبًا.

في هذه الحالات، يمكنك استخدام قيمة خاصة هي محرف البدل `*` ضمن `style()`. تُحسب قيمة خاصية النمط تلك في وقت التشغيل ثم تُدرج في الرسم المتحرك.

يحتوي المثال التالي على trigger اسمه `shrinkOut`، يُستخدم عندما يغادر عنصر HTML الصفحة.
يأخذ الرسم المتحرك أي ارتفاع للعنصر قبل مغادرته، ويحرّكه من ذلك الارتفاع إلى الصفر.

<docs-code header="hero-list-auto.ts" path="adev/src/content/examples/animations/src/app/hero-list-auto.ts" region="auto-calc"/>

### ملخص الإطارات الرئيسية {#keyframes-summary}

تتيح لك الدالة `keyframes()` في Angular تحديد عدة أنماط وسيطة داخل انتقال واحد. ويمكن استخدام `offset` اختياري لتعريف النقطة التي يحدث عندها كل تغيير في النمط أثناء الرسم المتحرك.

## المزيد عن رسوم Angular المتحركة {#more-on-angular-animations}

قد يهمك أيضًا ما يلي:

<docs-pill-row>
  <docs-pill href="guide/legacy-animations" title="مقدمة إلى رسوم Angular المتحركة"/>
  <docs-pill href="guide/legacy-animations/complex-sequences" title="تسلسلات الرسوم المتحركة المعقدة"/>
  <docs-pill href="guide/legacy-animations/reusable-animations" title="رسوم متحركة قابلة لإعادة الاستخدام"/>
  <docs-pill href="guide/routing/route-transition-animations" title="رسوم انتقال الـ routes المتحركة"/>
  <docs-pill href="guide/animations/migration" title="الانتقال إلى رسوم CSS المتحركة الأصلية"/>
</docs-pill-row>
