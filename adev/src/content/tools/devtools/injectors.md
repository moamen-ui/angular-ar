# فحص الحاقنات

NOTE: شجرة الحاقنات (Injector Tree) متاحة لتطبيقات Angular المبنية بالإصدار 17 أو أحدث.

## عرض التسلسل الهرمي للحاقنات في تطبيقك {#view-the-injector-hierarchy-of-your-application}

يتيح لك تبويب **Injector Tree** استكشاف بنية الحاقنات (Injectors) المهيأة في تطبيقك. سترى هنا شجرتين تمثلان [التسلسل الهرمي للحاقنات](guide/di/hierarchical-dependency-injection) في تطبيقك. إحداهما هي التسلسل الهرمي للبيئة، والأخرى هي التسلسل الهرمي للعناصر.

<img src="assets/images/guide/devtools/di-injector-tree.png" alt="لقطة شاشة لتبويب 'Profiler' تعرض تبويب شجرة الحاقنات في Angular Devtools وهو يصوّر مخطط الحاقنات لتطبيق تجريبي.">

## عرض مسارات الحل بصريًا {#visualize-resolution-paths}

عند تحديد حاقن معين، يُبرَز المسار الذي تقطعه خوارزمية حقن التبعيات (dependency injection) في Angular من ذلك الحاقن إلى الجذر. وفي حاقنات العناصر، يشمل ذلك إبراز حاقنات البيئة التي تنتقل إليها خوارزمية حقن التبعيات عندما يتعذر حل تبعية في التسلسل الهرمي للعناصر.

راجع [قواعد الحل](guide/di/hierarchical-dependency-injection#resolution-rules) لمزيد من التفاصيل عن كيفية تحديد Angular لمسارات الحل.

<img src="assets/images/guide/devtools/di-injector-tree-selected.png" alt="لقطة شاشة لتبويب 'Profiler' تعرض كيف تبرز شجرة الحاقنات مسارات الحل عند تحديد حاقن.">

## عرض مزوّدي الحاقن {#view-injector-providers}

يؤدي النقر على حاقن له مزوّدات (providers) مضبوطة إلى عرض هذه المزوّدات في قائمة على يمين عرض شجرة الحاقنات. يمكنك هنا عرض الرمز (token) المقدَّم ونوعه. ويتيح لك الزر الموجود على يمين كل مزوّد تسجيل المزوّد في وحدة التحكم.

<img src="assets/images/guide/devtools/di-injector-tree-providers.png" alt="لقطة شاشة لتبويب 'Profiler' تعرض كيف يصبح المزوّدون ظاهرين عند تحديد حاقن.">
