# بناء النماذج الديناميكية

يمكن أن تتشابه نماذج كثيرة، مثل الاستبيانات، تشابهًا كبيرًا في الشكل والغرض.
ولجعل توليد إصدارات مختلفة من نموذج كهذا أسرع وأسهل، يمكنك إنشاء _template لنموذج ديناميكي_ يعتمد على الـ metadata الذي يصف نموذج كائنات (object) الأعمال.
ثم تستخدم الـ template لتوليد نماذج جديدة تلقائيًا، وفقًا للتغييرات في نموذج البيانات.

تفيد هذه التقنية بشكل خاص عندما يكون لديك نوع من النماذج يجب أن يتغير محتواه باستمرار لتلبية متطلبات الأعمال والمتطلبات التنظيمية سريعة التغير.
ومن حالات الاستخدام المعتادة الاستبيان.
فقد تحتاج إلى الحصول على مدخلات من المستخدمين في سياقات مختلفة.
ينبغي أن يظل تنسيق النماذج التي يراها المستخدم وأسلوبها ثابتين، بينما تختلف الأسئلة الفعلية التي تحتاج إلى طرحها باختلاف السياق.

في هذا الدرس التعليمي، ستبني نموذجًا ديناميكيًا يعرض استبيانًا بسيطًا.
ستبني تطبيقًا على الإنترنت للأبطال الباحثين عن عمل.
تعدّل الوكالة باستمرار في عملية التقديم، لكن باستخدام النموذج الديناميكي
يمكنك إنشاء النماذج الجديدة فوريًا دون تغيير شيفرة التطبيق.

يرشدك الدرس التعليمي خلال الخطوات التالية:

1. تفعيل الـ reactive forms لمشروع.
1. إنشاء نموذج بيانات لتمثيل الـ form controls.
1. ملء نموذج البيانات ببيانات تجريبية.
1. تطوير component لإنشاء الـ form controls ديناميكيًا.

يستخدم النموذج الذي تنشئه التحقق (validation) من المدخلات والتنسيق لتحسين تجربة المستخدم.
ويحتوي على زر Save لا يُفعَّل إلا عندما تكون جميع مدخلات المستخدم صالحة، ويميّز المدخلات غير الصالحة بالترميز اللوني ورسائل الخطأ.

يمكن أن تتطور النسخة الأساسية لتدعم تنوعًا أغنى من الأسئلة، وعرضًا أكثر سلاسة، وتجربة مستخدم أفضل.

## تفعيل الـ reactive forms لمشروعك {#enable-reactive-forms-for-your-project}

تعتمد النماذج الديناميكية على الـ reactive forms.

لمنح التطبيق إمكانية الوصول إلى الـ directives الخاصة بالـ reactive forms، استورد `ReactiveFormsModule` من الـ package `@angular/forms` في الـ components اللازمة.

<docs-code-multifile>
    <docs-code header="dynamic-form.component.ts" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form.component.ts"/>
    <docs-code header="dynamic-form-question.component.ts" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form-question.component.ts"/>
</docs-code-multifile>

## إنشاء نموذج كائنات للنموذج {#create-a-form-object-model}

يتطلب النموذج الديناميكي نموذج كائنات (object) يمكنه وصف جميع السيناريوهات التي تحتاج إليها وظيفة النموذج.
نموذج طلب توظيف الأبطال في المثال عبارة عن مجموعة من الأسئلة، أي إن كل control في النموذج يجب أن يطرح سؤالًا ويقبل إجابة.

يجب أن يمثل نموذج البيانات لهذا النوع من النماذج سؤالًا.
يتضمن المثال الـ component `DynamicFormQuestionComponent`، الذي يعرّف السؤال بوصفه الكائن الأساسي في نموذج البيانات.

الصنف `QuestionBase` التالي هو صنف (class) أساس لمجموعة من الـ controls التي يمكنها تمثيل السؤال وإجابته في النموذج.

<docs-code header="question-base.ts" path="adev/src/content/examples/dynamic-form/src/app/question-base.ts"/>

### تعريف أصناف الـ controls {#define-control-classes}

من هذا الأساس، يشتق المثال صنفين (class) جديدين، هما `TextboxQuestion` و`DropdownQuestion`، يمثلان نوعين (type) مختلفين من الـ controls.
عندما تنشئ الـ template الخاص بالنموذج في الخطوة التالية، فإنك تنشئ نسخًا من أنواع الأسئلة المحددة هذه لعرض الـ controls المناسبة ديناميكيًا.

يُمثَّل نوع الـ control `TextboxQuestion` في الـ template الخاص بالنموذج باستخدام العنصر `<input>`. فهو يعرض سؤالًا ويتيح للمستخدمين إدخال البيانات. تُعرَّف السمة `type` للعنصر (element) بناءً على الحقل `type` المحدد في الوسيط `options` (على سبيل المثال `text` و`email` و`url`).

<docs-code header="question-textbox.ts" path="adev/src/content/examples/dynamic-form/src/app/question-textbox.ts"/>

يعرض نوع الـ control `DropdownQuestion` قائمة من الخيارات في صندوق اختيار.

 <docs-code header="question-dropdown.ts" path="adev/src/content/examples/dynamic-form/src/app/question-dropdown.ts"/>

### تركيب الـ form groups {#compose-form-groups}

يستخدم النموذج الديناميكي service لإنشاء مجموعات من الـ controls الخاصة بالإدخال، بناءً على نموذج البيانات.
يبني `QuestionControlService` التالي `FormGroup` من نسخ `FormControl` انطلاقًا من الـ metadata في نموذج السؤال.
يمكنك تحديد القيم الافتراضية وقواعد التحقق (validation).

<docs-code header="question-control.service.ts" path="adev/src/content/examples/dynamic-form/src/app/question-control.service.ts"/>

## تركيب محتويات النموذج الديناميكي {#compose-dynamic-form-contents}

يُمثَّل النموذج الديناميكي نفسه بـ component حاوٍ، تضيفه في خطوة لاحقة.
ويُمثَّل كل سؤال في الـ template الخاص بـ component النموذج بوسم `<app-question>`، الذي يطابق نسخة من `DynamicFormQuestionComponent`.

الـ component `DynamicFormQuestionComponent` مسؤول عن عرض تفاصيل سؤال واحد بناءً على القيم الموجودة في كائن (object) السؤال المرتبط بالبيانات.
ويعتمد النموذج على [الـ directive `[formGroup]`](api/forms/FormGroupDirective 'مرجع الـ API') لربط HTML الخاص بالـ template بكائنات الـ controls التي يستند إليها.
يستقبل `DynamicFormQuestionComponent` الـ form group الذي بناه `QuestionControlService` ويعرض الـ control الخاص بسؤاله، مع إظهار حالة (state) التحقق (validation) بناءً على القواعد المحددة هناك.

<docs-code-multifile>
  <docs-code header="dynamic-form-question.component.html" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form-question.component.html"/>
  <docs-code header="dynamic-form-question.component.ts" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form-question.component.ts"/>
</docs-code-multifile>

الغرض من `DynamicFormQuestionComponent` هو عرض أنواع الأسئلة المعرَّفة في نموذج البيانات لديك.
ليس لديك سوى نوعين من الأسئلة حتى الآن، لكن يمكنك تخيل الكثير غيرهما.
تحدد الكتلة `@switch` في الـ template نوع السؤال المطلوب عرضه.
وتستخدم هذه الكتلة directives لها الـ selectors [`formControlName`](api/forms/FormControlName 'مرجع الـ API للـ directive FormControlName') و[`formGroup`](api/forms/FormGroupDirective 'مرجع الـ API للـ directive FormGroupDirective').
وكلا الـ directives معرَّفة في `ReactiveFormsModule`.

### توفير البيانات {#supply-data}

تحتاج إلى service آخر لتوفير مجموعة محددة من الأسئلة التي يُبنى منها نموذج معيّن.
في هذا التمرين، تنشئ `QuestionService` لتوفير مصفوفة (array) الأسئلة هذه من البيانات التجريبية المكتوبة مباشرة في الشيفرة.
في تطبيق واقعي، قد يجلب الـ service البيانات من نظام backend.
لكن النقطة الأساسية هي أنك تتحكم في أسئلة طلب التوظيف للأبطال بالكامل من خلال الكائنات (object) التي تُرجعها `QuestionService`.
ولصيانة الاستبيان مع تغير المتطلبات، لا تحتاج إلا إلى إضافة الكائنات في المصفوفة `questions` وتحديثها وإزالتها.

يوفر `QuestionService` مجموعة من الأسئلة في صورة مصفوفة مرتبطة بالأسئلة المعرَّفة عبر `input()`.

<docs-code header="question.service.ts" path="adev/src/content/examples/dynamic-form/src/app/question.service.ts"/>

## إنشاء template لنموذج ديناميكي {#create-a-dynamic-form-template}

الـ component `DynamicFormComponent` هو نقطة الدخول والحاوية الرئيسية للنموذج، الذي يُمثَّل باستخدام `<app-dynamic-form>` في الـ template.

يعرض الـ component `DynamicFormComponent` قائمة من الأسئلة عبر ربط كل منها بعنصر `<app-question>` يطابق `DynamicFormQuestionComponent`.

<docs-code-multifile>
    <docs-code header="dynamic-form.component.html" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form.component.html"/>
    <docs-code header="dynamic-form.component.ts" path="adev/src/content/examples/dynamic-form/src/app/dynamic-form.component.ts"/>
</docs-code-multifile>

### عرض النموذج {#display-the-form}

لعرض نسخة من النموذج الديناميكي، يمرر الـ template الهيكلي للـ component `AppComponent` المصفوفة `questions` التي تُرجعها `QuestionService` إلى component حاوية النموذج `<app-dynamic-form>`.

<docs-code header="app.component.ts" path="adev/src/content/examples/dynamic-form/src/app/app.component.ts"/>

يتيح لك هذا الفصل بين نموذج البيانات والبيانات إعادة استخدام الـ components لأي نوع من الاستطلاعات، ما دام متوافقًا مع نموذج كائن (object) _السؤال_.

### ضمان صحة البيانات {#ensuring-valid-data}

يستخدم الـ template الخاص بالنموذج الـ data binding الديناميكي للـ metadata لعرض النموذج دون وضع أي افتراضات ثابتة في الشيفرة حول أسئلة بعينها.
ويضيف كلًا من الـ metadata الخاص بالـ controls ومعايير التحقق (validation) ديناميكيًا.

ولضمان صحة المدخلات، يظل زر _Save_ معطلًا حتى يصبح النموذج في حالة (state) صالحة.
وعندما يكون النموذج صالحًا، انقر على _Save_ فيعرض التطبيق قيم النموذج الحالية بصيغة JSON.

يوضح الشكل التالي النموذج النهائي.

<img alt="نموذج ديناميكي" src="assets/images/guide/dynamic-form/dynamic-form.png">

## الخطوات التالية {#next-steps}

<docs-pill-row>
  <docs-pill title="التحقق (validation) من مدخلات النموذج" href="guide/forms/reactive-forms#validating-form-input" />
  <docs-pill title="دليل التحقق من النماذج" href="guide/forms/form-validation" />
</docs-pill-row>
