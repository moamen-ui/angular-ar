# الـ reactive forms

توفر الـ reactive forms أسلوبًا قائمًا على النموذج (model) للتعامل مع مدخلات النماذج التي تتغير قيمها بمرور الوقت.
يوضح لك هذا الدليل كيفية إنشاء form control أساسي وتحديثه، واستخدام عدة controls ضمن form group، والتحقق (validation) من قيم النموذج، وإنشاء نماذج ديناميكية يمكنك فيها إضافة الـ controls أو إزالتها أثناء وقت التشغيل (runtime).

## نظرة عامة على الـ reactive forms {#overview-of-reactive-forms}

تستخدم الـ reactive forms أسلوبًا صريحًا يعتمد على الـ immutability لإدارة حالة (state) النموذج في لحظة زمنية معينة.
يُرجع كل تغيير في حالة النموذج حالة جديدة، مما يحافظ على سلامة نموذج البيانات بين التغييرات.
تقوم الـ reactive forms على الـ observable streams، حيث تُقدَّم مدخلات النموذج وقيمه في صورة streams يمكن الوصول إليها بشكل متزامن (synchronous).

توفر الـ reactive forms أيضًا طريقًا سهلًا للاختبار، لأنك تضمن أن بياناتك متسقة ويمكن التنبؤ بها عند طلبها.
ويمكن لأي مستهلك لهذه الـ streams أن يتعامل مع البيانات بأمان.

تختلف الـ reactive forms عن [الـ template-driven forms](guide/forms/template-driven-forms) في جوانب واضحة.
فالـ reactive forms توفر وصولًا متزامنًا إلى نموذج البيانات، والـ immutability عبر الـ operators الخاصة بالـ observables، وتتبع التغييرات عبر الـ streams الخاصة بها.

أما الـ template-driven forms فتتيح تعديل البيانات مباشرة في الـ template، لكنها أقل صراحة من الـ reactive forms لأنها تعتمد على directives مضمّنة في الـ template، إلى جانب بيانات قابلة للتغيير لتتبع التغييرات بشكل غير متزامن (asynchronous).
راجع [نظرة عامة على النماذج](guide/forms) للاطلاع على مقارنة مفصلة بين الأسلوبين.

## إضافة form control أساسي {#adding-a-basic-form-control}

هناك ثلاث خطوات لاستخدام الـ form controls.

1. أنشئ component جديدًا وسجّل الـ reactive forms module. يصرّح هذا الـ module عن الـ directives الخاصة بالـ reactive forms اللازمة لاستخدام الـ reactive forms.
1. أنشئ نسخة جديدة من `FormControl`.
1. سجّل `FormControl` في الـ template.

بعدها يمكنك عرض النموذج بإضافة الـ component إلى الـ template.

توضح الأمثلة التالية كيفية إضافة form control واحد.
في هذا المثال، يُدخل المستخدم اسمه في حقل إدخال، فيلتقط التطبيق قيمة الإدخال هذه ويعرض القيمة الحالية للـ form control.

<docs-workflow>

<docs-step title="إنشاء component جديد واستيراد ReactiveFormsModule {#generate-a-new-component-and-import-the-reactiveformsmodule}">
استخدم أمر CLI `ng generate component` لإنشاء component في مشروعك، ثم استورد `ReactiveFormsModule` من الـ package `@angular/forms` وأضفه إلى مصفوفة `imports` في الـ component.

<docs-code header="name-editor.component.ts (مقتطف)" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.ts" region="imports" />
</docs-step>

<docs-step title="التصريح عن نسخة من FormControl {#declare-a-formcontrol-instance}">
استخدم الـ constructor الخاص بـ `FormControl` لتعيين قيمته الأولية، وهي هنا سلسلة نصية (string) فارغة. بإنشاء هذه الـ controls في صنف (class) الـ component، تحصل فورًا على إمكانية الاستماع لحالة (state) مدخل النموذج وتحديثها والتحقق (validation) منها.

<docs-code header="name-editor.component.ts" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.ts" region="create-control"/>
</docs-step>

<docs-step title="تسجيل الـ control في الـ template {#register-the-control-in-the-template}">
بعد إنشاء الـ control في صنف الـ component، يجب أن تربطه بـ form control داخل الـ template. حدّث الـ template بالـ form control باستخدام الـ binding `formControl` الذي يوفره `FormControlDirective`، وهو مضمَّن أيضًا في `ReactiveFormsModule`.

<docs-code header="name-editor.component.html" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.html" region="control-binding" />

باستخدام صياغة (syntax) الـ binding في الـ template، أصبح الـ form control مسجلًا لدى عنصر (element) الإدخال `name` داخل الـ template. ويتواصل الـ form control وعنصر DOM أحدهما مع الآخر: فالـ view يعكس التغييرات في نموذج البيانات، ونموذج البيانات يعكس التغييرات في الـ view.
</docs-step>

<docs-step title="عرض الـ component {#display-the-component}">
يُعرض `FormControl` المسند إلى الخاصية `name` عند إضافة الـ component `<app-name-editor>` إلى template.

<docs-code header="app.component.html (محرر الاسم)" path="adev/src/content/examples/reactive-forms/src/app/app.component.1.html" region="app-name-editor"/>
</docs-step>
</docs-workflow>

### عرض قيمة الـ form control {#displaying-a-form-control-value}

يمكنك عرض القيمة بالطرق التالية:

- عبر الـ observable `valueChanges`، إذ يمكنك الاستماع للتغييرات في قيمة النموذج داخل الـ template باستخدام `AsyncPipe`، أو داخل صنف (class) الـ component باستخدام الدالة `subscribe()`
- باستخدام الخاصية `value` التي تمنحك لقطة للقيمة الحالية

يوضح لك المثال التالي كيفية عرض القيمة الحالية باستخدام الـ interpolation في الـ template.

<docs-code header="name-editor.component.html (قيمة الـ control)" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.html" region="display-value"/>

تتغير القيمة المعروضة كلما حدّثت الـ form control.

توفر الـ reactive forms إمكانية الوصول إلى معلومات عن control معيّن عبر الخصائص (property) والدوال (function) المتوفرة مع كل نسخة.
وتُستخدم خصائص ودوال الصنف الأساسي [AbstractControl](api/forms/AbstractControl 'مرجع الـ API') للتحكم في حالة (state) النموذج وتحديد وقت عرض الرسائل عند معالجة [التحقق (validation) من المدخلات](#validating-form-input 'تعرّف على المزيد حول التحقق من مدخلات النماذج').

اقرأ عن خصائص ودوال `FormControl` الأخرى في [مرجع الـ API](api/forms/FormControl 'مرجع مفصل للصياغة').

### استبدال قيمة الـ form control {#replacing-a-form-control-value}

تتضمن الـ reactive forms دوال (function) لتغيير قيمة الـ control برمجيًا، مما يمنحك مرونة تحديث القيمة دون تفاعل المستخدم.
توفر نسخة الـ form control دالة `setValue()` التي تحدّث قيمة الـ form control وتتحقق من أن بنية القيمة المقدمة تطابق بنية الـ control.
فعلى سبيل المثال، عند استرجاع بيانات النموذج من الـ backend API أو من الـ service، استخدم الدالة `setValue()` لتحديث الـ control إلى قيمته الجديدة التي تحل محل القيمة القديمة كليًا.

يضيف المثال التالي دالة إلى صنف (class) الـ component لتحديث قيمة الـ control إلى _Nancy_ باستخدام الدالة `setValue()`.

<docs-code header="name-editor.component.ts (تحديث القيمة)" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.ts" region="update-value"/>

حدّث الـ template بزر يحاكي تحديث الاسم.
عند النقر على الزر **Update Name**، تنعكس القيمة المُدخلة في الـ form control على أنها قيمته الحالية.

<docs-code header="name-editor.component.html (تحديث القيمة)" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.html" region="update-value"/>

يمثل الـ form model مصدر الحقيقة للـ control، لذا عند النقر على الزر تتغير قيمة حقل الإدخال من داخل صنف الـ component، متجاوزةً قيمته الحالية.

HELPFUL: تستخدم في هذا المثال control واحدًا.
وعند استخدام الدالة `setValue()` مع نسخة من [form group](#grouping-form-controls) أو من [form array](#creating-dynamic-forms)، يجب أن تطابق القيمة بنية المجموعة أو المصفوفة (array).

## تجميع الـ form controls {#grouping-form-controls}

تحتوي النماذج عادةً على عدة controls مترابطة.
وتوفر الـ reactive forms طريقتين لتجميع عدة controls مترابطة في نموذج إدخال واحد.

| الـ form groups | التفاصيل                                                                                                                                                                                                                                                                                  |
| :-------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| الـ form group  | تعرّف نموذجًا بمجموعة ثابتة من الـ controls يمكنك إدارتها معًا. يناقش هذا القسم أساسيات الـ form group. ويمكنك أيضًا [وضع الـ form groups بعضها داخل بعض](#creating-nested-form-groups 'اطّلع على المزيد حول تداخل المجموعات') لإنشاء نماذج أكثر تعقيدًا.                                      |
| الـ form array  | تعرّف نموذجًا ديناميكيًا يمكنك فيه إضافة الـ controls وإزالتها أثناء وقت التشغيل. ويمكنك أيضًا وضع الـ form arrays بعضها داخل بعض لإنشاء نماذج أكثر تعقيدًا. لمعرفة المزيد عن هذا الخيار، راجع [إنشاء النماذج الديناميكية](#creating-dynamic-forms).                                         |

كما تمنحك نسخة الـ form control تحكمًا في حقل إدخال واحد، تتتبع نسخة الـ form group حالة (state) مجموعة من نسخ الـ form controls \(نموذج مثلًا\).
ويُتتبَّع كل control في نسخة الـ form group باسمه عند إنشاء الـ form group.
يوضح المثال التالي كيفية إدارة عدة نسخ من الـ form controls ضمن مجموعة واحدة.

أنشئ component `ProfileEditor` واستورد الصنفين `FormGroup` و`FormControl` من الـ package `@angular/forms`.

```shell
ng generate component ProfileEditor
```

<docs-code header="profile-editor.component.ts (الاستيرادات)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.ts" region="imports"/>

لإضافة form group إلى هذا الـ component، اتبع الخطوات التالية.

1. أنشئ نسخة من `FormGroup`.
1. اربط نموذج `FormGroup` بالـ view.
1. احفظ بيانات النموذج.

<docs-workflow>

<docs-step title="إنشاء نسخة من FormGroup {#create-a-formgroup-instance}">
أنشئ خاصية (property) في صنف (class) الـ component باسم `profileForm` وعيّن لها نسخة جديدة من الـ form group. ولتهيئة الـ form group، مرّر إلى الـ constructor كائنًا (object) من مفاتيح مسماة يقابل كلٌّ منها الـ control الخاص به.

لنموذج الملف الشخصي، أضف نسختين من الـ controls بالاسمين `firstName` و`lastName`

<docs-code header="profile-editor.component.ts (form group)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.ts" region="formgroup"/>

أصبحت الـ controls الفردية الآن مجمّعة ضمن مجموعة. توفر نسخة `FormGroup` قيمة نموذجها في صورة كائن مُجمَّع من قيم كل control في المجموعة. ولنسخة الـ form group الخصائص نفسها (مثل `value` و`untouched`) والدوال (function) نفسها (مثل `setValue()`) التي لنسخة الـ form control.
</docs-step>

<docs-step title="ربط نموذج FormGroup بالـ view {#associate-the-formgroup-model-and-view}">
يتتبع الـ form group الحالة والتغييرات لكل واحد من الـ controls فيه، فإذا تغير أحدها، يُصدر الـ control الأب (parent) أيضًا حالة جديدة أو تغييرًا في القيمة. ويتكوّن نموذج المجموعة من أعضائها. بعد تعريف نموذج البيانات، يجب أن تحدّث الـ template ليعكسه في الـ view.

<docs-code header="profile-editor.component.html (الـ form group في الـ template)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.html" region="formgroup"/>

وكما يحتوي الـ form group على مجموعة من الـ controls، فإن `FormGroup` المسمى _profileForm_ مربوط بعنصر `form` باستخدام الـ directive `FormGroup`، مما ينشئ طبقة تواصل بين نموذج البيانات وعنصر `form` الذي يحتوي على المدخلات. ويربط الـ input `formControlName` الذي يوفره الـ directive `FormControlName` كل حقل إدخال بالـ form control المعرّف في `FormGroup`. وتتواصل الـ controls مع العناصر (element) المقابلة لها. كما تنقل التغييرات إلى نسخة الـ form group التي توفر مصدر الحقيقة لقيمة النموذج.
</docs-step>

<docs-step title="حفظ بيانات النموذج {#save-form-data}">
يقبل الـ component `ProfileEditor` المدخلات من المستخدم، لكنك في الحالات الواقعية تريد التقاط قيمة النموذج وإتاحتها للمعالجة خارج الـ component. يستمع الـ directive `FormGroup` إلى الحدث `submit` الذي يطلقه عنصر `form`، ثم يطلق حدث `ngSubmit` يمكنك ربطه بدالة callback. أضف مستمعًا (event listener) لحدث `ngSubmit` إلى الوسم `form` مع الـ callback `onSubmit()`.

<docs-code header="profile-editor.component.html (حدث الإرسال)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.html" region="ng-submit"/>

تلتقط الدالة `onSubmit()` في الـ component `ProfileEditor` القيمة الحالية لـ `profileForm`. استخدم `output()` للحفاظ على تغليف النموذج ولتقديم قيمته خارج الـ component. يستخدم المثال التالي `console.warn` لتسجيل رسالة في وحدة تحكم المتصفح (console).

<docs-code header="profile-editor.component.ts (دالة الإرسال)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="on-submit"/>

يُطلق الوسم `form` الحدث `submit` باستخدام حدث DOM المدمج. وأنت تُطلق الحدث (event) بالنقر على زر من النوع `submit`. وهذا يتيح للمستخدم الضغط على المفتاح **Enter** لإرسال النموذج المكتمل.

استخدم عنصر `button` لإضافة زر في أسفل النموذج يؤدي إلى إرساله.

<docs-code header="profile-editor.component.html (زر الإرسال)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.html" region="submit-button"/>

يحمل الزر في المقتطف السابق أيضًا binding لـ `disabled` يعطّله عندما يكون `profileForm` غير صالح. أنت لا تجري أي تحقق (validation) بعد، لذا يبقى الزر مفعّلًا دائمًا. ويتناول قسم [التحقق من مدخلات النموذج](#validating-form-input) أساسيات التحقق من النماذج.
</docs-step>

<docs-step title="عرض الـ component {#display-the-component-form-group}">
لعرض الـ component `ProfileEditor` الذي يحتوي على النموذج، أضفه إلى الـ template الخاص بأي component.

<docs-code header="app.component.html (محرر الملف الشخصي)" path="adev/src/content/examples/reactive-forms/src/app/app.component.1.html" region="app-profile-editor"/>

يتيح لك `ProfileEditor` إدارة نسخ الـ form controls لـ `firstName` و`lastName` داخل نسخة الـ form group.
</docs-step>
</docs-workflow>

### إنشاء الـ form groups المتداخلة {#creating-nested-form-groups}

يمكن للـ form groups أن تقبل كأبناء (child) لها كلًا من نسخ الـ controls الفردية ونسخ الـ form groups الأخرى.
وهذا يسهّل صيانة الـ form models المعقدة وتجميعها منطقيًا.

عند بناء نماذج معقدة، تكون إدارة مجالات المعلومات المختلفة أسهل في أقسام أصغر.
ويتيح لك استخدام نسخة form group متداخلة (nested) تقسيم الـ form groups الكبيرة إلى أجزاء أصغر يسهل التعامل معها.

لإنشاء نماذج أكثر تعقيدًا، اتبع الخطوات التالية.

1. أنشئ مجموعة متداخلة.
1. جمّع النموذج المتداخل في الـ template.

تنتمي بعض أنواع المعلومات بطبيعتها إلى المجموعة نفسها.
ويُعد الاسم والعنوان مثالين نموذجيين على هذه المجموعات المتداخلة، وهما المستخدمان في الأمثلة التالية.

<docs-workflow>
<docs-step title="إنشاء مجموعة متداخلة {#create-a-nested-group}">
لإنشاء مجموعة متداخلة في `profileForm`، أضف عنصر `address` متداخلًا إلى نسخة الـ form group.

<docs-code header="profile-editor.component.ts (form group متداخل)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.ts" region="nested-formgroup"/>

في هذا المثال، تجمع `address group` الـ controls الحالية `firstName` و`lastName` مع الـ controls الجديدة `street` و`city` و`state` و`zip`. ومع أن عنصر `address` في الـ form group ابنٌ لعنصر `profileForm` العام فيه، فإن القواعد نفسها تنطبق على تغييرات القيمة والحالة. إذ تنتقل تغييرات الحالة والقيمة من الـ form group المتداخل إلى الـ form group الأب (parent)، مما يحافظ على الاتساق مع النموذج الكلي.
</docs-step>

<docs-step title="تجميع النموذج المتداخل في الـ template {#group-the-nested-form-in-the-template}">
بعد تحديث نموذج البيانات في صنف (class) الـ component، حدّث الـ template لربط نسخة الـ form group بعناصر (element) الإدخال التابعة لها. أضف الـ form group `address` الذي يحتوي على الحقول `street` و`city` و`state` و`zip` إلى الـ template الخاص بـ `ProfileEditor`.

<docs-code header="profile-editor.component.html (form group متداخل في الـ template)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.html" region="formgroupname"/>

يُعرض نموذج `ProfileEditor` كمجموعة واحدة، لكن نموذج البيانات مقسّم أكثر ليمثل مجالات التجميع المنطقية.

اعرض قيمة نسخة الـ form group في الـ template الخاص بالـ component باستخدام الخاصية `value` والـ pipe `JsonPipe`.
</docs-step>
</docs-workflow>

### تحديث أجزاء من نموذج البيانات {#updating-parts-of-the-data-model}

عند تحديث قيمة نسخة form group تحتوي على عدة controls، قد ترغب في تحديث أجزاء من نموذج البيانات فقط.
يتناول هذا القسم كيفية تحديث أجزاء محددة من نموذج بيانات الـ form control.

هناك طريقتان لتحديث قيمة نموذج البيانات:

| الدوال         | التفاصيل                                                                                                                                                                 |
| :------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setValue()`   | تعيّن قيمة جديدة لـ control فردي. تلتزم الدالة `setValue()` التزامًا صارمًا ببنية الـ form group، وتستبدل القيمة الكاملة للـ control.                                     |
| `patchValue()` | تستبدل أي خصائص (property) معرّفة في الكائن (object) تغيرت في الـ form model.                                                                                            |

تساعد الفحوصات الصارمة في الدالة `setValue()` على كشف أخطاء التداخل في النماذج المعقدة، بينما تفشل `patchValue()` بصمت عند وقوع هذه الأخطاء.

في `ProfileEditorComponent`، استخدم الدالة `updateProfile` كما في المثال التالي لتحديث الاسم الأول وعنوان الشارع للمستخدم.

<docs-code header="profile-editor.component.ts (تحديث جزء من القيمة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.ts" region="patch-value"/>

حاكِ عملية التحديث بإضافة زر إلى الـ template يحدّث ملف المستخدم الشخصي عند الطلب.

<docs-code header="profile-editor.component.html (تحديث القيمة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.html" region="patch-value"/>

عندما ينقر المستخدم على الزر، يُحدَّث نموذج `profileForm` بقيم جديدة لـ `firstName` و`street`. لاحظ أن `street` مقدَّمة داخل كائن ضمن الخاصية `address`.
وهذا ضروري لأن الدالة `patchValue()` تطبّق التحديث وفق بنية نموذج البيانات.
ولا تحدّث `patchValue()` إلا الخصائص التي يعرّفها الـ form model.

## استخدام الـ service FormBuilder لإنشاء الـ controls {#using-the-formbuilder-service-to-generate-controls}

قد يصبح إنشاء نسخ الـ form controls يدويًا عملًا متكررًا عند التعامل مع عدة نماذج.
يوفر الـ service `FormBuilder` دوال (function) ملائمة لإنشاء الـ controls.

اتبع الخطوات التالية للاستفادة من هذا الـ service.

1. استورد الصنف `FormBuilder`.
1. احقن الـ service `FormBuilder`.
1. أنشئ محتويات النموذج.

توضح الأمثلة التالية كيفية إعادة هيكلة الـ component `ProfileEditor` ليستخدم الـ form builder service في إنشاء نسخ الـ form controls والـ form groups.

<docs-workflow>
<docs-step title="استيراد الصنف FormBuilder {#import-the-formbuilder-class}">
استورد الصنف `FormBuilder` من الـ package `@angular/forms`.

<docs-code header="profile-editor.component.ts (الاستيراد)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.2.ts" region="form-builder-imports"/>

</docs-step>

<docs-step title="حقن الـ service FormBuilder {#inject-the-formbuilder-service}">
الـ service `FormBuilder` هو injectable provider من الـ reactive forms module. استخدم الدالة `inject()` لحقن هذا الـ dependency في الـ component.

<docs-code header="profile-editor.component.ts (تهيئة الخاصية)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.2.ts" region="inject-form-builder"/>

</docs-step>
<docs-step title="إنشاء الـ form controls {#generate-form-controls}">
للـ service `FormBuilder` أربع دوال: `control()` و`group()` و`record()` و`array()`. وهي دوال factory لإنشاء نسخ في أصناف (class) الـ components، وتشمل الـ form controls والـ form groups والـ form records والـ form arrays. استخدم الدالة `group` لإنشاء الـ controls في `profileForm`.

<docs-code header="profile-editor.component.ts (form builder)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.2.ts" region="form-builder"/>

في المثال السابق، تستخدم الدالة `group()` مع الكائن (object) نفسه لتعريف الخصائص (property) في نموذج البيانات. وقيمة كل اسم control هي مصفوفة (array) تحتوي على القيمة الأولية بوصفها العنصر الأول فيها.

TIP: يمكنك تعريف الـ control بالقيمة الأولية فقط، لكن إذا كانت الـ controls تحتاج إلى تحقق (validation) متزامن (synchronous) أو غير متزامن (asynchronous)، فأضف الـ validators المتزامنة وغير المتزامنة كعنصرين ثانٍ وثالث في المصفوفة. قارن بين استخدام الـ form builder service وإنشاء النسخ يدويًا.

  <docs-code-multifile>
    <docs-code header="profile-editor.component.ts (النسخ)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.ts" region="formgroup-compare"/>
    <docs-code header="profile-editor.component.ts (form builder)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.2.ts" region="formgroup-compare"/>
  </docs-code-multifile>
</docs-step>

</docs-workflow>

## التحقق من مدخلات النموذج {#validating-form-input}

يُستخدم _التحقق من النموذج_ (form validation) للتأكد من أن مدخلات المستخدم كاملة وصحيحة.
يتناول هذا القسم إضافة validator واحد إلى form control وعرض الحالة العامة للنموذج.
ويغطي دليل [التحقق من النماذج](guide/forms/form-validation) هذا الموضوع بتوسع أكبر.

اتبع الخطوات التالية لإضافة التحقق إلى النموذج.

1. استورد دالة (function) validator في الـ component الخاص بالنموذج.
1. أضف الـ validator إلى الحقل في النموذج.
1. أضف المنطق الذي يعالج حالة التحقق.

أكثر أنواع التحقق شيوعًا هو جعل الحقل مطلوبًا.
يوضح المثال التالي كيفية إضافة تحقق الإلزامية إلى الـ control `firstName` وعرض نتيجة التحقق.

<docs-workflow>
<docs-step title="استيراد دالة validator {#import-a-validator-function}">
تتضمن الـ reactive forms مجموعة من دوال الـ validators لحالات الاستخدام الشائعة. تستقبل هذه الدوال control للتحقق منه، وتُرجع كائن (object) خطأ أو القيمة null بحسب نتيجة الفحص.

استورد الصنف `Validators` من الـ package `@angular/forms`.

<docs-code header="profile-editor.component.ts (الاستيراد)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="validator-imports"/>
</docs-step>

<docs-step title="جعل الحقل مطلوبًا {#make-a-field-required}">
في الـ component `ProfileEditor`، أضف الدالة الثابتة `Validators.required` كعنصر ثانٍ في المصفوفة (array) الخاصة بالـ control `firstName`.

<docs-code header="profile-editor.component.ts (validator الإلزامية)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="required-validator"/>
</docs-step>

<docs-step title="عرض حالة النموذج {#display-form-status}">
عند إضافة حقل مطلوب إلى الـ form control، تكون حالته الأولية غير صالحة. وتنتقل هذه الحالة غير الصالحة إلى عنصر (element) الـ form group الأب (parent)، فتصبح حالته غير صالحة أيضًا. يمكنك الوصول إلى الحالة الحالية لنسخة الـ form group عبر خاصيتها `status`.

اعرض الحالة الحالية لـ `profileForm` باستخدام الـ interpolation.

<docs-code header="profile-editor.component.html (عرض الحالة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.html" region="display-status"/>

الزر **Submit** معطّل لأن `profileForm` غير صالح بسبب الـ form control المطلوب `firstName`. بعد ملء حقل `firstName`، يصبح النموذج صالحًا ويُفعَّل الزر **Submit**.

لمعرفة المزيد عن التحقق من النماذج، راجع دليل [التحقق من النماذج](guide/forms/form-validation).
</docs-step>
</docs-workflow>

## إنشاء النماذج الديناميكية {#creating-dynamic-forms}

`FormArray` بديل عن `FormGroup` لإدارة أي عدد من الـ controls غير المسماة.
وكما في نسخ الـ form groups، يمكنك إدراج الـ controls في نسخ الـ form arrays وإزالتها ديناميكيًا، وتُحسب قيمة نسخة الـ form array وحالة التحقق (validation) فيها من الـ controls التابعة لها.
غير أنك لا تحتاج إلى تعريف مفتاح باسم لكل control، لذا فهو خيار ممتاز عندما لا تعرف مسبقًا عدد القيم الفرعية.

لتعريف نموذج ديناميكي، اتبع الخطوات التالية.

1. استورد الصنف `FormArray`.
1. عرّف control من نوع `FormArray`.
1. احصل على الـ control `FormArray` عبر الـ getter.
1. اعرض الـ form array في template.

يوضح لك المثال التالي كيفية إدارة مصفوفة (array) من _الأسماء البديلة_ (aliases) في `ProfileEditor`.

<docs-workflow>
<docs-step title="استيراد الصنف `FormArray` {#import-the-formarray-class}">
استورد الصنف `FormArray` من `@angular/forms` لاستخدامه في معلومات الأنواع (type). أما الـ service `FormBuilder` فهو جاهز لإنشاء نسخة من `FormArray`.

<docs-code header="profile-editor.component.ts (الاستيراد)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.2.ts" region="form-array-imports"/>
</docs-step>

<docs-step title="تعريف control من نوع `FormArray` {#define-a-formarray-control}">
يمكنك تهيئة form array بأي عدد من الـ controls، من صفر إلى كثير، بتعريفها في مصفوفة. أضف الخاصية `aliases` إلى نسخة الـ form group الخاصة بـ `profileForm` لتعريف الـ form array.

استخدم الدالة `FormBuilder.array()` لتعريف المصفوفة، والدالة `FormBuilder.control()` لملء المصفوفة بـ control أولي.

<docs-code header="profile-editor.component.ts (form array للأسماء البديلة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="aliases"/>

أصبح الـ control aliases في نسخة الـ form group يحتوي الآن على control واحد إلى أن تُضاف controls أخرى ديناميكيًا.
</docs-step>

<docs-step title="الوصول إلى الـ control `FormArray` {#access-the-formarray-control}">
يوفر الـ getter وصولًا إلى الأسماء البديلة في نسخة الـ form array بدلًا من تكرار استدعاء الدالة `profileForm.get()` للحصول على كل نسخة. تمثل نسخة الـ form array عددًا غير محدد من الـ controls في مصفوفة. ومن المريح الوصول إلى الـ control عبر الـ getter، ويسهل تكرار هذا الأسلوب مع controls إضافية. <br />

استخدم صياغة (syntax) getter لإنشاء خاصية (property) في الصنف (class) باسم `aliases` تسترجع الـ control الخاص بالـ form array للأسماء البديلة من الـ form group الأب (parent).

<docs-code header="profile-editor.component.ts (دالة getter للأسماء البديلة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="aliases-getter"/>

لأن الـ control المُرجَع من النوع `AbstractControl`، تحتاج إلى تقديم نوع صريح للوصول إلى صياغة دوال (function) نسخة الـ form array. عرّف دالة تُدرج ديناميكيًا control لاسم بديل في الـ form array للأسماء البديلة. تُدرج الدالة `FormArray.push()` الـ control كعنصر جديد في المصفوفة، ويمكنك أيضًا تمرير مصفوفة من الـ controls إلى FormArray.push() لتسجيل عدة controls دفعة واحدة.

<docs-code header="profile-editor.component.ts (إضافة اسم بديل)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="add-alias"/>

في الـ template، يُعرض كل control في حقل إدخال منفصل.

</docs-step>

<docs-step title="عرض الـ form array في الـ template {#display-the-form-array-in-the-template}">

لإرفاق الأسماء البديلة من الـ form model، يجب أن تضيفها إلى الـ template. على غرار الـ input `formGroupName` الذي يوفره `FormGroupName`، يربط `formArrayName` نسخة الـ form array بالـ template باستخدام `FormArrayName`.

أضف شيفرة HTML التالية إلى الـ template بعد الوسم `<div>` الذي يغلق عنصر `formGroupName`.

<docs-code header="profile-editor.component.html (template الـ form array للأسماء البديلة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.html" region="formarrayname"/>

تمر كتلة `@for` على كل نسخة من الـ form controls التي توفرها نسخة الـ form array للأسماء البديلة. ولأن عناصر (element) الـ form array غير مسماة، فإنك تُسند الفهرس إلى المتغير `i` وتمرره إلى كل control لربطه بالـ input `formControlName`.

في كل مرة تُضاف فيها نسخة اسم بديل جديدة، تزوَّد نسخة الـ form array الجديدة بالـ control الخاص بها بحسب الفهرس. وهذا يتيح لك تتبع كل control على حدة عند حساب حالة الـ root control وقيمته.

NOTE: في تطبيقات zoneless، لا يؤدي تعديل نموذج بيانات الـ reactive forms نفسه (mutation) (مثل استدعاء `FormArray.push()`) إلى جدولة الـ change detection للـ component تلقائيًا. فإذا كان الـ template يعتمد على تغييرات في بنية نموذج البيانات مثل `aliases.controls`، فتأكد من أن الـ component يُعلم Angular بتشغيل الـ change detection، مثلًا بربط observable خاص بالنماذج مع `ChangeDetectorRef.markForCheck()`:

```ts
import {ChangeDetectorRef, Component, inject} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({/* ... */})
export class ProfileEditor {
  private readonly cdr = inject(ChangeDetectorRef);

  constructor() {
    this.profileForm.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.cdr.markForCheck());
  }
}
```

</docs-step>

### استخدام `FormArrayDirective` للـ form arrays في المستوى الأعلى {#using-formarraydirective-for-top-level-form-arrays}

يمكنك ربط `FormArray` مباشرة بعنصر `<form>` باستخدام `FormArrayDirective`.  
يفيد هذا عندما لا يستخدم النموذج `FormGroup` في المستوى الأعلى، وتمثل المصفوفة (array) نفسها الـ form model الكامل.

```angular-ts
import {Component} from '@angular/core';
import {FormArray, FormControl, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'form-array-example',
  imports: [ReactiveFormsModule],
  template: `
    <form [formArray]="form">
      @for (control of form.controls; track $index) {
        <input [formControlName]="$index" />
      }
    </form>
  `,
})
export class FormArrayExampleComponent {
  controls = [new FormControl('fish'), new FormControl('cat'), new FormControl('dog')];

  form = new FormArray(this.controls);
}
```

<docs-step title="إضافة اسم بديل {#add-an-alias}">

في البداية، يحتوي النموذج على حقل `Alias` واحد. لإضافة حقل آخر، انقر على الزر **Add Alias**. ويمكنك أيضًا التحقق (validation) من مصفوفة الأسماء البديلة التي يبلّغ عنها الـ form model المعروض عبر `Form Value` في أسفل الـ template. وبدلًا من نسخة form control لكل اسم بديل، يمكنك تركيب نسخة form group أخرى بحقول إضافية. وعملية تعريف control لكل عنصر هي نفسها.
</docs-step>

</docs-workflow>

## أحداث تغيّر حالة الـ control الموحدة {#unified-control-state-change-events}

تتيح جميع الـ form controls stream موحدًا واحدًا من **أحداث (event) تغيّر حالة (state) الـ control** عبر الـ observable `events` في `AbstractControl` (أي `FormControl` و`FormGroup` و`FormArray` و`FormRecord`).
يتيح لك هذا الـ stream الموحد الاستجابة لتغييرات **القيمة (value)** و**الحالة (status)** و**عدم التعديل (pristine)** و**اللمس (touched)** و**إعادة التعيين (reset)**، وكذلك **الإجراءات على مستوى النموذج** مثل **الإرسال (submit)**، مما يسمح لك بمعالجة كل التحديثات بـ subscription واحد بدلًا من ربط عدة observables.

### أنواع الأحداث {#event-types}

كل عنصر يُصدره `events` هو نسخة من صنف (class) حدث (event) محدد:

- **`ValueChangeEvent`** — عندما تتغير **قيمة** الـ control.
- **`StatusChangeEvent`** — عندما تتحدث **حالة التحقق (validation)** للـ control إلى إحدى قيم `FormControlStatus` (وهي `VALID` أو `INVALID` أو `PENDING` أو `DISABLED`).
- **`PristineChangeEvent`** — عندما تتغير حالة (state) **pristine/dirty** (غير المعدّل/المعدّل) للـ control.
- **`TouchedChangeEvent`** — عندما تتغير حالة **touched/untouched** (الملموس/غير الملموس) للـ control.
- **`FormResetEvent`** — عند إعادة تعيين control أو نموذج، سواء عبر الـ API `reset()` أو بإجراء أصلي (native).
- **`FormSubmittedEvent`** — عند إرسال النموذج.

ترث كل أصناف الأحداث من `ControlEvent` وتتضمن مرجع `source` إلى `AbstractControl` الذي صدر عنه التغيير، وهذا مفيد في النماذج الكبيرة.

```ts
import {Component} from '@angular/core';
import {
  FormControl,
  ValueChangeEvent,
  StatusChangeEvent,
  PristineChangeEvent,
  TouchedChangeEvent,
  FormResetEvent,
  FormSubmittedEvent,
  ReactiveFormsModule,
  FormGroup,
} from '@angular/forms';

@Component(/* ... */)
export class UnifiedEventsBasicComponent {
  form = new FormGroup({
    username: new FormControl(''),
  });

  constructor() {
    this.form.events.subscribe((e) => {
      if (e instanceof ValueChangeEvent) {
        console.log('Value changed to: ', e.value);
      }

      if (e instanceof StatusChangeEvent) {
        console.log('Status changed to: ', e.status);
      }

      if (e instanceof PristineChangeEvent) {
        console.log('Pristine status changed to: ', e.pristine);
      }

      if (e instanceof TouchedChangeEvent) {
        console.log('Touched status changed to: ', e.touched);
      }

      if (e instanceof FormResetEvent) {
        console.log('Form was reset');
      }

      if (e instanceof FormSubmittedEvent) {
        console.log('Form was submitted');
      }
    });
  }
}
```

### تصفية أحداث محددة {#filtering-specific-events}

يُفضَّل استخدام الـ operators الخاصة بـ RxJS عندما لا تحتاج إلا إلى مجموعة فرعية من أنواع (type) الأحداث (event).

```ts
import {filter} from 'rxjs/operators';
import {StatusChangeEvent} from '@angular/forms';

control.events
  .pipe(filter((e) => e instanceof StatusChangeEvent))
  .subscribe((e) => console.log('Status:', e.status));
```

### التوحيد بين عدة subscriptions {#unifying-from-multiple-subscriptions}

**قبل**

```ts
import {combineLatest} from 'rxjs';

combineLatest([control.valueChanges, control.statusChanges]).subscribe(([value, status]) => {
  /* ... */
});
```

**بعد**

```ts
control.events.subscribe((e) => {
  // Handle ValueChangeEvent, StatusChangeEvent, etc.
});
```

NOTE: عند تغيّر القيمة، يحدث الإصدار مباشرة بعد تحديث قيمة هذا الـ control. أما قيمة الـ control الأب (parent) (مثلًا إذا كان FormControl هذا جزءًا من FormGroup) فتُحدَّث لاحقًا، لذا فإن الوصول إلى قيمة الـ control الأب (باستخدام الخاصية `value`) من الـ callback الخاص بهذا الحدث (event) قد يعطيك قيمة لم تُحدَّث بعد. اعمل subscribe بدلًا من ذلك في `events` الخاصة بالـ control الأب.

## إدارة حالة الـ form control {#managing-form-control-state}

تتتبع الـ reactive forms حالة (state) الـ control عبر **touched/untouched** و**pristine/dirty**. يحدّث Angular هذه الحالات تلقائيًا أثناء التفاعلات مع الـ DOM، لكن يمكنك أيضًا إدارتها برمجيًا.

**[`markAsTouched`](api/forms/FormControl#markAsTouched)** — تضع علامة «ملموس» (touched) على control أو نموذج عند وقوع أحداث (event) التركيز وفقدانه التي لا تغيّر القيمة. وتنتقل العلامة إلى الـ controls الآباء (parent) افتراضيًا.

```ts
// Show validation errors after user leaves a field
onEmailBlur() {
  const email = this.form.get('email');
  email.markAsTouched();
}
```

**[`markAsUntouched`](api/forms/FormControl#markAsUntouched)** — تضع علامة «غير ملموس» (untouched) على control أو نموذج. وتنتقل إلى جميع الـ controls الأبناء (child)، وتعيد حساب حالة اللمس لجميع الـ controls الآباء.

```ts
// Reset form state after successful submission
onSubmitSuccess() {
  this.form.markAsUntouched();
  this.form.markAsPristine();
}
```

**[`markAsDirty`](api/forms/FormControl#markAsDirty)** — تضع علامة «معدَّل» (dirty) على control أو نموذج، أي أن القيمة قد تغيرت. وتنتقل إلى الـ controls الآباء افتراضيًا.

```ts
// Mark programmatically changed values as modified
autofillAddress() {
  const previousAddress = getAddress();
  this.form.patchValue(previousAddress, { emitEvent: false });
  this.form.markAsDirty();
}
```

**[`markAsPristine`](api/forms/FormControl#markAsPristine)** — تضع علامة «غير معدَّل» (pristine) على control أو نموذج. وتضع العلامة نفسها على جميع الـ controls الأبناء، وتعيد حساب حالة عدم التعديل لجميع الـ controls الآباء.

```ts
// Reset pristine state after saving to track new changes
saveForm() {
  this.api.save(this.form.value).subscribe(() => {
    this.form.markAsPristine();
  });
}
```

**[`markAllAsDirty`](api/forms/FormControl#markAllAsDirty)** — تضع علامة «معدَّل» على الـ control أو النموذج وجميع الـ controls المتفرعة منه.

```ts
// Mark imported data as dirty
loadData(data: FormData) {
  this.form.patchValue(data);
  this.form.markAllAsDirty();
}
```

**[`markAllAsTouched`](api/forms/FormControl#markAllAsTouched)** — تضع علامة «ملموس» على الـ control أو النموذج وجميع الـ controls المتفرعة منه. وهي مفيدة لعرض أخطاء التحقق (validation) في النموذج كله.

```ts
// Show all validation errors before submission
onSubmit() {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }
  this.saveForm();
}
```

## التحكم في إصدار الأحداث وانتشارها {#controlling-event-emission-and-propagation}

عند تحديث الـ form controls برمجيًا، يكون لديك تحكم دقيق في كيفية انتشار التغييرات عبر التسلسل الهرمي للنموذج، وفي ما إذا كانت الأحداث (event) ستصدر.

### فهم إصدار الأحداث {#understanding-event-emission}

افتراضيًا تكون `emitEvent: true`، فيُصدر أي تغيير في الـ control أحداثًا (event) عبر الـ observables `valueChanges` و`statusChanges`. أما تعيين `emitEvent: false` فيمنع هذا الإصدار، وهو مفيد عند تعيين القيم برمجيًا دون تشغيل سلوك تفاعلي (reactive) كالحفظ التلقائي، أو لتجنب التحديثات الدائرية بين الـ controls، أو لإجراء تحديثات جماعية لا ينبغي أن تصدر فيها الأحداث إلا مرة واحدة في النهاية.

```ts
@Component({/* ... */})
export class BlogPostEditor {
  postForm = new FormGroup({
    title: new FormControl(''),
    content: new FormControl(''),
  });

  constructor() {
    // Auto-save draft every time user types
    this.postForm.valueChanges.subscribe((formValue) => {
      this.autosaveDraft(formValue);
    });
  }

  loadExistingDraft(savedDraft: {title: string; content: string}) {
    // Restore draft without triggering auto-save
    this.postForm.setValue(savedDraft, {emitEvent: false});
  }
}
```

### فهم التحكم في الانتشار {#understanding-propagation-control}

افتراضيًا تكون `onlySelf: false`، فتنتقل التحديثات إلى الـ controls الآباء (parent)، ويُعاد حساب قيمها وحالة التحقق (validation) فيها. أما تعيين `onlySelf: true` فيحصر التحديث في الـ control الحالي، ويمنع إشعار الـ controls الآباء. وهذا مفيد في العمليات الدفعية التي تريد فيها تشغيل تحديث الأب يدويًا مرة واحدة.

```ts
updatePostalCodeValidator(country: string) {
  const postal = this.addressForm.get('postalCode');

  const validators = country === 'US'
    ? [Validators.maxLength(5)]
    : [Validators.maxLength(7)];

  postal.setValidators(validators);
  postal.updateValueAndValidity({ onlySelf: true, emitEvent: false });
}
```

HELPFUL: لإدارة الـ validators ديناميكيًا أثناء وقت التشغيل (runtime)، راجع قسم [إدارة الـ validators ديناميكيًا في الـ reactive forms](guide/forms/form-validation#managing-validators-dynamically-in-reactive-forms) في دليل التحقق من النماذج.

## دوال مساعدة لتضييق أنواع الـ form controls {#utility-functions-for-narrowing-form-control-types}

يوفر Angular أربع دوال (function) مساعدة تساعد على تحديد النوع (type) الفعلي لـ `AbstractControl`. تعمل هذه الدوال بوصفها **حراس أنواع (type guard)**، وتضيّق نوع الـ control عندما تُرجع `true`، مما يتيح لك الوصول بأمان إلى الخصائص (property) الخاصة بالنوع الفرعي داخل الكتلة نفسها.

| الدالة المساعدة | التفاصيل                                                      |
| :-------------- | :------------------------------------------------------------ |
| `isFormControl` | تُرجع `true` عندما يكون الـ control من نوع `FormControl`.     |
| `isFormGroup`   | تُرجع `true` عندما يكون الـ control من نوع `FormGroup`        |
| `isFormRecord`  | تُرجع `true` عندما يكون الـ control من نوع `FormRecord`       |
| `isFormArray`   | تُرجع `true` عندما يكون الـ control من نوع `FormArray`        |

تفيد هذه الأدوات المساعدة خصوصًا في **الـ validators المخصصة**، حيث يستقبل توقيع الدالة `AbstractControl`، لكن المنطق مخصص لنوع محدد من الـ controls.

```ts
import {AbstractControl, isFormArray} from '@angular/forms';

export function positiveValues(control: AbstractControl) {
  if (!isFormArray(control)) {
    return null; // Not a FormArray: validator is not applicable.
  }

  // Safe to access FormArray-specific API after narrowing.
  const hasNegative = control.controls.some((c) => c.value < 0);
  return hasNegative ? {positiveValues: true} : null;
}
```

## ملخص الـ API للـ reactive forms {#reactive-forms-api-summary}

يسرد الجدول التالي الأصناف (class) الأساسية والـ services المستخدمة لإنشاء الـ reactive form controls وإدارتها.
وللاطلاع على تفاصيل الصياغة (syntax) كاملة، راجع توثيق مرجع الـ API لـ [Forms package](api#angular_forms 'مرجع الـ API').

### الأصناف {#classes}

| الصنف             | التفاصيل                                                                                                                                                                              |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `AbstractControl` | الصنف الأساسي المجرد لأصناف الـ form controls الفعلية `FormControl` و`FormGroup` و`FormArray`. يوفر السلوكيات والخصائص المشتركة بينها.                                                  |
| `FormControl`     | يدير قيمة form control فردي وحالة صلاحيته. ويقابل form control في نماذج HTML مثل `<input>` أو `<select>`.                                                                             |
| `FormGroup`       | يدير قيمة مجموعة من نسخ `AbstractControl` وحالة صلاحيتها. وتشمل خصائص المجموعة الـ controls الأبناء (child) فيها. والنموذج في المستوى الأعلى في الـ component هو `FormGroup`.           |
| `FormArray`       | يدير قيمة مصفوفة من نسخ `AbstractControl` مفهرسة رقميًا وحالة صلاحيتها.                                                                                                               |
| `FormBuilder`     | injectable service يوفر دوال factory لإنشاء نسخ الـ controls.                                                                                                                         |
| `FormRecord`      | يتتبع قيمة مجموعة من نسخ `FormControl` وحالة صلاحيتها، ولكل منها نوع القيمة نفسه.                                                                                                     |

### الـ directives {#directives}

| الـ directive          | التفاصيل                                                                          |
| :--------------------- | :-------------------------------------------------------------------------------- |
| `FormControlDirective` | يزامن نسخة `FormControl` من نوع standalone مع form control.                       |
| `FormControlName`      | يزامن `FormControl` في نسخة `FormGroup` موجودة مع form control بالاسم.            |
| `FormGroupDirective`   | يزامن نسخة `FormGroup` موجودة مع عنصر DOM.                                        |
| `FormGroupName`        | يزامن نسخة `FormGroup` متداخلة (nested) مع عنصر DOM.                              |
| `FormArrayName`        | يزامن نسخة `FormArray` متداخلة مع عنصر DOM.                                       |
| `FormArrayDirective`   | يزامن نسخة `FormArray` من نوع standalone مع عنصر DOM.                             |
