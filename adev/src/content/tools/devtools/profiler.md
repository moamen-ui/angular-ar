# حلّل أداء تطبيقك

يتيح لك تبويب **Profiler** تمثيل تنفيذ الـ change detection في Angular بصريًا.
هذا مفيد لتحديد متى وكيف يؤثر الـ change detection على أداء تطبيقك.

<img src="assets/images/guide/devtools/profiler.png" alt="لقطة شاشة لتبويب 'Profiler' نصها 'Click the play button to start a new recording, or upload a json file containing profiler data.' وبجانبها زر تسجيل لبدء تسجيل ملف أداء جديد، ومنتقي ملفات لتحديد ملف أداء موجود.">

يتيح لك تبويب Profiler بدء تحليل أداء التطبيق الحالي أو استيراد ملف أداء (profile) موجود من تشغيل سابق.
لبدء تحليل أداء تطبيقك، مرّر المؤشر فوق الدائرة في الزاوية العلوية اليسرى داخل تبويب **Profiler** وانقر على **Start recording**.

أثناء التحليل، يلتقط Angular DevTools أحداث (event) التنفيذ، مثل الـ change detection وتنفيذ الـ lifecycle hooks.
تفاعل مع تطبيقك لإطلاق الـ change detection وتوليد بيانات يمكن لـ Angular DevTools استخدامها.
لإنهاء التسجيل، انقر على الدائرة مرة أخرى لتختار **Stop recording**.

يمكنك أيضًا استيراد تسجيل موجود.
اقرأ المزيد عن هذه الميزة في قسم [استيراد التسجيلات](tools/devtools/profiler#import-and-export-recordings).

## فهم تنفيذ تطبيقك {#understand-your-applications-execution}

بعد تسجيل ملف أداء أو استيراده، يعرض Angular DevTools تصويرًا لدورات change detection.

<img src="assets/images/guide/devtools/default-profiler-view.png" alt="لقطة شاشة لتبويب 'Profiler' بعد تسجيل ملف أداء أو رفعه. تعرض مخطط أعمدة يوضح دورات change detection متنوعة مع نص يقول 'Select a bar to preview a particular change detection cycle'.">

يمثل كل عمود في التسلسل دورة change detection في تطبيقك.
كلما زاد طول العمود، زاد الوقت الذي قضاه التطبيق في تشغيل الـ change detection في هذه الدورة.
عند تحديد عمود، يعرض DevTools معلومات مفيدة عنه، منها:

- مخطط أعمدة يضم كل الـ components والـ directives التي التقطتها خلال هذه الدورة
- مقدار الوقت الذي قضاه Angular في تشغيل الـ change detection في هذه الدورة.
- معدل إطارات تقديري كما يختبره المستخدم (إذا كان أقل من 60 إطارًا في الثانية)

<img src="assets/images/guide/devtools/profiler-selected-bar.png" alt="لقطة شاشة لتبويب 'Profiler'. حدد المستخدم عمودًا واحدًا، وتعرض قائمة منسدلة قريبة 'Bar chart`، مع مخطط أعمدة ثانٍ أسفلها. يحتوي المخطط الجديد على عمودين يشغلان معظم المساحة، أحدهما بعنوان `TodosComponent` والآخر بعنوان `NgForOf`. أما الأعمدة الأخرى فصغيرة بما يكفي لتكون مهملة بالمقارنة.">

## فهم تنفيذ الـ components {#understand-component-execution}

يعرض مخطط الأعمدة الظاهر بعد النقر على دورة change detection عرضًا مفصلًا للوقت الذي قضاه تطبيقك في تشغيل الـ change detection في ذلك الـ component أو الـ directive بعينه.

يوضّح هذا المثال إجمالي الوقت الذي قضاه الـ directive `NgForOf` والدالة التي استُدعيت عليه.

<img src="assets/images/guide/devtools/directive-details.png" alt="لقطة شاشة لتبويب 'Profiler' مع تحديد العمود `NgForOf`. يظهر على اليمين عرض مفصل لـ `NgForOf` يذكر 'Total time spent: 1.76 ms'. يتضمن جدولًا فيه صف واحد بالضبط، يسرد `NgForOf` بوصفه directive له دالة `ngDoCheck` استغرقت 1.76 ms. ويتضمن أيضًا قائمة بعنوان 'Parent Hierarchy' تحتوي على الـ components الآباء (parent) لهذا الـ directive.">

## العروض الهرمية {#hierarchical-views}

<img src="assets/images/guide/devtools/flame-graph-view.png" alt="لقطة شاشة لتبويب 'Profiler'. حدد المستخدم عمودًا واحدًا، وتعرض قائمة منسدلة قريبة الآن 'Flame graph'، مع مخطط لهبي أسفلها. يبدأ المخطط اللهبي بصف اسمه 'Entire application' وصف آخر اسمه 'AppComponent'. وتحتهما تبدأ الصفوف بالتفرع إلى عناصر متعددة، بدءًا من `[RouterOutlet]` و`DemoAppComponent` في الصف الثالث. وعلى عمق بضع طبقات توجد خلية مبرزة بالأحمر.">

يمكنك أيضًا تمثيل تنفيذ الـ change detection بصريًا في عرض يشبه المخطط اللهبي (flame graph).

تمثل كل بلاطة في المخطط عنصرًا (element) على الشاشة في موضع معين في شجرة الـ view.
على سبيل المثال، تخيّل دورة change detection يُزال فيها `LoggedOutUserComponent` ويعرض Angular مكانه `LoggedInUserComponent`. في هذا السيناريو يُعرض كلا الـ components في البلاطة نفسها.

يمثل المحور الأفقي (x) الوقت الكامل الذي استغرقه عرض دورة الـ change detection هذه.
ويمثل المحور العمودي (y) التسلسل الهرمي للعناصر. يتطلب تشغيل الـ change detection لعنصر ما عرضَ الـ directives الخاصة به والـ components الأبناء (child).
وبالمحورين معًا، يوضّح هذا المخطط الـ components التي تستغرق أطول وقت في العرض وأين يذهب ذلك الوقت.

تُلوَّن كل بلاطة حسب مقدار الوقت الذي قضاه Angular فيها.
يحدد Angular DevTools شدة اللون بناءً على الوقت المستغرق مقارنةً بالبلاطة التي استغرق العرض فيها أطول وقت.

عند النقر على بلاطة معينة، سترى تفاصيل عنها في اللوحة على اليمين.
يؤدي النقر المزدوج على البلاطة إلى تكبيرها حتى تتمكن من رؤية أبنائها المتداخلين (nested) بسهولة أكبر.

## تصحيح أخطاء الـ change detection والـ components من نوع `OnPush` {#debug-change-detection-and-onpush-components}

عادةً ما يوضّح المخطط الوقت الذي يستغرقه _عرض_ التطبيق في أي إطار من إطارات الـ change detection. لكن بعض الـ components مثل الـ components من نوع `OnPush` لا يُعاد عرضها إلا إذا تغيّرت خصائص (property) الـ inputs الخاصة بها. وقد يكون من المفيد عرض المخطط اللهبي دون هذه الـ components في إطارات معينة.

لعرض الـ components التي مرّت بعملية الـ change detection وحدها في إطار معين، حدد مربع الاختيار **Change detection** في الأعلى، فوق المخطط اللهبي.

يبرز هذا العرض كل الـ components التي مرّت بالـ change detection ويعرض التي لم تمرّ به باللون الرمادي، مثل الـ components من نوع `OnPush` التي لم يُعَد عرضها.

<img src="assets/images/guide/devtools/debugging-onpush.png" alt="لقطة شاشة لتبويب 'Profiler' تعرض تصويرًا بمخطط لهبي لدورة change detection. مربع اختيار بعنوان 'Show only change detection' محدد الآن. يبدو المخطط اللهبي مشابهًا جدًا لما قبل، غير أن لون الـ components تغير من البرتقالي إلى الأزرق. لم تعد عدة بلاطات بعنوان `[RouterOutlet]` مبرزة بأي لون.">

## استيراد وتصدير التسجيلات {#import-and-export-recordings}

انقر على زر **Save Profile** في أعلى يمين جلسة تحليل مسجلة لتصديرها كملف JSON وحفظها على القرص.
لاحقًا، استورد الملف في العرض الأولي لأداة التحليل بالنقر على حقل **Choose file**.

<img src="assets/images/guide/devtools/save-profile.png" alt="لقطة شاشة لتبويب 'Profiler' تعرض دورات change detection. على الجانب الأيمن يظهر زر 'Save Profile'.">
