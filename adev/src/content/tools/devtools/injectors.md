# فحص الـ injectors

NOTE: الـ Injector Tree متاح لتطبيقات Angular المبنية بالإصدار 17 أو أحدث.

## عرض التسلسل الهرمي للـ injectors في تطبيقك {#view-the-injector-hierarchy-of-your-application}

يتيح لك تبويب **Injector Tree** استكشاف بنية الـ injectors المهيأة في تطبيقك. سترى هنا شجرتين تمثلان [التسلسل الهرمي للـ injectors](guide/di/hierarchical-dependency-injection) في تطبيقك. إحداهما هي التسلسل الهرمي للبيئة، والأخرى هي التسلسل الهرمي للعناصر (element).

<img src="assets/images/guide/devtools/di-injector-tree.png" alt="لقطة شاشة لتبويب 'Profiler' تعرض تبويب الـ injector tree في Angular Devtools وهو يصوّر مخطط الـ injectors لتطبيق تجريبي.">

## عرض مسارات الحل بصريًا {#visualize-resolution-paths}

عند تحديد injector معين، يُبرَز المسار الذي تقطعه خوارزمية الـ dependency injection في Angular من ذلك الـ injector إلى الـ root. وفي الـ element injectors، يشمل ذلك إبراز الـ environment injectors التي تنتقل إليها خوارزمية الـ dependency injection عندما يتعذر حل الـ dependency في التسلسل الهرمي للعناصر (element).

راجع [قواعد الحل](guide/di/hierarchical-dependency-injection#resolution-rules) لمزيد من التفاصيل عن كيفية تحديد Angular لمسارات الحل.

<img src="assets/images/guide/devtools/di-injector-tree-selected.png" alt="لقطة شاشة لتبويب 'Profiler' تعرض كيف تبرز شجرة الـ injectors مسارات الحل عند تحديد injector.">

## عرض الـ providers في الـ injector {#view-injector-providers}

يؤدي النقر على injector له providers مضبوطة إلى عرض هذه الـ providers في قائمة على يمين عرض الـ injector tree. يمكنك هنا عرض الـ token المقدَّم ونوعه (type). ويتيح لك الزر الموجود على يمين كل provider تسجيل الـ provider في وحدة التحكم (console).

<img src="assets/images/guide/devtools/di-injector-tree-providers.png" alt="لقطة شاشة لتبويب 'Profiler' تعرض كيف تصبح الـ providers ظاهرة عند تحديد injector.">
