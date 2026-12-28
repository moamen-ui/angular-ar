# النماذج التفاعلية

توفر النماذج التفاعلية (reactive forms) أسلوبًا قائمًا على النموذج (model) للتعامل مع مدخلات النماذج التي تتغير قيمها بمرور الوقت.
يوضح لك هذا الدليل كيفية إنشاء عنصر تحكم أساسي في النموذج وتحديثه، واستخدام عدة عناصر تحكم ضمن مجموعة، والتحقق من قيم النموذج، وإنشاء نماذج ديناميكية يمكنك فيها إضافة عناصر التحكم أو إزالتها أثناء وقت التشغيل.

## نظرة عامة على النماذج التفاعلية {#overview-of-reactive-forms}

تستخدم النماذج التفاعلية أسلوبًا صريحًا وغير قابل للتغيير (immutable) لإدارة حالة النموذج في لحظة زمنية معينة.
يُرجع كل تغيير في حالة النموذج حالة جديدة، مما يحافظ على سلامة نموذج البيانات بين التغييرات.
تقوم النماذج التفاعلية على تدفقات الكائنات القابلة للمراقبة (observable)، حيث تُقدَّم مدخلات النموذج وقيمه في صورة تدفقات يمكن الوصول إليها بشكل متزامن.

توفر النماذج التفاعلية أيضًا طريقًا سهلًا للاختبار، لأنك تضمن أن بياناتك متسقة ويمكن التنبؤ بها عند طلبها.
ويمكن لأي مستهلك لهذه التدفقات أن يتعامل مع البيانات بأمان.

تختلف النماذج التفاعلية عن [النماذج المعتمدة على القالب (template-driven forms)](guide/forms/template-driven-forms) في جوانب واضحة.
فالنماذج التفاعلية توفر وصولًا متزامنًا إلى نموذج البيانات، وعدم قابلية التغيير عبر معاملات (operators) الكائنات القابلة للمراقبة، وتتبع التغييرات عبر تدفقاتها.

أما النماذج المعتمدة على القالب فتتيح تعديل البيانات مباشرة في القالب، لكنها أقل صراحة من النماذج التفاعلية لأنها تعتمد على موجّهات (directives) مضمّنة في القالب، إلى جانب بيانات قابلة للتغيير لتتبع التغييرات بشكل غير متزامن.
راجع [نظرة عامة على النماذج](guide/forms) للاطلاع على مقارنة مفصلة بين الأسلوبين.

## إضافة عنصر تحكم أساسي في النموذج {#adding-a-basic-form-control}

هناك ثلاث خطوات لاستخدام عناصر التحكم في النماذج.

1. أنشئ مكوّنًا (component) جديدًا وسجّل وحدة النماذج التفاعلية. تصرّح هذه الوحدة عن موجّهات النماذج التفاعلية اللازمة لاستخدام النماذج التفاعلية.
1. أنشئ نسخة (instance) جديدة من `FormControl`.
1. سجّل `FormControl` في القالب.

بعدها يمكنك عرض النموذج بإضافة المكوّن إلى القالب.

توضح الأمثلة التالية كيفية إضافة عنصر تحكم واحد.
في هذا المثال، يُدخل المستخدم اسمه في حقل إدخال، فيلتقط التطبيق قيمة الإدخال هذه ويعرض القيمة الحالية لعنصر التحكم في النموذج.

<docs-workflow>

<docs-step title="إنشاء مكوّن جديد واستيراد ReactiveFormsModule {#generate-a-new-component-and-import-the-reactiveformsmodule}">
استخدم أمر CLI `ng generate component` لإنشاء مكوّن في مشروعك، ثم استورد `ReactiveFormsModule` من حزمة `@angular/forms` وأضفه إلى مصفوفة `imports` في المكوّن.

<docs-code header="name-editor.component.ts (مقتطف)" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.ts" region="imports" />
</docs-step>

<docs-step title="التصريح عن نسخة من FormControl {#declare-a-formcontrol-instance}">
استخدم دالة البناء (constructor) الخاصة بـ `FormControl` لتعيين قيمته الأولية، وهي هنا سلسلة نصية فارغة. بإنشاء عناصر التحكم هذه في صنف المكوّن، تحصل فورًا على إمكانية الاستماع لحالة مدخل النموذج وتحديثها والتحقق منها.

<docs-code header="name-editor.component.ts" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.ts" region="create-control"/>
</docs-step>

<docs-step title="تسجيل عنصر التحكم في القالب {#register-the-control-in-the-template}">
بعد إنشاء عنصر التحكم في صنف المكوّن، يجب أن تربطه بعنصر تحكم في النموذج داخل القالب. حدّث القالب بعنصر التحكم باستخدام ربط `formControl` الذي يوفره `FormControlDirective`، وهو مضمَّن أيضًا في `ReactiveFormsModule`.

<docs-code header="name-editor.component.html" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.html" region="control-binding" />

باستخدام صيغة الربط في القالب، أصبح عنصر التحكم مسجلًا لدى عنصر الإدخال `name` داخل القالب. ويتواصل عنصر التحكم وعنصر DOM أحدهما مع الآخر: فالعرض (view) يعكس التغييرات في نموذج البيانات، ونموذج البيانات يعكس التغييرات في العرض.
</docs-step>

<docs-step title="عرض المكوّن {#display-the-component}">
يُعرض `FormControl` المسند إلى الخاصية `name` عند إضافة المكوّن `<app-name-editor>` إلى قالب.

<docs-code header="app.component.html (محرر الاسم)" path="adev/src/content/examples/reactive-forms/src/app/app.component.1.html" region="app-name-editor"/>
</docs-step>
</docs-workflow>

### عرض قيمة عنصر التحكم في النموذج {#displaying-a-form-control-value}

يمكنك عرض القيمة بالطرق التالية:

- عبر الكائن القابل للمراقبة `valueChanges`، إذ يمكنك الاستماع للتغييرات في قيمة النموذج داخل القالب باستخدام `AsyncPipe`، أو داخل صنف المكوّن باستخدام الدالة `subscribe()`
- باستخدام الخاصية `value` التي تمنحك لقطة للقيمة الحالية

يوضح لك المثال التالي كيفية عرض القيمة الحالية باستخدام الاستيفاء النصي (interpolation) في القالب.

<docs-code header="name-editor.component.html (قيمة عنصر التحكم)" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.html" region="display-value"/>

تتغير القيمة المعروضة كلما حدّثت عنصر التحكم في النموذج.

توفر النماذج التفاعلية إمكانية الوصول إلى معلومات عن عنصر تحكم معيّن عبر الخصائص والدوال المتوفرة مع كل نسخة.
وتُستخدم خصائص ودوال الصنف الأساسي [AbstractControl](api/forms/AbstractControl 'مرجع API') للتحكم في حالة النموذج وتحديد وقت عرض الرسائل عند معالجة [التحقق من المدخلات](#validating-form-input 'تعرّف على المزيد حول التحقق من مدخلات النماذج').

اقرأ عن خصائص ودوال `FormControl` الأخرى في [مرجع API](api/forms/FormControl 'مرجع مفصل للصيغة').

### استبدال قيمة عنصر التحكم في النموذج {#replacing-a-form-control-value}

تتضمن النماذج التفاعلية دوال لتغيير قيمة عنصر التحكم برمجيًا، مما يمنحك مرونة تحديث القيمة دون تفاعل المستخدم.
توفر نسخة عنصر التحكم دالة `setValue()` التي تحدّث قيمة عنصر التحكم وتتحقق من أن بنية القيمة المقدمة تطابق بنية عنصر التحكم.
فعلى سبيل المثال، عند استرجاع بيانات النموذج من واجهة برمجية خلفية أو من خدمة، استخدم الدالة `setValue()` لتحديث عنصر التحكم إلى قيمته الجديدة التي تحل محل القيمة القديمة كليًا.

يضيف المثال التالي دالة إلى صنف المكوّن لتحديث قيمة عنصر التحكم إلى _Nancy_ باستخدام الدالة `setValue()`.

<docs-code header="name-editor.component.ts (تحديث القيمة)" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.ts" region="update-value"/>

حدّث القالب بزر يحاكي تحديث الاسم.
عند النقر على الزر **Update Name**، تنعكس القيمة المُدخلة في عنصر التحكم على أنها قيمته الحالية.

<docs-code header="name-editor.component.html (تحديث القيمة)" path="adev/src/content/examples/reactive-forms/src/app/name-editor/name-editor.component.html" region="update-value"/>

يمثل نموذج البيانات مصدر الحقيقة لعنصر التحكم، لذا عند النقر على الزر تتغير قيمة حقل الإدخال من داخل صنف المكوّن، متجاوزةً قيمته الحالية.

HELPFUL: تستخدم في هذا المثال عنصر تحكم واحدًا.
وعند استخدام الدالة `setValue()` مع نسخة من [مجموعة نموذج (form group)](#grouping-form-controls) أو من [مصفوفة نموذج (form array)](#creating-dynamic-forms)، يجب أن تطابق القيمة بنية المجموعة أو المصفوفة.

## تجميع عناصر التحكم في النموذج {#grouping-form-controls}

تحتوي النماذج عادةً على عدة عناصر تحكم مترابطة.
وتوفر النماذج التفاعلية طريقتين لتجميع عدة عناصر تحكم مترابطة في نموذج إدخال واحد.

| مجموعات النموذج | التفاصيل                                                                                                                                                                                                                                                                        |
| :-------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| مجموعة النموذج  | تعرّف نموذجًا بمجموعة ثابتة من عناصر التحكم يمكنك إدارتها معًا. يناقش هذا القسم أساسيات مجموعة النموذج. ويمكنك أيضًا [وضع مجموعات النموذج بعضها داخل بعض](#creating-nested-form-groups 'اطّلع على المزيد حول تداخل المجموعات') لإنشاء نماذج أكثر تعقيدًا.                                        |
| مصفوفة النموذج  | تعرّف نموذجًا ديناميكيًا يمكنك فيه إضافة عناصر التحكم وإزالتها أثناء وقت التشغيل. ويمكنك أيضًا وضع مصفوفات النموذج بعضها داخل بعض لإنشاء نماذج أكثر تعقيدًا. لمعرفة المزيد عن هذا الخيار، راجع [إنشاء النماذج الديناميكية](#creating-dynamic-forms). |

كما تمنحك نسخة عنصر التحكم تحكمًا في حقل إدخال واحد، تتتبع نسخة مجموعة النموذج حالة مجموعة من نسخ عناصر التحكم \(نموذج مثلًا\).
ويُتتبَّع كل عنصر تحكم في نسخة مجموعة النموذج باسمه عند إنشاء المجموعة.
يوضح المثال التالي كيفية إدارة عدة نسخ من عناصر التحكم ضمن مجموعة واحدة.

أنشئ مكوّن `ProfileEditor` واستورد الصنفين `FormGroup` و`FormControl` من حزمة `@angular/forms`.

```shell
ng generate component ProfileEditor
```

<docs-code header="profile-editor.component.ts (الاستيرادات)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.ts" region="imports"/>

لإضافة مجموعة نموذج إلى هذا المكوّن، اتبع الخطوات التالية.

1. أنشئ نسخة من `FormGroup`.
1. اربط نموذج `FormGroup` بالعرض.
1. احفظ بيانات النموذج.

<docs-workflow>

<docs-step title="إنشاء نسخة من FormGroup {#create-a-formgroup-instance}">
أنشئ خاصية في صنف المكوّن باسم `profileForm` وعيّن لها نسخة جديدة من مجموعة النموذج. ولتهيئة مجموعة النموذج، مرّر إلى دالة البناء كائنًا من مفاتيح مسماة يقابل كلٌّ منها عنصر التحكم الخاص به.

لنموذج الملف الشخصي، أضف نسختين من عناصر التحكم بالاسمين `firstName` و`lastName`

<docs-code header="profile-editor.component.ts (مجموعة النموذج)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.ts" region="formgroup"/>

أصبحت عناصر التحكم الفردية الآن مجمّعة ضمن مجموعة. توفر نسخة `FormGroup` قيمة نموذجها في صورة كائن مُجمَّع من قيم كل عنصر تحكم في المجموعة. ولنسخة مجموعة النموذج الخصائص نفسها (مثل `value` و`untouched`) والدوال نفسها (مثل `setValue()`) التي لنسخة عنصر التحكم.
</docs-step>

<docs-step title="ربط نموذج FormGroup بالعرض {#associate-the-formgroup-model-and-view}">
تتتبع مجموعة النموذج الحالة والتغييرات لكل عنصر من عناصر التحكم فيها، فإذا تغير أحدها، يُصدر عنصر التحكم الأب أيضًا حالة جديدة أو تغييرًا في القيمة. ويتكوّن نموذج المجموعة من أعضائها. بعد تعريف نموذج البيانات، يجب أن تحدّث القالب ليعكسه في العرض.

<docs-code header="profile-editor.component.html (مجموعة النموذج في القالب)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.html" region="formgroup"/>

وكما تحتوي مجموعة النموذج على مجموعة من عناصر التحكم، فإن `FormGroup` المسمى _profileForm_ مربوط بعنصر `form` باستخدام الموجّه `FormGroup`، مما ينشئ طبقة تواصل بين نموذج البيانات وعنصر `form` الذي يحتوي على المدخلات. ويربط المُدخل `formControlName` الذي يوفره الموجّه `FormControlName` كل حقل إدخال بعنصر التحكم المعرّف في `FormGroup`. وتتواصل عناصر التحكم مع العناصر المقابلة لها. كما تنقل التغييرات إلى نسخة مجموعة النموذج التي توفر مصدر الحقيقة لقيمة النموذج.
</docs-step>

<docs-step title="حفظ بيانات النموذج {#save-form-data}">
يقبل المكوّن `ProfileEditor` المدخلات من المستخدم، لكنك في الحالات الواقعية تريد التقاط قيمة النموذج وإتاحتها للمعالجة خارج المكوّن. يستمع الموجّه `FormGroup` إلى الحدث `submit` الذي يطلقه عنصر `form`، ثم يطلق حدث `ngSubmit` يمكنك ربطه بدالة رد نداء (callback). أضف مستمعًا لحدث `ngSubmit` إلى الوسم `form` مع دالة رد النداء `onSubmit()`.

<docs-code header="profile-editor.component.html (حدث الإرسال)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.html" region="ng-submit"/>

تلتقط الدالة `onSubmit()` في المكوّن `ProfileEditor` القيمة الحالية لـ `profileForm`. استخدم `output()` للحفاظ على تغليف النموذج ولتقديم قيمته خارج المكوّن. يستخدم المثال التالي `console.warn` لتسجيل رسالة في وحدة تحكم المتصفح.

<docs-code header="profile-editor.component.ts (دالة الإرسال)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="on-submit"/>

يُطلق الوسم `form` الحدث `submit` باستخدام حدث DOM المدمج. وأنت تُطلق الحدث بالنقر على زر من النوع `submit`. وهذا يتيح للمستخدم الضغط على المفتاح **Enter** لإرسال النموذج المكتمل.

استخدم عنصر `button` لإضافة زر في أسفل النموذج يؤدي إلى إرساله.

<docs-code header="profile-editor.component.html (زر الإرسال)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.html" region="submit-button"/>

يحمل الزر في المقتطف السابق أيضًا ربطًا لـ `disabled` يعطّله عندما يكون `profileForm` غير صالح. أنت لا تجري أي تحقق بعد، لذا يبقى الزر مفعّلًا دائمًا. ويتناول قسم [التحقق من مدخلات النموذج](#validating-form-input) أساسيات التحقق من النماذج.
</docs-step>

<docs-step title="عرض المكوّن {#display-the-component-form-group}">
لعرض المكوّن `ProfileEditor` الذي يحتوي على النموذج، أضفه إلى قالب مكوّن.

<docs-code header="app.component.html (محرر الملف الشخصي)" path="adev/src/content/examples/reactive-forms/src/app/app.component.1.html" region="app-profile-editor"/>

يتيح لك `ProfileEditor` إدارة نسخ عناصر التحكم لعنصري `firstName` و`lastName` داخل نسخة مجموعة النموذج.
</docs-step>
</docs-workflow>

### إنشاء مجموعات نموذج متداخلة {#creating-nested-form-groups}

يمكن لمجموعات النموذج أن تقبل كأبناء لها كلًا من نسخ عناصر التحكم الفردية ونسخ مجموعات النموذج الأخرى.
وهذا يسهّل صيانة نماذج البيانات المعقدة وتجميعها منطقيًا.

عند بناء نماذج معقدة، تكون إدارة مجالات المعلومات المختلفة أسهل في أقسام أصغر.
ويتيح لك استخدام نسخة مجموعة نموذج متداخلة تقسيم مجموعات النموذج الكبيرة إلى أجزاء أصغر يسهل التعامل معها.

لإنشاء نماذج أكثر تعقيدًا، اتبع الخطوات التالية.

1. أنشئ مجموعة متداخلة.
1. جمّع النموذج المتداخل في القالب.

تنتمي بعض أنواع المعلومات بطبيعتها إلى المجموعة نفسها.
ويُعد الاسم والعنوان مثالين نموذجيين على هذه المجموعات المتداخلة، وهما المستخدمان في الأمثلة التالية.

<docs-workflow>
<docs-step title="إنشاء مجموعة متداخلة {#create-a-nested-group}">
لإنشاء مجموعة متداخلة في `profileForm`، أضف عنصر `address` متداخلًا إلى نسخة مجموعة النموذج.

<docs-code header="profile-editor.component.ts (مجموعة نموذج متداخلة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.ts" region="nested-formgroup"/>

في هذا المثال، تجمع `address group` عنصري التحكم الحاليين `firstName` و`lastName` مع عناصر التحكم الجديدة `street` و`city` و`state` و`zip`. ومع أن عنصر `address` في مجموعة النموذج ابنٌ لعنصر `profileForm` العام فيها، فإن القواعد نفسها تنطبق على تغييرات القيمة والحالة. إذ تنتقل تغييرات الحالة والقيمة من مجموعة النموذج المتداخلة إلى مجموعة النموذج الأب، مما يحافظ على الاتساق مع النموذج الكلي.
</docs-step>

<docs-step title="تجميع النموذج المتداخل في القالب {#group-the-nested-form-in-the-template}">
بعد تحديث نموذج البيانات في صنف المكوّن، حدّث القالب لربط نسخة مجموعة النموذج بعناصر الإدخال التابعة لها. أضف مجموعة النموذج `address` التي تحتوي على الحقول `street` و`city` و`state` و`zip` إلى قالب `ProfileEditor`.

<docs-code header="profile-editor.component.html (مجموعة نموذج متداخلة في القالب)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.html" region="formgroupname"/>

يُعرض نموذج `ProfileEditor` كمجموعة واحدة، لكن نموذج البيانات مقسّم أكثر ليمثل مجالات التجميع المنطقية.

اعرض قيمة نسخة مجموعة النموذج في قالب المكوّن باستخدام الخاصية `value` والأنبوب `JsonPipe`.
</docs-step>
</docs-workflow>

### تحديث أجزاء من نموذج البيانات {#updating-parts-of-the-data-model}

عند تحديث قيمة نسخة مجموعة نموذج تحتوي على عدة عناصر تحكم، قد ترغب في تحديث أجزاء من نموذج البيانات فقط.
يتناول هذا القسم كيفية تحديث أجزاء محددة من نموذج بيانات عنصر التحكم.

هناك طريقتان لتحديث قيمة نموذج البيانات:

| الدوال         | التفاصيل                                                                                                                                              |
| :------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setValue()`   | تعيّن قيمة جديدة لعنصر تحكم فردي. تلتزم الدالة `setValue()` التزامًا صارمًا ببنية مجموعة النموذج، وتستبدل القيمة الكاملة لعنصر التحكم. |
| `patchValue()` | تستبدل أي خصائص معرّفة في الكائن تغيرت في نموذج البيانات.                                                                                             |

تساعد الفحوصات الصارمة في الدالة `setValue()` على كشف أخطاء التداخل في النماذج المعقدة، بينما تفشل `patchValue()` بصمت عند وقوع هذه الأخطاء.

في `ProfileEditorComponent`، استخدم الدالة `updateProfile` كما في المثال التالي لتحديث الاسم الأول وعنوان الشارع للمستخدم.

<docs-code header="profile-editor.component.ts (تحديث جزء من القيمة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.ts" region="patch-value"/>

حاكِ عملية التحديث بإضافة زر إلى القالب يحدّث ملف المستخدم الشخصي عند الطلب.

<docs-code header="profile-editor.component.html (تحديث القيمة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.html" region="patch-value"/>

عندما ينقر المستخدم على الزر، يُحدَّث نموذج `profileForm` بقيم جديدة لـ `firstName` و`street`. لاحظ أن `street` مقدَّمة داخل كائن ضمن الخاصية `address`.
وهذا ضروري لأن الدالة `patchValue()` تطبّق التحديث وفق بنية نموذج البيانات.
ولا تحدّث `patchValue()` إلا الخصائص التي يعرّفها نموذج البيانات.

## استخدام خدمة FormBuilder لإنشاء عناصر التحكم {#using-the-formbuilder-service-to-generate-controls}

قد يصبح إنشاء نسخ عناصر التحكم يدويًا عملًا متكررًا عند التعامل مع عدة نماذج.
توفر خدمة `FormBuilder` دوال ملائمة لإنشاء عناصر التحكم.

اتبع الخطوات التالية للاستفادة من هذه الخدمة.

1. استورد الصنف `FormBuilder`.
1. احقن خدمة `FormBuilder`.
1. أنشئ محتويات النموذج.

توضح الأمثلة التالية كيفية إعادة هيكلة المكوّن `ProfileEditor` ليستخدم خدمة بناء النماذج في إنشاء نسخ عناصر التحكم ومجموعات النموذج.

<docs-workflow>
<docs-step title="استيراد الصنف FormBuilder {#import-the-formbuilder-class}">
استورد الصنف `FormBuilder` من حزمة `@angular/forms`.

<docs-code header="profile-editor.component.ts (الاستيراد)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.2.ts" region="form-builder-imports"/>

</docs-step>

<docs-step title="حقن خدمة FormBuilder {#inject-the-formbuilder-service}">
خدمة `FormBuilder` هي مزوّد قابل للحقن من وحدة النماذج التفاعلية. استخدم الدالة `inject()` لحقن هذه التبعية في مكوّنك.

<docs-code header="profile-editor.component.ts (تهيئة الخاصية)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.2.ts" region="inject-form-builder"/>

</docs-step>
<docs-step title="إنشاء عناصر التحكم في النموذج {#generate-form-controls}">
لخدمة `FormBuilder` أربع دوال: `control()` و`group()` و`record()` و`array()`. وهي دوال مصنع (factory) لإنشاء نسخ في أصناف مكوّناتك، وتشمل عناصر التحكم ومجموعات النموذج وسجلات النموذج (form records) ومصفوفات النموذج. استخدم الدالة `group` لإنشاء عناصر التحكم في `profileForm`.

<docs-code header="profile-editor.component.ts (بناء النموذج)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.2.ts" region="form-builder"/>

في المثال السابق، تستخدم الدالة `group()` مع الكائن نفسه لتعريف الخصائص في نموذج البيانات. وقيمة كل اسم عنصر تحكم هي مصفوفة تحتوي على القيمة الأولية بوصفها العنصر الأول فيها.

TIP: يمكنك تعريف عنصر التحكم بالقيمة الأولية فقط، لكن إذا كانت عناصر التحكم تحتاج إلى تحقق متزامن أو غير متزامن، فأضف المدققات (validators) المتزامنة وغير المتزامنة كعنصرين ثانٍ وثالث في المصفوفة. قارن بين استخدام خدمة بناء النماذج وإنشاء النسخ يدويًا.

  <docs-code-multifile>
    <docs-code header="profile-editor.component.ts (النسخ)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.1.ts" region="formgroup-compare"/>
    <docs-code header="profile-editor.component.ts (بناء النموذج)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.2.ts" region="formgroup-compare"/>
  </docs-code-multifile>
</docs-step>

</docs-workflow>

## التحقق من مدخلات النموذج {#validating-form-input}

يُستخدم _التحقق من النموذج_ (form validation) للتأكد من أن مدخلات المستخدم كاملة وصحيحة.
يتناول هذا القسم إضافة مدقق واحد إلى عنصر تحكم وعرض الحالة العامة للنموذج.
ويغطي دليل [التحقق من النماذج](guide/forms/form-validation) هذا الموضوع بتوسع أكبر.

اتبع الخطوات التالية لإضافة التحقق إلى النموذج.

1. استورد دالة تحقق في مكوّن النموذج.
1. أضف المدقق إلى الحقل في النموذج.
1. أضف المنطق الذي يعالج حالة التحقق.

أكثر أنواع التحقق شيوعًا هو جعل الحقل مطلوبًا.
يوضح المثال التالي كيفية إضافة تحقق الإلزامية إلى عنصر التحكم `firstName` وعرض نتيجة التحقق.

<docs-workflow>
<docs-step title="استيراد دالة تحقق {#import-a-validator-function}">
تتضمن النماذج التفاعلية مجموعة من دوال التحقق لحالات الاستخدام الشائعة. تستقبل هذه الدوال عنصر تحكم للتحقق منه، وتُرجع كائن خطأ أو القيمة null بحسب نتيجة الفحص.

استورد الصنف `Validators` من حزمة `@angular/forms`.

<docs-code header="profile-editor.component.ts (الاستيراد)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="validator-imports"/>
</docs-step>

<docs-step title="جعل الحقل مطلوبًا {#make-a-field-required}">
في المكوّن `ProfileEditor`، أضف الدالة الثابتة `Validators.required` كعنصر ثانٍ في المصفوفة الخاصة بعنصر التحكم `firstName`.

<docs-code header="profile-editor.component.ts (مدقق الإلزامية)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="required-validator"/>
</docs-step>

<docs-step title="عرض حالة النموذج {#display-form-status}">
عند إضافة حقل مطلوب إلى عنصر التحكم، تكون حالته الأولية غير صالحة. وتنتقل هذه الحالة غير الصالحة إلى عنصر مجموعة النموذج الأب، فتصبح حالته غير صالحة أيضًا. يمكنك الوصول إلى الحالة الحالية لنسخة مجموعة النموذج عبر خاصيتها `status`.

اعرض الحالة الحالية لـ `profileForm` باستخدام الاستيفاء النصي.

<docs-code header="profile-editor.component.html (عرض الحالة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.html" region="display-status"/>

الزر **Submit** معطّل لأن `profileForm` غير صالح بسبب عنصر التحكم المطلوب `firstName`. بعد ملء حقل `firstName`، يصبح النموذج صالحًا ويُفعَّل الزر **Submit**.

لمعرفة المزيد عن التحقق من النماذج، راجع دليل [التحقق من النماذج](guide/forms/form-validation).
</docs-step>
</docs-workflow>

## إنشاء النماذج الديناميكية {#creating-dynamic-forms}

`FormArray` بديل عن `FormGroup` لإدارة أي عدد من عناصر التحكم غير المسماة.
وكما في نسخ مجموعات النموذج، يمكنك إدراج عناصر التحكم في نسخ مصفوفات النموذج وإزالتها ديناميكيًا، وتُحسب قيمة نسخة مصفوفة النموذج وحالة التحقق فيها من عناصر التحكم التابعة لها.
غير أنك لا تحتاج إلى تعريف مفتاح باسم لكل عنصر تحكم، لذا فهي خيار ممتاز عندما لا تعرف مسبقًا عدد القيم الفرعية.

لتعريف نموذج ديناميكي، اتبع الخطوات التالية.

1. استورد الصنف `FormArray`.
1. عرّف عنصر تحكم من نوع `FormArray`.
1. احصل على عنصر التحكم `FormArray` عبر دالة getter.
1. اعرض مصفوفة النموذج في قالب.

يوضح لك المثال التالي كيفية إدارة مصفوفة من _الأسماء البديلة_ (aliases) في `ProfileEditor`.

<docs-workflow>
<docs-step title="استيراد الصنف `FormArray` {#import-the-formarray-class}">
استورد الصنف `FormArray` من `@angular/forms` لاستخدامه في معلومات الأنواع. أما خدمة `FormBuilder` فهي جاهزة لإنشاء نسخة من `FormArray`.

<docs-code header="profile-editor.component.ts (الاستيراد)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.2.ts" region="form-array-imports"/>
</docs-step>

<docs-step title="تعريف عنصر تحكم من نوع `FormArray` {#define-a-formarray-control}">
يمكنك تهيئة مصفوفة نموذج بأي عدد من عناصر التحكم، من صفر إلى كثير، بتعريفها في مصفوفة. أضف الخاصية `aliases` إلى نسخة مجموعة النموذج الخاصة بـ `profileForm` لتعريف مصفوفة النموذج.

استخدم الدالة `FormBuilder.array()` لتعريف المصفوفة، والدالة `FormBuilder.control()` لملء المصفوفة بعنصر تحكم أولي.

<docs-code header="profile-editor.component.ts (مصفوفة النموذج للأسماء البديلة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="aliases"/>

أصبح عنصر التحكم aliases في نسخة مجموعة النموذج يحتوي الآن على عنصر تحكم واحد إلى أن تُضاف عناصر أخرى ديناميكيًا.
</docs-step>

<docs-step title="الوصول إلى عنصر التحكم `FormArray` {#access-the-formarray-control}">
توفر دالة getter وصولًا إلى الأسماء البديلة في نسخة مصفوفة النموذج بدلًا من تكرار استدعاء الدالة `profileForm.get()` للحصول على كل نسخة. تمثل نسخة مصفوفة النموذج عددًا غير محدد من عناصر التحكم في مصفوفة. ومن المريح الوصول إلى عنصر التحكم عبر getter، ويسهل تكرار هذا الأسلوب مع عناصر تحكم إضافية. <br />

استخدم صيغة getter لإنشاء خاصية في الصنف باسم `aliases` تسترجع عنصر تحكم مصفوفة النموذج للأسماء البديلة من مجموعة النموذج الأب.

<docs-code header="profile-editor.component.ts (دالة getter للأسماء البديلة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="aliases-getter"/>

لأن عنصر التحكم المُرجَع من النوع `AbstractControl`، تحتاج إلى تقديم نوع صريح للوصول إلى صيغة دوال نسخة مصفوفة النموذج. عرّف دالة تُدرج ديناميكيًا عنصر تحكم لاسم بديل في مصفوفة النموذج للأسماء البديلة. تُدرج الدالة `FormArray.push()` عنصر التحكم كعنصر جديد في المصفوفة، ويمكنك أيضًا تمرير مصفوفة من عناصر التحكم إلى FormArray.push() لتسجيل عدة عناصر دفعة واحدة.

<docs-code header="profile-editor.component.ts (إضافة اسم بديل)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.ts" region="add-alias"/>

في القالب، يُعرض كل عنصر تحكم في حقل إدخال منفصل.

</docs-step>

<docs-step title="عرض مصفوفة النموذج في القالب {#display-the-form-array-in-the-template}">

لإرفاق الأسماء البديلة من نموذج البيانات، يجب أن تضيفها إلى القالب. على غرار المُدخل `formGroupName` الذي يوفره `FormGroupName`، يربط `formArrayName` نسخة مصفوفة النموذج بالقالب باستخدام `FormArrayName`.

أضف شيفرة HTML التالية إلى القالب بعد الوسم `<div>` الذي يغلق عنصر `formGroupName`.

<docs-code header="profile-editor.component.html (قالب مصفوفة النموذج للأسماء البديلة)" path="adev/src/content/examples/reactive-forms/src/app/profile-editor/profile-editor.component.html" region="formarrayname"/>

تمر كتلة `@for` على كل نسخة من عناصر التحكم التي توفرها نسخة مصفوفة النموذج للأسماء البديلة. ولأن عناصر مصفوفة النموذج غير مسماة، فإنك تُسند الفهرس إلى المتغير `i` وتمرره إلى كل عنصر تحكم لربطه بالمُدخل `formControlName`.

في كل مرة تُضاف فيها نسخة اسم بديل جديدة، تزوَّد نسخة مصفوفة النموذج الجديدة بعنصر التحكم الخاص بها بحسب الفهرس. وهذا يتيح لك تتبع كل عنصر تحكم على حدة عند حساب حالة عنصر التحكم الجذر وقيمته.

NOTE: في التطبيقات التي لا تستخدم Zone (zoneless)، لا يؤدي تعديل نموذج بيانات النماذج التفاعلية (مثل استدعاء `FormArray.push()`) إلى جدولة كشف التغييرات للمكوّن تلقائيًا. فإذا كان قالبك يعتمد على تغييرات في بنية نموذج البيانات مثل `aliases.controls`، فتأكد من أن المكوّن يُعلم Angular بتشغيل كشف التغييرات، مثلًا بربط كائن قابل للمراقبة خاص بالنماذج مع `ChangeDetectorRef.markForCheck()`:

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

### استخدام `FormArrayDirective` لمصفوفات النموذج في المستوى الأعلى {#using-formarraydirective-for-top-level-form-arrays}

يمكنك ربط `FormArray` مباشرة بعنصر `<form>` باستخدام `FormArrayDirective`.  
يفيد هذا عندما لا يستخدم النموذج `FormGroup` في المستوى الأعلى، وتمثل المصفوفة نفسها نموذج البيانات الكامل.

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

في البداية، يحتوي النموذج على حقل `Alias` واحد. لإضافة حقل آخر، انقر على الزر **Add Alias**. ويمكنك أيضًا التحقق من مصفوفة الأسماء البديلة التي يبلّغ عنها نموذج البيانات المعروض عبر `Form Value` في أسفل القالب. وبدلًا من نسخة عنصر تحكم لكل اسم بديل، يمكنك تركيب نسخة أخرى من مجموعة نموذج بحقول إضافية. وعملية تعريف عنصر تحكم لكل عنصر هي نفسها.
</docs-step>

</docs-workflow>

## أحداث تغيّر حالة عنصر التحكم الموحدة {#unified-control-state-change-events}

تتيح جميع عناصر التحكم في النماذج تدفقًا موحدًا واحدًا من **أحداث تغيّر حالة عنصر التحكم** عبر الكائن القابل للمراقبة `events` في `AbstractControl` (أي `FormControl` و`FormGroup` و`FormArray` و`FormRecord`).
يتيح لك هذا التدفق الموحد الاستجابة لتغييرات حالة **القيمة (value)** و**الحالة (status)** و**عدم التعديل (pristine)** و**اللمس (touched)** و**إعادة التعيين (reset)**، وكذلك **الإجراءات على مستوى النموذج** مثل **الإرسال (submit)**، مما يسمح لك بمعالجة كل التحديثات باشتراك واحد بدلًا من ربط عدة كائنات قابلة للمراقبة.

### أنواع الأحداث {#event-types}

كل عنصر يُصدره `events` هو نسخة من صنف حدث محدد:

- **`ValueChangeEvent`** — عندما تتغير **قيمة** عنصر التحكم.
- **`StatusChangeEvent`** — عندما تتحدث **حالة التحقق** لعنصر التحكم إلى إحدى قيم `FormControlStatus` (وهي `VALID` أو `INVALID` أو `PENDING` أو `DISABLED`).
- **`PristineChangeEvent`** — عندما تتغير حالة **pristine/dirty** (غير المعدّل/المعدّل) لعنصر التحكم.
- **`TouchedChangeEvent`** — عندما تتغير حالة **touched/untouched** (الملموس/غير الملموس) لعنصر التحكم.
- **`FormResetEvent`** — عند إعادة تعيين عنصر تحكم أو نموذج، سواء عبر واجهة `reset()` أو بإجراء أصلي (native).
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

يُفضَّل استخدام معاملات RxJS عندما لا تحتاج إلا إلى مجموعة فرعية من أنواع الأحداث.

```ts
import {filter} from 'rxjs/operators';
import {StatusChangeEvent} from '@angular/forms';

control.events
  .pipe(filter((e) => e instanceof StatusChangeEvent))
  .subscribe((e) => console.log('Status:', e.status));
```

### التوحيد بين عدة اشتراكات {#unifying-from-multiple-subscriptions}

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

NOTE: عند تغيّر القيمة، يحدث الإصدار مباشرة بعد تحديث قيمة عنصر التحكم هذا. أما قيمة عنصر التحكم الأب (مثلًا إذا كان FormControl هذا جزءًا من FormGroup) فتُحدَّث لاحقًا، لذا فإن الوصول إلى قيمة عنصر التحكم الأب (باستخدام الخاصية `value`) من دالة رد النداء لهذا الحدث قد يعطيك قيمة لم تُحدَّث بعد. اشترك بدلًا من ذلك في `events` الخاصة بعنصر التحكم الأب.

## إدارة حالة عناصر التحكم في النموذج {#managing-form-control-state}

تتتبع النماذج التفاعلية حالة عنصر التحكم عبر **touched/untouched** و**pristine/dirty**. يحدّث Angular هذه الحالات تلقائيًا أثناء التفاعلات مع DOM، لكن يمكنك أيضًا إدارتها برمجيًا.

**[`markAsTouched`](api/forms/FormControl#markAsTouched)** — تضع علامة «ملموس» (touched) على عنصر تحكم أو نموذج عند وقوع أحداث التركيز وفقدانه التي لا تغيّر القيمة. وتنتقل العلامة إلى عناصر التحكم الآباء افتراضيًا.

```ts
// Show validation errors after user leaves a field
onEmailBlur() {
  const email = this.form.get('email');
  email.markAsTouched();
}
```

**[`markAsUntouched`](api/forms/FormControl#markAsUntouched)** — تضع علامة «غير ملموس» (untouched) على عنصر تحكم أو نموذج. وتنتقل إلى جميع عناصر التحكم الأبناء، وتعيد حساب حالة اللمس لجميع عناصر التحكم الآباء.

```ts
// Reset form state after successful submission
onSubmitSuccess() {
  this.form.markAsUntouched();
  this.form.markAsPristine();
}
```

**[`markAsDirty`](api/forms/FormControl#markAsDirty)** — تضع علامة «معدَّل» (dirty) على عنصر تحكم أو نموذج، أي أن القيمة قد تغيرت. وتنتقل إلى عناصر التحكم الآباء افتراضيًا.

```ts
// Mark programmatically changed values as modified
autofillAddress() {
  const previousAddress = getAddress();
  this.form.patchValue(previousAddress, { emitEvent: false });
  this.form.markAsDirty();
}
```

**[`markAsPristine`](api/forms/FormControl#markAsPristine)** — تضع علامة «غير معدَّل» (pristine) على عنصر تحكم أو نموذج. وتضع العلامة نفسها على جميع عناصر التحكم الأبناء، وتعيد حساب حالة عدم التعديل لجميع عناصر التحكم الآباء.

```ts
// Reset pristine state after saving to track new changes
saveForm() {
  this.api.save(this.form.value).subscribe(() => {
    this.form.markAsPristine();
  });
}
```

**[`markAllAsDirty`](api/forms/FormControl#markAllAsDirty)** — تضع علامة «معدَّل» على عنصر التحكم أو النموذج وجميع عناصر التحكم المتفرعة منه.

```ts
// Mark imported data as dirty
loadData(data: FormData) {
  this.form.patchValue(data);
  this.form.markAllAsDirty();
}
```

**[`markAllAsTouched`](api/forms/FormControl#markAllAsTouched)** — تضع علامة «ملموس» على عنصر التحكم أو النموذج وجميع عناصر التحكم المتفرعة منه. وهي مفيدة لعرض أخطاء التحقق في النموذج كله.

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

عند تحديث عناصر التحكم برمجيًا، يكون لديك تحكم دقيق في كيفية انتشار التغييرات عبر التسلسل الهرمي للنموذج، وفي ما إذا كانت الأحداث ستصدر.

### فهم إصدار الأحداث {#understanding-event-emission}

افتراضيًا تكون `emitEvent: true`، فيُصدر أي تغيير في عنصر التحكم أحداثًا عبر الكائنين القابلين للمراقبة `valueChanges` و`statusChanges`. أما تعيين `emitEvent: false` فيمنع هذا الإصدار، وهو مفيد عند تعيين القيم برمجيًا دون تشغيل سلوك تفاعلي كالحفظ التلقائي، أو لتجنب التحديثات الدائرية بين عناصر التحكم، أو لإجراء تحديثات جماعية لا ينبغي أن تصدر فيها الأحداث إلا مرة واحدة في النهاية.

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

افتراضيًا تكون `onlySelf: false`، فتنتقل التحديثات إلى عناصر التحكم الآباء، ويُعاد حساب قيمها وحالة التحقق فيها. أما تعيين `onlySelf: true` فيحصر التحديث في عنصر التحكم الحالي، ويمنع إشعار العناصر الآباء. وهذا مفيد في العمليات الدفعية التي تريد فيها تشغيل تحديث الأب يدويًا مرة واحدة.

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

HELPFUL: لإدارة المدققات ديناميكيًا أثناء وقت التشغيل، راجع قسم [إدارة المدققات ديناميكيًا في النماذج التفاعلية](guide/forms/form-validation#managing-validators-dynamically-in-reactive-forms) في دليل التحقق من النماذج.

## دوال مساعدة لتضييق أنواع عناصر التحكم {#utility-functions-for-narrowing-form-control-types}

يوفر Angular أربع دوال مساعدة تساعد على تحديد النوع الفعلي لـ `AbstractControl`. تعمل هذه الدوال بوصفها **حراس أنواع (type guards)**، وتضيّق نوع عنصر التحكم عندما تُرجع `true`، مما يتيح لك الوصول بأمان إلى الخصائص الخاصة بالنوع الفرعي داخل الكتلة نفسها.

| الدالة المساعدة | التفاصيل                                             |
| :-------------- | :--------------------------------------------------- |
| `isFormControl` | تُرجع `true` عندما يكون عنصر التحكم من نوع `FormControl`. |
| `isFormGroup`   | تُرجع `true` عندما يكون عنصر التحكم من نوع `FormGroup`    |
| `isFormRecord`  | تُرجع `true` عندما يكون عنصر التحكم من نوع `FormRecord`   |
| `isFormArray`   | تُرجع `true` عندما يكون عنصر التحكم من نوع `FormArray`    |

تفيد هذه الأدوات المساعدة خصوصًا في **المدققات المخصصة**، حيث يستقبل توقيع الدالة `AbstractControl`، لكن المنطق مخصص لنوع محدد من عناصر التحكم.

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

## ملخص الواجهة البرمجية للنماذج التفاعلية {#reactive-forms-api-summary}

يسرد الجدول التالي الأصناف الأساسية والخدمات المستخدمة لإنشاء عناصر التحكم في النماذج التفاعلية وإدارتها.
وللاطلاع على تفاصيل الصيغة كاملة، راجع توثيق مرجع API لـ [حزمة Forms](api#angular_forms 'مرجع API').

### الأصناف {#classes}

| الصنف             | التفاصيل                                                                                                                                                             |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AbstractControl` | الصنف الأساسي المجرد لأصناف عناصر التحكم الفعلية `FormControl` و`FormGroup` و`FormArray`. يوفر السلوكيات والخصائص المشتركة بينها.                                      |
| `FormControl`     | يدير قيمة عنصر تحكم فردي وحالة صلاحيته. ويقابل عنصر تحكم في نماذج HTML مثل `<input>` أو `<select>`.                                                                  |
| `FormGroup`       | يدير قيمة مجموعة من نسخ `AbstractControl` وحالة صلاحيتها. وتشمل خصائص المجموعة عناصر التحكم الأبناء فيها. والنموذج في المستوى الأعلى في مكوّنك هو `FormGroup`. |
| `FormArray`       | يدير قيمة مصفوفة من نسخ `AbstractControl` مفهرسة رقميًا وحالة صلاحيتها.                                                                                              |
| `FormBuilder`     | خدمة قابلة للحقن توفر دوال مصنع لإنشاء نسخ عناصر التحكم.                                                                                                             |
| `FormRecord`      | يتتبع قيمة مجموعة من نسخ `FormControl` وحالة صلاحيتها، ولكل منها نوع القيمة نفسه.                                                                                    |

### الموجّهات {#directives}

| الموجّه                | التفاصيل                                                                     |
| :--------------------- | :--------------------------------------------------------------------------- |
| `FormControlDirective` | يزامن نسخة `FormControl` مستقلة مع عنصر تحكم في النموذج.                     |
| `FormControlName`      | يزامن `FormControl` في نسخة `FormGroup` موجودة مع عنصر تحكم في النموذج بالاسم. |
| `FormGroupDirective`   | يزامن نسخة `FormGroup` موجودة مع عنصر DOM.                                   |
| `FormGroupName`        | يزامن نسخة `FormGroup` متداخلة مع عنصر DOM.                                  |
| `FormArrayName`        | يزامن نسخة `FormArray` متداخلة مع عنصر DOM.                                  |
| `FormArrayDirective`   | يزامن نسخة `FormArray` مستقلة مع عنصر DOM.                                   |
