# الأداء

يتضمن Angular تحسينات كثيرة جاهزة للاستخدام، لكن مع نمو التطبيقات قد تحتاج إلى ضبط دقيق لسرعة تحميل تطبيقك ولمدى استجابته أثناء الاستخدام. تغطي هذه الأدلة الأدوات والتقنيات التي يوفرها Angular لمساعدتك على بناء تطبيقات سريعة.

## أداء التحميل {#loading-performance}

يحدد أداء التحميل مدى سرعة ظهور تطبيقك وقابليته للتفاعل. ويؤثر التحميل البطيء مباشرةً على [Core Web Vitals](https://web.dev/vitals/) مثل Largest Contentful Paint (LCP) وTime to First Byte (TTFB).

| التقنية | ما تفعله | متى تستخدمها |
| :------ | :------- | :----------- |
| [الـ routes ذات الـ lazy loading](best-practices/performance/lazy-loaded-routes#lazily-loaded-components-and-routes) | يؤجل تحميل الـ components الخاصة بالـ route إلى حين الانتقال إليه، مما يقلل حجم الـ bundle الأولي | التطبيقات ذات الـ routes المتعددة حين لا تكون كلها مطلوبة عند التحميل الأولي |
| [التحميل المؤجل باستخدام `@defer`](best-practices/performance/defer) | يقسّم الـ components إلى bundles منفصلة تُحمَّل عند الطلب | الـ components غير المرئية عند العرض الأولي، ومكتبات الطرف الثالث الثقيلة، والمحتوى الذي لا يظهر إلا بعد التمرير |
| [الـ lazy loading للـ services باستخدام `injectAsync`](guide/di/lazy-loading-services) | يقسّم الـ services نادرة الاستخدام إلى أجزاء (chunks) منفصلة ويحمّلها عند الطلب | الـ services المعتمدة على مكتبات كبيرة أو الميزات قليلة الاستخدام |
| [تحسين الصور](best-practices/performance/image-optimization) | يعطي الأولوية لصور LCP، ويطبّق الـ lazy loading على الباقي، ويولّد سمات `srcset` متجاوبة | أي تطبيق يعرض صورًا |
| [استخدام server-side rendering](best-practices/performance/ssr) | يعرض الصفحات على الخادم (server) لتسريع أول ظهور للصفحة وتحسين ترتيبها في محركات البحث (SEO)، مع [الـ hydration](guide/hydration) لاستعادة التفاعلية و[الـ incremental hydration](guide/incremental-hydration) لتأجيل عمل hydrate للأقسام إلى حين الحاجة إليها | التطبيقات الغنية بالمحتوى، والصفحات التي تحتاج إلى فهرسة محركات البحث |

## أداء وقت التشغيل {#runtime-performance}

يحدد أداء وقت التشغيل (runtime) مدى استجابة تطبيقك بعد تحميله. يبقي نظام الـ change detection في Angular الـ DOM متزامنًا مع بياناتك، وتحسين كيفية تشغيله وتوقيته هو الأداة الرئيسية لتحسين أداء وقت التشغيل.

| التقنية | ما تفعله | متى تستخدمها |
| :------ | :------- | :----------- |
| [الـ zoneless change detection](guide/zoneless) | يزيل العبء الإضافي لـ ZoneJS ويطلق الـ change detection فقط عندما تشير الـ signals أو الأحداث (event) إلى تغيير | التطبيقات الجديدة (الافتراضي في Angular v21+)، أو التطبيقات الحالية الجاهزة للانتقال إليه |
| [الحسابات البطيئة](best-practices/slow-computations) | يحدد التعبيرات (expression) المكلفة في الـ template والـ lifecycle hooks ويحسّنها | عندما يكشف تحليل الأداء عن components معينة تسبب دورات change detection بطيئة |
| [تخطي أشجار الـ components الفرعية](best-practices/skipping-subtrees) | يستخدم الـ change detection من نوع `OnPush` لتخطي أشجار (tree) الـ components التي لم تتغير | التطبيقات التي تحتاج إلى تحكم أدق في الـ change detection |
| [تلوّث الـ Zone](best-practices/zone-pollution) | يمنع الـ change detection غير الضروري الناجم عن مكتبات الطرف الثالث أو المؤقتات | التطبيقات المعتمدة على Zone حين يكشف تحليل الأداء عن دورات change detection مفرطة |

## قياس الأداء {#measuring-performance}

تحديد ما يجب تحسينه لا يقل أهمية عن معرفة كيفية تحسينه. يتكامل Angular مع أدوات المطور في المتصفح لمساعدتك على العثور على نقاط الاختناق.

| الأداة | ما تفعله |
| :----- | :------- |
| [تحليل الأداء في Chrome DevTools](best-practices/profiling-with-chrome-devtools) | يسجّل بيانات أداء خاصة بـ Angular إلى جانب تحليل المتصفح، مع مخططات لهبية مرمّزة بالألوان تُظهر عرض الـ components ودورات الـ change detection والـ lifecycle hooks |
| [Angular DevTools](tools/devtools) | إضافة للمتصفح توفر أداة فحص لشجرة (tree) الـ components وأداة تحليل لتصوير دورات الـ change detection |

## ما الذي تحسّنه أولًا {#what-to-optimize-first}

إذا لم تكن متأكدًا من نقطة البداية، فحلّل أداء تطبيقك أولًا باستخدام [مسار Angular في Chrome DevTools](best-practices/profiling-with-chrome-devtools) لتحديد نقاط الاختناق بعينها.

كنقطة انطلاق عامة:

- **تحميل أولي بطيء** — استخدم [`@defer`](best-practices/performance/defer) لفصل الـ components الكبيرة عن الـ bundle الرئيسي، و[`NgOptimizedImage`](best-practices/performance/image-optimization) لإعطاء الأولوية للصور التي تظهر قبل التمرير، و[server-side rendering](best-practices/performance/ssr) لتسليم المحتوى أسرع.
- **تفاعلات بطيئة بعد التحميل** — تحقق مما إذا كان [الـ zoneless change detection](guide/zoneless) مفعّلًا، وابحث عن [الحسابات البطيئة](best-practices/slow-computations) في الـ templates أو الـ lifecycle hooks، وفكّر في استخدام [`OnPush`](best-practices/skipping-subtrees) لتقليل الـ change detection غير الضروري.
