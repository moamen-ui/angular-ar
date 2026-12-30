# التحقق من مدخلات النماذج

يمكنك تحسين الجودة الإجمالية للبيانات بالتحقق (validation) من دقة مدخلات المستخدم واكتمالها.
توضح هذه الصفحة كيفية التحقق من مدخلات المستخدم القادمة من واجهة المستخدم وعرض رسائل تحقق مفيدة، في كل من الـ reactive forms والـ template-driven forms.

## التحقق من المدخلات في الـ template-driven forms {#validating-input-in-template-driven-forms}

لإضافة التحقق (validation) إلى template-driven form، أضف سمات (attribute) التحقق نفسها التي تستخدمها مع [التحقق الأصلي من نماذج HTML](https://developer.mozilla.org/docs/Web/Guide/HTML/HTML5/Constraint_validation).
يستخدم Angular الـ directives لمطابقة هذه السمات مع دوال (function) الـ validator في إطار العمل (framework).

في كل مرة تتغير فيها قيمة أحد الـ form controls، يشغّل Angular التحقق، ويولّد إما قائمة بأخطاء التحقق تؤدي إلى الحالة `INVALID`، أو `null` التي تؤدي إلى الحالة `VALID`.

يمكنك بعد ذلك فحص حالة (state) الـ control بتصدير `ngModel` إلى متغير (variable) محلي في الـ template.
يصدّر المثال التالي `NgModel` إلى متغير اسمه `name`:

<docs-code header="actor-form-template.component.html (name)" path="adev/src/content/examples/form-validation/src/app/template/actor-form-template.component.html" region="name-with-error-msg"/>

لاحظ الميزات التالية التي يوضحها المثال.

- يحمل العنصر `<input>` سمات التحقق الخاصة بـ HTML: `required` و`minlength`.
  ويحمل أيضًا directive validator مخصصًا هو `forbiddenName`.
  لمزيد من المعلومات، راجع قسم [الـ validators المخصصة](#defining-custom-validators).

- يصدّر `#name="ngModel"` الـ directive `NgModel` إلى متغير محلي اسمه `name`.
  يعكس `NgModel` كثيرًا من خصائص (property) نسخة `FormControl` التي يقوم عليها، لذا يمكنك استخدامه في الـ template لفحص حالات الـ control مثل `valid` و`dirty`.
  للاطلاع على القائمة الكاملة لخصائص الـ controls، راجع مرجع الـ API الخاص بـ [AbstractControl](api/forms/AbstractControl).
  - تُظهر كتلة `@if` الخارجية مجموعة من الرسائل المتداخلة، لكن فقط إذا كان `name` غير صالح وكان الـ control في الحالة `dirty` أو `touched`.

  - يمكن لكل كتلة `@if` متداخلة أن تعرض رسالة مخصصة لأحد أخطاء التحقق المحتملة.
    توجد رسائل لكل من `required` و`minlength` و`forbiddenName`.

HELPFUL: لمنع الـ validator من عرض الأخطاء قبل أن تتاح للمستخدم فرصة تعديل النموذج، تحقق من الحالة `dirty` أو `touched` في الـ control.

- عندما يغيّر المستخدم قيمة الحقل المراقَب، يُعلَّم الـ control بأنه "dirty"
- عندما يغادر المستخدم عنصر (element) الـ form control فيفقد التركيز (blur)، يُعلَّم الـ control بأنه "touched"

## التحقق من المدخلات في الـ reactive forms {#validating-input-in-reactive-forms}

في الـ reactive form، يكون صنف (class) الـ component هو مصدر الحقيقة (source of truth).
وبدلًا من إضافة الـ validators عبر سمات (attribute) في الـ template، تضيف دوال (function) الـ validator مباشرةً إلى الـ form control model في صنف الـ component.
ثم يستدعي Angular هذه الدوال كلما تغيرت قيمة الـ control.

### دوال الـ validator {#validator-functions}

يمكن أن تكون دوال (function) الـ validator متزامنة (synchronous) أو غير متزامنة (asynchronous).

| نوع الـ validator            | التفاصيل                                                                                                                                                                         |
| :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| الـ validators المتزامنة     | دوال متزامنة تأخذ نسخة من الـ control وتُرجع فورًا إما مجموعة من أخطاء التحقق أو `null`. مرّرها كوسيط ثانٍ عند إنشاء `FormControl`.                                            |
| الـ validators غير المتزامنة | دوال غير متزامنة تأخذ نسخة من الـ control وتُرجع Promise أو Observable يُصدر لاحقًا مجموعة من أخطاء التحقق أو `null`. مرّرها كوسيط ثالث عند إنشاء `FormControl`. |

لأسباب تتعلق بالأداء، لا يشغّل Angular الـ validators غير المتزامنة إلا إذا نجحت جميع الـ validators المتزامنة.
ويجب أن يكتمل كل منها قبل تعيين الأخطاء.

### دوال الـ validator المدمجة {#built-in-validator-functions}

يمكنك [كتابة دوال الـ validator الخاصة بك](#defining-custom-validators)، أو استخدام بعض الـ validators المدمجة في Angular.

الـ validators المدمجة نفسها المتاحة كسمات (attribute) في الـ template-driven forms، مثل `required` و`minlength`، متاحة كلها للاستخدام كدوال من الصنف `Validators`.
للاطلاع على القائمة الكاملة للـ validators المدمجة، راجع مرجع الـ API الخاص بـ [Validators](api/forms/Validators).

لتحويل نموذج الممثل إلى reactive form، استخدم بعض الـ validators المدمجة
نفسها، ولكن هذه المرة على هيئة دوال، كما في المثال التالي.

<docs-code header="actor-form-reactive.component.ts (validator functions)" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.1.ts" region="form-group"/>

في هذا المثال، يُعِدّ الـ control `name` اثنين من الـ validators المدمجة هما `Validators.required` و`Validators.minLength(4)`، إضافةً إلى validator مخصص واحد هو `forbiddenNameValidator`.

جميع هذه الـ validators متزامنة، لذا تُمرَّر كوسيط (argument) ثانٍ.
لاحظ أنه يمكنك دعم عدة validators بتمرير الدوال على هيئة مصفوفة (array).

يضيف هذا المثال أيضًا بعض الـ getters.
في الـ reactive form، يمكنك دائمًا الوصول إلى أي form control عبر الدالة `get` في الـ group الأب (parent)، لكن من المفيد أحيانًا تعريف getters كاختصار للـ template.

إذا نظرت إلى الـ template لحقل الإدخال `name` مرة أخرى، فستجده مشابهًا إلى حد كبير لمثال الـ template-driven form.

<docs-code header="actor-form-reactive.component.html (name with error msg)" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.html" region="name-with-error-msg"/>

يختلف هذا النموذج عن نسخة الـ template-driven في أنه لم يعد يصدّر أي directives. وبدلًا من ذلك، يستخدم الـ getter `name` المعرّف في صنف (class) الـ component.

لاحظ أن السمة `required` ما زالت موجودة في الـ template. ومع أنها ليست ضرورية للتحقق (validation)، فينبغي الإبقاء عليها لأغراض إمكانية الوصول (accessibility).

## تعريف validators مخصصة {#defining-custom-validators}

لا تطابق الـ validators المدمجة دائمًا حالة الاستخدام المحددة في تطبيقك، لذا تحتاج أحيانًا إلى إنشاء validator مخصص.

خذ على سبيل المثال الدالة `forbiddenNameValidator` من المثال السابق.
إليك تعريف هذه الدالة (function).

<docs-code header="forbidden-name.directive.ts (forbiddenNameValidator)" path="adev/src/content/examples/form-validation/src/app/shared/forbidden-name.directive.ts" region="custom-validator"/>

هذه الدالة هي factory يأخذ تعبيرًا نمطيًا (regular expression) لاكتشاف اسم محظور _معيّن_، ويُرجع دالة validator.

في هذه العينة، الاسم المحظور هو "bob"، لذا يرفض الـ validator أي اسم ممثل يحتوي على "bob".
ويمكنه في مكان آخر أن يرفض "alice" أو أي اسم يطابقه التعبير النمطي المُعَدّ.

يُرجع الـ factory `forbiddenNameValidator` دالة الـ validator بعد إعدادها.
تأخذ تلك الدالة كائن (object) control في Angular وتُرجع _إما_ null إذا كانت قيمة الـ control صالحة، _أو_ كائن خطأ تحقق (validation).
يحتوي كائن خطأ التحقق عادةً على خاصية (property) اسمها هو مفتاح التحقق، `'forbiddenName'`، وقيمتها قاموس من أي قيم تختارها ويمكنك إدراجها في رسالة الخطأ، `{name}`.

الـ validators المخصصة غير المتزامنة مشابهة للـ validators المتزامنة، لكنها يجب أن تُرجع بدلًا من ذلك Promise أو observable يُصدر لاحقًا null أو كائن خطأ تحقق.
وفي حالة الـ observable، يجب أن يكتمل، وعندئذ يستخدم النموذج آخر قيمة أصدرها في التحقق.

### إضافة الـ validators المخصصة إلى الـ reactive forms {#adding-custom-validators-to-reactive-forms}

في الـ reactive forms، أضف الـ validator المخصص بتمرير الدالة مباشرةً إلى `FormControl`.

<docs-code header="actor-form-reactive.component.ts (validator functions)" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.1.ts" region="custom-validator"/>

### إضافة الـ validators المخصصة إلى الـ template-driven forms {#adding-custom-validators-to-template-driven-forms}

في الـ template-driven forms، أضف إلى الـ template directive يغلّف دالة (function) الـ validator.
فعلى سبيل المثال، يعمل الـ directive المقابل `ForbiddenValidatorDirective` بمثابة wrapper حول `forbiddenNameValidator`.

يتعرف Angular على دور الـ directive في عملية التحقق (validation) لأن الـ directive يسجّل نفسه لدى الـ provider `NG_VALIDATORS`، كما يوضح المثال التالي.
الـ provider `NG_VALIDATORS` معرّف مسبقًا يضم مجموعة من الـ validators قابلة للتوسيع.

<docs-code header="forbidden-name.directive.ts (providers)" path="adev/src/content/examples/form-validation/src/app/shared/forbidden-name.directive.ts" region="directive-providers"/>

بعد ذلك ينفّذ صنف (class) الـ directive الواجهة `Validator`، ليتمكن من الاندماج بسهولة مع نماذج Angular.
إليك بقية الـ directive لتكوّن فكرة عن كيفية ترابط الأجزاء كلها.

<docs-code header="forbidden-name.directive.ts (directive)" path="adev/src/content/examples/form-validation/src/app/shared/forbidden-name.directive.ts" region="directive"/>

بعد أن يصبح `ForbiddenValidatorDirective` جاهزًا، يمكنك إضافة الـ selector الخاص به، `appForbiddenName`، إلى أي عنصر إدخال (element) لتفعيله.
على سبيل المثال:

<docs-code header="actor-form-template.component.html (forbidden-name-input)" path="adev/src/content/examples/form-validation/src/app/template/actor-form-template.component.html" region="name-input"/>

HELPFUL: لاحظ أن الـ directive المخصص للتحقق يُنشأ باستخدام `useExisting` لا `useClass`.
يجب أن يكون الـ validator المسجَّل هو _هذه النسخة_ من `ForbiddenValidatorDirective`، أي النسخة الموجودة في النموذج التي رُبطت خاصيتها `forbiddenName` بالقيمة "bob".

لو استخدمت `useClass` بدلًا من `useExisting`، لسجّلت نسخة جديدة من الصنف لا تملك قيمة `forbiddenName`.

## أصناف CSS الخاصة بحالة الـ control {#control-status-css-classes}

يعكس Angular تلقائيًا كثيرًا من خصائص (property) الـ controls على عنصر (element) الـ form control على هيئة أصناف CSS (CSS class).
استخدم هذه الأصناف لتنسيق عناصر الـ form control وفق حالة (state) النموذج.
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
لتعيين لون حدود كل form control في النموذج.

<docs-code header="forms.css (status classes)" path="adev/src/content/examples/form-validation/src/assets/forms.css"/>

## التحقق عبر الحقول {#cross-field-validation}

الـ validator الخاص بالتحقق (validation) عبر الحقول (cross-field) هو [validator مخصص](#defining-custom-validators 'اقرأ عن الـ validators المخصصة') يقارن قيم حقول مختلفة في النموذج ويقبلها أو يرفضها مجتمعةً.
فقد يكون لديك مثلًا نموذج يقدّم خيارات متعارضة فيما بينها، بحيث يستطيع المستخدم اختيار A أو B، لا كليهما.
وقد تعتمد قيم بعض الحقول أيضًا على غيرها؛ فقد يُسمح للمستخدم باختيار B فقط إذا اختار A أيضًا.

توضح أمثلة التحقق عبر الحقول التالية كيفية تنفيذ ما يلي:

- التحقق من مدخلات الـ reactive form أو الـ template-driven form بناءً على قيم اثنين من الـ controls الشقيقة،
- عرض رسالة خطأ وصفية بعد تفاعل المستخدم مع النموذج وفشل التحقق.

تستخدم الأمثلة التحقق عبر الحقول لضمان ألا يعيد الممثلون استخدام الاسم نفسه في دورهم عند تعبئة نموذج الممثل.
وتنفّذ الـ validators ذلك بالتأكد من أن اسم الممثل ودوره غير متطابقين.

### إضافة التحقق عبر الحقول إلى الـ reactive forms {#adding-cross-validation-to-reactive-forms}

للنموذج البنية التالية:

```ts
const actorForm = new FormGroup({
  'name': new FormControl(),
  'role': new FormControl(),
  'skill': new FormControl(),
});
```

لاحظ أن `name` و`role` من الـ controls الشقيقة.
لتقييم كلا الـ controls معًا في validator مخصص واحد، يجب إجراء التحقق (validation) في control سلف مشترك، وهو `FormGroup`.
استعلم من `FormGroup` عن الـ controls الأبناء (child) لتتمكن من مقارنة قيمها.

لإضافة validator إلى `FormGroup`، مرّر الـ validator الجديد كوسيط (argument) ثانٍ عند الإنشاء.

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

فيما يلي شيفرة الـ validator.

<docs-code header="unambiguous-role.directive.ts" path="adev/src/content/examples/form-validation/src/app/shared/unambiguous-role.directive.ts" region="cross-validation-validator"/>

ينفّذ الـ validator `unambiguousRoleValidator` الواجهة `ValidatorFn`.
فهو يأخذ كائن (object) control في Angular كوسيط، ويُرجع إما null إذا كان النموذج صالحًا، أو `ValidationErrors` خلاف ذلك.

يسترجع الـ validator الـ controls الأبناء باستدعاء الدالة [get](api/forms/AbstractControl#get) الخاصة بـ `FormGroup`، ثم يقارن قيمتي الـ controls `name` و`role`.

إذا لم تتطابق القيمتان، فالدور لا لبس فيه، وكلاهما صالح، ويُرجع الـ validator null.
أما إذا تطابقتا، فدور الممثل ملتبس، وعلى الـ validator أن يعلّم النموذج بأنه غير صالح بإرجاع كائن خطأ.

لتقديم تجربة أفضل للمستخدم، يعرض الـ template رسالة خطأ مناسبة عندما يكون النموذج غير صالح.

<docs-code header="actor-form-reactive.component.html" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.html" region="cross-validation-error-message"/>

تعرض كتلة `@if` هذه الخطأ إذا كان في `FormGroup` خطأ التحقق عبر الحقول الذي أرجعه الـ validator `unambiguousRoleValidator`، ولكن فقط إذا انتهى المستخدم من [التفاعل مع النموذج](#control-status-css-classes).

### إضافة التحقق عبر الحقول إلى الـ template-driven forms {#adding-cross-validation-to-template-driven-forms}

في الـ template-driven form، يجب أن تنشئ directive يغلّف دالة (function) الـ validator.
وتوفّر هذا الـ directive بوصفه الـ validator باستخدام [الـ token `NG_VALIDATORS`](/api/forms/NG_VALIDATORS)، كما يوضح المثال التالي.

<docs-code header="unambiguous-role.directive.ts" path="adev/src/content/examples/form-validation/src/app/shared/unambiguous-role.directive.ts" region="cross-validation-directive"/>

يجب أن تضيف الـ directive الجديد إلى الـ HTML template.
ولأن الـ validator يجب أن يُسجَّل في أعلى مستوى من النموذج، يضع الـ template التالي الـ directive على وسم `form`.

<docs-code header="actor-form-template.component.html" path="adev/src/content/examples/form-validation/src/app/template/actor-form-template.component.html" region="cross-validation-register-validator"/>

لتقديم تجربة أفضل للمستخدم، تظهر رسالة خطأ مناسبة عندما يكون النموذج غير صالح.

<docs-code header="actor-form-template.component.html" path="adev/src/content/examples/form-validation/src/app/template/actor-form-template.component.html" region="cross-validation-error-message"/>

وينطبق الأمر نفسه على كل من الـ template-driven forms والـ reactive forms.

## إنشاء الـ validators غير المتزامنة {#creating-asynchronous-validators}

تنفّذ الـ validators غير المتزامنة (asynchronous) الواجهتين `AsyncValidatorFn` و`AsyncValidator`.
وهي تشبه كثيرًا نظيراتها المتزامنة (synchronous)، مع الاختلافات التالية.

- يجب أن تُرجع دوال `validate()` إما Promise أو observable،
- يجب أن يكون الـ observable المُرجَع منتهيًا، أي أن يكتمل في وقت ما.
  لتحويل observable غير منتهٍ إلى آخر منتهٍ، مرّره عبر operator للترشيح مثل `first` أو `last` أو `take` أو `takeUntil`.

يجري التحقق (validation) غير المتزامن بعد التحقق المتزامن، ولا يُنفَّذ إلا إذا نجح التحقق المتزامن.
يتيح هذا الفحص للنماذج تجنب عمليات التحقق غير المتزامنة التي قد تكون مكلفة \(مثل طلب (request) HTTP\) إذا كانت طرق التحقق الأساسية قد وجدت بالفعل مدخلات غير صالحة.

بعد بدء التحقق غير المتزامن، يدخل الـ form control الحالة `pending`.
افحص الخاصية `pending` للـ control واستخدمها لإعطاء ملاحظات مرئية بأن عملية التحقق جارية.

من الأنماط الشائعة في واجهة المستخدم عرض مؤشر تحميل دوّار أثناء تنفيذ التحقق غير المتزامن.
يوضح المثال التالي كيفية تحقيق ذلك في template-driven form.

```angular-html
<input [(ngModel)]="name" #model="ngModel" appSomeAsyncValidator />

@if (model.pending) {
  <app-spinner />
}
```

### تنفيذ validator غير متزامن مخصص {#implementing-a-custom-async-validator}

في المثال التالي، يضمن validator غير متزامن أن تُسند إلى الممثلين أدوار لم يشغلها أحد بعد.
يتقدم ممثلون جدد لتجارب الأداء باستمرار ويتقاعد ممثلون قدامى، لذا لا يمكن جلب قائمة الأدوار المتاحة مسبقًا.
للتحقق (validation) من الدور المُدخل المحتمل، يجب أن يبدأ الـ validator عملية غير متزامنة للرجوع إلى قاعدة بيانات مركزية لجميع الممثلين المُسندة إليهم أدوار حاليًا.

تنشئ الشيفرة التالية صنف (class) الـ validator `UniqueRoleValidator`، الذي ينفّذ الواجهة `AsyncValidator`.

<docs-code header="role.directive.ts" path="adev/src/content/examples/form-validation/src/app/shared/role.directive.ts" region="async-validator"/>

تُهيَّأ الخاصية `actorsService` بنسخة من الـ token `ActorsService`، الذي يعرّف الواجهة (interface) التالية.

```ts
interface ActorsService {
  isRoleTaken: (role: string) => Observable<boolean>;
}
```

في تطبيق واقعي، يكون الـ service `ActorsService` مسؤولًا عن إرسال طلب (request) HTTP إلى قاعدة بيانات الممثلين للتحقق من توفر الدور.
ومن وجهة نظر الـ validator، لا يهم التنفيذ الفعلي للـ service، لذا يمكن للمثال أن يكتب شيفرته اعتمادًا على الواجهة `ActorsService` فقط.

عند بدء التحقق، يفوّض `UniqueRoleValidator` المهمة إلى الدالة `isRoleTaken()` في `ActorsService` بالقيمة الحالية للـ control.
عند هذه النقطة يُعلَّم الـ control بأنه `pending` ويبقى في هذه الحالة (state) إلى أن تكتمل سلسلة الـ observable المُرجَعة من الدالة `validate()`.

ترسل الدالة `isRoleTaken()` طلب HTTP يتحقق من توفر الدور، وتُرجع `Observable<boolean>` نتيجةً لذلك.
تمرر الدالة `validate()` الاستجابة (response) عبر الـ operator `map` وتحولها إلى نتيجة تحقق.

ثم تُرجع الدالة، كأي validator، `null` إذا كان النموذج صالحًا، و`ValidationErrors` إذا لم يكن كذلك.
يعالج هذا الـ validator أي أخطاء محتملة باستخدام الـ operator `catchError`.
وفي هذه الحالة، يتعامل الـ validator مع خطأ `isRoleTaken()` على أنه تحقق ناجح، لأن الإخفاق في إرسال طلب التحقق لا يعني بالضرورة أن الدور غير صالح.
ويمكنك معالجة الخطأ بطريقة مختلفة وإرجاع كائن `ValidationError` بدلًا من ذلك.

بعد مرور بعض الوقت، تكتمل سلسلة الـ observable وينتهي التحقق غير المتزامن.
تُضبط العلامة `pending` على `false`، وتُحدَّث صلاحية النموذج.

### إضافة الـ validators غير المتزامنة إلى الـ reactive forms {#adding-async-validators-to-reactive-forms}

لاستخدام validator غير متزامن في الـ reactive forms، ابدأ بحقن الـ validator في خاصية (property) من خصائص صنف (class) الـ component.

<docs-code header="actor-form-reactive.component.ts" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.2.ts" region="async-validator-inject"/>

ثم مرّر دالة (function) الـ validator مباشرةً إلى `FormControl` لتطبيقها.

في المثال التالي، تُطبَّق الدالة `validate` الخاصة بـ `UniqueRoleValidator` على `roleControl` بتمريرها إلى خيار `asyncValidators` للـ control وربطها بنسخة `UniqueRoleValidator` التي حُقنت في `ActorFormReactiveComponent`.
يمكن أن تكون قيمة `asyncValidators` إما دالة validator غير متزامنة واحدة أو مصفوفة (array) من الدوال.
لمعرفة المزيد عن خيارات `FormControl`، راجع مرجع الـ API الخاص بـ [AbstractControlOptions](api/forms/AbstractControlOptions).

<docs-code header="actor-form-reactive.component.ts" path="adev/src/content/examples/form-validation/src/app/reactive/actor-form-reactive.component.2.ts" region="async-validator-usage"/>

### إضافة الـ validators غير المتزامنة إلى الـ template-driven forms {#adding-async-validators-to-template-driven-forms}

لاستخدام validator غير متزامن في الـ template-driven forms، أنشئ directive جديدًا وسجّل عليه الـ provider `NG_ASYNC_VALIDATORS`.

في المثال أدناه، يحقن الـ directive الصنف `UniqueRoleValidator` الذي يحتوي على منطق التحقق (validation) الفعلي، ويستدعيه في الدالة `validate` التي يشغّلها Angular عندما يحين وقت التحقق.

<docs-code header="role.directive.ts" path="adev/src/content/examples/form-validation/src/app/shared/role.directive.ts" region="async-validator-directive"/>

ثم، كما هو الحال مع الـ validators المتزامنة (synchronous)، أضف الـ selector الخاص بالـ directive إلى حقل إدخال لتفعيله.

<docs-code header="actor-form-template.component.html (unique-unambiguous-role-input)" path="adev/src/content/examples/form-validation/src/app/template/actor-form-template.component.html" region="role-input"/>

### تحسين أداء الـ validators غير المتزامنة {#optimizing-performance-of-async-validators}

افتراضيًا، تعمل جميع الـ validators بعد كل تغيير في قيم النموذج.
وفي الـ validators المتزامنة، لا يكون لهذا عادةً تأثير ملحوظ في أداء التطبيق.
أما الـ validators غير المتزامنة، فتنفّذ عادةً نوعًا من طلبات (request) HTTP للتحقق (validation) من الـ control.
وقد يشكّل إرسال طلب HTTP بعد كل ضغطة مفتاح ضغطًا على الـ backend API، وينبغي تجنبه إن أمكن.

يمكنك تأخير تحديث صلاحية النموذج بتغيير الخاصية `updateOn` من `change` (الافتراضي) إلى `submit` أو `blur`.

في الـ template-driven forms، عيّن الخاصية (property) في الـ template.

```angular-html
<input [(ngModel)]="name" [ngModelOptions]="{updateOn: 'blur'}" />
```

وفي الـ reactive forms، عيّن الخاصية في نسخة `FormControl`.

```ts
new FormControl('', {updateOn: 'blur'});
```

## إدارة الـ validators ديناميكيًا في الـ reactive forms {#managing-validators-dynamically-in-reactive-forms}

في الـ reactive forms المعقدة، قد تحتاج إلى إضافة validators أو إزالتها أو تعديلها بناءً على مدخلات المستخدم أو حالة (state) التطبيق.
يوفّر Angular عدة دوال في `AbstractControl` لإدارة الـ validators في وقت التشغيل (runtime) دون إعادة إنشاء الـ form controls.

### إضافة الـ validators وإزالتها {#adding-and-removing-validators}

تتيح لك الدالتان [`addValidators`](api/forms/AbstractControl#addValidators) و[`removeValidators`](api/forms/AbstractControl#removeValidators) تعديل validators الـ control بعد تهيئته.
يطابق Angular الـ validators بالمرجع (reference)، لذا يجب أن تمرر إلى `removeValidators` الدالة (function) نفسها التي مررتها إلى `addValidators`.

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

### استبدال جميع الـ validators {#replacing-all-validators}

استخدم [`setValidators`](api/forms/AbstractControl#setValidators) لاستبدال جميع الـ validators المتزامنة الموجودة على الـ control، أو [`clearValidators`](api/forms/AbstractControl#clearValidators) لإزالة جميع الـ validators.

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

ينطبق النمط نفسه على الـ validators غير المتزامنة باستخدام [`addAsyncValidators`](api/forms/AbstractControl#addAsyncValidators) و[`removeAsyncValidators`](api/forms/AbstractControl#removeAsyncValidators) و[`setAsyncValidators`](api/forms/AbstractControl#setAsyncValidators) و[`clearAsyncValidators`](api/forms/AbstractControl#clearAsyncValidators).

### تشغيل تحديثات التحقق {#triggering-validation-updates}

بعد تعديل الـ validators، استدعِ [`updateValueAndValidity`](api/forms/AbstractControl#updateValueAndValidity) لإعادة حساب حالة التحقق (validation) للـ control.
تقبل هذه الدالة خيارات للتحكم في سلوك التحديث.

```ts
// Update control and notify parent
control.updateValueAndValidity();

// Update control only, don't notify parent or emit events
control.updateValueAndValidity({onlySelf: true, emitEvent: false});
```

## التفاعل مع التحقق الأصلي من نماذج HTML {#interaction-with-native-html-form-validation}

افتراضيًا، يعطّل Angular [التحقق (validation) الأصلي من نماذج HTML](https://developer.mozilla.org/docs/Web/Guide/HTML/Constraint_validation) بإضافة السمة `novalidate` إلى العنصر `<form>` المحيط، ويستخدم الـ directives لمطابقة هذه السمات (attribute) مع دوال (function) الـ validator في إطار العمل (framework).
إذا أردت استخدام التحقق الأصلي **إلى جانب** التحقق المعتمد على Angular، فيمكنك إعادة تفعيله بالـ directive `ngNativeValidate`.
راجع [وثائق الـ API](api/forms/NgForm#native-dom-validation-ui) للاطلاع على التفاصيل.
