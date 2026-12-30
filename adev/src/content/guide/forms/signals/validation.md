# التحقق

تحتاج النماذج إلى التحقق (validation) لضمان أن يقدّم المستخدمون بيانات صحيحة وكاملة قبل الإرسال. فمن دون التحقق، ستضطر إلى معالجة مشكلات جودة البيانات على الخادم (server)، وستقدّم تجربة مستخدم سيئة برسائل خطأ غير واضحة، وستفحص كل قيد يدويًا.

يوفّر Signal Forms أسلوب تحقق قائمًا على الـ schema. ترتبط قواعد التحقق بالحقول باستخدام دالة (function) الـ schema، وتعمل تلقائيًا عند تغيّر القيم، وتُتيح الأخطاء عبر الـ signals الخاصة بحالة (state) الحقل. ويتيح ذلك تحققًا تفاعليًا (reactive) يتحدّث أثناء تفاعل المستخدمين مع النموذج.

<docs-code-multifile preview hideCode path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts">
  <docs-code header="app.ts" path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts"/>
  <docs-code header="app.html" path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.html"/>
  <docs-code header="app.css" path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.css"/>
</docs-code-multifile>

## أساسيات التحقق {#validation-basics}

يُعرَّف التحقق (validation) في Signal Forms عبر دالة (function) الـ schema تُمرَّر بوصفها الوسيط (argument) الثاني إلى `form()`.

### دالة الـ schema {#the-schema-function}

تستقبل دالة (function) الـ schema كائن `SchemaPathTree` يتيح لك تعريف قواعد التحقق (validation):

<docs-code
  header="app.ts"
  path="adev/src/content/examples/signal-forms/src/login-validation-complete/app/app.ts"
  visibleLines="[29,30,31,32,33,34]"
  highlight="[30,31,33]"
/>

تعمل دالة الـ schema مرة واحدة أثناء إنشاء النموذج. وترتبط قواعد التحقق بالحقول باستخدام معامل (parameter) مسار الـ schema (مثل `schemaPath.email` و`schemaPath.password`)، ويعمل التحقق تلقائيًا كلما تغيّرت قيم الحقول.

NOTE: معامل الـ callback الخاص بالـ schema (`schemaPath` في هذه الأمثلة) هو كائن `SchemaPathTree` يوفّر مسارات إلى جميع حقول نموذجك. يمكنك تسمية هذا المعامل بما تشاء.

### كيف يعمل التحقق {#how-validation-works}

يتبع التحقق (validation) في Signal Forms هذا النمط:

1. **عرّف قواعد التحقق في الـ schema** - اربط قواعد التحقق بالحقول داخل دالة (function) الـ schema
2. **التنفيذ التلقائي** - تعمل قواعد التحقق عند تغيّر قيم الحقول
3. **انتقال الأخطاء** - تُتاح أخطاء التحقق عبر الـ signals الخاصة بحالة (state) الحقل
4. **التحديثات التفاعلية (reactive)** - تتحدّث واجهة المستخدم تلقائيًا عند تغيّر حالة التحقق

يعمل التحقق مع كل تغيّر في قيمة الحقول التفاعلية (interactive). أما الحقول المخفية والمعطّلة وللقراءة فقط فلا يعمل فيها التحقق، إذ تُتخطّى قواعد تحققها إلى أن يعود الحقل تفاعليًا.

### توقيت التحقق {#validation-timing}

تُنفَّذ قواعد التحقق (validation) بهذا الترتيب:

1. **التحقق المتزامن (synchronous)** - تعمل جميع قواعد التحقق المتزامنة عند تغيّر القيمة
2. **التحقق غير المتزامن (asynchronous)** - لا تعمل قواعد التحقق غير المتزامنة إلا بعد اجتياز جميع قواعد التحقق المتزامنة
3. **تحديثات حالة (state) الحقل** - تتحدّث الـ signals `valid()` و`invalid()` و`errors()` و`pending()`

تكتمل قواعد التحقق المتزامنة (مثل `required()` و`email()`) فورًا. أما قواعد التحقق غير المتزامنة (مثل `validateHttp()`) فقد تستغرق وقتًا، وتضبط الـ signal `pending()` على `true` أثناء تنفيذها.

تعمل جميع قواعد التحقق مع كل تغيير، فالتحقق لا يتوقف عند أول خطأ. وإذا كان للحقل قاعدتا التحقق `required()` و`email()` معًا، فإن كلتيهما تعملان، ويمكن أن تُنتج كل منهما خطأً في الوقت نفسه.

### التحقق الأصلي في HTML {#native-html-validation}

**لا** يستخدم Signal Forms [التحقق من القيود](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation) المدمج في المتصفح لتشغيل قواعد التحقق (validation). وهذا مقصود في التصميم: إذ يسمح Signal Forms لأي component بأن يعمل بوصفه form control، لا عناصر النموذج الأصلية (native form element) فحسب.

بدلًا من ذلك، تعمل قواعد التحقق الخاصة بك كليًا داخل Angular، وتُتاح حالة التحقق (validation state) عبر الـ signals الخاصة بحالة الحقل مثل `valid()` و`invalid()` و`errors()` لا عبر حالة الصلاحية الأصلية للعنصر. كما يضبط [الـ directive `FormRoot`](guide/forms/signals/form-submission) السمة `novalidate` على عنصر النموذج حتى لا يمنع المتصفح الإرسال.

عندما يُربط حقل بعنصر نموذج أصلي، تعكس بعض قواعد التحقق المدمجة قيدها على السمة (attribute) الأصلية المقابلة: إذ تضبط `required()` و`min()` و`max()` و`minLength()` و`maxLength()` السمات `required` و`min` و`max` و`minlength` و`maxlength` حين يدعمها العنصر. ويُستثنى من ذلك `pattern()`، فهي لا تضبط السمة الأصلية `pattern`. يضبط Signal Forms هذه السمات للتحكم في سلوك الإدخال ولتحسين إمكانية الوصول (accessibility)، **لا لتشغيل التحقق الأصلي**.

NOTE: هناك حالة واحدة يقرأ فيها Signal Forms حالة الصلاحية الأصلية: حين لا يستطيع المتصفح تحليل قيمة عنصر إدخال أصلي (كتاريخ كُتب جزء منه مثلًا)، يُبلّغ Signal Forms عن ذلك بوصفه خطأ تحليل. وحتى في هذه الحالة، يظهر الخطأ عبر الـ signal `errors()` الخاص بالحقل كأي خطأ تحقق آخر. راجع [تحويل القيمة](guide/forms/signals/custom-controls#value-transformation) للتفاصيل.

IMPORTANT: لا تعتمد على ميزات الصلاحية الأصلية مثل صنفي CSS الزائفين (pseudo-class) `:valid` و`:invalid`، أو خاصية `validity` للعنصر، أو `validationMessage`. قد يُبلّغ المتصفح أن بعض عناصر الإدخال غير صالحة كأثر جانبي للسمات المعكوسة (مثل عنصر إدخال رقمي تقل قيمته عن `min` الخاصة به)، لكن هذا السلوك يختلف باختلاف قاعدة التحقق ونوع عنصر الإدخال، وليس طريقة مدعومة لمراقبة حالة التحقق.

لتنسيق الـ controls بناءً على حالة التحقق، اربط أصناف CSS (CSS class) بالـ signals الخاصة بحالة الحقل (راجع [إدارة حالة الحقل](guide/forms/signals/field-state-management#conditional-error-display)) أو اضبط أصناف الحالة التلقائية (راجع [أصناف الحالة التلقائية](guide/forms/signals/migration#automatic-status-classes)).

## قواعد التحقق المدمجة {#built-in-validation-rules}

يوفّر Signal Forms قواعد تحقق (validation) لسيناريوهات التحقق الشائعة. وتقبل جميع قواعد التحقق المدمجة كائن خيارات (options object) لرسائل الخطأ المخصصة والمنطق الشرطي.

### required()

تضمن قاعدة التحقق `required()` أن يكون للحقل قيمة:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, required} from '@angular/forms/signals';

@Component({
  selector: 'app-registration',
  imports: [FormField],
  template: `
    <form novalidate>
      <label>
        Username
        <input [formField]="registrationForm.username" />
      </label>

      <label>
        Email
        <input type="email" [formField]="registrationForm.email" />
      </label>

      <button type="submit">Register</button>
    </form>
  `,
})
export class RegistrationComponent {
  registrationModel = signal({
    username: '',
    email: '',
  });

  registrationForm = form(this.registrationModel, (schemaPath) => {
    required(schemaPath.username, {message: 'Username is required'});
    required(schemaPath.email, {message: 'Email is required'});
  });
}
```

يُعدّ الحقل "فارغًا" عندما تكون قيمته إحدى القيم التالية، وغير فارغ مع كل
قيمة أخرى، بما في ذلك `0` والمصفوفة الفارغة `[]`:

| الشرط                     | المثال                         |
| ------------------------- | ------------------------------ |
| القيمة هي `null`          | `null`                         |
| القيمة هي `undefined`     | `undefined`                    |
| القيمة سلسلة نصية فارغة   | `''`                           |
| القيمة هي `false`         | `false`                        |
| القيمة غير منتهية         | `NaN`, `Infinity`, `-Infinity` |

تستحق القيمتان الأخيرتان التنويه:

- تُعدّ `false` فارغة اتّباعًا لدلالة `required` الأصلية على `<input type="checkbox">`، حيث
  يفشل التحقق (validation) إذا لم يُحدَّد المربع.
- تُعدّ الأعداد غير المنتهية (`NaN` و`Infinity` و`-Infinity`) فارغة لأنها ليست أعدادًا صالحة
  في الـ form controls، وهي تُفرغ الـ controls الرقمية الأصلية.

للمتطلبات الشرطية، استخدم الخيار `when`:

```ts
registrationForm = form(this.registrationModel, (schemaPath) => {
  required(schemaPath.promoCode, {
    message: 'Promo code is required for discounts',
    when: ({valueOf}) => valueOf(schemaPath.applyDiscount),
  });
});
```

لا تعمل قاعدة التحقق إلا حين تُرجع الدالة `when` القيمة `true`.

NOTE: تعدّ `required` المصفوفة (array) الفارغة موجودة (صالحة)، لذا استخدم [`minLength()`](#minlength-and-maxlength) لفرض حد أدنى لعدد عناصر المصفوفة.

### email()

تتحقق قاعدة التحقق `email()` من صحة تنسيق البريد الإلكتروني:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, email} from '@angular/forms/signals';

@Component({
  selector: 'app-contact',
  imports: [FormField],
  template: `
    <form novalidate>
      <label>
        Your Email
        <input type="email" [formField]="contactForm.email" />
      </label>
    </form>
  `,
})
export class ContactComponent {
  contactModel = signal({email: ''});

  contactForm = form(this.contactModel, (schemaPath) => {
    email(schemaPath.email, {message: 'Please enter a valid email address'});
  });
}
```

تستخدم قاعدة التحقق `email()` تعبيرًا نمطيًا قياسيًا لتنسيق البريد الإلكتروني. فهي تقبل عناوين مثل `user@example.com` وترفض العناوين المشوّهة مثل `user@` أو `@example.com`.

### min() و max() {#min-and-max}

تعمل قاعدتا التحقق `min()` و`max()` مع القيم الرقمية:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, min, max} from '@angular/forms/signals';

@Component({
  selector: 'app-age-form',
  imports: [FormField],
  template: `
    <form novalidate>
      <label>
        Age
        <input type="number" [formField]="ageForm.age" />
      </label>

      <label>
        Rating (1-5)
        <input type="number" [formField]="ageForm.rating" />
      </label>
    </form>
  `,
})
export class AgeFormComponent {
  ageModel = signal<{age: number | null; rating: number | null}>({
    age: 0,
    rating: 0,
  });

  ageForm = form(this.ageModel, (schemaPath) => {
    min(schemaPath.age, 18, {message: 'You must be at least 18 years old'});
    max(schemaPath.age, 120, {message: 'Please enter a valid age'});

    min(schemaPath.rating, 1, {message: 'Rating must be at least 1'});
    max(schemaPath.rating, 5, {message: 'Rating cannot exceed 5'});
  });
}
```

يمكنك استخدام القيم المحسوبة للقيود الديناميكية:

```ts
ageForm = form(this.ageModel, (schemaPath) => {
  min(schemaPath.participants, () => this.minimumRequired(), {
    message: 'Not enough participants',
  });
});
```

### minDate() و maxDate() {#mindate-and-maxdate}

تعمل قاعدتا التحقق `minDate()` و`maxDate()` مع قيم `Date`، مثل حقل مرتبط بـ `<input type="date">`. كما تضبطان السمتين `min` و`max` لعنصر الإدخال ذاك.

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, minDate, maxDate} from '@angular/forms/signals';

@Component({
  selector: 'app-booking-form',
  imports: [FormField],
  template: `
    <form novalidate>
      <label>
        Check-in
        <input type="date" [formField]="bookingForm.checkIn" />
      </label>
    </form>
  `,
})
export class BookingFormComponent {
  bookingModel = signal<{checkIn: Date | null}>({checkIn: null});

  bookingForm = form(this.bookingModel, (schemaPath) => {
    minDate(schemaPath.checkIn, new Date('2026-06-01'), {message: 'Bookings open on June 1'});
    maxDate(schemaPath.checkIn, new Date('2026-08-31'), {message: 'Bookings close on August 31'});
  });
}
```

IMPORTANT: يقرأ `<input type="date">` قيم `Date` ويكتبها عند منتصف الليل بتوقيت UTC، أيًا كانت المنطقة الزمنية للمستخدم، لأن هذه هي طريقة عمل `valueAsDate` في المتصفح. أنشئ الحدود بالطريقة نفسها، مثلًا باستخدام `new Date('2026-06-01')` أو `new Date(Date.UTC(2026, 5, 1))`. أما `Date` المُنشأ من التوقيت المحلي، مثل `new Date(2026, 5, 1)` أو `new Date()`، فيُزاح بمقدار فرق توقيت المستخدم عن UTC. وبحسب المنطقة الزمنية، قد تنحرف السمة `min` أو `max` حينئذ بمقدار يوم، وقد يُرفض تاريخ الحد نفسه.

لاشتراط تاريخ لا يسبق اليوم، استخدم تاريخ اليوم التقويمي في المنطقة الزمنية للمستخدم، معبَّرًا عنه عند منتصف الليل بتوقيت UTC:

```ts
const now = new Date();
const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));

minDate(schemaPath.checkIn, today, {message: 'Check-in cannot be in the past'});
```

قد يؤدي تمرير `new Date()` مباشرةً إلى رفض تاريخ اليوم، لأن القيمة المختارة في عنصر الإدخال هي منتصف الليل بتوقيت UTC، وهو أسبق من الوقت الحالي. يحدث ذلك في توقيت UTC وفي المناطق الزمنية المتأخرة عنه.

### minLength() و maxLength() {#minlength-and-maxlength}

تعمل قاعدتا التحقق `minLength()` و`maxLength()` مع السلاسل النصية (string) والمصفوفات (array):

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, minLength, maxLength} from '@angular/forms/signals';

@Component({
  selector: 'app-password-form',
  imports: [FormField],
  template: `
    <form novalidate>
      <label>
        Password
        <input type="password" [formField]="passwordForm.password" />
      </label>

      <label>
        Bio
        <textarea [formField]="passwordForm.bio"></textarea>
      </label>
    </form>
  `,
})
export class PasswordFormComponent {
  passwordModel = signal({
    password: '',
    bio: '',
  });

  passwordForm = form(this.passwordModel, (schemaPath) => {
    minLength(schemaPath.password, 8, {message: 'Password must be at least 8 characters'});
    maxLength(schemaPath.password, 100, {message: 'Password is too long'});

    maxLength(schemaPath.bio, 500, {message: 'Bio cannot exceed 500 characters'});
  });
}
```

بالنسبة إلى السلاسل النصية، يعني "الطول" عدد المحارف. وبالنسبة إلى المصفوفات، يعني "الطول" عدد العناصر (element).

### pattern()

تتحقق قاعدة التحقق `pattern()` من القيمة مقابل تعبير نمطي (regular expression):

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, pattern} from '@angular/forms/signals';

@Component({
  selector: 'app-phone-form',
  imports: [FormField],
  template: `
    <form novalidate>
      <label>
        Phone Number
        <input [formField]="phoneForm.phone" placeholder="555-123-4567" />
      </label>

      <label>
        Postal Code
        <input [formField]="phoneForm.postalCode" placeholder="12345" />
      </label>
    </form>
  `,
})
export class PhoneFormComponent {
  phoneModel = signal({
    phone: '',
    postalCode: '',
  });

  phoneForm = form(this.phoneModel, (schemaPath) => {
    pattern(schemaPath.phone, /^\d{3}-\d{3}-\d{4}$/, {
      message: 'Phone must be in format: 555-123-4567',
    });

    pattern(schemaPath.postalCode, /^\d{5}$/, {
      message: 'Postal code must be 5 digits',
    });
  });
}
```

الأنماط الشائعة:

| نوع النمط                | التعبير النمطي          | المثال       |
| ------------------------ | ----------------------- | ------------ |
| الهاتف                   | `/^\d{3}-\d{3}-\d{4}$/` | 555-123-4567 |
| الرمز البريدي (الأمريكي) | `/^\d{5}$/`             | 12345        |
| حروف وأرقام              | `/^[a-zA-Z0-9]+$/`      | abc123       |
| آمن في عناوين URL        | `/^[a-zA-Z0-9_-]+$/`    | my-url_123   |

## التحقق من عناصر المصفوفة {#validation-of-array-items}

قد تتضمن النماذج مصفوفات (array) من الكائنات المتداخلة (nested object)، مثل قائمة بعناصر طلب شراء. لتطبيق قواعد التحقق (validation) على كل عنصر في المصفوفة، استخدم `applyEach()` داخل دالة (function) الـ schema. تمرّ `applyEach()` على مسار المصفوفة وتوفّر مسارًا لكل عنصر يمكنك تطبيق الـ validators عليه تمامًا كما تطبّقها على حقول المستوى الأعلى.

```ts
import {Component, signal} from '@angular/core';
import {applyEach, FormField, form, min, required, SchemaPathTree} from '@angular/forms/signals';

type Item = {name: string; quantity: number};

interface Order {
  title: string;
  description: string;
  items: Item[];
}

function ItemSchema(item: SchemaPathTree<Item>) {
  required(item.name, {message: 'Item name is required'});
  min(item.quantity, 1, {message: 'Quantity must be at least 1'});
}

@Component(/* ... */)
export class OrderComponent {
  orderModel = signal<Order>({
    title: '',
    description: '',
    items: [{name: '', quantity: 0}],
  });

  orderForm = form(this.orderModel, (schemaPath) => {
    required(schemaPath.title);
    required(schemaPath.description);

    applyEach(schemaPath.items, ItemSchema);
  });
}
```

## أخطاء التحقق {#validation-errors}

عندما تفشل قواعد التحقق (validation)، تُنتج كائنات (object) خطأ تصف الخطأ الذي وقع. ويساعدك فهم بنية الخطأ على تقديم ملاحظات واضحة للمستخدمين.

NOTE: يتناول هذا القسم الأخطاء التي تُنتجها قواعد التحقق. لعرض أخطاء التحقق واستخدامها في واجهة المستخدم، راجع [دليل إدارة حالة الحقل](guide/forms/signals/field-state-management).

### بنية الخطأ {#error-structure}

يحتوي كل كائن (object) خطأ تحقق (validation) على هذه الخصائص (property):

| الخاصية   | الوصف                                                           |
| --------- | --------------------------------------------------------------- |
| `kind`    | قاعدة التحقق التي فشلت (مثل "required" أو "email" أو "minLength") |
| `message` | رسالة خطأ اختيارية مقروءة للإنسان                               |

تضبط قواعد التحقق المدمجة الخاصية `kind` تلقائيًا. أما الخاصية `message` فاختيارية، ويمكنك تقديم رسائل مخصصة عبر خيارات قاعدة التحقق.

### رسائل الخطأ المخصصة {#custom-error-messages}

تقبل جميع قواعد التحقق (validation) المدمجة الخيار `message` لنص خطأ مخصص:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, required, minLength} from '@angular/forms/signals';

@Component({
  selector: 'app-signup',
  imports: [FormField],
  template: `
    <form novalidate>
      <label>
        Username
        <input [formField]="signupForm.username" />
      </label>

      <label>
        Password
        <input type="password" [formField]="signupForm.password" />
      </label>
    </form>
  `,
})
export class SignupComponent {
  signupModel = signal({
    username: '',
    password: '',
  });

  signupForm = form(this.signupModel, (schemaPath) => {
    required(schemaPath.username, {
      message: 'Please choose a username',
    });

    required(schemaPath.password, {
      message: 'Password cannot be empty',
    });
    minLength(schemaPath.password, 12, {
      message: 'Password must be at least 12 characters for security',
    });
  });
}
```

ينبغي أن تكون الرسائل المخصصة واضحة ومحددة، وأن تخبر المستخدمين بكيفية إصلاح المشكلة. فبدلًا من "Invalid input"، استخدم "Password must be at least 12 characters for security".

### أخطاء متعددة للحقل الواحد {#multiple-errors-per-field}

عندما يكون للحقل عدة قواعد تحقق (validation)، تعمل كل قاعدة تحقق على حدة ويمكن أن تُنتج خطأً:

```ts
signupForm = form(this.signupModel, (schemaPath) => {
  required(schemaPath.email, {message: 'Email is required'});
  email(schemaPath.email, {message: 'Enter a valid email address'});
  minLength(schemaPath.email, 5, {message: 'Email is too short'});
});
```

إذا كان حقل البريد الإلكتروني فارغًا، يظهر خطأ `required()` وحده. وإذا كتب المستخدم "a@"، يظهر خطآ `email()` و`minLength()` معًا. تعمل جميع قواعد التحقق، فالتحقق لا يتوقف بعد أول إخفاق.

TIP: استخدم النمط `touched() && invalid()` في الـ templates لمنع ظهور الأخطاء قبل أن يتفاعل المستخدمون مع الحقل. للاطلاع على إرشادات شاملة حول عرض أخطاء التحقق، راجع [دليل إدارة حالة الحقل](guide/forms/signals/field-state-management#conditional-error-display).

## قواعد التحقق المخصصة {#custom-validation-rules}

مع أن قواعد التحقق (validation) المدمجة تعالج الحالات الشائعة، فإنك ستحتاج غالبًا إلى منطق تحقق مخصص لقواعد العمل أو التنسيقات المعقدة أو القيود الخاصة بمجال معين.

### استخدام validate() {#using-validate}

تنشئ الدالة `validate()` قواعد تحقق (validation) مخصصة. وهي تستقبل دالة validator (function) تصل إلى سياق الحقل وتُرجع:

| القيمة المُرجعة        | المعنى            |
| ---------------------- | ----------------- |
| كائن خطأ               | القيمة غير صالحة  |
| `null` أو `undefined`  | القيمة صالحة      |

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, validate} from '@angular/forms/signals';

@Component({
  selector: 'app-url-form',
  imports: [FormField],
  template: `
    <form novalidate>
      <label>
        Website URL
        <input [formField]="urlForm.website" />
      </label>
    </form>
  `,
})
export class UrlFormComponent {
  urlModel = signal({website: ''});

  urlForm = form(this.urlModel, (schemaPath) => {
    validate(schemaPath.website, ({value}) => {
      if (!value().startsWith('https://')) {
        return {
          kind: 'https',
          message: 'URL must start with https://',
        };
      }

      return null;
    });
  });
}
```

تستقبل دالة الـ validator كائن `FieldContext` يحتوي على:

| الخاصية         | النوع      | الوصف                                  |
| --------------- | ---------- | -------------------------------------- |
| `value`         | signal     | signal يحتوي على القيمة الحالية للحقل  |
| `state`         | FieldState | مرجع حالة الحقل                        |
| `fieldTree`     | FieldTree  | مرجع شجرة الحقول                       |
| `valueOf()`     | |دالة       || الحصول على قيمة حقل آخر عبر المسار     |
| `stateOf()`     | |دالة       || الحصول على حالة حقل آخر عبر المسار     |
| `fieldTreeOf()` | |دالة       || الحصول على شجرة حقول حقل آخر عبر المسار |
| `pathKeys`      | signal     | مفاتيح المسار من الـ root إلى الحقل الحالي |

NOTE: للحقول الأبناء (child) أيضًا signal `key`، ولحقول عناصر المصفوفة (array) الـ signals `key` و`index` معًا.

أرجِع كائن (object) خطأ فيه `kind` و`message` عند فشل التحقق. وأرجِع `null` أو `undefined` عند نجاح التحقق.

### استخدام validateTree() {#using-validatetree}

تنشئ الدالة `validateTree()` قواعد تحقق (validation) مخصصة يمكنها استهداف عدة حقول أو توفير منطق تحقق معقد لشجرة فرعية (subtree) كاملة.

```angular-ts
import {Component, model} from '@angular/core';
import {form, FormField, validateTree} from '@angular/forms/signals';

interface User {
  firstName: string;
  lastName: string;
}

@Component({/* ... */})
export class UserFormComponent {
  readonly userModel = model<User>({
    firstName: '',
    lastName: '',
  });

  userForm = form(this.userModel, (path) => {
    validateTree(path, (ctx) => {
      if (ctx.valueOf(path.firstName).length < 5) {
        return {
          kind: 'minLength5',
          message: 'First name must be at least 5 characters',
          fieldTree: ctx.fieldTree.lastName,
        };
      }

      return null;
    });
  });
}
```

تستقبل دالة (function) الـ validator في `validateTree()` كائن `FieldContext` نفسه الذي تستقبله `validate()`.

### قواعد تحقق قابلة لإعادة الاستخدام {#reusable-validation-rules}

أنشئ دوال (function) قواعد تحقق (validation) قابلة لإعادة الاستخدام بتغليف `validate()`:

```ts
function url(path: SchemaPath<string>, options?: {message?: string}) {
  validate(path, ({value}) => {
    try {
      new URL(value());
      return null;
    } catch {
      return {
        kind: 'url',
        message: options?.message || 'Enter a valid URL',
      };
    }
  });
}

function phoneNumber(path: SchemaPath<string>, options?: {message?: string}) {
  validate(path, ({value}) => {
    const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;

    if (!phoneRegex.test(value())) {
      return {
        kind: 'phoneNumber',
        message: options?.message || 'Phone must be in format: 555-123-4567',
      };
    }

    return null;
  });
}
```

يمكنك استخدام قواعد التحقق المخصصة تمامًا كقواعد التحقق المدمجة:

```ts
urlForm = form(this.urlModel, (schemaPath) => {
  url(schemaPath.website, {message: 'Please enter a valid website URL'});
  phoneNumber(schemaPath.phone);
});
```

## التحقق عبر الحقول {#cross-field-validation}

يقارن التحقق (validation) عبر الحقول بين قيم عدة حقول أو يربط بينها.

ومن السيناريوهات الشائعة للتحقق عبر الحقول تأكيد كلمة المرور:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, required, minLength, validate} from '@angular/forms/signals';

@Component({
  selector: 'app-password-change',
  imports: [FormField],
  template: `
    <form novalidate>
      <label>
        New Password
        <input type="password" [formField]="passwordForm.password" />
      </label>

      <label>
        Confirm Password
        <input type="password" [formField]="passwordForm.confirmPassword" />
      </label>

      <button type="submit">Change Password</button>
    </form>
  `,
})
export class PasswordChangeComponent {
  passwordModel = signal({
    password: '',
    confirmPassword: '',
  });

  passwordForm = form(this.passwordModel, (schemaPath) => {
    required(schemaPath.password, {message: 'Password is required'});
    minLength(schemaPath.password, 8, {message: 'Password must be at least 8 characters'});

    required(schemaPath.confirmPassword, {message: 'Please confirm your password'});

    validate(schemaPath.confirmPassword, ({value, valueOf}) => {
      const confirmPassword = value();
      const password = valueOf(schemaPath.password);

      if (confirmPassword !== password) {
        return {
          kind: 'passwordMismatch',
          message: 'Passwords do not match',
        };
      }

      return null;
    });
  });
}
```

تصل قاعدة تحقق التأكيد إلى قيمة حقل كلمة المرور باستخدام `valueOf(schemaPath.password)` وتقارنها بقيمة التأكيد. وتعمل قاعدة التحقق هذه بشكل تفاعلي (reactive)، فإذا تغيّرت أيٌّ من كلمتي المرور، أُعيد تشغيل التحقق تلقائيًا.

## التحقق الشرطي {#conditional-validation}

قد يلزم أحيانًا ألا تُطبَّق قاعدة التحقق (validation) إلا في ظروف معينة، كالتحقق من عنوان الشحن فقط حين يُشحن الطلب دوليًا، أو تطبيق مجموعة قواعد مختلفة على كل متغيّر (variant) في حقل من نوع اتحاد (union).

ولأن قواعد التحقق تقع في دالة (function) الـ schema، فإنك تطبّقها شرطيًا بالدوال البنيوية نفسها التي تُركّب الـ schemas:

- استخدم [`applyWhen()`](guide/forms/signals/form-logic#conditional-logic-with-applywhen) لتفعيل مجموعة من القواعد بناءً على حالة النموذج التفاعلية (reactive form state)، بما في ذلك قيم الحقول الأخرى.
- استخدم [`applyWhenValue()`](guide/forms/signals/schemas#type-narrowing-with-applywhenvalue) لتطبيق القواعد بناءً على قيمة الحقل نفسه. وعندما يكون الشرط حارس نوع (type guard)، تأخذ القواعد نوع القيمة المضيَّقة، مما يجعلها الطريقة المُوصى بها للتحقق من الاتحادات المميَّزة (discriminated unions) وغيرها من الأنواع ذات المتغيّرات.

للاطلاع على أمثلة كاملة، تشمل الـ schemas القابلة لإعادة الاستخدام والاتحادات المميَّزة، راجع [دليل الـ schemas وقابلية تركيبها](guide/forms/signals/schemas).

## التحقق غير المتزامن {#async-validation}

يعالج التحقق غير المتزامن (async validation) عمليات التحقق التي تتطلب مصادر بيانات خارجية، مثل فحص توفّر اسم المستخدم على خادم (server) أو التحقق عبر الـ API.

### استخدام validateHttp() {#using-validatehttp}

تُجري الدالة `validateHttp()` تحققًا (validation) قائمًا على HTTP:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, required, validateHttp} from '@angular/forms/signals';

@Component({
  selector: 'app-username-form',
  imports: [FormField],
  template: `
    <form novalidate>
      <label>
        Username
        <input [formField]="usernameForm.username" />

        @if (usernameForm.username().pending()) {
          <span class="checking">Checking availability...</span>
        }
      </label>
    </form>
  `,
})
export class UsernameFormComponent {
  usernameModel = signal({username: ''});

  usernameForm = form(this.usernameModel, (schemaPath) => {
    required(schemaPath.username, {message: 'Username is required'});

    validateHttp(schemaPath.username, {
      request: ({value}) => `/api/check-username?username=${value()}`,
      onSuccess: (response: any) => {
        if (response.taken) {
          return {
            kind: 'usernameTaken',
            message: 'Username is already taken',
          };
        }
        return null;
      },
      onError: (error) => ({
        kind: 'networkError',
        message: 'Could not verify username availability',
      }),
    });
  });
}
```

قاعدة التحقق `validateHttp()`:

1. تستدعي عنوان URL أو الطلب (request) الذي تُرجعه الدالة `request`
2. تحوّل الاستجابة (response) الناجحة إلى خطأ تحقق أو إلى `null` باستخدام `onSuccess`
3. تعالج إخفاقات الطلب (أخطاء الشبكة وأخطاء HTTP) باستخدام `onError`
4. تضبط `pending()` على `true` أثناء تنفيذ الطلب
5. لا تعمل إلا بعد اجتياز جميع قواعد التحقق المتزامنة (synchronous)

### حالة التعليق {#pending-state}

أثناء تنفيذ التحقق غير المتزامن (asynchronous validation)، يُرجع الـ signal `pending()` الخاص بالحقل القيمة `true`. استخدم ذلك لإظهار مؤشرات التحميل:

```angular-html
@if (form.username().pending()) {
  <span class="spinner">Checking...</span>
}
```

يُرجع الـ signal `valid()` القيمة `false` ما دام التحقق معلّقًا، حتى لو لم توجد أخطاء بعد. أما الـ signal `invalid()` فلا يُرجع `true` إلا إذا وُجدت أخطاء.

## التكامل مع مكتبات التحقق من الـ schemas {#integration-with-schema-validation-libraries}

يتضمن Signal Forms دعمًا مدمجًا للمكتبات المتوافقة مع [Standard Schema](https://standardschema.dev/) مثل [Zod](https://zod.dev/) أو [Valibot](https://valibot.dev/). ويُقدَّم هذا التكامل عبر الدالة `validateStandardSchema`. ويتيح لك ذلك استخدام الـ schemas الموجودة مع الاحتفاظ بمزايا التحقق التفاعلي (reactive validation) في Signal Forms.

```ts
import {form, validateStandardSchema} from '@angular/forms/signals';
import {signal} from '@angular/core';
import * as z from 'zod';

// Define your schema
const userSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

// Use with Signal Forms
const userForm = form(signal({email: '', password: ''}), (schemaPath) => {
  validateStandardSchema(schemaPath, userSchema);
});
```

### الـ schemas الديناميكية {#dynamic-schemas}

بدلًا من schema ثابت (static)، يمكنك تمرير دالة (function) تُرجع الـ schema. وعندئذ يتحدّث التحقق (validation) تلقائيًا عند تغيّر الـ signals التي تقرؤها الدالة.

```angular-ts
import {Component, computed, signal} from '@angular/core';
import {form, FormField, validateStandardSchema} from '@angular/forms/signals';
import * as z from 'zod';

@Component({/* ... */})
export class DynamicSchema {
  model = signal({document: '', type: 'dni'});

  // Schema reacts automatically to type changes
  schema = computed(() =>
    z.object({
      document:
        this.model().type === 'dni'
          ? z.string().length(8, 'DNI must be 8 digits')
          : z.string().min(12, 'Passport must be at least 12 characters'),
    }),
  );

  f = form(this.model, (p) => validateStandardSchema(p, () => this.schema()));
}
```

## الخطوات التالية {#next-steps}

غطّى هذا الدليل إنشاء قواعد التحقق (validation) وتطبيقها. وتستكشف الأدلة ذات الصلة جوانب أخرى من Signal Forms:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقل" />
  <docs-pill href="guide/forms/signals/models" title="الـ form models" />
  <docs-pill href="guide/forms/signals/form-logic" title="إضافة منطق النموذج" />
  <docs-pill href="guide/forms/signals/schemas" title="الـ schemas وقابلية تركيبها" />
</docs-pill-row>
