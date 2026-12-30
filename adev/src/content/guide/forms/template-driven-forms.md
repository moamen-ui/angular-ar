# بناء template-driven form

يوضّح لك هذا الدرس التعليمي كيفية إنشاء template-driven form. ترتبط الـ controls في النموذج بخصائص (property) بيانات عليها تحقق (validation) من صحة الإدخال. ويساعد التحقق من صحة الإدخال على الحفاظ على سلامة البيانات، كما يساعد التنسيق على تحسين تجربة المستخدم.

تستخدم الـ template-driven forms [الـ two-way data binding](guide/templates/two-way-binding) لتحديث نموذج البيانات في الـ component عند إجراء تغييرات في الـ template والعكس.

<docs-callout helpful title="الـ template-driven forms مقابل الـ reactive forms">
يدعم Angular أسلوبين في التصميم للنماذج التفاعلية مع المستخدم. تتيح لك الـ template-driven forms استخدام directives خاصة بالنماذج في الـ template الخاص بـ Angular. أما الـ reactive forms فتوفّر أسلوبًا يقوده نموذج البيانات لبناء النماذج.

الـ template-driven forms خيار ممتاز للنماذج الصغيرة أو البسيطة، في حين أن الـ reactive forms أكثر قابلية للتوسع ومناسبة للنماذج المعقدة. للمقارنة بين الأسلوبين، راجع [اختيار الطريقة](guide/forms#choosing-an-approach)
</docs-callout>

يمكنك بناء أي نوع تقريبًا من النماذج باستخدام الـ template في Angular: نماذج تسجيل الدخول، ونماذج الاتصال، وتقريبًا أي نموذج من نماذج الأعمال.
يمكنك ترتيب الـ controls بطريقة إبداعية وربطها بالبيانات في نموذج الكائنات (object) لديك.
ويمكنك تحديد قواعد التحقق من الصحة وعرض أخطاء التحقق، والسماح المشروط بالإدخال من controls معيّنة، وتشغيل الملاحظات المرئية المدمجة، وأكثر من ذلك بكثير.

## الأهداف {#objectives}

يعلّمك هذا الدرس التعليمي كيفية القيام بما يلي:

- بناء نموذج Angular باستخدام component وtemplate
- استخدام `ngModel` لإنشاء two-way data binding لقراءة قيم الـ controls الخاصة بالإدخال وكتابتها
- توفير ملاحظات مرئية باستخدام أصناف CSS (class) خاصة تتتبّع حالة (state) الـ controls
- عرض أخطاء التحقق (validation) للمستخدمين، والسماح المشروط بالإدخال من الـ form controls بناءً على حالة النموذج
- مشاركة المعلومات بين عناصر (element) HTML باستخدام [الـ template reference variables](guide/templates/variables#template-reference-variables)

## بناء template-driven form {#build-a-template-driven-form}

تعتمد الـ template-driven forms على directives معرَّفة في `FormsModule`.

| الـ directives | التفاصيل                                                                                                                                                                                                                                                                                             |
| :------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NgModel`      | يوفّق بين تغيّرات القيمة في عنصر النموذج المرتبط به والتغيّرات في نموذج البيانات، مما يتيح لك الاستجابة لإدخال المستخدم مع التحقق من صحة الإدخال ومعالجة الأخطاء.                                                                                                                                   |
| `NgForm`       | ينشئ نسخة من `FormGroup` على المستوى الأعلى ويربطها بعنصر `<form>` لتتبّع القيمة المجمّعة للنموذج وحالة التحقق. بمجرد استيرادك `FormsModule`، يصبح هذا الـ directive فعّالًا افتراضيًا على جميع وسوم `<form>`. ولا تحتاج إلى إضافة selector خاص. |
| `NgModelGroup` | ينشئ نسخة `FormGroup` ويربطها بعنصر DOM.                                                                                                                                                                                                                                                              |

### نظرة عامة على الخطوات {#step-overview}

خلال هذا الدرس التعليمي، تربط نموذجًا تجريبيًا بالبيانات وتعالج إدخال المستخدم باتباع الخطوات التالية.

1. ابنِ النموذج الأساسي.
   - عرّف نموذج بيانات تجريبيًا
   - ضمّن البنية التحتية المطلوبة مثل `FormsModule`
1. اربط الـ controls في النموذج بخصائص (property) البيانات باستخدام الـ directive `ngModel` وصياغة (syntax) الـ two-way data binding.
   - افحص كيف يُبلِغ `ngModel` عن حالات (state) الـ control باستخدام أصناف (class) CSS
   - سمِّ الـ controls لتكون متاحة لـ `ngModel`
1. تتبّع صحة الإدخال وحالة الـ control باستخدام `ngModel`.
   - أضف CSS مخصّصًا لتوفير ملاحظات مرئية عن الحالة
   - أظهِر رسائل أخطاء التحقق (validation) وأخفِها
1. استجب لحدث (event) النقر على زر HTML الأصلي بإضافة بيانات إلى نموذج البيانات.
1. عالج إرسال النموذج باستخدام خاصية الـ output [`ngSubmit`](api/forms/NgForm#ngSubmit) للنموذج.
   - عطّل زر **Submit** إلى أن يصبح النموذج صالحًا
   - بعد الإرسال، استبدل بالنموذج المكتمل محتوى مختلفًا في الصفحة

## بناء النموذج {#build-the-form}

<!-- TODO: link to preview -->
<!-- <docs-code live/> -->

1. ينشئ التطبيق التجريبي المرفق الصنف `Actor` الذي يعرّف نموذج البيانات المنعكس في النموذج.

   <docs-code header="actor.ts" language="typescript" path="adev/src/content/examples/forms/src/app/actor.ts"/>

1. تخطيط النموذج وتفاصيله معرَّفان في الصنف `ActorFormComponent`.

   <docs-code header="actor-form.component.ts (v1)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.ts" region="v1"/>

   تعني قيمة `selector` الخاصة بالـ component وهي "app-actor-form" أنه يمكنك وضع هذا النموذج في الـ template الأب (parent) باستخدام الوسم `<app-actor-form>`.

1. تنشئ الشيفرة التالية نسخة جديدة من ممثل، كي يعرض النموذج الأولي ممثلًا على سبيل المثال.

   <docs-code language="typescript" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.ts" language="typescript" region="Marilyn"/>

   يستخدم هذا العرض التوضيحي بيانات وهمية لكل من `model` و`skills`.
   في تطبيق حقيقي، ستحقن data service للحصول على البيانات الحقيقية وحفظها، أو تكشف هذه الخصائص (property) على شكل inputs وoutputs.

1. يفعّل الـ component ميزة النماذج باستيراد الـ module `FormsModule`.

   <docs-code language="typescript" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.ts" language="typescript" region="imports"/>

1. يُعرَض النموذج في تخطيط التطبيق الذي يعرّفه الـ template الخاص بالـ root component.

   <docs-code header="app.component.html" language="html" path="adev/src/content/examples/forms/src/app/app.component.html"/>

   يعرّف الـ template الأولي تخطيط نموذج يضم اثنين من الـ form groups وزر إرسال.
   تقابل الـ form groups خاصيتين من نموذج بيانات Actor، وهما name وstudio.
   ولكل form group تسمية ومربع لإدخال المستخدم.
   - يحمل الـ control `<input>` الخاص بـ **Name** السمة `required` في HTML5
   - أما الـ control `<input>` الخاص بـ **Studio** فلا يحملها لأن `studio` اختياري

   يحمل زر **Submit** بعض الأصناف (class) لأغراض التنسيق.
   في هذه المرحلة، يتكوّن تخطيط النموذج كله من HTML5 عادي، دون أي bindings أو directives.

1. يستخدم النموذج التجريبي بعض أصناف التنسيق من [Twitter Bootstrap](https://getbootstrap.com/css): وهي `container` و`form-group` و`form-control` و`btn`.
   ولاستخدام هذه التنسيقات، يستورد ملف أنماط التطبيق المكتبة.

   <docs-code header="styles.css" path="adev/src/content/examples/forms/src/styles.1.css"/>

1. يتطلب النموذج اختيار مهارة الممثل من قائمة `skills` محددة مسبقًا ومُدارة داخليًا في `ActorFormComponent`.
   تمرّ حلقة `@for` في Angular على قيم البيانات لملء العنصر `<select>`.

   <docs-code header="actor-form.component.html (skills)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="skills"/>

إذا شغّلت التطبيق الآن، فسترى قائمة المهارات في عنصر (element) الاختيار.
ولم تُربط عناصر الإدخال بعد بقيم البيانات أو الأحداث (event)، لذا فهي لا تزال فارغة وليس لها أي سلوك.

## ربط الـ controls الخاصة بالإدخال بخصائص البيانات {#bind-input-controls-to-data-properties}

الخطوة التالية هي ربط الـ controls الخاصة بالإدخال بخصائص `Actor` المقابلة لها بالـ two-way data binding، بحيث تستجيب لإدخال المستخدم بتحديث نموذج البيانات، وتستجيب أيضًا للتغييرات البرمجية في البيانات بتحديث العرض.

يتيح لك الـ directive `ngModel` المصرَّح عنه في `FormsModule` ربط الـ controls في الـ template-driven form بخصائص (property) نموذج البيانات.
وعندما تضمّن الـ directive باستخدام صياغة (syntax) الـ two-way data binding `[(ngModel)]`، يستطيع Angular تتبّع قيمة الـ control وتفاعل المستخدم معه، ويُبقي الـ view متزامنًا مع النموذج.

1. عدّل ملف الـ template `actor-form.component.html`.
1. ابحث عن الوسم `<input>` المجاور للتسمية **Name**.
1. أضف الـ directive `ngModel` باستخدام صياغة الـ two-way data binding `[(ngModel)]="..."`.

<docs-code header="actor-form.component.html (excerpt)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="ngModelName-1"/>

HELPFUL: يحتوي هذا المثال على interpolation تشخيصي مؤقت بعد كل وسم إدخال، وهو `{{model.name}}`، لعرض قيمة البيانات الحالية للخاصية المقابلة. ويذكّرك التعليق بإزالة أسطر التشخيص بعد أن تنتهي من ملاحظة الـ two-way data binding أثناء عمله.

### الوصول إلى حالة النموذج الإجمالية {#access-the-overall-form-status}

عندما استوردت `FormsModule` في الـ component، أنشأ Angular تلقائيًا الـ directive [NgForm](api/forms/NgForm) وأرفقه بالوسم `<form>` في الـ template (لأن `NgForm` له الـ selector `form` الذي يطابق عناصر `<form>`).

للوصول إلى `NgForm` وحالة النموذج الإجمالية، صرّح عن [template reference variable](guide/templates/variables#template-reference-variables).

1. عدّل ملف الـ template `actor-form.component.html`.
1. حدّث الوسم `<form>` بـ template reference variable `#actorForm`، واضبط قيمته كما يلي.

   <docs-code header="actor-form.component.html (excerpt)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="template-variable"/>

   أصبح المتغير `actorForm` في الـ template الآن مرجعًا إلى نسخة الـ directive `NgForm` التي تتحكم في النموذج ككل.

1. شغّل التطبيق.
1. ابدأ الكتابة في مربع الإدخال **Name**.

   أثناء إضافتك للأحرف وحذفها، يمكنك رؤيتها تظهر في نموذج البيانات وتختفي منه.

يوضّح سطر التشخيص الذي يعرض القيم المستوفاة أن القيم تتدفق فعلًا من مربع الإدخال إلى النموذج ثم تعود مرة أخرى.

### تسمية الـ controls {#naming-control-elements}

عندما تستخدم `[(ngModel)]` على عنصر (element)، يجب أن تعرّف سمة `name` لذلك العنصر.
يستخدم Angular الاسم المعيَّن لتسجيل العنصر لدى الـ directive `NgForm` المرفق بالعنصر الأب `<form>`.

أضاف المثال سمة `name` إلى العنصر `<input>` وضبطها على "name"، وهو أمر منطقي لاسم الممثل.
تفي أي قيمة فريدة بالغرض، لكن استخدام اسم وصفي مفيد.

1. أضف bindings `[(ngModel)]` وسمات `name` مشابهة إلى **Studio** و**Skill**.
1. يمكنك الآن إزالة رسائل التشخيص التي تعرض القيم المستوفاة.
1. للتأكد من أن الـ two-way data binding يعمل مع نموذج الممثل بأكمله، أضف binding نصيًا جديدًا باستخدام الـ pipe [`json`](api/common/JsonPipe) في أعلى الـ template الخاص بالـ component، يحوّل البيانات إلى سلسلة نصية (string).

بعد هذه التعديلات، ينبغي أن يبدو الـ template الخاص بالنموذج كما يلي:

<docs-code header="actor-form.component.html (excerpt)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="ngModel-2"/>

ستلاحظ أن:

- لكل عنصر `<input>` خاصية `id`.
  تستخدمها سمة `for` في العنصر `<label>` لمطابقة التسمية مع الـ control الخاص بها.
  وهذه [ميزة قياسية في HTML](https://developer.mozilla.org/docs/Web/HTML/Element/label).

- لكل عنصر `<input>` أيضًا خاصية `name` المطلوبة التي يستخدمها Angular لتسجيل الـ control لدى النموذج.

بعد أن تلاحظ التأثيرات، يمكنك حذف الـ binding النصي `{{ model | json }}`.

## تتبّع حالات النموذج {#track-form-states}

يطبّق Angular الصنف `ng-submitted` على عناصر `form` بعد إرسال النموذج. ويمكن استخدام هذا الصنف (class) لتغيير تنسيق النموذج بعد إرساله.

## تتبّع حالات الـ control {#track-control-states}

تؤدي إضافة الـ directive `NgModel` إلى control إلى إضافة أسماء أصناف (class) إليه تصف حالته.
ويمكن استخدام هذه الأصناف لتغيير تنسيق الـ control بناءً على حالته.

يصف الجدول التالي أسماء الأصناف التي يطبّقها Angular بناءً على حالة (state) الـ control.

| الحالات                       | الصنف إذا تحققت | الصنف إذا لم تتحقق |
| :---------------------------- | :-------------- | :----------------- |
| تمت زيارة الـ control.        | `ng-touched`    | `ng-untouched`     |
| تغيّرت قيمة الـ control.      | `ng-dirty`      | `ng-pristine`      |
| قيمة الـ control صالحة.       | `ng-valid`      | `ng-invalid`       |

يطبّق Angular أيضًا الصنف `ng-submitted` على عناصر `form` عند الإرسال، لكن ليس على الـ controls داخل العنصر `form`.

تستخدم أصناف CSS هذه لتعريف تنسيقات الـ control بناءً على حالته.

### ملاحظة حالات الـ control {#observe-control-states}

لترى كيف يضيف إطار العمل (framework) الأصناف (class) ويزيلها، افتح أدوات المطوّر في المتصفح وافحص العنصر `<input>` الذي يمثل اسم الممثل.

1. باستخدام أدوات المطوّر في متصفحك، ابحث عن العنصر `<input>` المقابل لمربع الإدخال **Name**.
   يمكنك أن ترى أن للعنصر (element) عدة أصناف CSS إضافة إلى "form-control".

1. عند فتحه أول مرة، تشير الأصناف إلى أن له قيمة صالحة، وأن القيمة لم تتغير منذ الإنشاء أو إعادة التعيين، وأن الـ control لم تتم زيارته منذ الإنشاء أو إعادة التعيين.

   ```html
   <input class="form-control ng-untouched ng-pristine ng-valid" />
   ```

1. نفّذ الإجراءات التالية على مربع `<input>` الخاص بـ **Name**، ولاحظ أي الأصناف تظهر.
   - انظر دون أن تلمس.
     تشير الأصناف إلى أنه لم يُلمَس (untouched)، وأنه على حالته الأصلية (pristine)، وصالح (valid).

   - انقر داخل مربع الاسم، ثم انقر خارجه.
     تمت الآن زيارة الـ control، ويحمل العنصر الصنف `ng-touched` بدلًا من الصنف `ng-untouched`.

   - أضف شرطات مائلة إلى نهاية الاسم.
     أصبح الآن ملموسًا (touched) ومعدَّلًا (dirty).

   - امسح الاسم.
     يجعل هذا القيمة غير صالحة، فيحل الصنف `ng-invalid` محل الصنف `ng-valid`.

### إنشاء ملاحظات مرئية للحالات {#create-visual-feedback-for-states}

الثنائي `ng-valid`/`ng-invalid` مثير للاهتمام بشكل خاص، لأنك تريد إرسال
تنبيه مرئي قوي عندما تكون القيم غير صالحة.
وتريد أيضًا تمييز الحقول المطلوبة.

يمكنك تمييز الحقول المطلوبة والبيانات غير الصالحة في الوقت نفسه بشريط ملوّن
على يسار مربع الإدخال.

لتغيير المظهر بهذه الطريقة، اتبع الخطوات التالية.

1. أضف تعريفات لأصناف CSS (class) من نوع `ng-*`.
1. أضف تعريفات الأصناف هذه إلى ملف `forms.css` جديد.
1. أضف الملف الجديد إلى المشروع في المستوى نفسه مع `index.html`:

   <docs-code header="forms.css" language="css" path="adev/src/content/examples/forms/src/assets/forms.css"/>

1. في الملف `index.html`، حدّث الوسم `<head>` ليتضمن ملف الأنماط الجديد.

   <docs-code header="index.html (styles)" path="adev/src/content/examples/forms/src/index.html" region="styles"/>

### إظهار رسائل أخطاء التحقق وإخفاؤها {#show-and-hide-validation-error-messages}

مربع الإدخال **Name** مطلوب، ويؤدي مسحه إلى تحويل الشريط إلى اللون الأحمر.
يشير ذلك إلى وجود خطأ ما، لكن المستخدم لا يعرف ما الخطأ أو ما الذي ينبغي فعله حياله.
يمكنك تقديم رسالة مفيدة بفحص حالة (state) الـ control والاستجابة لها.

مربع الاختيار **Skill** مطلوب أيضًا، لكنه لا يحتاج إلى هذا النوع من معالجة الأخطاء لأن مربع الاختيار يقيّد الاختيار مسبقًا بالقيم الصالحة.

لتعريف رسالة خطأ وعرضها عند الاقتضاء، اتبع الخطوات التالية.

<docs-workflow>
<docs-step title="أضف مرجعًا محليًا إلى حقل الإدخال {#add-a-local-reference-to-the-input}">
وسّع الوسم `input` بـ template reference variable يمكنك استخدامه للوصول إلى الـ control في Angular الخاص بمربع الإدخال من داخل الـ template. في المثال، المتغير (variable) هو `#name="ngModel"`.

يُضبط الـ template reference variable (`#name`) على `"ngModel"` لأن هذه هي قيمة الخاصية [`NgModel.exportAs`](api/core/Directive#exportAs). تخبر هذه الخاصية (property) Angular بكيفية ربط template reference variable بـ directive.
</docs-step>

<docs-step title="أضف رسالة الخطأ {#add-the-error-message}">
أضف عنصر `<div>` يحتوي على رسالة خطأ مناسبة.
</docs-step>

<docs-step title="اجعل رسالة الخطأ مشروطة {#make-the-error-message-conditional}">
أظهِر رسالة الخطأ أو أخفِها بربط خصائص الـ control `name` بالخاصية `hidden` في عنصر `<div>` الخاص بالرسالة.
</docs-step>

<docs-code header="actor-form.component.html (hidden-error-msg)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="hidden-error-msg"/>

<docs-step title="أضف رسالة خطأ مشروطة إلى name {#add-a-conditional-error-message-to-name}">
أضف رسالة خطأ مشروطة إلى مربع الإدخال `name`، كما في المثال التالي.

<docs-code header="actor-form.component.html (excerpt)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="name-with-error-msg"/>
</docs-step>
</docs-workflow>

<docs-callout title='توضيح حالة "pristine"'>

في هذا المثال، تُخفي الرسالة عندما يكون الـ control إما صالحًا أو على حالته الأصلية (_pristine_).
وتعني pristine أن المستخدم لم يغيّر القيمة منذ عرضها في هذا النموذج.
إذا تجاهلت حالة `pristine`، فلن تُخفي الرسالة إلا عندما تكون القيمة صالحة.
وإذا وصلت إلى هذا الـ component بممثل جديد فارغ أو بممثل غير صالح، فسترى رسالة الخطأ فورًا، قبل أن تفعل أي شيء.

قد ترغب في ألّا تظهر الرسالة إلا عندما يجري المستخدم تغييرًا غير صالح.
ويحقق إخفاء الرسالة ما دام الـ control في حالة `pristine` هذا الهدف.
وسترى أهمية هذا الاختيار عندما تضيف ممثلًا جديدًا إلى النموذج في الخطوة التالية.

</docs-callout>

## إضافة ممثل جديد {#add-a-new-actor}

يوضّح هذا التمرين كيف يمكنك الاستجابة لحدث (event) النقر على زر HTML الأصلي بإضافة بيانات إلى نموذج البيانات.
ولكي يتمكن مستخدمو النموذج من إضافة ممثل جديد، ستضيف زر **New Actor** يستجيب لحدث النقر.

1. في الـ template، ضع عنصر `<button>` بعنوان "New Actor" في أسفل النموذج.
1. في ملف الـ component، أضف دالة إنشاء الممثل إلى نموذج بيانات الممثل.

   <docs-code header="actor-form.component.ts (New Actor method)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.ts" region="new-actor"/>

1. اربط حدث النقر على الزر بدالة إنشاء الممثل `newActor()`.

   <docs-code header="actor-form.component.html (New Actor button)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="new-actor-button-no-reset"/>

1. شغّل التطبيق مرة أخرى وانقر زر **New Actor**.

   يُفرَّغ النموذج، وتظهر أشرطة _required_ على يسار مربع الإدخال باللون الأحمر، مما يشير إلى أن الخاصيتين `name` و`skill` غير صالحتين.
   لاحظ أن رسائل الخطأ مخفية.
   وذلك لأن النموذج على حالته الأصلية؛ فأنت لم تغيّر شيئًا بعد.

1. أدخل اسمًا وانقر **New Actor** مرة أخرى.

   يعرض التطبيق الآن رسالة الخطأ `Name is required`، لأن مربع الإدخال لم يعد على حالته الأصلية.
   فالنموذج يتذكر أنك أدخلت اسمًا قبل النقر على **New Actor**.

1. لاستعادة الحالة (state) الأصلية للـ form controls، امسح جميع العلامات (flags) برمجيًا باستدعاء الدالة `reset()` الخاصة بالنموذج بعد استدعاء الدالة `newActor()`.

   <docs-code header="actor-form.component.html (Reset the form)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="new-actor-button-form-reset"/>

   الآن يؤدي النقر على **New Actor** إلى إعادة تعيين كل من النموذج وعلامات الـ controls فيه.

## إرسال النموذج باستخدام `ngSubmit` {#submit-the-form-with-ngsubmit}

ينبغي أن يتمكن المستخدم من إرسال هذا النموذج بعد ملئه.
لا يفعل زر **Submit** في أسفل النموذج شيئًا من تلقاء نفسه، لكنه يطلق حدث (event) إرسال النموذج بسبب نوعه (`type="submit"`).

للاستجابة لهذا الحدث، اتبع الخطوات التالية.

<docs-workflow>

<docs-step title="استمع إلى ngOnSubmit {#listen-to-ngonsubmit}">
اربط خاصية الحدث (event property) [`ngSubmit`](api/forms/NgForm#ngSubmit) للنموذج بالدالة `onSubmit()` في الـ actor-form component.

<docs-code header="actor-form.component.html (ngSubmit)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="ngSubmit"/>
</docs-step>

<docs-step title="اربط الخاصية disabled {#bind-the-disabled-property}">
استخدم الـ template reference variable `#actorForm` للوصول إلى النموذج الذي يحتوي على زر **Submit** وأنشئ event binding.

ستربط خاصية النموذج التي تشير إلى صحته الإجمالية بالخاصية `disabled` لزر **Submit**.

<docs-code header="actor-form.component.html (submit-button)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="submit-button"/>
</docs-step>

<docs-step title="شغّل التطبيق {#run-the-application}">
لاحظ أن الزر مفعَّل، رغم أنه لا يفعل شيئًا مفيدًا بعد.
</docs-step>

<docs-step title="احذف قيمة Name {#delete-the-name-value}">
يخالف هذا قاعدة "required"، لذا تظهر رسالة الخطأ، ولاحظ أنه يعطّل أيضًا زر **Submit**.

لم تكن بحاجة إلى ربط حالة (state) تفعيل الزر بصحة النموذج صراحةً.
فقد فعل `FormsModule` ذلك تلقائيًا عندما عرّفت template reference variable على عنصر (element) النموذج المعزَّز، ثم أشرت إلى ذلك المتغير (variable) في الـ control الخاص بالزر.
</docs-step>
</docs-workflow>

### الاستجابة لإرسال النموذج {#respond-to-form-submission}

لعرض استجابة (response) لإرسال النموذج، يمكنك إخفاء منطقة إدخال البيانات وعرض شيء آخر مكانها.

<docs-workflow>
<docs-step title="غلّف النموذج {#wrap-the-form}">
غلّف النموذج بأكمله في عنصر `<div>` واربط خاصيته `hidden` بالخاصية `ActorFormComponent.submitted`.

<docs-code header="actor-form.component.html (excerpt)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="edit-div"/>

يكون النموذج الرئيسي ظاهرًا من البداية لأن الخاصية `submitted` تساوي false إلى أن ترسل النموذج، كما يوضّح هذا المقتطف من `ActorFormComponent`:

<docs-code header="actor-form.component.ts (submitted)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.ts" region="submitted"/>

عندما تنقر زر **Submit**، تصبح قيمة العلامة `submitted` هي true ويختفي النموذج.
</docs-step>

<docs-step title="أضف حالة الإرسال {#add-the-submitted-state}">
لعرض شيء آخر عندما يكون النموذج في حالة (state) الإرسال، أضف شيفرة HTML التالية أسفل الغلاف `<div>` الجديد.

<docs-code header="actor-form.component.html (excerpt)" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="submitted"/>

لا يظهر هذا العنصر `<div>`، الذي يعرض ممثلًا للقراءة فقط باستخدام interpolation bindings، إلا عندما يكون الـ component في حالة الإرسال.

يتضمن العرض البديل زر _Edit_ يرتبط حدث (event) النقر عليه بتعبير (expression) يمسح العلامة `submitted`.
</docs-step>

<docs-step title="اختبر زر Edit {#test-the-edit-button}">
انقر زر *Edit* لإعادة العرض إلى النموذج القابل للتعديل.
</docs-step>
</docs-workflow>

## الخلاصة {#summary}

يستفيد نموذج Angular الذي نوقش في هذه الصفحة من
ميزات إطار العمل (framework) التالية لدعم تعديل البيانات والتحقق (validation) من صحتها وغير ذلك.

- الـ template الخاص بنموذج HTML في Angular
- صنف (class) الـ component الخاص بالنموذج مع الـ decorator `@Component`
- معالجة إرسال النموذج بالربط بخاصية (property) الحدث `NgForm.ngSubmit`
- الـ template reference variables مثل `#actorForm` و`#name`
- صياغة `[(ngModel)]` للـ two-way data binding
- استخدام سمات `name` للتحقق من الصحة وتتبّع تغييرات عناصر (element) النموذج
- تشير الخاصية `valid` للمتغير (variable) المرجعي على الـ controls الخاصة بالإدخال إلى ما إذا كان الـ control صالحًا أو ينبغي أن يعرض رسائل خطأ
- التحكم في حالة (state) تفعيل زر **Submit** بالربط بصحة `NgForm`
- أصناف CSS مخصّصة توفّر للمستخدمين ملاحظات مرئية حول الـ controls غير الصالحة

إليك شيفرة الإصدار النهائي من التطبيق:

<docs-code-multifile>
    <docs-code header="actor-form.component.ts" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.ts" region="final"/>
    <docs-code header="actor-form.component.html" path="adev/src/content/examples/forms/src/app/actor-form/actor-form.component.html" region="final"/>
    <docs-code header="actor.ts" path="adev/src/content/examples/forms/src/app/actor.ts"/>
    <docs-code header="app.component.html" path="adev/src/content/examples/forms/src/app/app.component.html"/>
    <docs-code header="app.component.ts" path="adev/src/content/examples/forms/src/app/app.component.ts"/>
    <docs-code header="main.ts" path="adev/src/content/examples/forms/src/main.ts"/>
    <docs-code header="forms.css" path="adev/src/content/examples/forms/src/assets/forms.css"/>
</docs-code-multifile>
