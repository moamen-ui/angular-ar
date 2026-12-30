<docs-decorative-header title="خارطة طريق Angular" imgSrc="adev/src/assets/images/roadmap.svg"> <!-- markdownlint-disable-line -->
تعرَّف على الطريقة التي يبني بها فريق Angular زخمه على الويب.
</docs-decorative-header>

بما أن Angular مشروع مفتوح المصدر، فإن الإيداعات اليومية وطلبات السحب (PRs) والزخم كلها يمكن تتبّعها على GitHub. ولزيادة الشفافية حول ارتباط هذا العمل اليومي بمستقبل إطار العمل (framework)، تجمع خارطة طريقنا رؤية الفريق الحالية وما يخطّط له مستقبلًا.

لا ترتبط المشاريع التالية بإصدار معيّن من Angular. سنطلقها عند اكتمالها، وستكون جزءًا من إصدار محدّد بحسب جدول الإصدارات لدينا، باتباع نظام الترقيم الدلالي للإصدارات (semantic versioning). فمثلًا، نطلق الميزات في الإصدار الفرعي التالي (minor) بعد اكتمالها، أو في الإصدار الرئيسي التالي (major) إذا كانت تتضمّن تغييرات كاسرة للتوافق (breaking change).

لدى Angular حاليًا ثلاثة أهداف لإطار العمل:

1. تحسين [تجربة المطورين مع الذكاء الاصطناعي](/ai)
1. تحسين [تجربة مطوّري Angular](#improving-the-angular-developer-experience)
1. تحسين أداء إطار العمل

تابع القراءة لتعرف كيف نخطّط لتحقيق هذه الأهداف من خلال أعمال مشاريع محددة.

## استكشف Angular الحديث {#explore-modern-angular}

ابدأ التطوير بأحدث ميزات Angular من خارطة طريقنا. تمثّل هذه القائمة الحالة الراهنة للميزات الجديدة في خارطة الطريق:

### متاحة للتجربة {#available-to-experiment-with}

- [Web MCP](/ai/webmcp)

### جاهزة للإنتاج {#production-ready}

- [Signal Forms](/guide/forms/signals/overview)
- [الـ Resource API](/guide/signals/resource)
- [httpResource](/api/common/http/httpResource)
- [الـ zoneless change detection](/guide/zoneless)
- [الـ Linked Signal API](/guide/signals/linked-signal)
- [الـ incremental hydration](/guide/incremental-hydration)
- [الـ Effect API](/api/core/effect)
- [الـ event replay مع SSR](/api/platform-browser/withEventReplay)
- [الـ render mode على مستوى الـ route](/guide/ssr)

## تحسين تجربة الذكاء الاصطناعي لمطوّري Angular {#improving-the-ai-experience-for-angular-developers}

### تقديم أفضل ما في الذكاء الاصطناعي إلى Angular {#bringing-the-best-of-ai-to-angular}

<docs-card-container>
  <docs-card title="Angular المدعوم بالذكاء الاصطناعي">
  ما زال الذكاء الاصطناعي يشكّل مشهد التطوير. فقد غيّر طريقة تطويرنا للتطبيقات وأنواع تجارب المستخدم الممكنة. ونخطّط لتقديم أفضل دعم لمجتمع المطوّرين في البرمجة بمساعدة الذكاء الاصطناعي وفي دمج الذكاء الاصطناعي في تطبيقاتهم.
  </docs-card>
  <docs-card title="التطوير بالذكاء الاصطناعي">
  سيواصل الفريق تطوير عمليات تكامل ذات قيمة مع أدوات مثل Google AI Studio وGemini CLI وأدوات أخرى تعتمد على الوكلاء، مثل الـ Agentic IDEs كـ Antigravity. ونخطّط لإطلاق حلول تبقى متوافقة مع هذه الصناعة السريعة التطور. ومن أمثلتها مهارات الوكلاء، وميزات MCP الجديدة، والـ AI SDKs.
  </docs-card>
  <docs-card title="توليد الشيفرة">
  [بناءً على أبحاثنا](https://blog.angular.dev/beyond-the-horizon-how-angular-is-embracing-ai-for-next-gen-apps-7a7ed706e1a3)، فإن جودة توليد الشيفرة لـ Angular عالية بالفعل مع النماذج اللغوية الكبيرة (LLMs) الحديثة. وسنواصل استثمارنا في تحسين توليد الشيفرة لـ Angular. وهذا يعني أننا سنقيّم جودة توليد الشيفرة بانتظام باستخدام النماذج الحالية، ونعمل على تحسينها من خلال تعليمات النظام والتوثيق وتغييرات موجّهة في إطار العمل (framework).
  </docs-card>
  <docs-card title="تجارب مدعومة بالذكاء الاصطناعي">
  هناك أفق جديد يستكشفه مطوّرو Angular بمفاهيم جديدة مثل توليد واجهة المستخدم ديناميكيًا (Dynamic UI generation). وقد بدأنا ببناء دعم Angular لـ A2UI، ونبحث بنشاط عن فرص إضافية لدعم تجارب التطبيقات الحديثة.
  </docs-card>
</docs-card-container>

## تحسين تجربة مطوّري Angular {#improving-the-angular-developer-experience}

### سرعة عمل المطوّر {#developer-velocity}

<docs-card-container>
  <docs-card title="المصرِّف">
    أمضت Microsoft العام الماضي في نقل مصرِّف (compiler) TypeScript إلى لغة Go، مع وعد بتسريع يتراوح بين 5 و10 أضعاف لعمليات ترجمة TypeScript المعتادة. ولعل Angular من أعمق الأطر تكاملًا مع مصرِّف TypeScript، ما سيتطلّب تغييرات معمارية أكبر لدعم سير العمل الجديد المعتمد على tsgo في كلٍّ من المصرِّف والـ language service.

نحن بصدد بناء نماذج أولية واستكشاف الشكل الذي سيكون عليه هذا الدعم، وسنقدّم مصرِّفًا لـ Angular متوافقًا مع tsgo يجلب إلى منظومة Angular مزايا الأداء التي يحقّقها النقل الأصلي (native port) الذي أجرته Microsoft.
</docs-card>

  <docs-card title="توافق أفضل مع المنظومة">
    يمزج المطوّرون بين الشيفرة المولّدة بالذكاء الاصطناعي والشيفرة المكتوبة يدويًا، ويريدون الاستفادة من المكتبات الشائعة ودمج التجارب الجديدة بسرعة. يريد Angular الاندماج جيدًا في هذه المنظومة، إذ ينبغي أن يتمكّن المطوّرون من استخدام الأدوات التي يحبّونها، والجمع بين أطر العمل (framework) المختلفة وفق متطلباتهم.

ضمن هذا المشروع، سنستكشف متطلبات التشغيل البيني بين أطر العمل ومتطلبات أدوات البناء لدينا لتحسين توافقنا.

  </docs-card>

  <docs-card title="الـ components">
  أطلقنا في Angular v21 مكتبة Angular Aria في معاينة للمطورين (developer preview)، وهي تقدّم ثمانية أنماط لـ headless components تراعي إمكانية الوصول (accessibility). وفي Angular v22 رقّينا Angular Aria إلى الحالة المستقرة (stable)، ونخطّط لتقديم أنماط جديدة عند الحاجة. نريد أن نمنح المطوّرين أساسًا متينًا لتطوير الـ components الخاصة بهم باستخدام Angular Aria، فنحن نوفّر التفاعلات وأنت تضيف المظهر الذي يناسب أنظمة التصميم لديك. وسيكون أمام المطوّرين خيار تطوير components مخصصة باستخدام Angular Aria، أو استخدام أنماط التفاعل من CDK، أو استخدام components من Material جاهزة التنسيق.

أما فيما يخص إمكانية الوصول، فنحن نقيّم الـ components والأنماط باستمرار وفق معايير إمكانية الوصول مثل WCAG، ونعمل على إصلاح أي مشكلات تظهر من هذه العملية.
</docs-card>
</docs-card-container>

### تحسين الأدوات {#improve-tooling}

<docs-card-container>
  <docs-card title="تحديث أدوات اختبار الوحدات باستخدام ng test">
  بعد الإصدار المستقر (stable) لـ Vitest في Angular v21، أصبح Vitest الآن الـ test runner الأساسي لدينا. ونركّز حاليًا على ترقية أداة الـ migration التجريبية (experimental) من Karma إلى Vitest إلى الحالة المستقرة، إضافةً إلى استقصاء ميزات جديدة لزيادة صقل سير عمل الاختبار لدى المطوّرين وتحسينه.
</docs-card>
</docs-card-container>

## المشاريع المكتملة {#completed-projects}

<docs-card-container>

  <docs-card title="Signal Forms" href="/guide/forms/signals/overview" link="اكتمل في 2026">
  أصبح Signal Forms مستقرًا (stable) الآن. يتيح هذا النهج الجديد للمطوّرين إدارة حالة (state) النماذج باستخدام الـ signals، ما يوفّر تجربة مريحة في إنشاء النماذج. رقّينا Signal Forms إلى الحالة المستقرة وحسّنّا التشغيل البيني مع الـ reactive forms، ما يمكّن الفرق من الانتقال بالنماذج الكبيرة تدريجيًا بالوتيرة التي تناسبها.
  </docs-card>

  <docs-card title="التفاعلية" href="/guide/signals" link="اكتمل في 2026">
  قدّمنا الـ signal APIs الجديدة، `resource()` و`httpResource()`، للتعامل المرن مع البيانات غير المتزامنة (asynchronous). ورقّينا هذه الـ APIs إلى الحالة المستقرة للمطوّرين.
  </docs-card>

  <docs-card title="الـ change detection" href="/api/core/ChangeDetectionStrategy" link="اكتمل في 2026">
  بعد أن أصبح الـ zoneless مستقرًا وافتراضيًا، جعلنا استراتيجية الـ change detection الافتراضية `OnPush`، اتباعًا لأفضل الممارسات الحالية. كما أعدنا تسمية `ChangeDetectionStrategy.Default` إلى `ChangeDetectionStrategy.Eager`.

[انظر نقاش RFC للاطلاع على التفاصيل](https://github.com/angular/angular/discussions/66779).
</docs-card>

  <docs-card title="تصحيح أخطاء الـ signals في Angular DevTools" link="اكتمل في 2026">
  أضفنا أدوات أفضل لتصحيح أخطاء الـ signals باستخدام Angular DevTools. ويشمل هذا التغيير واجهة مستخدم جديدة لفحص الـ signals وتصحيح أخطائها.
  </docs-card>

  <docs-card title="تحسين HMR (إعادة التحميل الفوري للـ modules)" href="https://github.com/angular/angular/issues/39367#issuecomment-1439537306" link="اكتمل في 2025">
  نعمل على تسريع دورة التعديل والتحديث بتفعيل الـ hot module replacement. في Angular v19 أطلقنا دعمًا أوليًا لـ HMR الخاص بـ CSS والـ templates، وفي v20 رقّينا HMR الخاص بالـ templates إلى الحالة المستقرة. وسنواصل جمع الملاحظات للتأكد من أننا نلبّي احتياجات المطوّرين قبل أن نعدّ هذا المشروع مكتملًا.
</docs-card>

<docs-card title="الـ zoneless في Angular"  link="اكتمل في الربع الرابع 2025">
أطلقنا في v18 دعمًا تجريبيًا (experimental) لـ zoneless في Angular. وهو يمكّن المطوّرين من استخدام إطار العمل (framework) دون تضمين zone.js في الـ bundle، ما يحسّن الأداء وتجربة تصحيح الأخطاء والتشغيل البيني. وضمن الإصدار الأولي أضفنا أيضًا دعم zoneless إلى Angular CDK وAngular Material.

وفي v19 أضفنا دعم zoneless إلى الـ server-side rendering، وعالجنا بعض الحالات الحدّية، وأنشأنا schematic لإنشاء مشاريع zoneless. كما نقلنا <a href="https://fonts.google.com/" target="_blank">Google Fonts</a> إلى zoneless، فتحسّن الأداء وتجربة المطوّر، وتمكّنّا من تحديد الثغرات التي نحتاج إلى معالجتها قبل نقل هذه الميزة إلى معاينة المطورين (developer preview).

بدءًا من Angular v20.2، أصبح الـ zoneless في Angular مستقرًا، ويتضمّن تحسينات في معالجة الأخطاء والـ server-side rendering.
</docs-card>

<docs-card title="إعداد الـ routes على الخادم" link="اكتمل في الربع الثاني 2025"  >
نعمل على تفعيل إعداد أكثر سلاسة للـ routes على الخادم (server). ونريد أن يصبح التصريح بالـ routes التي تُعرض بالـ server-side rendering أو بالـ prerendering أو بالـ client-side rendering أمرًا بسيطًا للغاية.

في Angular v19 أطلقنا معاينة للمطورين للـ render mode على مستوى الـ route، الذي يتيح لك أن تحدّد بدقة الـ routes التي تريد أن يعرضها Angular بالـ prerendering أو بالـ server-side rendering أو بالـ client-side rendering. وفي Angular v20 رقّيناه إلى الحالة المستقرة.
</docs-card>
<docs-card title="تفعيل الـ incremental hydration" link="اكتمل في الربع الثاني 2025">
في v17 أخرجنا الـ hydration من مرحلة معاينة المطورين، ونلاحظ باستمرار تحسينات بنسبة 40-50% في LCP. ومنذ ذلك الحين بدأنا ببناء نماذج أولية للـ incremental hydration، وشاركنا عرضًا توضيحيًا على المسرح في ng-conf.

في v19 أطلقنا الـ incremental hydration في وضع معاينة المطورين، بالاعتماد على كتل `@defer`. وفي Angular v20 رقّيناه إلى الحالة المستقرة!
</docs-card>
<docs-card title="تقديم الـ signals في Angular" link="اكتمل في الربع الثاني 2025" href="https://github.com/angular/angular/discussions/49685">
يعيد هذا المشروع التفكير في نموذج التفاعلية (reactivity) في Angular بإدخال الـ signals بوصفها وحدة أساسية للتفاعلية. وقد أثمر التخطيط الأولي مئات النقاشات والمحادثات مع المطوّرين وجلسات الملاحظات ودراسات تجربة المستخدم، وسلسلة من طلبات التعليقات (RFCs) التي تلقّت أكثر من 1,000 تعليق.

وفي Angular v20 رقّينا جميع وحدات التفاعلية الأساسية إلى الحالة المستقرة، بما فيها signal وeffect وlinkedSignal والـ queries المعتمدة على الـ signals والـ inputs.
</docs-card>
<docs-card title="دعم السحب والإفلات ثنائي الأبعاد" link="اكتمل في الربع الثاني 2024" href="https://github.com/angular/components/issues/13372">
ضمن هذا المشروع، طبّقنا دعم الاتجاهات المختلطة في السحب والإفلات الخاص بـ Angular CDK. وهذه من أكثر الميزات طلبًا في المستودع.
</docs-card>
<docs-card title="الـ event replay مع SSR والـ prerendering" link="اكتمل في الربع الرابع 2024" href="api/platform-browser/withEventReplay">
قدّمنا في v18 وظيفة الـ event replay عند استخدام الـ server-side rendering أو الـ prerendering. ونعتمد في هذه الميزة على وحدة إرسال الأحداث الأساسية (event dispatch primitive) (المعروفة سابقًا باسم jsaction) المستخدمة في Google.com.

وفي Angular v19 رقّينا الـ event replay إلى الحالة المستقرة وفعّلناه افتراضيًا في جميع المشاريع الجديدة.
</docs-card>
<docs-card title="دمج Angular Language Service مع الـ schematics" link="اكتمل في الربع الرابع 2024">
لتسهيل استخدام المطوّرين للـ APIs الحديثة في Angular، مكّنّا التكامل بين Angular Language Service والـ schematics، ما يتيح لك إعادة هيكلة تطبيقك بنقرة واحدة.
</docs-card>
<docs-card title="تبسيط استيرادات الـ standalone components باستخدام الـ language service" link="اكتمل في الربع الرابع 2024">
ضمن هذه المبادرة، يستورد الـ language service الـ components والـ pipes تلقائيًا في التطبيقات من نوع standalone والتطبيقات المعتمدة على NgModule. إضافةً إلى ذلك، أضفنا تشخيصًا للـ templates يُبرز الاستيرادات غير المستخدمة في الـ standalone components، ما يُفترض أن يساعد على تصغير الـ bundles الخاصة بالتطبيقات.
</docs-card>
<docs-card title="متغيّرات الـ template المحلية" link="اكتمل في الربع الثالث 2024">
أطلقنا دعم المتغيّرات (variable) المحلية في الـ templates في Angular، انظر [`@let`](/api/core/@let) لمزيد من المعلومات.
</docs-card>
<docs-card title="توسيع قابلية تخصيص Angular Material" link="اكتمل في الربع الثاني 2024" href="https://material.angular.dev/guide/theming">
لتوفير تخصيص أفضل للـ components في Angular Material وتفعيل إمكانات Material 3، سنتعاون مع فريق Material Design في Google على تعريف الـ APIs للتنسيق المعتمدة على الـ tokens.

في v17.2 شاركنا دعمًا تجريبيًا لـ Angular Material 3، وفي v18 رقّيناه إلى الحالة المستقرة.
</docs-card>
<docs-card title="تقديم التحميل المؤجل" link="اكتمل في الربع الثاني 2024" href="guide/templates/defer">
أطلقنا في v17 الـ deferrable views في معاينة للمطورين، وهي توفّر API مريحًا لتأجيل تحميل الشيفرة. وفي v18 مكّنّا الـ deferrable views لمطوّري المكتبات ورقّينا الـ API إلى الحالة المستقرة.
</docs-card>
<docs-card title="دعم iframe في Angular DevTools" link="اكتمل في الربع الثاني 2024">
مكّنّا تصحيح أخطاء تطبيقات Angular المضمّنة داخل iframe في الصفحة وتحليل أدائها.
</docs-card>
<docs-card title="أتمتة انتقال مشاريع الـ hybrid rendering الحالية إلى esbuild وvite" link="اكتمل في الربع الثاني 2024" href="tools/cli/build-system-migration">
أطلقنا في v17 الـ application builder المعتمد على vite وesbuild، وفعّلناه افتراضيًا في المشاريع الجديدة. وهو يحسّن وقت البناء (build time) للمشاريع التي تستخدم الـ hybrid rendering بنسبة تصل إلى 87%. وضمن v18 أطلقنا schematics ودليلًا للانتقال بالمشاريع الحالية التي تستخدم الـ hybrid rendering إلى مسار البناء الجديد.
</docs-card>
<docs-card title="جعل Angular.dev الموطن الرسمي لمطوّري Angular" link="اكتمل في الربع الثاني 2024" href="https://goo.gle/angular-dot-dev">
Angular.dev هو الموقع والنطاق والموطن الجديد للتطوير باستخدام Angular. ويحتوي الموقع الجديد على توثيق محدَّث ودروس تعليمية وإرشادات ستساعد المطوّرين على البناء بأحدث ميزات Angular.
</docs-card>
<docs-card title="تقديم الـ control flow المدمج" link="اكتمل في الربع الثاني 2024" href="guide/templates/control-flow">
أطلقنا في v17 إصدار معاينة للمطورين لـ control flow جديد. وهو يحقّق تحسينات كبيرة في الأداء ويجعل كتابة الـ templates أكثر سلاسة. كما وفّرنا migration للـ directives الحالية `*ngIf` و`*ngFor` و`*ngSwitch` يمكنك تشغيله لنقل مشروعك إلى التنفيذ الجديد. واعتبارًا من v18 أصبح الـ control flow المدمج مستقرًا.
</docs-card>
<docs-card title="تحديث درس البدء" link="اكتمل في الربع الرابع 2023">
على مدى الربعين الماضيين، طوّرنا درسًا تعليميًا جديدًا [مرئيًا](https://www.youtube.com/watch?v=xAT0lHYhHMY&list=PL1w1q3fL4pmj9k1FrJ3Pe91EPub2_h4jF) و[نصيًا](/tutorials/learn-angular) يعتمد على الـ standalone components.
</docs-card>
<docs-card title="استقصاء الـ bundlers الحديثة" link="اكتمل في الربع الرابع 2023" href="guide/hydration">
في Angular v16، أطلقنا معاينة للمطورين لـ builder يعتمد على esbuild ويدعم `ng build` و`ng serve`. ويستخدم خادم التطوير `ng serve` أداة Vite وترجمة متعددة الملفات بواسطة esbuild ومصرِّف (compiler) Angular. وفي v17 أخرجنا أدوات البناء من مرحلة معاينة المطورين وفعّلناها افتراضيًا في المشاريع الجديدة.
</docs-card>
<docs-card title="تقديم APIs لتصحيح أخطاء الـ dependency injection" link="اكتمل في الربع الرابع 2023" href="tools/devtools">
لتحسين أدوات تصحيح الأخطاء في Angular وAngular DevTools، سنعمل على APIs تتيح الوصول إلى وقت التشغيل (runtime) الخاص بالـ dependency injection. وضمن المشروع، سنوفّر دوالّ (function) لتصحيح الأخطاء تتيح لنا استكشاف التسلسل الهرمي للـ injectors والـ dependencies عبر الـ providers المرتبطة بها. واعتبارًا من v17، أطلقنا ميزة تمكّننا من الربط بدورة حياة (lifecycle) الـ dependency injection. وأطلقنا كذلك تصورًا مرئيًا لشجرة (tree) الـ injectors وإمكانية فحص الـ providers المصرَّح بها داخل كل عقدة (node) على حدة،
</docs-card>
<docs-card title="تحسين التوثيق والـ schematics للـ standalone components" link="اكتمل في الربع الرابع 2023" href="essentials/components">
أطلقنا معاينة للمطورين لمجموعة الـ schematics `ng new --standalone`، التي تتيح لك إنشاء تطبيقات خالية من NgModules. وفي v17 حوّلنا صيغة كتابة التطبيقات الجديدة إلى الـ standalone APIs وغيّرنا التوثيق ليعكس هذه التوصية. إضافةً إلى ذلك، أطلقنا schematics تدعم تحديث التطبيقات الحالية إلى الـ standalone components والـ directives والـ pipes. ومع أن NgModules ستبقى موجودة في المستقبل المنظور، فإننا نوصيك باستكشاف فوائد الـ APIs الجديدة لتحسين تجربة المطوّر والاستفادة من الميزات الجديدة التي نبنيها لها.
</docs-card>
<docs-card title="استكشاف تحسينات الـ hydration والـ server-side rendering" link="اكتمل في الربع الرابع 2023">
في v16 أطلقنا معاينة للمطورين للـ hydration الكامل غير الهدّام، انظر [دليل الـ hydration](guide/hydration) و[مقالة المدونة](https://blog.angular.dev/whats-next-for-server-side-rendering-in-angular-2a6f27662b67) لمزيد من المعلومات. ونرى بالفعل تحسينات كبيرة في مؤشرات Core Web Vitals، بما فيها [LCP](https://web.dev/lcp) و[CLS](https://web.dev/cls). وفي الاختبارات المعملية، لاحظنا باستمرار تحسّنًا بنسبة 45% في LCP لتطبيق واقعي.

وفي v17 أطلقنا الـ hydration خارج معاينة المطورين وأجرينا سلسلة من التحسينات في جانب الـ server-side rendering، منها: اكتشاف الـ routes وقت التشغيل لـ SSG، وأوقات بناء أسرع بنسبة تصل إلى 87% لتطبيقات الـ hybrid rendering، ومطالبة تفاعلية تمكّن الـ hybrid rendering في المشاريع الجديدة.
</docs-card>
<docs-card title="الـ hydration الكامل غير الهدّام للتطبيق" link="اكتمل في الربع الأول 2023" href="guide/hydration">
في v16 أطلقنا معاينة للمطورين للـ hydration الكامل غير الهدّام، الذي يتيح لـ Angular إعادة استخدام عقد DOM الموجودة في صفحة معروضة عبر الـ server-side rendering، بدلًا من إعادة إنشاء التطبيق من الصفر. انظر المعلومات الإضافية في دليل الـ hydration.
</docs-card>
<docs-card title="تحسينات في الـ image directive" link="اكتمل في الربع الأول 2023" href="guide/image-optimization">
أطلقنا الـ image directive في Angular بحالة مستقرة في v15. وقدّمنا ميزة جديدة هي وضع الملء (fill mode) الذي يمكّن الصور من ملاءمة الحاوية الأب (parent) بدلًا من تحديد أبعاد صريحة لها. وخلال الشهرين الماضيين، نقل فريق Chrome Aurora الـ directive إلى الإصدار v12 وما بعده.
</docs-card>
<docs-card title="إعادة هيكلة التوثيق" link="اكتمل في الربع الأول 2023" href="https://angular.io">
ضمان أن يندرج كل التوثيق الحالي ضمن مجموعة متسقة من أنواع المحتوى. وتحويل التوثيق الذي أُفرط فيه باستخدام أسلوب الدروس التعليمية إلى موضوعات مستقلة. ونريد أن نضمن أن يكون المحتوى خارج الدروس الرئيسية مكتفيًا بذاته دون ارتباط وثيق بسلسلة من الأدلة. في الربع الثاني من 2022 أعدنا هيكلة محتوى الـ templates والـ dependency injection. وفي الربع الأول من 2023 حسّنّا أدلة HTTP، وبهذا نعلّق مشروع إعادة هيكلة التوثيق.
</docs-card>
<docs-card title="تحسين أداء الصور" link="اكتمل في الربع الرابع 2022" href="guide/image-optimization">
يعمل فريقا Aurora وAngular على تنفيذ image directive يهدف إلى تحسين مؤشرات Core Web Vitals. وقد أطلقنا إصدارًا مستقرًا من الـ image directive في v15.
</docs-card>
<docs-card title="CSS الحديث" link="اكتمل في الربع الرابع 2022" href="https://blog.angular.dev/modern-css-in-angular-layouts-4a259dca9127">
تتطوّر منظومة الويب باستمرار، ونريد أن يعكس Angular أحدث المعايير. ونهدف في هذا المشروع إلى تقديم إرشادات حول استخدام ميزات CSS الحديثة في Angular لضمان اتباع المطوّرين أفضل الممارسات في التخطيط والتنسيق وغيرهما. وقد شاركنا إرشادات رسمية للتخطيط، وضمن المبادرة توقفنا عن نشر flex layout.
</docs-card>
<docs-card title="دعم إضافة الـ directives إلى الـ host elements" link="اكتمل في الربع الرابع 2022" href="guide/directives/directive-composition-api">
من الميزات المطلوبة منذ زمن طويل القدرة على إضافة الـ directives إلى الـ host elements. تتيح هذه الميزة للمطوّرين تعزيز الـ components الخاصة بهم بسلوكيات إضافية دون استخدام الوراثة. وفي v15 أطلقنا الـ directive composition API، الذي يمكّن من تعزيز الـ host elements بالـ directives.
</docs-card>
<docs-card title="الـ stack traces الأفضل" link="اكتمل في الربع الرابع 2022" href="https://developer.chrome.com/blog/devtools-better-angular-debugging/">
يعمل فريقا Angular وChrome DevTools معًا على إتاحة stack traces أكثر قابلية للقراءة لرسائل الأخطاء. وفي v15 أطلقنا stack traces محسّنة ذات صلة ومترابطة. وفي مبادرة أقل أولوية، سنستكشف كيف نجعل الـ stack traces أكثر وضوحًا بتوفير أسماء أدقّ لإطارات الاستدعاء الخاصة بالـ templates.
</docs-card>
<docs-card title="تعزيز الـ components في Angular Material بدمج MDC Web" link="اكتمل في الربع الرابع 2022" href="https://material.angular.dev/guide/mdc-migration">
MDC Web مكتبة أنشأها فريق Material Design في Google توفّر وحدات أساسية قابلة لإعادة الاستخدام لبناء components من Material Design. ويدمج فريق Angular هذه الوحدات في Angular Material. ويجعل استخدام MDC Web مكتبة Angular Material أكثر توافقًا مع مواصفة Material Design، ويوسّع إمكانية الوصول (accessibility)، ويحسّن جودة الـ components، ويزيد سرعة عمل فريقنا.
</docs-card>
<docs-card title="تنفيذ APIs تجعل NgModules اختيارية" link="اكتمل في الربع الرابع 2022" href="https://blog.angular.dev/angular-v15-is-now-available-df7be7f2f4c8">
في إطار تبسيط Angular، نعمل على تقديم APIs تتيح للمطوّرين إعداد التطبيقات وإنشاء نسخ من الـ components واستخدام الـ router دون NgModules. ويقدّم Angular v14 معاينة للمطورين للـ APIs الخاصة بالـ standalone components والـ directives والـ pipes. وخلال الأرباع القليلة القادمة سنجمع ملاحظات المطوّرين وننهي المشروع بجعل هذه الـ APIs مستقرة. وفي الخطوة التالية سنعمل على تحسين حالات استخدام مثل TestBed وعناصر Angular (Angular elements) وغيرها.
</docs-card>
<docs-card title="السماح بالـ binding إلى الحقول المحمية في الـ templates" link="اكتمل في الربع الثاني 2022" href="guide/templates/binding">
لتحسين التغليف في الـ components الخاصة بـ Angular، مكّنّا الـ binding إلى الأعضاء المحمية (protected) في نسخة الـ component. وبهذا لن تضطرّ بعد الآن إلى كشف حقل أو دالة بوصفها عامة (public) كي تستخدمها داخل الـ templates.
</docs-card>
<docs-card title="نشر أدلة عن المفاهيم المتقدمة" link="اكتمل في الربع الثاني 2022" href="https://angular.io/guide/change-detection">
إعداد دليل متعمّق عن الـ change detection ونشره. وإعداد محتوى حول تحليل أداء تطبيقات Angular. وتغطية كيفية تفاعل الـ change detection مع Zone.js وشرح متى يُشغَّل، وكيف تُقاس مدته، إضافةً إلى الممارسات الشائعة لتحسين الأداء.
</docs-card>
<docs-card title="إطلاق الأنواع الصارمة لـ @angular/forms" link="اكتمل في الربع الثاني 2022" href="guide/forms/typed-forms">
في الربع الرابع من 2021 صمّمنا حلًا لإدخال الأنواع (type) الصارمة على النماذج، وفي الربع الأول من 2022 اختتمنا طلب التعليقات المقابل. ونعمل حاليًا على تنفيذ استراتيجية إطلاق مع خطوة migration آلية تمكّن التحسينات في المشاريع الحالية. ونختبر الحل أولًا على أكثر من 2,500 مشروع في Google لضمان مسار migration سلس للمجتمع الخارجي.
</docs-card>
<docs-card title="إزالة View Engine القديم" link="اكتمل في الربع الأول 2022" href="https://blog.angular.dev/angular-v15-is-now-available-df7be7f2f4c8">
بعد اكتمال انتقال جميع أدواتنا الداخلية إلى Ivy، سنزيل View Engine القديم لتقليل العبء المفاهيمي في Angular، وتصغير حجم الـ package، وخفض تكلفة الصيانة، وتقليل تعقيد قاعدة الشيفرة.
</docs-card>
<docs-card title="نموذج ذهني مبسَّط لـ Angular مع NgModules اختيارية" link="اكتمل في الربع الأول 2022" href="https://blog.angular.dev/angular-v15-is-now-available-df7be7f2f4c8">
لتبسيط النموذج الذهني لـ Angular ورحلة تعلّمه، سنعمل على جعل NgModules اختيارية. ويتيح هذا العمل للمطوّرين تطوير standalone components وتنفيذ API بديل للتصريح بنطاق ترجمة الـ component. بدأنا هذا المشروع بنقاشات تصميم عالية المستوى دوّنّاها في طلب تعليقات.
</docs-card>
<docs-card title="تصميم الأنواع الصارمة لـ @angular/forms" link="اكتمل في الربع الأول 2022" href="guide/forms/typed-forms">
سنعمل على إيجاد طريقة لتطبيق تحقق أكثر صرامة من الأنواع على الـ reactive forms بأقل قدر من الآثار غير المتوافقة مع الإصدارات السابقة. وبهذا نتيح للمطوّرين اكتشاف مزيد من المشكلات أثناء التطوير، ونوفّر دعمًا أفضل لمحرّرات النصوص والـ IDE، ونحسّن التحقق من الأنواع في الـ reactive forms.
</docs-card>
<docs-card title="تحسين تكامل Angular DevTools مع إطار العمل" link="اكتمل في الربع الأول 2022" href="tools/devtools">
لتحسين تكامل Angular DevTools مع إطار العمل، نعمل على نقل قاعدة الشيفرة إلى المستودع الأحادي angular/angular. ويشمل ذلك نقل Angular DevTools إلى Bazel ودمجه في العمليات الحالية ومسار CI.
</docs-card>
<docs-card title="إطلاق تشخيصات المصرِّف المتقدمة" link="اكتمل في الربع الأول 2022" href="extended-diagnostics">
توسيع تشخيصات مصرِّف Angular لتتجاوز التحقق من الأنواع. وإدخال فحوصات أخرى لسلامة الشيفرة ومطابقتها، لتعزيز ضمان سلامتها واتباع أفضل الممارسات.
</docs-card>
<docs-card title="تحديث استراتيجيتنا للاختبار الشامل" link="اكتمل في الربع الثالث 2021" href="guide/testing">
لضمان تقديم استراتيجية للاختبار الشامل (end-to-end test) تصمد في المستقبل، نريد تقييم وضع Protractor وابتكارات المجتمع وأفضل ممارسات الاختبار الشامل، واستكشاف فرص جديدة. وفي أولى خطوات هذا الجهد، شاركنا طلب تعليقات وعملنا مع الشركاء لضمان تكامل سلس بين Angular CLI وأحدث أدوات الاختبار الشامل. وفي الخطوة التالية، نحتاج إلى إتمام التوصيات وتجميع قائمة بالموارد اللازمة للانتقال.
</docs-card>
<docs-card title="مكتبات Angular تستخدم Ivy" link="اكتمل في الربع الثالث 2021" href="tools/libraries">
في وقت سابق من 2020، شاركنا طلب تعليقات بشأن توزيع مكتبات Ivy. وبعد ملاحظات لا تقدَّر بثمن من المجتمع، وضعنا تصميمًا للمشروع. ونستثمر الآن في تطوير توزيع مكتبات Ivy، بما يشمل تحديث صيغة الـ package الخاصة بالمكتبات لاستخدام ترجمة Ivy، وتمهيد الطريق لإهمال (deprecated) صيغة مكتبات View Engine وngcc.
</docs-card>
<docs-card title="تحسين أوقات الاختبار وتصحيح الأخطاء بالتفكيك التلقائي لبيئة الاختبار" link="اكتمل في الربع الثالث 2021" href="guide/testing">
لتحسين وقت الاختبار وتحقيق عزل أفضل بين الاختبارات، نريد تغيير TestBed بحيث ينظّف بيئة الاختبار ويفكّكها تلقائيًا بعد كل تشغيل للاختبار.
</docs-card>
<docs-card title="إهمال دعم IE11 وإزالته" link="اكتمل في الربع الثالث 2021" href="https://github.com/angular/angular/issues/41840">
كان Internet Explorer 11 (IE11) يمنع Angular من الاستفادة من بعض الميزات الحديثة لمنصة الويب. وضمن هذا المشروع سنهمل دعم IE11 ونزيله لفتح الطريق أمام الميزات الحديثة التي توفّرها المتصفّحات دائمة التحديث. وقد طرحنا طلب تعليقات لجمع ملاحظات المجتمع وتحديد الخطوات التالية.
</docs-card>
<docs-card title="الاعتماد على ES2017+ لغة إخراج افتراضية" link="اكتمل في الربع الثالث 2021" href="https://www.typescriptlang.org/docs/handbook/tsconfig-json.html">
يتيح لنا دعم المتصفّحات الحديثة الاستفادة من صياغة (syntax) JavaScript الجديدة الأكثر إيجازًا وتعبيرًا وأداءً. وضمن هذا المشروع سنستقصي العوائق التي تحول دون المضيّ في هذا الجهد، ونتخذ الخطوات اللازمة لتفعيله.
</docs-card>
<docs-card title="تسريع تصحيح الأخطاء وتحليل الأداء باستخدام Angular DevTools" link="اكتمل في الربع الثاني 2021" href="tools/devtools">
نعمل على أدوات تطوير لـ Angular توفّر إمكانيات لتصحيح الأخطاء وتحليل الأداء. ويهدف هذا المشروع إلى مساعدة المطوّرين على فهم بنية الـ components والـ change detection في تطبيق Angular.
</docs-card>
<docs-card title="تبسيط الإصدارات بتوحيد ترقيم إصدارات Angular وتفريعها" link="اكتمل في الربع الثاني 2021" href="reference/releases">
نريد توحيد أدوات إدارة الإصدارات بين مستودعات GitHub المتعددة الخاصة بـ Angular (angular/angular وangular/angular-cli وangular/components). ويتيح لنا هذا الجهد إعادة استخدام البنية التحتية، وتوحيد العمليات وتبسيطها، وتحسين موثوقية عملية الإصدار.
</docs-card>
<docs-card title="اتساق أكبر للمطوّرين بتوحيد رسائل الإيداع" link="اكتمل في الربع الثاني 2021" href="https://github.com/angular/angular">
نريد توحيد متطلبات رسائل الإيداع ومطابقتها عبر مستودعات Angular (angular/angular وangular/components وangular/angular-cli) لتحقيق الاتساق في عملية التطوير وإعادة استخدام أدوات البنية التحتية.
</docs-card>
<docs-card title="نقل Angular Language Service إلى Ivy" link="اكتمل في الربع الثاني 2021" href="tools/language-service">
يهدف هذا المشروع إلى تحسين التجربة وإزالة الـ dependency القديمة بنقل الـ language service إلى Ivy. فما زال الـ language service اليوم يستخدم مصرِّف View Engine والتحقق من الأنواع الخاص به، حتى في تطبيقات Ivy. ونريد استخدام محلّل الـ template في Ivy والتحقق المحسَّن من الأنواع في Angular Language Service لتطابق سلوك التطبيق. وهذا الـ migration خطوة أيضًا نحو تمهيد إزالة View Engine، ما سيبسّط Angular، ويقلّل حجم الـ package في npm، ويحسّن قابلية صيانة إطار العمل.
</docs-card>
<docs-card title="أمان أعلى مع Trusted Types الأصلية في Angular" link="اكتمل في الربع الثاني 2021" href="best-practices/security">
بالتعاون مع فريق أمان Google، نضيف دعم الـ Trusted Types API الجديد. يساعد هذا الـ API الخاص بمنصة الويب المطوّرين على بناء تطبيقات ويب أكثر أمانًا.
</docs-card>
<docs-card title="تحسين سرعة البناء وأحجام الـ bundles مع webpack 5 في Angular CLI" link="اكتمل في الربع الثاني 2021" href="tools/cli/build">
ضمن إصدار v11، قدّمنا معاينة اختيارية لـ webpack 5 في Angular CLI. ولضمان الاستقرار، سنواصل تحسين التنفيذ لإتاحة تحسينات في سرعة البناء وحجم الـ bundle.
</docs-card>
<docs-card title="تطبيقات أسرع بتضمين الأنماط الحرجة في تطبيقات Universal" link="اكتمل في الربع الأول 2021" href="guide/ssr">
تحميل أوراق الأنماط الخارجية عملية حاجبة، أي أن المتصفّح لا يستطيع البدء بعرض تطبيقك حتى يحمّل كل ملفات CSS المشار إليها. ووجود موارد تحجب العرض في ترويسة الصفحة قد يؤثّر كثيرًا في أداء تحميلها، مثل أول رسم للمحتوى (first contentful paint). ولجعل التطبيقات أسرع، تعاونّا مع فريق Google Chrome على تضمين الـ CSS الحرج داخل الصفحة وتحميل بقية الأنماط بشكل غير متزامن.
</docs-card>
<docs-card title="تحسين تصحيح الأخطاء برسائل أخطاء أفضل في Angular" link="اكتمل في الربع الأول 2021" href="errors">
كثيرًا ما تقدّم رسائل الأخطاء قدرًا محدودًا من المعلومات العملية التي تساعد المطوّرين على حلّها. وكنا نعمل على جعل رسائل الأخطاء أسهل اكتشافًا بإضافة رموز مرتبطة بها، وإعداد أدلة ومواد أخرى لضمان تجربة تصحيح أخطاء أكثر سلاسة.
</docs-card>
<docs-card title="تحسين تأهيل المطوّرين بتوثيق تمهيدي مجدَّد" link="اكتمل في الربع الأول 2021" href="tutorials">
سنعيد تعريف مسارات تعلّم المستخدمين ونجدّد التوثيق التمهيدي. وسنبيّن بوضوح فوائد Angular وكيفية استكشاف قدراته، ونقدّم إرشادات تمكّن المطوّرين من إتقان إطار العمل في أقل وقت ممكن.
</docs-card>
<docs-card title="توسيع أفضل ممارسات الـ component harnesses" link="اكتمل في الربع الأول 2021" href="https://material.angular.dev/guide/using-component-harnesses">
قدّم Angular CDK مفهوم الـ component test harnesses إلى Angular في الإصدار 9. وتتيح الـ harnesses لمؤلّفي الـ components إنشاء APIs مدعومة لاختبار تفاعلات الـ components. ونواصل تحسين البنية التحتية للـ harnesses وتوضيح أفضل الممارسات المتعلقة باستخدامها. ونعمل أيضًا على زيادة اعتماد الـ harnesses داخل Google.
</docs-card>
<docs-card title="كتابة دليل عن الـ content projection" link="اكتمل في الربع الثاني 2021" href="https://angular.io/docs">
الـ content projection مفهوم أساسي في Angular لا يحظى بالحضور الذي يستحقه في التوثيق. وضمن هذا المشروع نريد تحديد حالات الاستخدام والمفاهيم الأساسية للـ content projection وتوثيقها.
</docs-card>
<docs-card title="الانتقال إلى ESLint" link="اكتمل في الربع الرابع 2020" href="tools/cli">
مع إهمال TSLint سننتقل إلى ESLint. وضمن هذه العملية، سنعمل على ضمان التوافق مع الإصدارات السابقة لإعداد TSLint الموصى به حاليًا، وتنفيذ استراتيجية migration لتطبيقات Angular الحالية، وإدخال أدوات جديدة إلى سلسلة أدوات Angular CLI.
</docs-card>
<docs-card title="عملية وداعًا للأعمال المتراكمة (المعروفة أيضًا باسم Operation Byelog)" link="اكتمل في الربع الرابع 2020" href="https://github.com/angular/angular/issues">
نستثمر بنشاط ما يصل إلى 50% من قدرتنا الهندسية في فرز المشكلات وطلبات السحب (PRs) إلى أن نكوّن فهمًا واضحًا لاحتياجات المجتمع الأوسع. وبعد ذلك سنخصّص ما يصل إلى 20% من قدرتنا الهندسية لمواكبة الطلبات الجديدة بسرعة.
</docs-card>
</docs-card-container>
