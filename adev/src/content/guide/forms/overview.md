<docs-decorative-header title="النماذج في Angular" imgSrc="adev/src/assets/images/overview.svg"> <!-- markdownlint-disable-line -->
معالجة إدخال المستخدم عبر النماذج هي حجر الأساس في كثير من التطبيقات الشائعة.
</docs-decorative-header>

تستخدم التطبيقات النماذج لتمكين المستخدمين من تسجيل الدخول، وتحديث ملفهم الشخصي، وإدخال المعلومات الحساسة، وأداء كثير من مهام إدخال البيانات الأخرى.

يوفّر Angular طريقتين مختلفتين لمعالجة إدخال المستخدم عبر النماذج: الـ reactive forms والـ template-driven forms.

تلتقط كلتاهما أحداث (event) إدخال المستخدم من الـ view، وتتحقق من صحة الإدخال، وتنشئ بنية للنموذج ونموذج بيانات، وتوفّر طريقة لتتبّع التغييرات.

TIP: إذا كنت تبحث عن Signal Forms الجديدة، فاطّلع على [دليل Signal Forms الأساسي](/essentials/signal-forms)!

يقدّم هذا الدليل معلومات تساعدك على تحديد نوع النماذج الأنسب لحالتك.
ويعرّفك على اللبنات المشتركة التي تستخدمها الطريقتان.
كما يلخّص الفروق الرئيسية بين الطريقتين، ويوضّح هذه الفروق في سياق الإعداد وتدفق البيانات والاختبار.

## اختيار الطريقة {#choosing-an-approach}

تعالج الـ reactive forms والـ template-driven forms بيانات النموذج وتديرها بطرق مختلفة.
ولكل طريقة مزاياها.

| النماذج | التفاصيل |
| :--- | :--- |
| الـ reactive forms | توفّر وصولًا مباشرًا وصريحًا إلى نموذج الكائنات (object) الكامن للنموذج. وهي أكثر متانة من الـ template-driven forms: فهي أكثر قابلية للتوسع وإعادة الاستخدام والاختبار. إذا كانت النماذج جزءًا أساسيًا من تطبيقك، أو كنت تستخدم بالفعل الأنماط التفاعلية في بناء تطبيقك، فاستخدم الـ reactive forms. |
| الـ template-driven forms | تعتمد على الـ directives في الـ template لإنشاء نموذج الكائنات الكامن ومعالجته. وهي مفيدة لإضافة نموذج بسيط إلى تطبيق، مثل نموذج الاشتراك في قائمة بريدية. ومن السهل إضافتها إلى التطبيق، لكنها لا تتوسع بالقدر نفسه الذي تتوسع به الـ reactive forms. إذا كانت متطلبات نموذجك ومنطقه بسيطة جدًا ويمكن إدارتها بالكامل في الـ template، فقد تكون الـ template-driven forms خيارًا مناسبًا. |

### الفروق الرئيسية {#key-differences}

يلخّص الجدول التالي الفروق الرئيسية بين الـ reactive forms والـ template-driven forms.

| | الـ reactive forms | الـ template-driven forms |
| :--- | :--- | :--- |
| [إعداد الـ form model](#setting-up-the-form-model) | صريحة، تُنشأ في صنف الـ component | ضمنية، تنشئها الـ directives |
| [نموذج البيانات](#mutability-of-the-data-model) | مُهيكَل و immutable | غير مُهيكَل وقابل للتغيير |
| [تدفق البيانات](#data-flow-in-forms) | متزامن | غير متزامن |
| [التحقق من صحة النموذج](#form-validation) | دوال | directives |

### قابلية التوسع {#scalability}

إذا كانت النماذج جزءًا محوريًا من تطبيقك، فإن قابلية التوسع مهمة جدًا.
ومن الضروري أن تتمكن من إعادة استخدام بنى النماذج عبر الـ components.

تكون الـ reactive forms أكثر قابلية للتوسع من الـ template-driven forms.
فهي توفّر وصولًا مباشرًا إلى الـ API الكامن للنموذج، وتستخدم [تدفق بيانات متزامنًا (synchronous)](#data-flow-in-reactive-forms) بين الـ view ونموذج البيانات، مما يسهّل إنشاء نماذج واسعة النطاق.
وتتطلب الـ reactive forms إعدادًا أقل للاختبار، ولا يستلزم اختبارها فهمًا عميقًا للـ change detection كي تختبر تحديثات النموذج والتحقق (validation) من صحته على الوجه الصحيح.

تركّز الـ template-driven forms على الحالات البسيطة، وليست قابلة لإعادة الاستخدام بالقدر نفسه.
فهي تخفي الـ API الكامن للنموذج خلف طبقة تجريد، وتستخدم [تدفق بيانات غير متزامن](#data-flow-in-template-driven-forms) بين الـ view ونموذج البيانات.
ويؤثر هذا التجريد في الـ template-driven forms على الاختبار أيضًا.
إذ تعتمد الاختبارات اعتمادًا كبيرًا على تشغيل الـ change detection يدويًا كي تعمل بشكل صحيح، وتتطلب إعدادًا أكثر.

## إعداد الـ form model {#setting-up-the-form-model}

تتتبّع كل من الـ reactive forms والـ template-driven forms تغيّرات القيم بين عناصر (element) إدخال النموذج التي يتفاعل معها المستخدمون وبيانات النموذج في نموذج الـ component.
تشترك الطريقتان في اللبنات الأساسية، لكنهما تختلفان في كيفية إنشاء نسخ الـ form controls المشتركة وإدارتها.

### الأصناف الأساسية المشتركة للنماذج {#common-form-foundation-classes}

بُنيت الـ reactive forms والـ template-driven forms على الأصناف (class) الأساسية التالية.

| الأصناف الأساسية | التفاصيل |
| :--- | :--- |
| `FormControl` | يتتبّع قيمة الـ form control المنفرد وحالة التحقق من صحته. |
| `FormGroup` | يتتبّع القيم والحالة نفسها لمجموعة من الـ form controls. |
| `FormArray` | يتتبّع القيم والحالة نفسها لمصفوفة من الـ form controls. |
| `ControlValueAccessor` | ينشئ جسرًا بين نسخ `FormControl` في Angular وعناصر DOM المدمجة. |

### الإعداد في الـ reactive forms {#setup-in-reactive-forms}

في الـ reactive forms، تعرّف الـ form model مباشرة في صنف (class) الـ component.
ويربط الـ directive `[formControl]` نسخة `FormControl` المنشأة صراحةً بعنصر (element) نموذج محدد في الـ view، باستخدام الـ value accessor الداخلي.

ينفّذ الـ component التالي حقل إدخال لـ control واحد باستخدام الـ reactive forms.
في هذا المثال، الـ form model هو نسخة `FormControl`.

<docs-code language="angular-ts" path="adev/src/content/examples/forms-overview/src/app/reactive/favorite-color/favorite-color.component.ts"/>

IMPORTANT: في الـ reactive forms، الـ form model هو مصدر الحقيقة؛ فهو يوفّر قيمة عنصر النموذج وحالته في أي لحظة، عبر الـ directive `[formControl]` على العنصر `<input>`.

### الإعداد في الـ template-driven forms {#setup-in-template-driven-forms}

في الـ template-driven forms، يكون الـ form model ضمنيًا لا صريحًا.
ينشئ الـ directive `NgModel` نسخة `FormControl` لعنصر (element) نموذج معيّن ويديرها.

ينفّذ الـ component التالي حقل الإدخال نفسه لـ control واحد باستخدام الـ template-driven forms.

<docs-code language="angular-ts" path="adev/src/content/examples/forms-overview/src/app/template/favorite-color/favorite-color.component.ts"/>

IMPORTANT: في الـ template-driven form، مصدر الحقيقة هو الـ template. ويدير الـ directive `NgModel` نسخة `FormControl` تلقائيًا بدلًا منك.

## تدفق البيانات في النماذج {#data-flow-in-forms}

عندما يحتوي التطبيق على نموذج، يجب على Angular أن يُبقي الـ view متزامنًا مع نموذج الـ component، ونموذج الـ component متزامنًا مع الـ view.
فعندما يغيّر المستخدمون القيم ويجرون اختياراتهم عبر الـ view، يجب أن تنعكس القيم الجديدة في نموذج البيانات.
وكذلك عندما يغيّر منطق البرنامج القيم في نموذج البيانات، يجب أن تنعكس هذه القيم في الـ view.

تختلف الـ reactive forms عن الـ template-driven forms في كيفية معالجتها للبيانات المتدفقة من المستخدم أو من التغييرات البرمجية.
توضّح المخططات التالية كلا نوعي تدفق البيانات لكل نوع من النماذج، باستخدام حقل إدخال اللون المفضّل المعرَّف أعلاه.

### تدفق البيانات في الـ reactive forms {#data-flow-in-reactive-forms}

في الـ reactive forms، يرتبط كل عنصر (element) نموذج في الـ view مباشرةً بالـ form model (نسخة `FormControl`).
وتكون التحديثات من الـ view إلى النموذج ومن النموذج إلى الـ view متزامنة، ولا تعتمد على كيفية عرض واجهة المستخدم.

يوضّح مخطط الـ view إلى النموذج كيف تتدفق البيانات عند تغيير قيمة حقل الإدخال من الـ view عبر الخطوات التالية:

1. يكتب المستخدم قيمة في عنصر الإدخال، وهي في هذه الحالة اللون المفضّل _Blue_.
1. يُصدر عنصر إدخال النموذج حدث (event) "input" يحمل أحدث قيمة.
1. ينقل `ControlValueAccessor`، الذي يستمع إلى الأحداث على عنصر إدخال النموذج، القيمة الجديدة فورًا إلى نسخة `FormControl`.
1. تُصدر نسخة `FormControl` القيمة الجديدة عبر الـ observable `valueChanges`.
1. يتلقى جميع الـ subscribers في `valueChanges` القيمة الجديدة.

```mermaid
flowchart TB
    U{User}
    I("&lt;input&gt;")
    CVA(ControlValueAccessor)
    FC(FormControl)
    O(Observers)
    U-->|Types in the input box|I
    I-->|Fires the 'input' event|CVA
    CVA-->|"Calls setValue() on the FormControl"|FC
    FC-.->|Fires a 'valueChanges' event to observers|O
```

يوضّح مخطط النموذج إلى الـ view كيف ينتقل تغيير برمجي على النموذج إلى الـ view عبر الخطوات التالية.

1. يستدعي المستخدم الدالة `favoriteColorControl.setValue()`، التي تحدّث قيمة `FormControl`.
1. تُصدر نسخة `FormControl` القيمة الجديدة عبر الـ observable `valueChanges`.
1. يتلقى جميع الـ subscribers في `valueChanges` القيمة الجديدة.
1. يحدّث الـ control value accessor على عنصر إدخال النموذج العنصرَ بالقيمة الجديدة.

```mermaid
flowchart TB
    U{User}
    I("&lt;input&gt;")
    CVA(ControlValueAccessor)
    FC(FormControl)
    O(Observers)
    U-->|"Calls setValue() on the FormControl"|FC
    FC-->|Notifies the ControlValueAccessor|CVA
    FC-.->|Fires a 'valueChanges' event to observers|O
    CVA-->|"Updates the value of the &lt;input&gt;"|I
```

### تدفق البيانات في الـ template-driven forms {#data-flow-in-template-driven-forms}

في الـ template-driven forms، يرتبط كل عنصر (element) نموذج بـ directive يدير الـ form model داخليًا.

يوضّح مخطط الـ view إلى النموذج كيف تتدفق البيانات عند تغيير قيمة حقل الإدخال من الـ view عبر الخطوات التالية.

1. يكتب المستخدم _Blue_ في عنصر الإدخال.
1. يُصدر عنصر الإدخال حدث (event) "input" بالقيمة _Blue_.
1. يشغّل الـ control value accessor المرفق بحقل الإدخال الدالة `setValue()` على نسخة `FormControl`.
1. تُصدر نسخة `FormControl` القيمة الجديدة عبر الـ observable `valueChanges`.
1. يتلقى جميع الـ subscribers في `valueChanges` القيمة الجديدة.
1. يستدعي الـ control value accessor أيضًا الدالة `NgModel.viewToModelUpdate()` التي تُصدر حدث `ngModelChange`.
1. ولأن الـ template الخاص بالـ component يستخدم الـ two-way data binding للخاصية `favoriteColor`، تُحدَّث الخاصية `favoriteColor` في الـ component بالقيمة التي أصدرها الحدث `ngModelChange` \(_Blue_\).

```mermaid
flowchart TB
    U{User}
    I("&lt;input&gt;")
    CVA(ControlValueAccessor)
    FC(FormControl)
    M(NgModel)
    O(Observers)
    C(Component)
    P(Two-way binding)
    U-->|Types in the input box|I
    I-->|Fires the 'input' event|CVA
    CVA-->|"Calls setValue() on the FormControl"|FC
    FC-.->|Fires a 'valueChanges' event to observers|O
    CVA-->|"Calls viewToModelUpdate()"|M
    M-->|Emits an ngModelChange event|C
    C-->|Updates the value of the two-way bound property|P
```

يوضّح مخطط النموذج إلى الـ view كيف تتدفق البيانات من النموذج إلى الـ view عندما تتغير `favoriteColor` من _Blue_ إلى _Red_، عبر الخطوات التالية

1. تُحدَّث قيمة `favoriteColor` في الـ component.
1. يبدأ الـ change detection.
1. أثناء الـ change detection، يُستدعى الـ lifecycle hook `ngOnChanges` على نسخة الـ directive `NgModel` لأن قيمة أحد الـ inputs الخاصة به قد تغيرت.
1. تضيف الدالة `ngOnChanges()` مهمة غير متزامنة إلى قائمة الانتظار لتعيين قيمة نسخة `FormControl` الداخلية.
1. يكتمل الـ change detection.
1. في النبضة (tick) التالية، تُنفَّذ مهمة تعيين قيمة نسخة `FormControl`.
1. تُصدر نسخة `FormControl` أحدث قيمة عبر الـ observable `valueChanges`.
1. يتلقى جميع الـ subscribers في `valueChanges` القيمة الجديدة.
1. يحدّث الـ control value accessor عنصر إدخال النموذج في الـ view بأحدث قيمة لـ `favoriteColor`.

```mermaid
flowchart TB
    C(Component)
    P(Property bound to NgModel)
    C-->|Updates the property value|P
    P-->|Triggers CD|CD1


    subgraph CD1 [First Change Detection]
        direction TB
        M(NgModel)
        FC(FormControl)

        M-->|Asynchronously sets FormControl value|FC
    end
    CD1-->|Async actions trigger a second round of Change Detection|CD2

    subgraph CD2 [Second Change Detection]
        direction TB
        FC2(FormControl)
        O(Observers)
        CVA(ControlValueAccessor)
        I("&lt;input&gt;")
        FC2-.->|Fires a 'valueChanges' event to observers|O
        O-->|ControlValueAccessor receives valueChanges event|CVA
        CVA-->|Sets the value in the control|I
    end
```

NOTE: يشغّل `NgModel` دورة ثانية من الـ change detection لتجنّب أخطاء `ExpressionChangedAfterItHasBeenChecked`، لأن تغيّر القيمة ينشأ من input binding.

### قابلية نموذج البيانات للتغيير {#mutability-of-the-data-model}

تؤدي طريقة تتبّع التغييرات دورًا في كفاءة تطبيقك.

| النماذج | التفاصيل |
| :--- | :--- |
| الـ reactive forms | تحافظ على نقاء نموذج البيانات بتقديمه في صورة بنية بيانات immutable. ففي كل مرة يُطلَق فيها تغيير على نموذج البيانات، تُعيد نسخة `FormControl` نموذج بيانات جديدًا بدلًا من تحديث نموذج البيانات الحالي. ويمنحك هذا القدرة على تتبّع التغييرات الفريدة في نموذج البيانات عبر الـ observable الخاص بالـ control. ويكون الـ change detection أكثر كفاءة لأنه لا يحتاج إلى التحديث إلا عند التغييرات الفريدة. ولأن تحديثات البيانات تتبع الأنماط التفاعلية، يمكنك دمجها مع الـ observable operators لتحويل البيانات. |
| الـ template-driven forms | تعتمد على قابلية التغيير مع الـ two-way data binding لتحديث نموذج البيانات في الـ component عند إجراء التغييرات في الـ template. ولأنه لا توجد تغييرات فريدة يمكن تتبّعها في نموذج البيانات عند استخدام الـ two-way data binding، يكون الـ change detection أقل كفاءة في تحديد متى يلزم التحديث. |

يظهر هذا الفرق في الأمثلة السابقة التي تستخدم عنصر (element) إدخال اللون المفضّل.

- في الـ reactive forms، تُعيد **نسخة `FormControl`** دائمًا قيمة جديدة عند تحديث قيمة الـ control
- في الـ template-driven forms، تُعدَّل **خاصية (property) اللون المفضّل** دائمًا إلى قيمتها الجديدة

## التحقق من صحة النموذج {#form-validation}

التحقق من الصحة (validation) جزء لا يتجزأ من إدارة أي مجموعة من النماذج.
سواء كنت تتحقق من الحقول المطلوبة أو تستعلم من API خارجي عن اسم مستخدم موجود، يوفّر Angular مجموعة من الـ validators المدمجة، إضافة إلى إمكانية إنشاء validators مخصّصة.

| النماذج | التفاصيل |
| :--- | :--- |
| الـ reactive forms | تعرّف الـ validators المخصّصة على شكل **دوال** تتلقى الـ control المراد التحقق منه |
| الـ template-driven forms | مرتبطة بـ **directives** خاصة بالـ template، ويجب أن توفّر validator directives مخصّصة تغلّف دوال التحقق من الصحة |

لمزيد من المعلومات، راجع [التحقق من صحة النموذج](guide/forms/form-validation#validating-input-in-reactive-forms).

## الاختبار {#testing}

يؤدي الاختبار دورًا كبيرًا في التطبيقات المعقدة.
ومن المفيد وجود استراتيجية اختبار أبسط عند التحقق من أن نماذجك تعمل بشكل صحيح.
تختلف الـ reactive forms والـ template-driven forms في مدى اعتمادها على عرض واجهة المستخدم لإجراء التأكيدات المبنية على تغييرات الـ form control وحقوله.
توضّح الأمثلة التالية عملية اختبار النماذج باستخدام الـ reactive forms والـ template-driven forms.

### اختبار الـ reactive forms {#testing-reactive-forms}

توفّر الـ reactive forms استراتيجية اختبار مباشرة نسبيًا لأنها تتيح وصولًا متزامنًا (synchronous) إلى بنية النموذج ونموذج البيانات، ويمكن اختبارها دون عرض واجهة المستخدم.
في هذه الاختبارات، يُستعلم عن الحالة والبيانات وتُعالَج عبر الـ control دون التفاعل مع دورة الـ change detection.

تستخدم الاختبارات التالية الـ components الخاصة باللون المفضّل من الأمثلة السابقة للتحقق من تدفّقَي البيانات من الـ view إلى النموذج ومن النموذج إلى الـ view في الـ reactive form.

<!--todo: make consistent with other topics -->

#### التحقق من تدفق البيانات من الـ view إلى النموذج {#verifying-view-to-model-data-flow}

ينفّذ المثال الأول الخطوات التالية للتحقق من تدفق البيانات من الـ view إلى النموذج.

1. استعلم في الـ view عن عنصر (element) إدخال النموذج، وأنشئ حدث (event) "input" مخصّصًا للاختبار.
1. اضبط القيمة الجديدة لحقل الإدخال على _Red_، واعمل dispatch للحدث "input" على عنصر إدخال النموذج.
1. تأكّد من أن قيمة `favoriteColorControl` في الـ component تطابق القيمة المأخوذة من حقل الإدخال.

<docs-code header="اختبار اللون المفضّل - من الـ view إلى النموذج" path="adev/src/content/examples/forms-overview/src/app/reactive/favorite-color/favorite-color.component.spec.ts" region="view-to-model"/>

ينفّذ المثال التالي الخطوات الآتية للتحقق من تدفق البيانات من النموذج إلى الـ view.

1. استخدم `favoriteColorControl`، وهي نسخة `FormControl`، لتعيين القيمة الجديدة.
1. استعلم في الـ view عن عنصر إدخال النموذج.
1. تأكّد من أن القيمة الجديدة المعيّنة على الـ control تطابق القيمة في حقل الإدخال.

<docs-code header="اختبار اللون المفضّل - من النموذج إلى الـ view" path="adev/src/content/examples/forms-overview/src/app/reactive/favorite-color/favorite-color.component.spec.ts" region="model-to-view"/>

### اختبار الـ template-driven forms {#testing-template-driven-forms}

تتطلب كتابة الاختبارات للـ template-driven forms معرفة مفصّلة بعملية الـ change detection، وفهمًا لكيفية تنفيذ الـ directives في كل دورة، لضمان الاستعلام عن العناصر (element) أو اختبارها أو تغييرها في الوقت الصحيح.

تستخدم الاختبارات التالية الـ components الخاصة باللون المفضّل المذكورة سابقًا للتحقق من تدفق البيانات من الـ view إلى النموذج ومن النموذج إلى الـ view في الـ template-driven form.

يتحقق الاختبار التالي من تدفق البيانات من الـ view إلى النموذج.

<docs-code header="اختبار اللون المفضّل - من الـ view إلى النموذج" path="adev/src/content/examples/forms-overview/src/app/template/favorite-color/favorite-color.component.spec.ts" region="view-to-model"/>

إليك الخطوات المنفَّذة في اختبار الـ view إلى النموذج.

1. استعلم في الـ view عن عنصر إدخال النموذج، وأنشئ حدث (event) "input" مخصّصًا للاختبار.
1. اضبط القيمة الجديدة لحقل الإدخال على _Red_، واعمل dispatch للحدث "input" على عنصر إدخال النموذج.
1. استخدم `await fixture.whenStable()` لانتظار معالجة التحديث.
1. تأكّد من أن قيمة الخاصية `favoriteColor` في الـ component تطابق القيمة المأخوذة من حقل الإدخال.

يتحقق الاختبار التالي من تدفق البيانات من النموذج إلى الـ view.

<docs-code header="اختبار اللون المفضّل - من النموذج إلى الـ view" path="adev/src/content/examples/forms-overview/src/app/template/favorite-color/favorite-color.component.spec.ts" region="model-to-view"/>

إليك الخطوات المنفَّذة في اختبار النموذج إلى الـ view.

1. استخدم نسخة الـ component لتعيين قيمة الخاصية `favoriteColor`.
1. استخدم `await fixture.whenStable()` لانتظار عملية العرض التالية.
1. استعلم في الـ view عن عنصر إدخال النموذج.
1. تأكّد من أن قيمة حقل الإدخال تطابق قيمة الخاصية `favoriteColor` في نسخة الـ component.

## الخطوات التالية {#next-steps}

لمعرفة المزيد عن الـ reactive forms، راجع الأدلة التالية:

<docs-pill-row>
  <docs-pill href="guide/forms/reactive-forms" title="الـ reactive forms"/>
  <docs-pill href="guide/forms/form-validation#validating-input-in-reactive-forms" title="التحقق من صحة النموذج"/>
  <docs-pill href="guide/forms/dynamic-forms" title="النماذج الديناميكية"/>
</docs-pill-row>

لمعرفة المزيد عن الـ template-driven forms، راجع الأدلة التالية:

<docs-pill-row>
  <docs-pill href="guide/forms/template-driven-forms" title="الدرس التعليمي للـ template-driven forms" />
  <docs-pill href="guide/forms/form-validation#validating-input-in-template-driven-forms" title="التحقق من صحة النموذج" />
  <docs-pill href="api/forms/NgForm" title="مرجع الـ API الخاص بالـ directive NgForm" />
</docs-pill-row>
