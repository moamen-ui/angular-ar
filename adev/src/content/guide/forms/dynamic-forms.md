# بناء النماذج الديناميكية

يمكن أن تتشابه نماذج كثيرة، مثل الاستبيانات، تشابهًا كبيرًا في الشكل والغرض.
ولجعل توليد إصدارات مختلفة من نموذج كهذا أسرع وأسهل، يمكنك إنشاء _قالب نموذج ديناميكي_ يعتمد على بيانات وصفية (metadata) تصف نموذج كائنات الأعمال.
ثم تستخدم القالب لتوليد نماذج جديدة تلقائيًا، وفقًا للتغييرات في نموذج البيانات.

تفيد هذه التقنية بشكل خاص عندما يكون لديك نوع من النماذج يجب أن يتغير محتواه باستمرار لتلبية متطلبات الأعمال والمتطلبات التنظيمية سريعة التغير.
ومن حالات الاستخدام المعتادة الاستبيان.
فقد تحتاج إلى الحصول على مدخلات من المستخدمين في سياقات مختلفة.
ينبغي أن يظل تنسيق النماذج التي يراها المستخدم وأسلوبها ثابتين، بينما تختلف الأسئلة الفعلية التي تحتاج إلى طرحها باختلاف السياق.

في هذا الدرس التعليمي، ستبني نموذجًا ديناميكيًا يعرض استبيانًا بسيطًا.
ستبني تطبيقًا على الإنترنت للأبطال الباحثين عن عمل.
تعدّل الوكالة باستمرار في عملية التقديم، لكن باستخدام النموذج الديناميكي
يمكنك إنشاء النماذج الجديدة فوريًا دون تغيير شيفرة التطبيق.

يرشدك الدرس التعليمي خلال الخطوات التالية:

1. تفعيل النماذج التفاعلية (reactive forms) لمشروع.
1. إنشاء نموذج بيانات لتمثيل عناصر تحكم النموذج.
1. ملء نموذج البيانات ببيانات تجريبية.
1. تطوير مكوّن (component) لإنشاء عناصر تحكم النموذج ديناميكيًا.

يستخدم النموذج الذي تنشئه التحقق (validation) من المدخلات والتنسيق لتحسين تجربة المستخدم.
ويحتوي على زر Save لا يُفعَّل إلا عندما تكون جميع مدخلات المستخدم صالحة، ويميّز المدخلات غير الصالحة بالترميز اللوني ورسائل الخطأ.

يمكن أن تتطور النسخة الأساسية لتدعم تنوعًا أغنى من الأسئلة، وعرضًا أكثر سلاسة، وتجربة مستخدم أفضل.

## تفعيل النماذج التفاعلية لمشروعك {#enable-reactive-forms-for-your-project}

تعتمد النماذج الديناميكية على النماذج التفاعلية.

لمنح التطبيق إمكانية الوصول إلى موجّهات (directives) النماذج التفاعلية، استورد `ReactiveFormsModule` من الحزمة `@angular/forms` في المكوّنات اللازمة.

<docs-code-multifile>
    <docs-code header="dynamic-form.component.ts" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form.component.ts"/>
    <docs-code header="dynamic-form-question.component.ts" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form-question.component.ts"/>
</docs-code-multifile>

## إنشاء نموذج كائنات للنموذج {#create-a-form-object-model}

يتطلب النموذج الديناميكي نموذج كائنات يمكنه وصف جميع السيناريوهات التي تحتاج إليها وظيفة النموذج.
نموذج طلب توظيف الأبطال في المثال عبارة عن مجموعة من الأسئلة، أي إن كل عنصر تحكم في النموذج يجب أن يطرح سؤالًا ويقبل إجابة.

يجب أن يمثل نموذج البيانات لهذا النوع من النماذج سؤالًا.
يتضمن المثال المكوّن `DynamicFormQuestionComponent`، الذي يعرّف السؤال بوصفه الكائن الأساسي في نموذج البيانات.

الصنف `QuestionBase` التالي هو صنف أساس لمجموعة من عناصر التحكم التي يمكنها تمثيل السؤال وإجابته في النموذج.

<docs-code header="question-base.ts" path="adev/src/content/examples/dynamic-form/src/app/question-base.ts"/>

### تعريف أصناف عناصر التحكم {#define-control-classes}

من هذا الأساس، يشتق المثال صنفين جديدين، هما `TextboxQuestion` و`DropdownQuestion`، يمثلان نوعين مختلفين من عناصر التحكم.
عندما تنشئ قالب (template) النموذج في الخطوة التالية، فإنك تنشئ نسخًا من أنواع الأسئلة المحددة هذه لعرض عناصر التحكم المناسبة ديناميكيًا.

يُمثَّل نوع عنصر التحكم `TextboxQuestion` في قالب النموذج باستخدام العنصر `<input>`. فهو يعرض سؤالًا ويتيح للمستخدمين إدخال البيانات. تُعرَّف السمة `type` للعنصر بناءً على الحقل `type` المحدد في الوسيط `options` (على سبيل المثال `text` و`email` و`url`).

<docs-code header="question-textbox.ts" path="adev/src/content/examples/dynamic-form/src/app/question-textbox.ts"/>

يعرض نوع عنصر التحكم `DropdownQuestion` قائمة من الخيارات في صندوق اختيار.

 <docs-code header="question-dropdown.ts" path="adev/src/content/examples/dynamic-form/src/app/question-dropdown.ts"/>

### تركيب مجموعات النماذج {#compose-form-groups}

يستخدم النموذج الديناميكي خدمة (service) لإنشاء مجموعات من عناصر تحكم الإدخال، بناءً على نموذج البيانات.
تبني `QuestionControlService` التالية `FormGroup` من نسخ (instances) `FormControl` انطلاقًا من البيانات الوصفية في نموذج السؤال.
يمكنك تحديد القيم الافتراضية وقواعد التحقق.

<docs-code header="question-control.service.ts" path="adev/src/content/examples/dynamic-form/src/app/question-control.service.ts"/>

## تركيب محتويات النموذج الديناميكي {#compose-dynamic-form-contents}

يُمثَّل النموذج الديناميكي نفسه بمكوّن حاوٍ، تضيفه في خطوة لاحقة.
ويُمثَّل كل سؤال في قالب مكوّن النموذج بوسم `<app-question>`، الذي يطابق نسخة من `DynamicFormQuestionComponent`.

المكوّن `DynamicFormQuestionComponent` مسؤول عن عرض تفاصيل سؤال واحد بناءً على القيم الموجودة في كائن السؤال المرتبط بالبيانات.
ويعتمد النموذج على [الموجّه `[formGroup]`](api/forms/FormGroupDirective 'مرجع الواجهة البرمجية') لربط HTML القالب بكائنات عناصر التحكم التي يستند إليها.
يستقبل `DynamicFormQuestionComponent` مجموعة النموذج التي بنتها `QuestionControlService` ويعرض عنصر التحكم الخاص بسؤاله، مع إظهار حالة التحقق بناءً على القواعد المحددة هناك.

<docs-code-multifile>
  <docs-code header="dynamic-form-question.component.html" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form-question.component.html"/>
  <docs-code header="dynamic-form-question.component.ts" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form-question.component.ts"/>
</docs-code-multifile>

الغرض من `DynamicFormQuestionComponent` هو عرض أنواع الأسئلة المعرَّفة في نموذج البيانات لديك.
ليس لديك سوى نوعين من الأسئلة حتى الآن، لكن يمكنك تخيل الكثير غيرهما.
تحدد الكتلة `@switch` في القالب نوع السؤال المطلوب عرضه.
وتستخدم هذه الكتلة موجّهين لهما المحدِّدان [`formControlName`](api/forms/FormControlName 'مرجع الواجهة البرمجية للموجّه FormControlName') و[`formGroup`](api/forms/FormGroupDirective 'مرجع الواجهة البرمجية للموجّه FormGroupDirective').
وكلا الموجّهين معرَّف في `ReactiveFormsModule`.

### توفير البيانات {#supply-data}

تحتاج إلى خدمة أخرى لتوفير مجموعة محددة من الأسئلة التي يُبنى منها نموذج معيّن.
في هذا التمرين، تنشئ `QuestionService` لتوفير مصفوفة الأسئلة هذه من البيانات التجريبية المكتوبة مباشرة في الشيفرة.
في تطبيق واقعي، قد تجلب الخدمة البيانات من نظام خلفي.
لكن النقطة الأساسية هي أنك تتحكم في أسئلة طلب التوظيف للأبطال بالكامل من خلال الكائنات التي تُرجعها `QuestionService`.
ولصيانة الاستبيان مع تغير المتطلبات، لا تحتاج إلا إلى إضافة الكائنات في المصفوفة `questions` وتحديثها وإزالتها.

توفر `QuestionService` مجموعة من الأسئلة في صورة مصفوفة مرتبطة بالأسئلة المعرَّفة عبر `input()`.

<docs-code header="question.service.ts" path="adev/src/content/examples/dynamic-form/src/app/question.service.ts"/>

## إنشاء قالب نموذج ديناميكي {#create-a-dynamic-form-template}

المكوّن `DynamicFormComponent` هو نقطة الدخول والحاوية الرئيسية للنموذج، الذي يُمثَّل باستخدام `<app-dynamic-form>` في القالب.

يعرض المكوّن `DynamicFormComponent` قائمة من الأسئلة عبر ربط كل منها بعنصر `<app-question>` يطابق `DynamicFormQuestionComponent`.

<docs-code-multifile>
    <docs-code header="dynamic-form.component.html" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form.component.html"/>
    <docs-code header="dynamic-form.component.ts" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form.component.ts"/>
</docs-code-multifile>

### عرض النموذج {#display-the-form}

لعرض نسخة من النموذج الديناميكي، يمرر القالب الهيكلي للمكوّن `AppComponent` المصفوفة `questions` التي تُرجعها `QuestionService` إلى مكوّن حاوية النموذج `<app-dynamic-form>`.

<docs-code header="app.component.ts" path="adev/src/content/examples/dynamic-form/src/app/app.component.ts"/>

يتيح لك هذا الفصل بين نموذج البيانات والبيانات إعادة استخدام المكوّنات لأي نوع من الاستطلاعات، ما دام متوافقًا مع نموذج كائن _السؤال_.

### ضمان صحة البيانات {#ensuring-valid-data}

يستخدم قالب النموذج ربط البيانات الديناميكي للبيانات الوصفية لعرض النموذج دون وضع أي افتراضات ثابتة في الشيفرة حول أسئلة بعينها.
ويضيف كلًا من البيانات الوصفية لعناصر التحكم ومعايير التحقق ديناميكيًا.

ولضمان صحة المدخلات، يظل زر _Save_ معطلًا حتى يصبح النموذج في حالة صالحة.
وعندما يكون النموذج صالحًا، انقر على _Save_ فيعرض التطبيق قيم النموذج الحالية بصيغة JSON.

يوضح الشكل التالي النموذج النهائي.

<img alt="نموذج ديناميكي" src="assets/images/guide/dynamic-form/dynamic-form.png">

## الخطوات التالية {#next-steps}

<docs-pill-row>
  <docs-pill title="التحقق من مدخلات النموذج" href="guide/forms/reactive-forms#validating-form-input" />
  <docs-pill title="دليل التحقق من النماذج" href="guide/forms/form-validation" />
</docs-pill-row>
