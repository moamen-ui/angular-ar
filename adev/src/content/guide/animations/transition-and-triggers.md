# انتقالات الرسوم المتحركة ومشغّلاتها

IMPORTANT: حزمة `@angular/animations` أصبحت الآن مهملة (deprecated). يوصي فريق Angular باستخدام CSS الأصلية مع `animate.enter` و`animate.leave` للرسوم المتحركة في كل الشيفرة الجديدة. تعرّف على المزيد في [دليل الرسوم المتحركة](guide/animations) الجديد الخاص بالدخول والخروج. راجع أيضًا [الترحيل من حزمة الرسوم المتحركة في Angular](guide/animations/migration) لتعرف كيف تبدأ الترحيل إلى رسوم CSS المتحركة الخالصة في تطبيقاتك.

يتعمّق هذا الدليل في حالات الانتقال الخاصة مثل محرف البدل `*` و`void`. ويوضح أيضًا كيف تُستخدم هذه الحالات للعناصر التي تدخل إلى العرض (view) أو تغادره.
ويستكشف هذا القسم أيضًا المشغّلات المتعددة للرسوم المتحركة، ودوال رد نداء الرسوم المتحركة، والتحريك القائم على التسلسل باستخدام الإطارات الرئيسية (keyframes).

## الحالات المعرّفة مسبقًا والمطابقة بمحرف البدل {#predefined-states-and-wildcard-matching}

في Angular، يمكن تعريف حالات الانتقال صراحةً عبر الدالة [`state()`](api/animations/state)، أو باستخدام محرف البدل المعرّف مسبقًا `*` والحالة `void`.

### حالة محرف البدل {#wildcard-state}

تطابق النجمة `*` أو _محرف البدل_ (wildcard) أي حالة للرسوم المتحركة.
ويفيد ذلك في تعريف انتقالات تنطبق بغض النظر عن الحالة الابتدائية لعنصر HTML أو حالته النهائية.

على سبيل المثال، ينطبق الانتقال `open => *` عندما تتغير حالة العنصر من open إلى أي حالة أخرى.

<img alt="تعابير حالة محرف البدل" src="assets/images/guide/animations/wildcard-state-500.png">

فيما يلي عينة شيفرة أخرى تستخدم حالة محرف البدل مع المثال السابق الذي يستخدم الحالتين `open` و`closed`.
فبدلًا من تعريف كل زوج انتقال من حالة إلى حالة، يستغرق أي انتقال إلى `closed` ثانية واحدة، ويستغرق أي انتقال إلى `open` 0.5 ثانية.

يتيح هذا إضافة حالات جديدة دون الحاجة إلى تضمين انتقالات منفصلة لكل منها.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="trigger-wildcard1"/>

استخدم صيغة السهم المزدوج لتحديد الانتقالات من حالة إلى حالة في كلا الاتجاهين.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="trigger-wildcard2"/>

### استخدام حالة محرف البدل مع حالات انتقال متعددة {#use-wildcard-state-with-multiple-transition-states}

في مثال الزر ذي الحالتين، لا تفيد حالة محرف البدل كثيرًا لوجود حالتين ممكنتين فقط، هما `open` و`closed`.
استخدم عمومًا حالات محرف البدل عندما يكون للعنصر عدة حالات محتملة يمكنه الانتقال إليها.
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
محرف البدل قيمة احتياطية تُستخدم إذا لم تكن الحالة الجاري تحريكها معرَّفة داخل المشغّل.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="transition4"/>

### حالة void {#void-state}

استخدم الحالة `void` لضبط انتقالات عنصر يدخل إلى صفحة أو يغادرها.
راجع [تحريك الدخول إلى العرض والخروج منه](guide/legacy-animations/transition-and-triggers#aliases-enter-and-leave).

### الجمع بين حالتي محرف البدل وvoid {#combine-wildcard-and-void-states}

اجمع بين حالتي محرف البدل و`void` في انتقال لتشغيل الرسوم المتحركة عند دخول الصفحة ومغادرتها:

- ينطبق الانتقال `* => void` عندما يغادر العنصر العرض، بغض النظر عن حالته قبل مغادرته
- ينطبق الانتقال `void => *` عندما يدخل العنصر العرض، بغض النظر عن الحالة التي يتخذها عند دخوله
- تطابق حالة محرف البدل `*` _أي_ حالة، بما فيها `void`

## تحريك الدخول إلى العرض والخروج منه {#animate-entering-and-leaving-a-view}

يوضح هذا القسم كيفية تحريك العناصر التي تدخل الصفحة أو تغادرها.

أضف سلوكًا جديدًا:

- عندما تضيف بطلًا إلى قائمة الأبطال، يبدو كأنه يطير إلى الصفحة من اليسار
- عندما تزيل بطلًا من القائمة، يبدو كأنه يطير خارجًا إلى اليمين

<docs-code header="hero-list-enter-leave.ts" path="adev/src/content/examples/animations/src/app/hero-list-enter-leave.ts" region="animationdef"/>

في الشيفرة السابقة، طبّقت الحالة `void` عندما لا يكون عنصر HTML مرفقًا بأي عرض.

## الاسمان المستعاران :enter و:leave {#aliases-enter-and-leave}

`:enter` و`:leave` اسمان مستعاران للانتقالين `void => *` و`* => void`.
وتستخدم هذه الأسماء المستعارة عدة دوال للرسوم المتحركة.

```ts {hideCopy}

transition ( ':enter', [ … ] ); // alias for void => *
transition ( ':leave', [ … ] ); // alias for * => void

```

من الأصعب استهداف عنصر يدخل إلى العرض لأنه لم يصبح بعد في DOM.
استخدم الاسمين المستعارين `:enter` و`:leave` لاستهداف عناصر HTML التي تُدرج في العرض أو تُزال منه.

### استخدام `*ngIf` و`*ngFor` مع :enter و:leave {#use-ngif-and-ngfor-with-enter-and-leave}

يعمل الانتقال `:enter` عند وضع أي عروض `*ngIf` أو `*ngFor` على الصفحة، ويعمل `:leave` عند إزالة تلك العروض من الصفحة.

IMPORTANT: قد تكون سلوكيات الدخول والخروج مربكة أحيانًا.
كقاعدة عامة، اعتبر أن أي عنصر يضيفه Angular إلى DOM يمر عبر الانتقال `:enter`. أما الانتقال `:leave` فلا تمر به إلا العناصر التي يزيلها Angular من DOM مباشرةً. على سبيل المثال، يُزال عرض عنصر من DOM لأن العنصر الأب له يُزال من DOM.

يحتوي هذا المثال على مشغّل خاص لرسوم الدخول والخروج المتحركة يسمى `myInsertRemoveTrigger`.
ويحتوي قالب (template) HTML على الشيفرة التالية.

<docs-code header="insert-remove.html" path="adev/src/content/examples/animations/src/app/insert-remove.html" region="insert-remove"/>

في ملف المكوّن (component)، يعيّن الانتقال `:enter` عتامة (opacity) أولية قيمتها 0. ثم يحرّك العنصر لتغيير تلك العتامة إلى 1 أثناء إدراج العنصر في العرض.

<docs-code header="insert-remove.ts" path="adev/src/content/examples/animations/src/app/insert-remove.ts" region="enter-leave-trigger"/>

لاحظ أن هذا المثال لا يحتاج إلى استخدام [`state()`](api/animations/state).

## الانتقالان :increment و:decrement {#transition-increment-and-decrement}

تقبل الدالة `transition()` قيم محدِّدات أخرى، هي `:increment` و`:decrement`.
استخدمهما لبدء انتقال عند ارتفاع قيمة رقمية أو انخفاضها.

HELPFUL: يستخدم المثال التالي الدالتين `query()` و`stagger()`.
لمزيد من المعلومات عن هاتين الدالتين، راجع صفحة [التسلسلات المعقدة](guide/legacy-animations/complex-sequences).

<docs-code header="hero-list-page.ts" path="adev/src/content/examples/animations/src/app/hero-list-page.ts" region="increment"/>

## القيم المنطقية في الانتقالات {#boolean-values-in-transitions}

إذا احتوى مشغّل على قيمة منطقية (Boolean) كقيمة ربط، فيمكن مطابقة هذه القيمة باستخدام تعبير `transition()` يقارن `true` و`false`، أو `1` و`0`.

<docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/open-close.2.html" region="trigger-boolean"/>

في مقتطف الشيفرة أعلاه، يربط قالب HTML عنصر `<div>` بمشغّل اسمه `openClose` بتعبير حالة هو `isOpen`، وبقيمتين ممكنتين هما `true` و`false`.
هذا النمط بديل لممارسة إنشاء حالتين مسمّيتين مثل `open` و`close`.

داخل البيانات الوصفية لـ `@Component` تحت الخاصية `animations:`، عندما تُقيَّم الحالة بأنها `true`، يكون ارتفاع عنصر HTML المرتبط نمط محرف البدل أو الافتراضي.
وفي هذه الحالة، تستخدم الرسوم المتحركة أي ارتفاع كان للعنصر قبل أن تبدأ.
وعندما يكون العنصر `closed`، يُحرَّك إلى ارتفاع قيمته 0، مما يجعله غير مرئي.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.2.ts" region="trigger-boolean"/>

## مشغّلات رسوم متحركة متعددة {#multiple-animation-triggers}

يمكنك تعريف أكثر من مشغّل رسوم متحركة لمكوّن واحد.
أرفق مشغّلات الرسوم المتحركة بعناصر مختلفة، وستؤثر علاقات الأب والابن بين العناصر في كيفية تشغيل الرسوم المتحركة وتوقيتها.

### رسوم الأب والابن المتحركة {#parent-child-animations}

في كل مرة تُشغَّل فيها رسوم متحركة في Angular، تحصل رسوم الأب المتحركة دائمًا على الأولوية وتُحجب رسوم الأبناء.
ولكي تعمل رسوم ابن متحركة، يجب أن تستعلم رسوم الأب عن كل عنصر يحتوي على رسوم أبناء، ثم تسمح بتشغيلها باستخدام الدالة [`animateChild()`](api/animations/animateChild).

#### تعطيل الرسوم المتحركة على عنصر HTML {#disable-an-animation-on-an-html-element}

يمكن وضع ربط خاص للتحكم في الرسوم المتحركة يسمى `@.disabled` على عنصر HTML لإيقاف الرسوم المتحركة على ذلك العنصر وعلى أي عناصر متداخلة فيه.
وعندما تكون قيمته true، يمنع الربط `@.disabled` عرض جميع الرسوم المتحركة.

توضح عينة الشيفرة التالية كيفية استخدام هذه الميزة.

<docs-code-multifile>
    <docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/open-close.4.html" region="toggle-animation"/>
    <docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.4.ts" region="toggle-animation" language="typescript"/>
</docs-code-multifile>

عندما تكون قيمة الربط `@.disabled` هي true، لا ينطلق المشغّل `@childAnimation`.

عندما تُوقَف الرسوم المتحركة على عنصر داخل قالب HTML باستخدام ربط المضيف `@.disabled`، تتوقف الرسوم المتحركة على جميع العناصر الداخلية أيضًا.
ولا يمكنك إيقاف عدة رسوم متحركة على عنصر واحد بشكل انتقائي.<!-- vale off -->

ومع ذلك، يمكن تشغيل رسوم أبناء متحركة انتقائيًا على أب معطَّل بإحدى الطرق التالية:

- يمكن لرسوم الأب المتحركة استخدام الدالة [`query()`](api/animations/query) لجمع العناصر الداخلية الموجودة في مناطق معطَّلة من قالب HTML.
ويمكن لتلك العناصر أن تتحرك رغم ذلك.
<!-- vale on -->

- يمكن للأب الاستعلام عن رسوم ابن متحركة ثم تحريكها لاحقًا باستخدام الدالة `animateChild()`

#### تعطيل جميع الرسوم المتحركة {#disable-all-animations}

لإيقاف جميع الرسوم المتحركة في تطبيق Angular، ضع ربط المضيف `@.disabled` على مكوّن Angular الأعلى مستوى.

<docs-code header="app.ts" path="adev/src/content/examples/animations/src/app/app.ts" region="toggle-app-animations"/>

HELPFUL: يفيد تعطيل الرسوم المتحركة على مستوى التطبيق كله أثناء الاختبار من طرف إلى طرف \(E2E\).

## دوال رد نداء الرسوم المتحركة {#animation-callbacks}

تُصدر دالة الرسوم المتحركة `trigger()` _دوال رد نداء_ (callbacks) عند بدئها وعند انتهائها.
يعرض المثال التالي مكوّنًا يحتوي على المشغّل `openClose`.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="events1"/>

في قالب HTML، يُمرَّر حدث الرسوم المتحركة عبر `$event`، على صورة `@triggerName.start` و`@triggerName.done`، حيث `triggerName` هو اسم المشغّل المستخدم.
في هذا المثال، يظهر المشغّل `openClose` كما يلي.

<docs-code header="open-close.html" path="adev/src/content/examples/animations/src/app/open-close.3.html" region="callbacks"/>

من الاستخدامات المحتملة لدوال رد نداء الرسوم المتحركة التغطية على استدعاء API بطيء، مثل البحث في قاعدة بيانات.
على سبيل المثال، يمكن إعداد زر **InProgress** ليكون له رسم متحرك متكرر خاص به ريثما تنتهي عملية النظام الخلفي.

ويمكن استدعاء رسم متحرك آخر عند انتهاء الرسم المتحرك الحالي.
على سبيل المثال، ينتقل الزر من الحالة `inProgress` إلى الحالة `closed` عند اكتمال استدعاء API.

يمكن للرسوم المتحركة أن تجعل المستخدم النهائي _يشعر_ بأن العملية أسرع، حتى وإن لم تكن كذلك.

يمكن أن تكون دوال رد النداء أداة لتصحيح الأخطاء، مثلًا بالاقتران مع `console.warn()` لعرض تقدم التطبيق في وحدة تحكم JavaScript للمطورين في المتصفح.
ينشئ مقتطف الشيفرة التالي مخرجات سجل في وحدة التحكم للمثال الأصلي، وهو زر له الحالتان `open` و`closed`.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.ts" region="events"/>

## الإطارات الرئيسية {#keyframes}

لإنشاء رسم متحرك بعدة خطوات تُنفَّذ بالتتابع، استخدم _الإطارات الرئيسية_.

تتيح الدالة `keyframes()` في Angular إجراء عدة تغييرات على الأنماط داخل مقطع توقيت واحد.
على سبيل المثال، يمكن للزر، بدلًا من التلاشي، أن يغير لونه عدة مرات خلال مدة واحدة طولها ثانيتان.

<img alt="الإطارات الرئيسية" src="assets/images/guide/animations/keyframes-500.png">

قد تبدو شيفرة تغيير اللون هذا على النحو التالي.

<docs-code header="status-slider.ts" path="adev/src/content/examples/animations/src/app/status-slider.ts" region="keyframes"/>

### الإزاحة (Offset) {#offset}

تتضمن الإطارات الرئيسية `offset` يحدد النقطة التي يحدث عندها كل تغيير في النمط أثناء الرسوم المتحركة.
الإزاحات قياسات نسبية من صفر إلى واحد، تشير إلى بداية الرسوم المتحركة ونهايتها. ويجب تطبيقها على كل خطوة من خطوات الإطارات الرئيسية إذا استُخدمت مرة واحدة على الأقل.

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

بُنيت رسوم Angular المتحركة فوق رسوم الويب المتحركة، لذا يمكنك تحريك أي خاصية يعدّها المتصفح قابلة للتحريك.
ويشمل ذلك المواضع والأحجام والتحويلات والألوان والحدود وغير ذلك.
وتحتفظ W3C بقائمة بالخصائص القابلة للتحريك في صفحة [CSS Transitions](https://www.w3.org/TR/css-transitions-1).

بالنسبة إلى الخصائص ذات القيمة الرقمية، عرّف وحدة بتقديم القيمة كسلسلة نصية بين علامتي اقتباس، مع اللاحقة المناسبة:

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

أحيانًا لا تُعرف قيمة خاصية نمط الأبعاد إلا في وقت التشغيل.
على سبيل المثال، كثيرًا ما يعتمد عرض العناصر وارتفاعها على محتواها أو على حجم الشاشة.
وغالبًا ما يكون تحريك هذه الخصائص باستخدام CSS صعبًا.

في هذه الحالات، يمكنك استخدام قيمة خاصة هي محرف البدل `*` ضمن `style()`. تُحسب قيمة خاصية النمط تلك في وقت التشغيل ثم تُدرج في الرسم المتحرك.

يحتوي المثال التالي على مشغّل اسمه `shrinkOut`، يُستخدم عندما يغادر عنصر HTML الصفحة.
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
  <docs-pill href="guide/routing/route-transition-animations" title="رسوم انتقال المسارات المتحركة"/>
  <docs-pill href="guide/animations/migration" title="الترحيل إلى رسوم CSS المتحركة الأصلية"/>
</docs-pill-row>
