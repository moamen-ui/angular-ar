<docs-decorative-header title="النماذج باستخدام الـ signals" imgSrc="adev/src/assets/images/signals.svg"> </docs-decorative-header>

يدير Signal Forms حالة (state) النموذج باستخدام الـ signals في Angular، ليوفّر مزامنة تلقائية بين نموذج بياناتك وواجهة المستخدم عبر الـ signals في Angular.

يرشدك هذا الدليل إلى المفاهيم الأساسية لإنشاء النماذج باستخدام Signal Forms. إليك كيف تعمل:

## إنشاء نموذجك الأول {#creating-your-first-form}

### 1. أنشئ form model باستخدام `signal()` {#1-create-a-form-model-with-signal}

يبدأ كل نموذج بإنشاء signal يحمل نموذج بيانات النموذج:

```ts
interface LoginData {
  email: string;
  password: string;
}

const loginModel = signal<LoginData>({
  email: '',
  password: '',
});
```

### 2. مرّر الـ form model إلى `form()` لإنشاء `FieldTree` {#2-pass-the-form-model-to-form-to-create-a-fieldtree}

بعد ذلك، تمرر الـ form model إلى الدالة `form()` لإنشاء **شجرة حقول** (field tree)، وهي بنية كائنات (object) تعكس شكل الـ form model، وتتيح لك الوصول إلى الحقول بصيغة النقطة.

كل من كائن النموذج الـ root وخصائصه (property) المتداخلة (nested) عقد `FieldTree`:

```ts
const loginForm = form(loginModel);

loginForm; // is a FieldTree
loginForm.email; // is also a FieldTree
```

### 3. اربط حقول إدخال HTML باستخدام الـ directive `[formField]` {#3-bind-html-inputs-with-formfield-directive}

بعدها، تربط حقول إدخال HTML بالنموذج باستخدام الـ directive `[formField]`، الذي ينشئ two-way binding بينهما:

```html
<input type="email" [formField]="loginForm.email" />
<input type="password" [formField]="loginForm.password" />
```

ونتيجة لذلك، تحدّث تغييرات المستخدم (مثل الكتابة في الحقل) النموذج تلقائيًا.

NOTE: يزامن الـ directive `[formField]` أيضًا حالة الحقل (field state) لسمات (attribute) مثل `required` و `disabled` و `readonly` عند الاقتضاء.

### 4. اقرأ الحالة باستخدام الـ signals الخاصة بـ `FieldTree` {#4-read-state-with-fieldtree-signals}

يمكنك الوصول إلى حالة (state) أي جزء من الشجرة (tree) باستدعاء عقدة `FieldTree` كدالة (function). يُرجع هذا كائن (object) حالة يحتوي على signals تفاعلية (reactive) للقيمة وحالة التحقق (validation) وحالة التفاعل:

```ts
loginForm(); // Returns state for the whole form
loginForm.email(); // Returns state for the email field
```

لقراءة القيمة الحالية، استخدم الـ signal `value()`:

```html
<!-- Render values that update automatically as user types -->
<p>Form value: {{ loginForm().value() | json }}</p>
<p>Email: {{ loginForm.email().value() }}</p>
```

```ts
// Get the current value
const currentEmail = loginForm.email().value();
```

### 5. حدّث القيم باستخدام `set()` {#5-update-values-with-set}

يمكنك تحديث القيم برمجيًا باستخدام الدالة `value.set()` على أي عقدة (node). يحدّث هذا كلًا من `FieldTree` والـ signal الخاص بنموذج البيانات الذي يستند إليه:

```ts
// Update the value programmatically
loginForm.email().value.set('alice@wonderland.com');
```

ونتيجة لذلك، تتحدّث قيمة الحقل والـ signal الخاص بنموذج البيانات معًا تلقائيًا:

```ts
// The model signal is also updated
console.log(loginModel().email); // 'alice@wonderland.com'
```

### المثال الكامل {#complete-example}

<docs-code-multifile preview path="adev/src/content/examples/signal-forms/src/login-simple/app/app.ts">
  <docs-code header="app.ts" path="adev/src/content/examples/signal-forms/src/login-simple/app/app.ts"/>
  <docs-code header="app.html" path="adev/src/content/examples/signal-forms/src/login-simple/app/app.html"/>
  <docs-code header="app.css" path="adev/src/content/examples/signal-forms/src/login-simple/app/app.css"/>
</docs-code-multifile>

## الاستخدام الأساسي {#basic-usage}

يعمل الـ directive `[formField]` مع جميع أنواع حقول إدخال HTML القياسية. وإليك أكثر الأنماط شيوعًا:

### حقول النص {#text-inputs}

تعمل حقول النص مع قيم `type` المختلفة ومع عناصر textarea:

```html
<!-- Text and email -->
<input type="text" [formField]="form.name" />
<input type="email" [formField]="form.email" />
```

#### الأرقام {#numbers}

تحوّل حقول الإدخال الرقمية تلقائيًا بين السلاسل النصية (string) والأرقام. ويؤدي مسح الحقل إلى ضبط القيمة على `null`، لذا استخدم `number | null` نوعًا للحقل:

```html
<!-- Number - automatically converts to number type -->
<input type="number" [formField]="form.age" />
```

#### التاريخ والوقت {#date-and-time}

عندما تكون قيمة الحقل سلسلة نصية (string)، تستخدم حقول التاريخ التنسيق `YYYY-MM-DD` وتستخدم حقول الوقت التنسيق `HH:mm`:

```html
<!-- Date and time - stores as ISO format strings -->
<input type="date" [formField]="form.eventDate" />
<input type="time" [formField]="form.eventTime" />
```

للعمل مع كائنات `Date` بدلًا من ذلك، استخدم `Date | null` نوعًا للحقل. عندئذ تقرأ حقول التاريخ والوقت كائنات `Date` وتكتبها مباشرة، ويؤدي مسح الحقل إلى ضبط القيمة على `null`.

#### النص متعدد الأسطر {#multiline-text}

تعمل عناصر textarea بالطريقة نفسها التي تعمل بها حقول النص:

```html
<!-- Textarea -->
<textarea [formField]="form.message" rows="4"></textarea>
```

### مربعات الاختيار {#checkboxes}

ترتبط مربعات الاختيار (checkboxes) بقيم منطقية (boolean):

```html
<!-- Single checkbox -->
<label>
  <input type="checkbox" [formField]="form.agreeToTerms" />
  I agree to the terms
</label>
```

#### مربعات اختيار متعددة {#multiple-checkboxes}

عند وجود خيارات متعددة، أنشئ `formField` منطقيًا منفصلًا لكل منها:

```html
<label>
  <input type="checkbox" [formField]="form.emailNotifications" />
  Email notifications
</label>
<label>
  <input type="checkbox" [formField]="form.smsNotifications" />
  SMS notifications
</label>
```

### أزرار الاختيار {#radio-buttons}

تعمل أزرار الاختيار (radio buttons) على غرار مربعات الاختيار. وما دامت أزرار الاختيار تستخدم قيمة `[formField]` نفسها، فسيربط Signal Forms تلقائيًا سمة `name` نفسها بها جميعًا:

```html
<label>
  <input type="radio" value="free" [formField]="form.plan" />
  Free
</label>
<label>
  <input type="radio" value="premium" [formField]="form.plan" />
  Premium
</label>
```

عندما يختار المستخدم أحد أزرار الاختيار، يخزّن `formField` في النموذج القيمة من سمة `value` لذلك الزر. على سبيل المثال، يؤدي اختيار "Premium" إلى ضبط `form.plan().value()` على `"premium"`.

### القوائم المنسدلة {#select-dropdowns}

تعمل عناصر (element) select مع الخيارات الثابتة والديناميكية على حد سواء:

```angular-html
<!-- Static options -->
<select [formField]="form.country">
  <option value="">Select a country</option>
  <option value="us">United States</option>
  <option value="ca">Canada</option>
</select>

<!-- Dynamic options with @for -->
<select [formField]="form.productId">
  <option value="">Select a product</option>
  @for (product of products; track product.id) {
    <option [value]="product.id">{{ product.name }}</option>
  }
</select>
```

NOTE: التحديد المتعدد (`<select multiple>`) غير مدعوم في الـ directive `[formField]` حاليًا.

## التحقق والحالة {#validation-and-state}

يوفّر Signal Forms validators مدمجة يمكنك تطبيقها على حقول نموذجك. لإضافة التحقق (validation)، مرّر دالة (function) الـ schema بوصفها الوسيط (argument) الثاني إلى `form()`:

```ts
const loginForm = form(loginModel, (schemaPath) => {
  debounce(schemaPath.email, 500);
  required(schemaPath.email);
  email(schemaPath.email);
});
```

تستقبل دالة الـ schema معامل (parameter) **schema path** الذي يوفر مسارات إلى حقولك لإعداد قواعد التحقق.

تشمل الـ validators الشائعة:

- **`required()`** - يضمن أن للحقل قيمة
- **`email()`** - يتحقق من تنسيق البريد الإلكتروني
- **`min()`** / **`max()`** - يتحقق من نطاقات الأرقام
- **`minLength()`** / **`maxLength()`** - يتحقق من طول السلسلة النصية أو المجموعة
- **`pattern()`** - يتحقق من المطابقة لنمط تعبير نمطي (regex)

يمكنك أيضًا تخصيص رسائل الأخطاء بتمرير كائن (object) خيارات بوصفه الوسيط الثاني إلى الـ validator:

```ts
required(schemaPath.email, {message: 'Email is required'});
email(schemaPath.email, {message: 'Please enter a valid email address'});
```

تكشف كل عقدة (node) في `FieldTree` عن حالة (state) التحقق والتفاعل الخاصة بها عبر signals تفاعلية.

### الـ signals الخاصة بحالة FieldTree {#fieldtree-state-signals}

توفر كل عقدة (node) في الشجرة (tree)، بما فيها كائن (object) النموذج الـ root، الـ signals نفسها لتتبع حالتها (state). وبما أن كل عقدة هي `FieldTree`، فإن الـ API الخاص بمراقبة صلاحية القيم والتفاعل متطابق في كل المستويات.

| الحالة       | الوصف                                                                           |
| ------------ | ------------------------------------------------------------------------------- |
| `valid()`    | تعيد `true` إذا اجتازت العقدة جميع قواعد التحقق                                 |
| `invalid()`  | تعيد `true` إذا وُجدت أخطاء تحقق                                                |
| `pending()`  | تعيد `true` إذا كان التحقق غير المتزامن قيد التنفيذ                             |
| `touched()`  | تعيد `true` إذا ركّز المستخدم على الحقل أو أي حقل فرعي ثم غادره                 |
| `dirty()`    | تعيد `true` إذا غيّر المستخدم القيمة                                            |
| `disabled()` | تعيد `true` إذا كانت العقدة معطلة                                               |
| `readonly()` | تعيد `true` إذا كانت العقدة للقراءة فقط                                         |
| `errors()`   | تعيد مصفوفة من أخطاء التحقق بالخاصيتين `kind` و `message`                       |

### المثال الكامل {#complete-example-validation}

<docs-code-multifile preview path="adev/src/content/examples/signal-forms/src/login-validation/app/app.ts">
  <docs-code header="app.ts" path="adev/src/content/examples/signal-forms/src/login-validation/app/app.ts"/>
  <docs-code header="app.html" path="adev/src/content/examples/signal-forms/src/login-validation/app/app.html"/>
  <docs-code header="app.css" path="adev/src/content/examples/signal-forms/src/login-validation/app/app.css"/>
</docs-code-multifile>

## الخطوات التالية {#next-steps}

لمعرفة المزيد عن Signal Forms وكيفية عمله، اطّلع على الأدلة المتعمقة:

- [نظرة عامة](guide/forms/signals/overview) - مقدمة إلى Signal Forms ومتى تستخدمه
- [الـ form models](guide/forms/signals/models) - إنشاء بيانات النموذج وإدارتها باستخدام الـ signals
- [إدارة حالة الحقل (field state)](guide/forms/signals/field-state-management) - العمل مع حالة التحقق (validation) وتتبع التفاعل وظهور الحقول
- [التحقق](guide/forms/signals/validation) - الـ validators المدمجة وقواعد التحقق المخصصة والتحقق غير المتزامن

<docs-pill-row>
  <docs-pill title="التصميم المعياري باستخدام الـ dependency injection" href="essentials/dependency-injection" />
</docs-pill-row>
