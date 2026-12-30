# تسلسلات الرسوم المتحركة المعقدة

IMPORTANT: أصبح الـ package `@angular/animations` الآن مهملًا (deprecated). يوصي فريق Angular باستخدام CSS الأصلية مع `animate.enter` و`animate.leave` للرسوم المتحركة في كل الشيفرة الجديدة. تعرّف على المزيد في [دليل الرسوم المتحركة](/guide/animations) الجديد الخاص بالدخول والخروج. راجع أيضًا [الانتقال من الـ package الخاص بالرسوم المتحركة في Angular](guide/animations/migration) لتعرف كيف تبدأ الانتقال إلى رسوم CSS المتحركة الخالصة في تطبيقاتك.

تعلّمنا حتى الآن رسومًا متحركة بسيطة لعناصر (element) HTML منفردة.
ويتيح لك Angular أيضًا تحريك تسلسلات منسّقة، مثل شبكة كاملة أو قائمة من العناصر أثناء دخولها إلى صفحة ومغادرتها.
ويمكنك اختيار تشغيل عدة رسوم متحركة بالتوازي، أو تشغيل رسوم متحركة منفصلة بالتتابع، واحدة تلو الأخرى.

الدوال (function) التي تتحكم في تسلسلات الرسوم المتحركة المعقدة هي:

| الدوال                            | التفاصيل                                             |
| :-------------------------------- | :--------------------------------------------------- |
| `query()`                         | تعثر على عنصر HTML داخلي واحد أو أكثر.               |
| `stagger()`                       | تطبّق تأخيرًا متتاليًا على الرسوم المتحركة لعدة عناصر. |
| [`group()`](api/animations/group) | تشغّل عدة خطوات تحريك بالتوازي.                      |
| `sequence()`                      | تشغّل خطوات التحريك واحدة تلو الأخرى.                |

## الدالة query() {#the-query-function}

تعتمد معظم الرسوم المتحركة المعقدة على الدالة `query()` للعثور على العناصر (element) الأبناء (child) وتطبيق الرسوم المتحركة عليها. ومن الأمثلة الأساسية:

| الأمثلة                                 | التفاصيل                                                                                                                                                                    |
| :------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `query()` متبوعة بـ `animate()`        | تُستخدم للاستعلام عن عناصر HTML بسيطة وتطبيق الرسوم المتحركة عليها مباشرةً.                                                                                                 |
| `query()` متبوعة بـ `animateChild()`   | تُستخدم للاستعلام عن العناصر الأبناء التي طُبّقت عليها هي نفسها الـ metadata الخاص بالرسوم المتحركة، وإطلاق تلك الرسوم \(التي كانت ستحجبها رسوم العنصر الحالي/الأب لولا ذلك\). |

الوسيطة (argument) الأولى للدالة `query()` هي سلسلة نصية (string) لـ [محدِّد css](https://developer.mozilla.org/docs/Web/CSS/CSS_Selectors)، ويمكن أن تحتوي أيضًا على الـ tokens التالية الخاصة بـ Angular:

| الـ tokens                 | التفاصيل                                  |
| :------------------------- | :---------------------------------------- |
| `:enter` <br /> `:leave`   | للعناصر التي تدخل/تغادر.                  |
| `:animating`               | للعناصر التي تتحرك حاليًا.                |
| `@*` <br /> `@triggerName` | للعناصر التي لها أي trigger، أو trigger محدد. |
| `:self`                    | العنصر المتحرك نفسه.                      |

<docs-callout title="العناصر الداخلة والمغادرة">

لا يُعدّ كل عنصر ابن داخلًا/مغادرًا فعليًا؛ وقد يكون ذلك أحيانًا مخالفًا للبديهة ومربكًا. يُرجى الاطلاع على [توثيق الـ API الخاص بـ query](api/animations/query#entering-and-leaving-elements) لمزيد من المعلومات.

يمكنك أيضًا رؤية توضيح لهذا في مثال الرسوم المتحركة \(المقدَّم في [قسم المقدمة](guide/legacy-animations#about-this-guide) للرسوم المتحركة\) ضمن علامة التبويب Querying.

</docs-callout>

## تحريك عدة عناصر باستخدام الدالتين query() وstagger() {#animate-multiple-elements-using-query-and-stagger-functions}

بعد الاستعلام عن العناصر (element) الأبناء (child) عبر `query()`، تتيح لك الدالة `stagger()` تعريف فاصل زمني بين كل عنصر وآخر، فتتحرك العناصر بتأخير بينها.

يوضح المثال التالي كيفية استخدام الدالتين `query()` و`stagger()` لتحريك قائمة \(من الأبطال\) بإضافة أبطالها واحدًا تلو الآخر، مع تأخير بسيط، من الأعلى إلى الأسفل.

- استخدم `query()` للبحث عن عنصر يدخل الصفحة ويستوفي معايير معينة
- لكل عنصر من هذه العناصر، استخدم `style()` لتعيين النمط الأولي نفسه للعنصر.
  اجعله شفافًا واستخدم `transform` لإزاحته عن موضعه كي ينزلق إلى مكانه.

- استخدم `stagger()` لتأخير كل رسم متحرك بمقدار 30 ميلي ثانية
- حرّك كل عنصر على الشاشة لمدة 0.5 ثانية باستخدام منحنى تسارع (easing) مخصص، مع إظهاره تدريجيًا وإلغاء تحويله في الوقت نفسه

<docs-code header="hero-list-page.ts" path="adev/src/content/examples/animations/src/app/hero-list-page.ts" region="page-animations"/>

## التحريك المتوازي باستخدام الدالة group() {#parallel-animation-using-group-function}

رأيت كيف تضيف تأخيرًا بين كل رسم متحرك والذي يليه.
لكنك قد ترغب أيضًا في إعداد رسوم متحركة تحدث بالتوازي.
على سبيل المثال، قد ترغب في تحريك خاصيتين (property) من خصائص CSS للعنصر (element) نفسه مع استخدام دالة `easing` مختلفة لكل منهما.
ولهذا يمكنك استخدام الدالة [`group()`](api/animations/group) الخاصة بالرسوم المتحركة.

HELPFUL: تُستخدم الدالة [`group()`](api/animations/group) لتجميع _خطوات_ التحريك، وليس العناصر المتحركة.

يستخدم المثال التالي دوال [`group()`](api/animations/group) على كل من `:enter` و`:leave` لإعدادَي توقيت مختلفين، فيطبّق بذلك رسمين متحركين مستقلين على العنصر نفسه بالتوازي.

<docs-code header="hero-list-groups.ts (excerpt)" path="adev/src/content/examples/animations/src/app/hero-list-groups.ts" region="animationdef"/>

## الرسوم المتحركة المتتابعة مقابل المتوازية {#sequential-vs-parallel-animations}

قد تحدث في الرسوم المتحركة المعقدة أشياء كثيرة في الوقت نفسه.
ولكن ماذا لو أردت إنشاء رسم متحرك يتضمن عدة رسوم تحدث واحدة تلو الأخرى؟ استخدمت سابقًا [`group()`](api/animations/group) لتشغيل عدة رسوم متحركة كلها في الوقت نفسه، بالتوازي.

وهناك دالة (function) ثانية تسمى `sequence()` تتيح لك تشغيل تلك الرسوم نفسها واحدة تلو الأخرى.
داخل `sequence()`، تتكون خطوات التحريك من استدعاءات الدالتين `style()` أو `animate()`.

- استخدم `style()` لتطبيق بيانات النمط المقدَّمة فورًا.
- استخدم `animate()` لتطبيق بيانات النمط على مدى فترة زمنية معينة.

## مثال رسوم التصفية المتحركة {#filter-animation-example}

ألقِ نظرة على رسم متحرك آخر في صفحة المثال.
ضمن علامة التبويب Filter/Stagger، أدخل نصًا في مربع النص **Search Heroes**، مثل `Magnet` أو `tornado`.

تعمل التصفية في الوقت الفعلي أثناء كتابتك.
تغادر العناصر (element) الصفحة كلما كتبت حرفًا جديدًا وتزداد التصفية صرامة تدريجيًا.
وتعود قائمة الأبطال إلى الصفحة تدريجيًا كلما حذفت حرفًا في مربع التصفية.

يحتوي الـ HTML template على trigger اسمه `filterAnimation`.

<docs-code header="hero-list-page.html" path="adev/src/content/examples/animations/src/app/hero-list-page.html" region="filter-animations" language="angular-html"/>

يحتوي `filterAnimation` في الـ decorator الخاص بالـ component على ثلاثة انتقالات.

<docs-code header="hero-list-page.ts" path="adev/src/content/examples/animations/src/app/hero-list-page.ts" region="filter-animations"/>

تنفّذ الشيفرة في هذا المثال المهام التالية:

- تتخطى الرسوم المتحركة عندما يفتح المستخدم هذه الصفحة أو ينتقل إليها لأول مرة \(رسوم التصفية المتحركة تضيّق ما هو موجود فعلًا، لذا لا تعمل إلا على العناصر الموجودة بالفعل في الـ DOM\)
- تصفّي الأبطال بناءً على قيمة حقل إدخال البحث

عند كل تغيير:

- تخفي العنصر الذي يغادر الـ DOM بضبط عتامته (opacity) وعرضه (width) على 0
- تحرّك العنصر الداخل إلى الـ DOM خلال 300 ميلي ثانية.
  وأثناء الرسوم المتحركة، يأخذ العنصر عرضه وعتامته الافتراضيين.

- إذا كانت هناك عدة عناصر تدخل الـ DOM أو تغادره، تطبّق التحريك المتتالي على كل رسم متحرك بدءًا من أعلى الصفحة، بتأخير قدره 50 ميلي ثانية بين كل عنصر وآخر

## تحريك عناصر قائمة يُعاد ترتيبها {#animating-the-items-of-a-reordering-list}

على الرغم من أن Angular يحرّك عناصر (element) قائمة `*ngFor` بشكل صحيح دون إعداد إضافي، فإنه لن يستطيع ذلك إذا تغير ترتيبها.
وذلك لأنه لن يتمكن من تمييز كل عنصر من غيره، مما يؤدي إلى رسوم متحركة معطوبة.
والطريقة الوحيدة لمساعدة Angular على تتبع هذه العناصر هي إسناد `TrackByFunction` إلى الـ directive `NgForOf`.
يضمن ذلك أن يميّز Angular دائمًا كل عنصر من غيره، فيتمكن من تطبيق الرسوم المتحركة الصحيحة على العناصر الصحيحة طوال الوقت.

IMPORTANT: إذا كنت بحاجة إلى تحريك عناصر قائمة `*ngFor` وكان من المحتمل أن يتغير ترتيبها أثناء وقت التشغيل (runtime)، فاستخدم `TrackByFunction` دائمًا.

## الرسوم المتحركة والـ view encapsulation للـ component {#animations-and-component-view-encapsulation}

تعتمد رسوم Angular المتحركة على بنية الـ DOM للـ components ولا تأخذ [الـ view encapsulation](guide/components/styling#style-scoping) في الحسبان مباشرةً، وهذا يعني أن الـ components التي تستخدم `ViewEncapsulation.Emulated` تتصرف تمامًا كما لو كانت تستخدم `ViewEncapsulation.None` (أما `ViewEncapsulation.ShadowDom` و`ViewEncapsulation.ExperimentalIsolatedShadowDom` فيتصرفان بشكل مختلف كما سنناقش بعد قليل).

على سبيل المثال، إذا طُبّقت الدالة `query()` (التي سترى المزيد عنها في بقية دليل الرسوم المتحركة) في أعلى شجرة (tree) من الـ components التي تستخدم الـ emulated view encapsulation، فسيتمكن هذا الاستعلام من تحديد (وبالتالي تحريك) عناصر (element) DOM في أي عمق من الشجرة.

في المقابل، يغير `ViewEncapsulation.ShadowDom` و`ViewEncapsulation.ExperimentalIsolatedShadowDom` بنية الـ DOM للـ component بـ "إخفاء" عناصر DOM داخل عناصر [`ShadowRoot`](https://developer.mozilla.org/docs/Web/API/ShadowRoot). وتمنع هذه التغييرات في الـ DOM فعلًا جزءًا من تنفيذ الرسوم المتحركة من العمل بشكل صحيح، لأنه يعتمد على بنى DOM بسيطة ولا يأخذ عناصر `ShadowRoot` في الحسبان. لذلك يُنصح بتجنب تطبيق الرسوم المتحركة على الـ views التي تتضمن components تستخدم الـ view encapsulation من نوع ShadowDom.

## ملخص تسلسل الرسوم المتحركة {#animation-sequence-summary}

تبدأ دوال (function) Angular لتحريك عدة عناصر (element) بالدالة `query()` للعثور على العناصر الداخلية؛ مثل جمع كل الصور داخل `<div>`.
أما الدوال المتبقية، `stagger()` و[`group()`](api/animations/group) و`sequence()`، فتطبّق التحريك المتتالي أو تتيح لك التحكم في كيفية تطبيق خطوات التحريك المتعددة.

## المزيد عن رسوم Angular المتحركة {#more-on-angular-animations}

قد يهمك أيضًا ما يلي:

<docs-pill-row>
  <docs-pill href="guide/legacy-animations" title="مقدمة إلى رسوم Angular المتحركة"/>
  <docs-pill href="guide/legacy-animations/transition-and-triggers" title="الانتقالات والـ triggers"/>
  <docs-pill href="guide/legacy-animations/reusable-animations" title="رسوم متحركة قابلة لإعادة الاستخدام"/>
  <docs-pill href="guide/routing/route-transition-animations" title="رسوم انتقال الـ routes المتحركة"/>
  <docs-pill href="guide/animations/migration" title="الانتقال إلى رسوم CSS المتحركة الأصلية"/>
</docs-pill-row>
