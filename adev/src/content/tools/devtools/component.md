# فحص شجرة الـ components

## تصحيح أخطاء تطبيقك {#debug-your-application}

يتيح لك تبويب **Components** استكشاف بنية تطبيقك.
يمكنك عرض نسخ الـ components والـ directives في الـ DOM بصريًا وفحص حالتها (state) أو تعديلها.

### استكشاف بنية التطبيق {#explore-the-application-structure}

تعرض شجرة الـ components علاقة هرمية بين _الـ components والـ directives_ داخل تطبيقك.

<img src="assets/images/guide/devtools/component-explorer.png" alt="لقطة شاشة لتبويب 'Components' تعرض شجرة من الـ components والـ directives في Angular تبدأ من جذر التطبيق.">

انقر على أي component أو directive في مستكشف الـ components لتحديده ومعاينة خصائصه (property).
يعرض Angular DevTools الخصائص والـ metadata على الجانب الأيمن من شجرة الـ components.

للبحث عن component أو directive بالاسم، استخدم مربع البحث فوق شجرة الـ components.

<img src="assets/images/guide/devtools/search.png" alt="لقطة شاشة لتبويب 'Components'. شريط التصفية أسفل التبويب مباشرةً يبحث عن 'todo'، وكل الـ components التي يحتوي اسمها على 'todo' مبرزة في الشجرة. `app-todos` محدد حاليًا، ويعرض شريط جانبي على اليمين معلومات عن خصائص الـ component. يتضمن ذلك قسمًا لحقول `@Output` وقسمًا آخر للخصائص الأخرى.">

### الانتقال إلى العقدة المضيفة {#navigate-to-the-host-node}

للانتقال إلى الـ host element الخاص بـ component أو directive معين، انقر عليه نقرًا مزدوجًا في مستكشف الـ components.
سيفتح Angular DevTools تبويب Elements في Chrome أو تبويب Inspector في Firefox، ويحدد عقدة DOM (node) المرتبطة.

### الانتقال إلى المصدر {#navigate-to-source}

بالنسبة للـ components، يتيح لك Angular DevTools الانتقال إلى تعريف الـ component في تبويب Sources (Chrome) وتبويب Debugger (Firefox).
بعد تحديد component معين، انقر على الأيقونة في أعلى يمين عرض الخصائص (property):

<img src="assets/images/guide/devtools/navigate-source.png" alt="لقطة شاشة لتبويب 'Components'. عرض الخصائص على اليمين ظاهر لأحد الـ components، ومؤشر الفأرة في الزاوية العلوية اليمنى من ذلك العرض فوق أيقونة `<>`. يظهر تلميح مجاور نصه 'Open component source'.">

### تحديث قيمة خاصية {#update-property-value}

كما في أدوات المطور في المتصفحات، يتيح لك عرض الخصائص (property) تعديل قيمة input أو output أو خصائص أخرى.
انقر بزر الفأرة الأيمن على قيمة الخاصية، وإذا كانت وظيفة التعديل متاحة لهذا النوع (type) من القيم، فسيظهر حقل إدخال نصي.
اكتب القيمة الجديدة واضغط `Enter` لتطبيقها على الخاصية.

<img src="assets/images/guide/devtools/update-property.png" alt="لقطة شاشة لتبويب 'Components' مع فتح عرض الخصائص لأحد الـ components. يحتوي `@Input` باسم `todo` على خاصية `label` محددة حاليًا وقد حُدّثت يدويًا إلى القيمة 'Buy milk'.">

### الوصول إلى الـ component أو الـ directive المحدد في وحدة التحكم {#access-selected-component-or-directive-in-console}

كاختصار في وحدة التحكم (console)، يوفر Angular DevTools الوصول إلى نسخ الـ components أو الـ directives المحددة مؤخرًا.
اكتب `$ng0` للحصول على مرجع إلى نسخة الـ component أو الـ directive المحدد حاليًا، واكتب `$ng1` للنسخة المحددة سابقًا، و`$ng2` للنسخة المحددة قبلها، وهكذا.

<img src="assets/images/guide/devtools/access-console.png" alt="لقطة شاشة لتبويب 'Components' مع وحدة تحكم المتصفح أسفله. في وحدة التحكم كتب المستخدم ثلاثة أوامر، `$ng0` و`$ng1` و`$ng2`، لعرض العناصر (element) الثلاثة المحددة مؤخرًا. بعد كل أمر تطبع وحدة التحكم مرجعًا لـ component مختلف.">

### تحديد directive أو component {#select-a-directive-or-component}

على غرار أدوات المطور في المتصفحات، يمكنك فحص الصفحة لتحديد component أو directive معين.
انقر على أيقونة **_Inspect element_** في الزاوية العلوية اليسرى داخل Angular DevTools ومرّر المؤشر فوق عنصر DOM في الصفحة.
تتعرف الإضافة على الـ directives و/أو الـ components المرتبطة وتتيح لك تحديد العنصر (element) المقابل في شجرة الـ components.

<img src="assets/images/guide/devtools/inspect-element.png" alt="لقطة شاشة لتبويب 'Components' مع ظهور تطبيق مهام (todo) مبني بـ Angular. في أقصى الزاوية العلوية اليسرى من Angular DevTools، حُددت أيقونة شاشة بداخلها أيقونة فأرة. يستقر مؤشر الفأرة على عنصر مهمة في واجهة تطبيق Angular. العنصر مبرز مع تسمية `<TodoComponent>` معروضة في تلميح مجاور.">

### فحص الـ deferrable views {#inspect-deferrable-views}

إلى جانب الـ directives، تتضمن شجرة الـ directives أيضًا [كتل `@defer`](/guide/templates/defer).

<img src="assets/images/guide/devtools/defer-block.png" />

يؤدي النقر على كتلة defer إلى عرض مزيد من التفاصيل في الشريط الجانبي للخصائص (property): الكتل الاختيارية المختلفة (مثل `@loading` و`@placeholder` و`@error`)، والـ triggers المهيأة (الـ defer triggers، والـ prefetch triggers، والـ hydrate triggers)، وخيارات التوقيت مثل قيمتي `minimum` و`after`.

### الـ hydration {#hydration}

عند تفعيل [الـ hydration](/guide/hydration) في تطبيقك الذي يستخدم SSR/SSG، تعرض شجرة الـ directives حالة الـ hydration لكل component.

في حالة وقوع أخطاء، تُعرض رسالة خطأ على الـ component المتأثر.

<img src="assets/images/guide/devtools/hydration-status.png" />

يمكن أيضًا عرض حالة الـ hydration بصريًا على التطبيق نفسه بتفعيل الـ overlay.

<img src="assets/images/guide/devtools/hydration-overlay-ecom.png" />

فيما يلي توضيح للـ hydration overlays في مثال تطبيق متجر إلكتروني مبني بـ Angular.

### تصحيح أخطاء الرسم البياني للـ signals {#debug-the-signal-graph}

لترى بصريًا كيفية اعتماد الـ signals والـ computeds والـ effects الخاصة بالـ component بعضها على بعض، راجع [تصحيح أخطاء الرسم البياني للـ signals](tools/devtools/signals).
