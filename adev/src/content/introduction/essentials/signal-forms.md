<docs-decorative-header title="النماذج باستخدام الإشارات" imgSrc="adev/src/assets/images/signals.svg"> </docs-decorative-header>

تدير نماذج الإشارات (Signal Forms) حالة النموذج باستخدام إشارات Angular، لتوفر مزامنة تلقائية بين نموذج بياناتك وواجهة المستخدم عبر إشارات Angular.

يرشدك هذا الدليل إلى المفاهيم الأساسية لإنشاء النماذج باستخدام نماذج الإشارات. إليك كيف تعمل:

## إنشاء نموذجك الأول {#creating-your-first-form}

### 1. أنشئ نموذج بيانات للنموذج باستخدام `signal()` {#1-create-a-form-model-with-signal}

يبدأ كل نموذج بإنشاء إشارة (signal) تحمل نموذج بيانات النموذج:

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

### 2. مرّر نموذج البيانات إلى `form()` لإنشاء `FieldTree` {#2-pass-the-form-model-to-form-to-create-a-fieldtree}

بعد ذلك، تمرر نموذج بياناتك إلى الدالة `form()` لإنشاء **شجرة حقول** (field tree)، وهي بنية كائنات تعكس شكل نموذج بياناتك، وتتيح لك الوصول إلى الحقول بصيغة النقطة.

كل من كائن النموذج الجذر وخصائصه المتداخلة عقد `FieldTree`:

```ts
const loginForm = form(loginModel);

loginForm; // is a FieldTree
loginForm.email; // is also a FieldTree
```

### 3. اربط حقول إدخال HTML باستخدام الموجّه `[formField]` {#3-bind-html-inputs-with-formfield-directive}

بعدها، تربط حقول إدخال HTML بالنموذج باستخدام الموجّه (directive) `[formField]`، الذي ينشئ ربطًا ثنائي الاتجاه بينهما:

```html
<input type="email" [formField]="loginForm.email" />
<input type="password" [formField]="loginForm.password" />
```

ونتيجة لذلك، تحدّث تغييرات المستخدم (مثل الكتابة في الحقل) النموذج تلقائيًا.

NOTE: يزامن الموجّه `[formField]` أيضًا حالة الحقل لسمات مثل `required` و `disabled` و `readonly` عند الاقتضاء.

### 4. اقرأ الحالة باستخدام إشارات `FieldTree` {#4-read-state-with-fieldtree-signals}

يمكنك الوصول إلى حالة أي جزء من الشجرة باستدعاء عقدة `FieldTree` كدالة. يُرجع هذا كائن حالة يحتوي على إشارات تفاعلية للقيمة وحالة التحقق وحالة التفاعل:

```ts
loginForm(); // Returns state for the whole form
loginForm.email(); // Returns state for the email field
```

لقراءة القيمة الحالية، استخدم الإشارة `value()`:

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

يمكنك تحديث القيم برمجيًا باستخدام الدالة `value.set()` على أي عقدة. يحدّث هذا كلًا من `FieldTree` وإشارة نموذج البيانات التي يستند إليها:

```ts
// Update the value programmatically
loginForm.email().value.set('alice@wonderland.com');
```

ونتيجة لذلك، تتحدّث قيمة الحقل وإشارة نموذج البيانات معًا تلقائيًا:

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

يعمل الموجّه `[formField]` مع جميع أنواع حقول إدخال HTML القياسية. وإليك أكثر الأنماط شيوعًا:

### حقول النص {#text-inputs}

تعمل حقول النص مع قيم `type` المختلفة ومع عناصر textarea:

```html
<!-- Text and email -->
<input type="text" [formField]="form.name" />
<input type="email" [formField]="form.email" />
```

#### الأرقام {#numbers}

تحوّل حقول الإدخال الرقمية تلقائيًا بين السلاسل النصية والأرقام. ويؤدي مسح الحقل إلى ضبط القيمة على `null`، لذا استخدم `number | null` نوعًا للحقل:

```html
<!-- Number - automatically converts to number type -->
<input type="number" [formField]="form.age" />
```

#### التاريخ والوقت {#date-and-time}

عندما تكون قيمة الحقل سلسلة نصية، تستخدم حقول التاريخ التنسيق `YYYY-MM-DD` وتستخدم حقول الوقت التنسيق `HH:mm`:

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

ترتبط مربعات الاختيار (checkboxes) بقيم منطقية:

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

تعمل أزرار الاختيار (radio buttons) على غرار مربعات الاختيار. وما دامت أزرار الاختيار تستخدم قيمة `[formField]` نفسها، فستربط نماذج الإشارات تلقائيًا سمة `name` نفسها بها جميعًا:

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

تعمل عناصر select مع الخيارات الثابتة والديناميكية على حد سواء:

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

NOTE: التحديد المتعدد (`<select multiple>`) غير مدعوم في الموجّه `[formField]` حاليًا.

## التحقق والحالة {#validation-and-state}

توفر نماذج الإشارات مدققات (validators) مدمجة يمكنك تطبيقها على حقول نموذجك. لإضافة التحقق (validation)، مرّر دالة مخطط (schema function) بوصفها الوسيط الثاني إلى `form()`:

```ts
const loginForm = form(loginModel, (schemaPath) => {
  debounce(schemaPath.email, 500);
  required(schemaPath.email);
  email(schemaPath.email);
});
```

تستقبل دالة المخطط معامل **مسار المخطط** (schema path) الذي يوفر مسارات إلى حقولك لإعداد قواعد التحقق.

تشمل المدققات الشائعة:

- **`required()`** - يضمن أن للحقل قيمة
- **`email()`** - يتحقق من تنسيق البريد الإلكتروني
- **`min()`** / **`max()`** - يتحقق من نطاقات الأرقام
- **`minLength()`** / **`maxLength()`** - يتحقق من طول السلسلة النصية أو المجموعة
- **`pattern()`** - يتحقق من المطابقة لنمط تعبير نمطي (regex)

يمكنك أيضًا تخصيص رسائل الأخطاء بتمرير كائن خيارات بوصفه الوسيط الثاني إلى المدقق:

```ts
required(schemaPath.email, {message: 'Email is required'});
email(schemaPath.email, {message: 'Please enter a valid email address'});
```

تكشف كل عقدة في `FieldTree` عن حالة التحقق والتفاعل الخاصة بها عبر إشارات تفاعلية.

### إشارات حالة FieldTree {#fieldtree-state-signals}

توفر كل عقدة في الشجرة، بما فيها كائن النموذج الجذر، الإشارات نفسها لتتبع حالتها. وبما أن كل عقدة هي `FieldTree`، فإن واجهة برمجية لمراقبة صلاحية القيم والتفاعل متطابقة في كل المستويات.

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

لمعرفة المزيد عن نماذج الإشارات وكيفية عملها، اطّلع على الأدلة المتعمقة:

- [نظرة عامة](guide/forms/signals/overview) - مقدمة إلى نماذج الإشارات ومتى تستخدمها
- [نماذج البيانات](guide/forms/signals/models) - إنشاء بيانات النموذج وإدارتها باستخدام الإشارات
- [إدارة حالة الحقول](guide/forms/signals/field-state-management) - العمل مع حالة التحقق وتتبع التفاعل وظهور الحقول
- [التحقق](guide/forms/signals/validation) - المدققات المدمجة وقواعد التحقق المخصصة والتحقق غير المتزامن

<docs-pill-row>
  <docs-pill title="التصميم المعياري باستخدام حقن التبعيات" href="essentials/dependency-injection" />
</docs-pill-row>
