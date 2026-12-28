# التحقق من مدخلات النماذج

يمكنك تحسين الجودة الإجمالية للبيانات بالتحقق من دقة مدخلات المستخدم واكتمالها.
توضح هذه الصفحة كيفية التحقق من مدخلات المستخدم القادمة من واجهة المستخدم وعرض رسائل تحقق مفيدة، في كل من النماذج التفاعلية (reactive) والنماذج المعتمدة على القالب (template-driven).

## التحقق من المدخلات في النماذج المعتمدة على القالب {#validating-input-in-template-driven-forms}

لإضافة التحقق إلى نموذج معتمد على القالب، أضف سمات التحقق نفسها التي تستخدمها مع [التحقق الأصلي من نماذج HTML](https://developer.mozilla.org/docs/Web/Guide/HTML/HTML5/Constraint_validation).
يستخدم Angular الموجّهات (directives) لمطابقة هذه السمات مع دوال التحقق في إطار العمل.

في كل مرة تتغير فيها قيمة أحد عناصر التحكم في النموذج، يشغّل Angular التحقق، ويولّد إما قائمة بأخطاء التحقق تؤدي إلى الحالة `INVALID`، أو `null` التي تؤدي إلى الحالة `VALID`.

يمكنك بعد ذلك فحص حالة عنصر التحكم بتصدير `ngModel` إلى متغير محلي في القالب.
يصدّر المثال التالي `NgModel` إلى متغير اسمه `name`:

<docs-code header="actor-form-template.component.html (name)" path="adev/src/content/examples/form-validation/src/app/template/actor-form-template.component.html" region="name-with-error-msg"/>

لاحظ الميزات التالية التي يوضحها المثال.

- يحمل العنصر `<input>` سمات التحقق الخاصة بـ HTML: `required` و`minlength`.
  ويحمل أيضًا موجّه تحقق مخصصًا هو `forbiddenName`.
  لمزيد من المعلومات، راجع قسم [المدققات المخصصة](#defining-custom-validators).

- يصدّر `#name="ngModel"` الموجّه `NgModel` إلى متغير محلي اسمه `name`.
  يعكس `NgModel` كثيرًا من خصائص نسخة (instance) `FormControl` التي يقوم عليها، لذا يمكنك استخدامه في القالب لفحص حالات عنصر التحكم مثل `valid` و`dirty`.
  للاطلاع على القائمة الكاملة لخصائص عناصر التحكم، راجع مرجع API الخاص بـ [AbstractControl](api/forms/AbstractControl).
  - تُظهر كتلة `@if` الخارجية مجموعة من الرسائل المتداخلة، لكن فقط إذا كان `name` غير صالح وكان عنصر التحكم في الحالة `dirty` أو `touched`.

  - يمكن لكل كتلة `@if` متداخلة أن تعرض رسالة مخصصة لأحد أخطاء التحقق المحتملة.
    توجد رسائل لكل من `required` و`minlength` و`forbiddenName`.

HELPFUL: لمنع المدقق من عرض الأخطاء قبل أن تتاح للمستخدم فرصة تعديل النموذج، تحقق من الحالة `dirty` أو `touched` في عنصر التحكم.

- عندما يغيّر المستخدم قيمة الحقل المراقَب، يُعلَّم عنصر التحكم بأنه "dirty"
- عندما يغادر المستخدم عنصر التحكم فيفقد التركيز (blur)، يُعلَّم عنصر التحكم بأنه "touched"

## التحقق من المدخلات في النماذج التفاعلية {#validating-input-in-reactive-forms}

في النموذج التفاعلي، يكون صنف المكوّن (component) هو مصدر الحقيقة (source of truth).
وبدلًا من إضافة المدققات (validators) عبر سمات في القالب، تضيف دوال التحقق مباشرةً إلى نموذج عنصر التحكم في صنف المكوّن.
ثم يستدعي Angular هذه الدوال كلما تغيرت قيمة عنصر التحكم.

### دوال التحقق {#validator-functions}

يمكن أن تكون دوال التحقق متزامنة أو غير متزامنة.

| نوع المدقق             | التفاصيل                                                                                                                                                                         |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| المدققات المتزامنة     | دوال متزامنة تأخذ نسخة من عنصر التحكم وتُرجع فورًا إما مجموعة من أخطاء التحقق أو `null`. مرّرها كوسيط ثانٍ عند إنشاء `FormControl`.                                            |
| المدققات غير المتزامنة | دوال غير متزامنة تأخذ نسخة من عنصر التحكم وتُرجع Promise أو Observable يُصدر لاحقًا مجموعة من أخطاء التحقق أو `null`. مرّرها كوسيط ثالث عند إنشاء `FormControl`. |

لأسباب تتعلق بالأداء، لا يشغّل Angular المدققات غير المتزامنة إلا إذا نجحت جميع المدققات المتزامنة.
ويجب أن يكتمل كل منها قبل تعيين الأخطاء.

### دوال التحقق المدمجة {#built-in-validator-functions}

يمكنك [كتابة دوال التحقق الخاصة بك](#defining-custom-validators)، أو استخدام بعض المدققات المدمجة في Angular.

المدققات المدمجة نفسها المتاحة كسمات في النماذج المعتمدة على القالب، مثل `required` و`minlength`، متاحة كلها للاستخدام كدوال من الصنف `Validators`.
للاطلاع على القائمة الكاملة للمدققات المدمجة، راجع مرجع API الخاص بـ [Validators](api/forms/Validators).

لتحويل نموذج الممثل إلى نموذج تفاعلي، استخدم بعض المدققات المدمجة
نفسها، ولكن هذه المرة على هيئة دوال، كما في المثال التالي.

<docs-code header="actor-form-reactive.component.ts (validator functions)" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.1.ts" region="form-group"/>

في هذا المثال، يُعِدّ عنصر التحكم `name` مدققين مدمجين هما `Validators.required` و`Validators.minLength(4)`، ومدققًا مخصصًا واحدًا هو `forbiddenNameValidator`.

جميع هذه المدققات متزامنة، لذا تُمرَّر كوسيط ثانٍ.
لاحظ أنه يمكنك دعم عدة مدققات بتمرير الدوال على هيئة مصفوفة.

يضيف هذا المثال أيضًا بعض دوال الجلب (getter).
في النموذج التفاعلي، يمكنك دائمًا الوصول إلى أي عنصر تحكم عبر الدالة `get` في المجموعة الأم، لكن من المفيد أحيانًا تعريف دوال جلب كاختصار للقالب.

إذا نظرت إلى قالب حقل الإدخال `name` مرة أخرى، فستجده مشابهًا إلى حد كبير لمثال النموذج المعتمد على القالب.

<docs-code header="actor-form-reactive.component.html (name with error msg)" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.html" region="name-with-error-msg"/>

يختلف هذا النموذج عن النسخة المعتمدة على القالب في أنه لم يعد يصدّر أي موجّهات. وبدلًا من ذلك، يستخدم دالة الجلب `name` المعرّفة في صنف المكوّن.

لاحظ أن السمة `required` ما زالت موجودة في القالب. ومع أنها ليست ضرورية للتحقق، فينبغي الإبقاء عليها لأغراض إمكانية الوصول.

## تعريف مدققات مخصصة {#defining-custom-validators}

لا تطابق المدققات المدمجة دائمًا حالة الاستخدام المحددة في تطبيقك، لذا تحتاج أحيانًا إلى إنشاء مدقق مخصص.

خذ على سبيل المثال الدالة `forbiddenNameValidator` من المثال السابق.
إليك تعريف هذه الدالة.

<docs-code header="forbidden-name.directive.ts (forbiddenNameValidator)" path="adev/src/content/examples/form-validation/src/app/shared/forbidden-name.directive.ts" region="custom-validator"/>

هذه الدالة دالة مُنتِجة (factory) تأخذ تعبيرًا نمطيًا لاكتشاف اسم محظور _معيّن_، وتُرجع دالة تحقق.

في هذه العينة، الاسم المحظور هو "bob"، لذا يرفض المدقق أي اسم ممثل يحتوي على "bob".
ويمكنه في مكان آخر أن يرفض "alice" أو أي اسم يطابقه التعبير النمطي المُعَدّ.

تُرجع الدالة المُنتِجة `forbiddenNameValidator` دالة التحقق بعد إعدادها.
تأخذ تلك الدالة كائن عنصر تحكم في Angular وتُرجع _إما_ null إذا كانت قيمة عنصر التحكم صالحة، _أو_ كائن خطأ تحقق.
يحتوي كائن خطأ التحقق عادةً على خاصية اسمها هو مفتاح التحقق، `'forbiddenName'`، وقيمتها قاموس من أي قيم تختارها ويمكنك إدراجها في رسالة الخطأ، `{name}`.

المدققات المخصصة غير المتزامنة مشابهة للمدققات المتزامنة، لكنها يجب أن تُرجع بدلًا من ذلك Promise أو كائنًا قابلًا للمراقبة (observable) يُصدر لاحقًا null أو كائن خطأ تحقق.
وفي حالة الكائن القابل للمراقبة، يجب أن يكتمل، وعندئذ يستخدم النموذج آخر قيمة أصدرها في التحقق.

### إضافة المدققات المخصصة إلى النماذج التفاعلية {#adding-custom-validators-to-reactive-forms}

في النماذج التفاعلية، أضف المدقق المخصص بتمرير الدالة مباشرةً إلى `FormControl`.

<docs-code header="actor-form-reactive.component.ts (validator functions)" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.1.ts" region="custom-validator"/>

### إضافة المدققات المخصصة إلى النماذج المعتمدة على القالب {#adding-custom-validators-to-template-driven-forms}

في النماذج المعتمدة على القالب، أضف إلى القالب موجّهًا يغلّف دالة التحقق.
فعلى سبيل المثال، يعمل الموجّه المقابل `ForbiddenValidatorDirective` غلافًا حول `forbiddenNameValidator`.

يتعرف Angular على دور الموجّه في عملية التحقق لأن الموجّه يسجّل نفسه لدى المزوّد (provider) `NG_VALIDATORS`، كما يوضح المثال التالي.
`NG_VALIDATORS` مزوّد معرّف مسبقًا يضم مجموعة من المدققات قابلة للتوسيع.

<docs-code header="forbidden-name.directive.ts (providers)" path="adev/src/content/examples/form-validation/src/app/shared/forbidden-name.directive.ts" region="directive-providers"/>

بعد ذلك ينفّذ صنف الموجّه الواجهة `Validator`، ليتمكن من الاندماج بسهولة مع نماذج Angular.
إليك بقية الموجّه لتكوّن فكرة عن كيفية ترابط الأجزاء كلها.

<docs-code header="forbidden-name.directive.ts (directive)" path="adev/src/content/examples/form-validation/src/app/shared/forbidden-name.directive.ts" region="directive"/>

بعد أن يصبح `ForbiddenValidatorDirective` جاهزًا، يمكنك إضافة محدِّده (selector)، `appForbiddenName`، إلى أي عنصر إدخال لتفعيله.
على سبيل المثال:

<docs-code header="actor-form-template.component.html (forbidden-name-input)" path="adev/src/content/examples/form-validation/src/app/template/actor-form-template.component.html" region="name-input"/>

HELPFUL: لاحظ أن موجّه التحقق المخصص يُنشأ باستخدام `useExisting` لا `useClass`.
يجب أن يكون المدقق المسجَّل هو _هذه النسخة_ من `ForbiddenValidatorDirective`، أي النسخة الموجودة في النموذج التي رُبطت خاصيتها `forbiddenName` بالقيمة "bob".

لو استخدمت `useClass` بدلًا من `useExisting`، لسجّلت نسخة جديدة من الصنف لا تملك قيمة `forbiddenName`.

## أصناف CSS الخاصة بحالة عنصر التحكم {#control-status-css-classes}

يعكس Angular تلقائيًا كثيرًا من خصائص عناصر التحكم على عنصر التحكم في النموذج على هيئة أصناف CSS.
استخدم هذه الأصناف لتنسيق عناصر التحكم في النموذج وفق حالة النموذج.
الأصناف المدعومة حاليًا هي التالية.

- `.ng-valid`
- `.ng-invalid`
- `.ng-pending`
- `.ng-pristine`
- `.ng-dirty`
- `.ng-untouched`
- `.ng-touched`
- `.ng-submitted` \(على عنصر النموذج المحيط فقط\)

في المثال التالي، يستخدم نموذج الممثل الصنفين `.ng-valid` و`.ng-invalid`
لتعيين لون حدود كل عنصر تحكم في النموذج.

<docs-code header="forms.css (status classes)" path="adev/src/content/examples/form-validation/src/assets/forms.css"/>

## التحقق عبر الحقول {#cross-field-validation}

مدقق التحقق عبر الحقول (cross-field) هو [مدقق مخصص](#defining-custom-validators 'اقرأ عن المدققات المخصصة') يقارن قيم حقول مختلفة في النموذج ويقبلها أو يرفضها مجتمعةً.
فقد يكون لديك مثلًا نموذج يقدّم خيارات متعارضة فيما بينها، بحيث يستطيع المستخدم اختيار A أو B، لا كليهما.
وقد تعتمد قيم بعض الحقول أيضًا على غيرها؛ فقد يُسمح للمستخدم باختيار B فقط إذا اختار A أيضًا.

توضح أمثلة التحقق عبر الحقول التالية كيفية تنفيذ ما يلي:

- التحقق من مدخلات النموذج التفاعلي أو المعتمد على القالب بناءً على قيم عنصري تحكم شقيقين،
- عرض رسالة خطأ وصفية بعد تفاعل المستخدم مع النموذج وفشل التحقق.

تستخدم الأمثلة التحقق عبر الحقول لضمان ألا يعيد الممثلون استخدام الاسم نفسه في دورهم عند تعبئة نموذج الممثل.
وتنفّذ المدققات ذلك بالتأكد من أن اسم الممثل ودوره غير متطابقين.

### إضافة التحقق عبر الحقول إلى النماذج التفاعلية {#adding-cross-validation-to-reactive-forms}

للنموذج البنية التالية:

```ts
const actorForm = new FormGroup({
  'name': new FormControl(),
  'role': new FormControl(),
  'skill': new FormControl(),
});
```

لاحظ أن `name` و`role` عنصرا تحكم شقيقان.
لتقييم عنصري التحكم معًا في مدقق مخصص واحد، يجب إجراء التحقق في عنصر تحكم سلف مشترك، وهو `FormGroup`.
استعلم من `FormGroup` عن عناصر التحكم الأبناء لتتمكن من مقارنة قيمها.

لإضافة مدقق إلى `FormGroup`، مرّر المدقق الجديد كوسيط ثانٍ عند الإنشاء.

```ts
const actorForm = new FormGroup(
  {
    'name': new FormControl(),
    'role': new FormControl(),
    'skill': new FormControl(),
  },
  {validators: unambiguousRoleValidator},
);
```

فيما يلي شيفرة المدقق.

<docs-code header="unambiguous-role.directive.ts" path="adev/src/content/examples/form-validation/src/app/shared/unambiguous-role.directive.ts" region="cross-validation-validator"/>

ينفّذ المدقق `unambiguousRoleValidator` الواجهة `ValidatorFn`.
فهو يأخذ كائن عنصر تحكم في Angular كوسيط، ويُرجع إما null إذا كان النموذج صالحًا، أو `ValidationErrors` خلاف ذلك.

يسترجع المدقق عناصر التحكم الأبناء باستدعاء الدالة [get](api/forms/AbstractControl#get) الخاصة بـ `FormGroup`، ثم يقارن قيمتي عنصري التحكم `name` و`role`.

إذا لم تتطابق القيمتان، فالدور لا لبس فيه، وكلاهما صالح، ويُرجع المدقق null.
أما إذا تطابقتا، فدور الممثل ملتبس، وعلى المدقق أن يعلّم النموذج بأنه غير صالح بإرجاع كائن خطأ.

لتقديم تجربة أفضل للمستخدم، يعرض القالب رسالة خطأ مناسبة عندما يكون النموذج غير صالح.

<docs-code header="actor-form-reactive.component.html" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.html" region="cross-validation-error-message"/>

تعرض كتلة `@if` هذه الخطأ إذا كان في `FormGroup` خطأ التحقق عبر الحقول الذي أرجعه المدقق `unambiguousRoleValidator`، ولكن فقط إذا انتهى المستخدم من [التفاعل مع النموذج](#control-status-css-classes).

### إضافة التحقق عبر الحقول إلى النماذج المعتمدة على القالب {#adding-cross-validation-to-template-driven-forms}

في النموذج المعتمد على القالب، يجب أن تنشئ موجّهًا يغلّف دالة التحقق.
وتوفّر هذا الموجّه بوصفه المدقق باستخدام [الرمز `NG_VALIDATORS`](/api/forms/NG_VALIDATORS)، كما يوضح المثال التالي.

<docs-code header="unambiguous-role.directive.ts" path="adev/src/content/examples/form-validation/src/app/shared/unambiguous-role.directive.ts" region="cross-validation-directive"/>

يجب أن تضيف الموجّه الجديد إلى قالب HTML.
ولأن المدقق يجب أن يُسجَّل في أعلى مستوى من النموذج، يضع القالب التالي الموجّه على وسم `form`.

<docs-code header="actor-form-template.component.html" path="adev/src/content/examples/form-validation/src/app/template/actor-form-template.component.html" region="cross-validation-register-validator"/>

لتقديم تجربة أفضل للمستخدم، تظهر رسالة خطأ مناسبة عندما يكون النموذج غير صالح.

<docs-code header="actor-form-template.component.html" path="adev/src/content/examples/form-validation/src/app/template/actor-form-template.component.html" region="cross-validation-error-message"/>

وينطبق الأمر نفسه على كل من النماذج المعتمدة على القالب والنماذج التفاعلية.

## إنشاء المدققات غير المتزامنة {#creating-asynchronous-validators}

تنفّذ المدققات غير المتزامنة الواجهتين `AsyncValidatorFn` و`AsyncValidator`.
وهي تشبه كثيرًا نظيراتها المتزامنة، مع الاختلافات التالية.

- يجب أن تُرجع دوال `validate()` إما Promise أو كائنًا قابلًا للمراقبة،
- يجب أن يكون الكائن القابل للمراقبة المُرجَع منتهيًا، أي أن يكتمل في وقت ما.
  لتحويل كائن قابل للمراقبة غير منتهٍ إلى منتهٍ، مرّره عبر معامل ترشيح (operator) مثل `first` أو `last` أو `take` أو `takeUntil`.

يجري التحقق غير المتزامن بعد التحقق المتزامن، ولا يُنفَّذ إلا إذا نجح التحقق المتزامن.
يتيح هذا الفحص للنماذج تجنب عمليات التحقق غير المتزامنة التي قد تكون مكلفة \(مثل طلب HTTP\) إذا كانت طرق التحقق الأساسية قد وجدت بالفعل مدخلات غير صالحة.

بعد بدء التحقق غير المتزامن، يدخل عنصر التحكم في النموذج الحالة `pending`.
افحص الخاصية `pending` لعنصر التحكم واستخدمها لإعطاء إشارة مرئية بأن عملية التحقق جارية.

من الأنماط الشائعة في واجهة المستخدم عرض مؤشر تحميل دوّار أثناء تنفيذ التحقق غير المتزامن.
يوضح المثال التالي كيفية تحقيق ذلك في نموذج معتمد على القالب.

```angular-html
<input [(ngModel)]="name" #model="ngModel" appSomeAsyncValidator />

@if (model.pending) {
  <app-spinner />
}
```

### تنفيذ مدقق غير متزامن مخصص {#implementing-a-custom-async-validator}

في المثال التالي، يضمن مدقق غير متزامن أن تُسند إلى الممثلين أدوار لم يشغلها أحد بعد.
يتقدم ممثلون جدد لتجارب الأداء باستمرار ويتقاعد ممثلون قدامى، لذا لا يمكن جلب قائمة الأدوار المتاحة مسبقًا.
للتحقق من الدور المُدخل المحتمل، يجب أن يبدأ المدقق عملية غير متزامنة للرجوع إلى قاعدة بيانات مركزية لجميع الممثلين المُسندة إليهم أدوار حاليًا.

تنشئ الشيفرة التالية صنف المدقق `UniqueRoleValidator`، الذي ينفّذ الواجهة `AsyncValidator`.

<docs-code header="role.directive.ts" path="adev/src/content/examples/form-validation/src/app/shared/role.directive.ts" region="async-validator"/>

تُهيَّأ الخاصية `actorsService` بنسخة من الرمز `ActorsService`، الذي يعرّف الواجهة التالية.

```ts
interface ActorsService {
  isRoleTaken: (role: string) => Observable<boolean>;
}
```

في تطبيق واقعي، تكون الخدمة `ActorsService` مسؤولة عن إرسال طلب HTTP إلى قاعدة بيانات الممثلين للتحقق من توفر الدور.
ومن وجهة نظر المدقق، لا يهم التنفيذ الفعلي للخدمة، لذا يمكن للمثال أن يكتب شيفرته اعتمادًا على الواجهة `ActorsService` فقط.

عند بدء التحقق، يفوّض `UniqueRoleValidator` المهمة إلى الدالة `isRoleTaken()` في `ActorsService` بالقيمة الحالية لعنصر التحكم.
عند هذه النقطة يُعلَّم عنصر التحكم بأنه `pending` ويبقى في هذه الحالة إلى أن تكتمل سلسلة الكائنات القابلة للمراقبة المُرجَعة من الدالة `validate()`.

ترسل الدالة `isRoleTaken()` طلب HTTP يتحقق من توفر الدور، وتُرجع `Observable<boolean>` نتيجةً لذلك.
تمرر الدالة `validate()` الاستجابة عبر المعامل `map` وتحولها إلى نتيجة تحقق.

ثم تُرجع الدالة، كأي مدقق، `null` إذا كان النموذج صالحًا، و`ValidationErrors` إذا لم يكن كذلك.
يعالج هذا المدقق أي أخطاء محتملة باستخدام المعامل `catchError`.
وفي هذه الحالة، يتعامل المدقق مع خطأ `isRoleTaken()` على أنه تحقق ناجح، لأن الإخفاق في إرسال طلب التحقق لا يعني بالضرورة أن الدور غير صالح.
ويمكنك معالجة الخطأ بطريقة مختلفة وإرجاع كائن `ValidationError` بدلًا من ذلك.

بعد مرور بعض الوقت، تكتمل سلسلة الكائنات القابلة للمراقبة وينتهي التحقق غير المتزامن.
تُضبط العلامة `pending` على `false`، وتُحدَّث صلاحية النموذج.

### إضافة المدققات غير المتزامنة إلى النماذج التفاعلية {#adding-async-validators-to-reactive-forms}

لاستخدام مدقق غير متزامن في النماذج التفاعلية، ابدأ بحقن (inject) المدقق في خاصية من خصائص صنف المكوّن.

<docs-code header="actor-form-reactive.component.ts" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.2.ts" region="async-validator-inject"/>

ثم مرّر دالة التحقق مباشرةً إلى `FormControl` لتطبيقها.

في المثال التالي، تُطبَّق الدالة `validate` الخاصة بـ `UniqueRoleValidator` على `roleControl` بتمريرها إلى خيار `asyncValidators` لعنصر التحكم وربطها بنسخة `UniqueRoleValidator` التي حُقنت في `ActorFormReactiveComponent`.
يمكن أن تكون قيمة `asyncValidators` إما دالة تحقق غير متزامنة واحدة أو مصفوفة من الدوال.
لمعرفة المزيد عن خيارات `FormControl`، راجع مرجع API الخاص بـ [AbstractControlOptions](api/forms/AbstractControlOptions).

<docs-code header="actor-form-reactive.component.ts" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.2.ts" region="async-validator-usage"/>

### إضافة المدققات غير المتزامنة إلى النماذج المعتمدة على القالب {#adding-async-validators-to-template-driven-forms}

لاستخدام مدقق غير متزامن في النماذج المعتمدة على القالب، أنشئ موجّهًا جديدًا وسجّل عليه المزوّد `NG_ASYNC_VALIDATORS`.

في المثال أدناه، يحقن الموجّه الصنف `UniqueRoleValidator` الذي يحتوي على منطق التحقق الفعلي، ويستدعيه في الدالة `validate` التي يشغّلها Angular عندما يحين وقت التحقق.

<docs-code header="role.directive.ts" path="adev/src/content/examples/form-validation/src/app/shared/role.directive.ts" region="async-validator-directive"/>

ثم، كما هو الحال مع المدققات المتزامنة، أضف محدِّد الموجّه إلى حقل إدخال لتفعيله.

<docs-code header="actor-form-template.component.html (unique-unambiguous-role-input)" path="adev/src/content/examples/form-validation/src/app/template/actor-form-template.component.html" region="role-input"/>

### تحسين أداء المدققات غير المتزامنة {#optimizing-performance-of-async-validators}

افتراضيًا، تعمل جميع المدققات بعد كل تغيير في قيم النموذج.
وفي المدققات المتزامنة، لا يكون لهذا عادةً تأثير ملحوظ في أداء التطبيق.
أما المدققات غير المتزامنة، فتنفّذ عادةً نوعًا من طلبات HTTP للتحقق من عنصر التحكم.
وقد يشكّل إرسال طلب HTTP بعد كل ضغطة مفتاح ضغطًا على API الخلفية، وينبغي تجنبه إن أمكن.

يمكنك تأخير تحديث صلاحية النموذج بتغيير الخاصية `updateOn` من `change` (الافتراضي) إلى `submit` أو `blur`.

في النماذج المعتمدة على القالب، عيّن الخاصية في القالب.

```angular-html
<input [(ngModel)]="name" [ngModelOptions]="{updateOn: 'blur'}" />
```

وفي النماذج التفاعلية، عيّن الخاصية في نسخة `FormControl`.

```ts
new FormControl('', {updateOn: 'blur'});
```

## إدارة المدققات ديناميكيًا في النماذج التفاعلية {#managing-validators-dynamically-in-reactive-forms}

في النماذج التفاعلية المعقدة، قد تحتاج إلى إضافة مدققات أو إزالتها أو تعديلها بناءً على مدخلات المستخدم أو حالة التطبيق.
يوفّر Angular عدة دوال في `AbstractControl` لإدارة المدققات في وقت التشغيل دون إعادة إنشاء عناصر التحكم في النموذج.

### إضافة المدققات وإزالتها {#adding-and-removing-validators}

تتيح لك الدالتان [`addValidators`](api/forms/AbstractControl#addValidators) و[`removeValidators`](api/forms/AbstractControl#removeValidators) تعديل مدققات عنصر التحكم بعد تهيئته.
يطابق Angular المدققات بالمرجع (reference)، لذا يجب أن تمرر إلى `removeValidators` الدالة نفسها التي مررتها إلى `addValidators`.

```ts
private readonly usPostalCode = Validators.pattern(/^\d{5}$/);

onCountryChange(country: string) {
    const postalCodeControl = this.profileForm.get('postalCode');

    if (country === 'US') {
      // Add validators for US postal codes
      postalCodeControl.addValidators([Validators.required, this.usPostalCode]);
    } else {
      // Remove validators when not US
      postalCodeControl.removeValidators([Validators.required, this.usPostalCode]);
    }

    postalCodeControl.updateValueAndValidity();
}
```

### استبدال جميع المدققات {#replacing-all-validators}

استخدم [`setValidators`](api/forms/AbstractControl#setValidators) لاستبدال جميع المدققات المتزامنة الموجودة على عنصر التحكم، أو [`clearValidators`](api/forms/AbstractControl#clearValidators) لإزالة جميع المدققات.

```ts
toggleStrictNameValidation(isStrict: boolean) {
  const nameControl = this.profileForm.get('name');

  if (isStrict) {
    // Set strict validation rules
    nameControl.setValidators([
      Validators.required,
      Validators.minLength(3),
      Validators.pattern(/^[a-zA-Z]+$/),
    ]);
  } else {
    // Clear all validators
    nameControl.clearValidators();
  }

  nameControl.updateValueAndValidity();
}
```

ينطبق النمط نفسه على المدققات غير المتزامنة باستخدام [`addAsyncValidators`](api/forms/AbstractControl#addAsyncValidators) و[`removeAsyncValidators`](api/forms/AbstractControl#removeAsyncValidators) و[`setAsyncValidators`](api/forms/AbstractControl#setAsyncValidators) و[`clearAsyncValidators`](api/forms/AbstractControl#clearAsyncValidators).

### تشغيل تحديثات التحقق {#triggering-validation-updates}

بعد تعديل المدققات، استدعِ [`updateValueAndValidity`](api/forms/AbstractControl#updateValueAndValidity) لإعادة حساب حالة التحقق لعنصر التحكم.
تقبل هذه الدالة خيارات للتحكم في سلوك التحديث.

```ts
// Update control and notify parent
control.updateValueAndValidity();

// Update control only, don't notify parent or emit events
control.updateValueAndValidity({onlySelf: true, emitEvent: false});
```

## التفاعل مع التحقق الأصلي من نماذج HTML {#interaction-with-native-html-form-validation}

افتراضيًا، يعطّل Angular [التحقق الأصلي من نماذج HTML](https://developer.mozilla.org/docs/Web/Guide/HTML/Constraint_validation) بإضافة السمة `novalidate` إلى العنصر `<form>` المحيط، ويستخدم الموجّهات لمطابقة هذه السمات مع دوال التحقق في إطار العمل.
إذا أردت استخدام التحقق الأصلي **إلى جانب** التحقق المعتمد على Angular، فيمكنك إعادة تفعيله بالموجّه `ngNativeValidate`.
راجع [وثائق API](api/forms/NgForm#native-dom-validation-ui) للاطلاع على التفاصيل.
