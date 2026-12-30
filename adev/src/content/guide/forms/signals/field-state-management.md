# إدارة حالة الحقل

تتيح لك حالة الحقل (field state) في Signal Forms التفاعل مع أفعال المستخدم، إذ توفّر signals تفاعلية لحالة التحقق (validation) (مثل `valid` و`invalid` و`errors`)، ولتتبّع التفاعل (مثل `touched` و`dirty`)، وللإتاحة (مثل `disabled` و`hidden`).

## فهم حالة الحقل {#understanding-field-state}

عندما تنشئ نموذجًا بالدالة [`form()`](api/forms/signals/form)، فإنها تُرجع **شجرة الحقول** (field tree)، وهي بنية كائنية تطابق الـ form model لديك. ويمكنك الوصول إلى كل حقل في الشجرة بصيغة النقطة (مثل [`form.email`](api/forms/signals/FieldTree)).

### الوصول إلى حالة الحقل {#accessing-field-state}

عندما تستدعي أي حقل في شجرة الحقول بوصفه دالة (function) (مثل [`form.email()`](api/forms/signals/FieldState))، فإنه يُرجع كائن `FieldState` يحتوي على signals تفاعلية تتتبّع حالة (state) التحقق (validation) والتفاعل والإتاحة للحقل. فمثلًا، يخبرك الـ signal `invalid()` بما إذا كان في الحقل أخطاء تحقق:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, required, email} from '@angular/forms/signals';

@Component({
  selector: 'app-registration',
  imports: [FormField],
  template: `
    <input type="email" [formField]="registrationForm.email" />

    @if (registrationForm.email().invalid()) {
      <p class="error">Email has validation errors:</p>
      <ul>
        @for (error of registrationForm.email().errors(); track error) {
          <li>{{ error.message }}</li>
        }
      </ul>
    }
  `,
})
export class Registration {
  registrationModel = signal({
    email: '',
    password: '',
  });

  registrationForm = form(this.registrationModel, (schemaPath) => {
    required(schemaPath.email, {message: 'Email is required'});
    email(schemaPath.email, {message: 'Enter a valid email address'});
  });
}
```

في هذا المثال، يفحص الـ template قيمة `registrationForm.email().invalid()` ليقرر هل يعرض رسالة خطأ.

### الـ signals الخاصة بحالة الحقل {#field-state-signals}

الـ signal الأكثر استخدامًا هو `value()`، وهو `WritableSignal` يتيح الوصول إلى القيمة الحالية للحقل:

```ts
const emailValue = registrationForm.email().value();
console.log(emailValue); // Current email string
```

إلى جانب `value()`، تتضمّن حالة الحقل (field state) signals للتحقق (validation) وتتبّع التفاعل والتحكم في الإتاحة:

| الفئة | الـ signal | الوصف |
| --- | --- | --- |
| **[التحقق](#validation-state)** | `valid()` | الحقل يجتاز جميع قواعد التحقق وليس له validators معلّقة |
| | `invalid()` | في الحقل أخطاء تحقق |
| | `errors()` | مصفوفة من كائنات أخطاء التحقق |
| | `pending()` | التحقق غير المتزامن قيد التنفيذ |
| **[التفاعل](#interaction-state)** | `touched()` | ركّز المستخدم على الحقل ثم غادره (إذا كان تفاعليًا) |
| | `dirty()` | عدّل المستخدم الحقل (إذا كان تفاعليًا)، حتى لو طابقت القيمة الحالة الابتدائية |
| **[الإتاحة](#availability-state)** | `disabled()` | الحقل معطَّل ولا يؤثر في حالة النموذج الأب |
| | `hidden()` | يشير إلى أنه ينبغي إخفاء الحقل، ولا يؤثر في حالة النموذج الأب؛ ويُتحكَّم في ظهوره في الـ template باستخدام `@if` |
| | `readonly()` | الحقل للقراءة فقط ولا يؤثر في حالة النموذج الأب |

تمكّنك هذه الـ signals من بناء تجارب نماذج متجاوبة تتفاعل مع سلوك المستخدم. وتستعرض الأقسام التالية كل فئة بالتفصيل.

## حالة التحقق {#validation-state}

تخبرك الـ signals الخاصة بحالة التحقق (validation state) بما إذا كان الحقل صالحًا وبالأخطاء التي يحتوي عليها.

NOTE: يركّز هذا الدليل على **استخدام** حالة التحقق في الـ templates والمنطق (مثل قراءة `valid()` و`invalid()` و`errors()` لعرض الملاحظات للمستخدم). وللاطلاع على كيفية **تعريف** قواعد التحقق وإنشاء validators مخصصة، راجع [دليل التحقق](guide/forms/signals/validation).

### فحص الصلاحية {#checking-validity}

استخدم `valid()` و`invalid()` لفحص حالة التحقق (validation):

```angular-ts
@Component({
  template: `
    <input type="email" [formField]="loginForm.email" />

    @if (loginForm.email().invalid()) {
      <p class="error">Email is invalid</p>
    }
    @if (loginForm.email().valid()) {
      <p class="success">Email looks good</p>
    }
  `,
})
export class Login {
  loginModel = signal({email: '', password: ''});
  loginForm = form(this.loginModel);
}
```

| الـ signal | تُرجع `true` عندما |
| --- | --- |
| `valid()` | يجتاز الحقل جميع قواعد التحقق وليس له validators معلّقة |
| `invalid()` | يكون في الحقل أخطاء تحقق |

عند فحص الصلاحية في الشيفرة، استخدم `invalid()` بدلًا من `!valid()` إذا أردت التمييز بين «توجد أخطاء» و«التحقق معلّق». والسبب أن `valid()` و`invalid()` قد تكونان `false` في الوقت نفسه أثناء تعليق التحقق غير المتزامن: فالحقل ليس صالحًا بعد لأن التحقق لم يكتمل، وليس غير صالح أيضًا لأنه لم يُعثر على أي أخطاء بعد.

### قراءة أخطاء التحقق {#reading-validation-errors}

يمكنك الوصول إلى مصفوفة (array) أخطاء التحقق (validation) باستخدام `errors()`، أو إلى خطأ بعينه باستخدام `getError()`. ويحتوي كل كائن (object) خطأ على:

| الخاصية | الوصف |
| --- | --- |
| `kind` | قاعدة التحقق التي فشلت (مثل "required" أو "email") |
| `message` | رسالة خطأ اختيارية مقروءة للمستخدم |
| `fieldTree` | مرجع إلى `FieldTree` الذي حدث فيه الخطأ |

NOTE: الخاصية `message` اختيارية. يمكن للـ validators توفير رسائل خطأ مخصصة، لكن إذا لم تُحدَّد فقد تحتاج إلى ربط قيم `kind` للأخطاء برسائل من عندك.

إليك مثالًا على كيفية عرض الأخطاء في الـ template اعتمادًا على مصفوفة أخطاء التحقق:

```angular-ts
@Component({
  template: `
    <input type="email" [formField]="loginForm.email" />

    @if (loginForm.email().errors().length > 0) {
      <div class="errors">
        @for (error of loginForm.email().errors(); track error) {
          <p>{{ error.message }}</p>
        }
      </div>
    }
  `
})
```

يمرّ هذا الأسلوب على جميع أخطاء الحقل، ويعرض للمستخدم رسالة كل خطأ.

وإليك مثالًا على كيفية عرض خطأ في الـ template باستخدام `getError()`:

```angular-ts
@Component({
  template: `
    <input type="email" [formField]="loginForm.email" />

    @if (loginForm.email().getError('required'); as error) {
      <div class="errors">
        <p>{{ error.message }}</p>
      </div>
    }
  `
})
```

تقبل `getError()` أي سلسلة نصية (string) بوصفها `kind` للخطأ، وتتعرّف على أنواع أخطاء التحقق المدمجة (مثل "required" و"email" و"minLength").

### التحقق المعلّق {#pending-validation}

يشير الـ signal `pending()` إلى أن التحقق (validation) غير المتزامن قيد التنفيذ:

```angular-ts
@Component({
  template: `
    <input type="email" [formField]="signupForm.email" />

    @if (signupForm.email().pending()) {
      <p>Checking if email is available...</p>
    }

    @if (signupForm.email().invalid() && !signupForm.email().pending()) {
      <p>Email is already taken</p>
    }
  `
})
```

يمكّنك هذا الـ signal من عرض حالات التحميل (loading state) أثناء تنفيذ التحقق غير المتزامن.

## حالة التفاعل {#interaction-state}

تتتبّع حالة التفاعل (interaction state) ما إذا كان المستخدمون قد تفاعلوا مع الحقول، مما يتيح أنماطًا مثل «اعرض الأخطاء فقط بعد أن يلمس المستخدم الحقل».

### حالة اللمس {#touched-state}

يتتبّع الـ signal `touched()` ما إذا كان المستخدم قد ركّز على حقل ثم غادره، أو ما إذا كان الحقل قد وُسم بأنه ملموس برمجيًا. الحقول التفاعلية وحدها يمكن أن تصبح ملموسة؛ أما الحقول المخفية والمعطَّلة والمخصصة للقراءة فقط فلا تصبح ملموسة نتيجة تفاعلات المستخدم أو `markAsTouched()`.

عندما تحتاج إلى إجراء على مستوى قسم لإظهار أخطاء التحقق (validation) داخله، استدعِ `markAsTouched()` على حقل القسم. القيمة الافتراضية لـ `skipDescendants` هي `false`، ولذلك يسم الاستدعاء حقل القسم وكل حقل متفرع منه بأنه ملموس.

فمثلًا، يمكن لعملية إتمام الشراء أن تتحقق من قسم الشحن قبل السماح للمستخدم بالانتقال إلى الخطوة التالية:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, required} from '@angular/forms/signals';

@Component({
  selector: 'app-checkout-shipping',
  imports: [FormField],
  template: `
    <label>
      Name
      <input [formField]="checkoutForm.shipping.name" />
    </label>
    @if (checkoutForm.shipping.name().touched() && checkoutForm.shipping.name().invalid()) {
      <p>{{ checkoutForm.shipping.name().errors()[0].message }}</p>
    }

    <label>
      Address
      <input [formField]="checkoutForm.shipping.address" />
    </label>
    @if (checkoutForm.shipping.address().touched() && checkoutForm.shipping.address().invalid()) {
      <p>{{ checkoutForm.shipping.address().errors()[0].message }}</p>
    }

    <button type="button" (click)="continueToPayment()">Continue</button>

    @if (showPayment() && checkoutForm.shipping().valid()) {
      <p>Ready for payment.</p>
    }
  `,
})
export class CheckoutShipping {
  checkoutModel = signal({
    shipping: {
      name: '',
      address: '',
    },
  });

  showPayment = signal(false);

  checkoutForm = form(this.checkoutModel, (schemaPath) => {
    required(schemaPath.shipping.name, {message: 'Enter a name'});
    required(schemaPath.shipping.address, {message: 'Enter an address'});
  });

  continueToPayment() {
    this.checkoutForm.shipping().markAsTouched();

    if (this.checkoutForm.shipping().invalid()) {
      return;
    }

    this.showPayment.set(true);
  }
}
```

عندما تستدعي `continueToPayment()` الدالة `markAsTouched()` على `checkoutForm.shipping()`، فإنها تستخدم السلوك الافتراضي `skipDescendants: false`. يسم Angular كلًا من `shipping` و`shipping.name` و`shipping.address` بأنها ملموسة، فتظهر رسائل الخطأ الخاضعة للشرط `touched() && invalid()` في الحقول الأبناء (child) قبل إرسال النموذج كله.

NOTE: مرّر `{skipDescendants: true}` فقط عندما ينبغي أن يصبح الحقل الذي يُستدعى عليه ملموسًا دون تغيير حالة اللمس (touched state) للحقول المتفرعة منه.

### حالة التعديل {#dirty-state}

كثيرًا ما تحتاج النماذج إلى اكتشاف ما إذا كانت البيانات قد تغيرت فعلًا، مثلًا لتنبيه المستخدمين إلى وجود تغييرات غير محفوظة، أو لتفعيل زر الحفظ عند الحاجة فقط. يتتبّع الـ signal `dirty()` ما إذا كان المستخدم قد عدّل الحقل.

تصبح قيمة الـ signal `dirty()` هي `true` عندما يعدّل المستخدم قيمة حقل تفاعلي، وتبقى `true` حتى لو أُعيدت القيمة لتطابق القيمة الأولية:

```angular-ts
@Component({
  template: `
    <form novalidate>
      <input [formField]="profileForm.name" />
      <input [formField]="profileForm.bio" />

      @if (profileForm().dirty()) {
        <p class="warning">You have unsaved changes</p>
      }
    </form>
  `,
})
export class Profile {
  profileModel = signal({name: 'Alice', bio: 'Developer'});
  profileForm = form(this.profileModel);
}
```

استخدم `dirty()` لتنبيهات «التغييرات غير المحفوظة»، أو لتفعيل أزرار الحفظ عند تغيّر البيانات فقط.

### اللمس مقابل التعديل {#touched-vs-dirty}

تتتبّع هذه الـ signals نوعين مختلفين من حالة التفاعل (interaction state):

| الـ signal | متى تصبح true |
| --- | --- |
| `touched()` | ركّز المستخدم على حقل تفاعلي ثم غادره، أو وُسم الحقل بأنه ملموس برمجيًا |
| `dirty()` | عدّل المستخدم حقلًا تفاعليًا (حتى لو لم يغادره قط، وحتى لو طابقت القيمة الحالية القيمة الأولية) |

يمكن أن يكون الحقل في تركيبات مختلفة:

| الحالة | السيناريو |
| --- | --- |
| ملموس لكن غير معدَّل | ركّز المستخدم على الحقل ثم غادره دون إجراء أي تغيير |
| ملموس ومعدَّل معًا | ركّز المستخدم على الحقل، وغيّر القيمة، ثم غادره |

NOTE: الحقول المخفية والمعطَّلة والمخصصة للقراءة فقط غير تفاعلية، فلا تصبح ملموسة أو معدَّلة نتيجة تفاعلات المستخدم.

## حالة الإتاحة {#availability-state}

تتحكم الـ signals الخاصة بحالة الإتاحة (availability state) فيما إذا كانت الحقول تفاعلية أو قابلة للتعديل أو مرئية. والحقول المعطَّلة والمخفية والمخصصة للقراءة فقط غير تفاعلية، فلا تؤثر في كون نموذجها الأب (parent) صالحًا أو ملموسًا أو معدَّلًا.

### الحقول المعطَّلة {#disabled-fields}

يشير الـ signal `disabled()` إلى ما إذا كان الحقل يقبل إدخال المستخدم. تظهر الحقول المعطَّلة في واجهة المستخدم، لكن المستخدمين لا يستطيعون التفاعل معها.

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, disabled} from '@angular/forms/signals';

@Component({
  selector: 'app-order',
  imports: [FormField],
  // TIP: The `[formField]` directive automatically binds the `disabled` attribute based
  // on the field's `disabled()` state, so you don't need to manually add `[disabled]="field().disabled()"`
  template: `
    <input [formField]="orderForm.couponCode" />

    @if (orderForm.couponCode().disabled()) {
      <p class="info">Coupon code is only available for orders over $50</p>
    }
  `,
})
export class Order {
  orderModel = signal({
    total: 25,
    couponCode: '',
  });

  orderForm = form(this.orderModel, (schemaPath) => {
    disabled(schemaPath.couponCode, {when: ({valueOf}) => valueOf(schemaPath.total) < 50});
  });
}
```

في هذا المثال، نستخدم `valueOf(schemaPath.total)` لفحص قيمة الحقل `total` وتحديد ما إذا كان ينبغي تعطيل `couponCode`.

NOTE: معامل (parameter) الـ callback الخاص بالـ schema (`schemaPath` في هذه الأمثلة) كائن (object) من النوع `SchemaPathTree` يوفّر مسارات إلى جميع الحقول في نموذجك. ويمكنك تسمية هذا المعامل بأي اسم تريده.

عند تعريف قواعد مثل `disabled()` أو `hidden()` أو `readonly()`، تتلقى دالة `when` كائن `FieldContext` يُفكَّك (destructure) عادةً (مثل `({valueOf})`). ومن الدوال الشائعة الاستخدام في قواعد التحقق:

- `valueOf(schemaPath.otherField)` - تقرأ قيمة حقل آخر في النموذج
- `value()` - signal يحتوي على قيمة الحقل الذي تُطبَّق عليه القاعدة

لا تسهم الحقول المعطَّلة في حالة التحقق (validation state) للنموذج الأب (parent). فحتى لو كان الحقل المعطَّل سيُعدّ غير صالح، يظل بإمكان النموذج الأب أن يكون صالحًا. تؤثر الحالة `disabled()` في التفاعل والتحقق، لكنها لا تغيّر قيمة الحقل.

### الحقول المخفية {#hidden-fields}

يشير الـ signal `hidden()` إلى ما إذا كان الحقل مخفيًا بحسب شرط. استخدم `hidden()` مع `@if` لإظهار الحقول أو إخفائها وفق شروط:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, hidden} from '@angular/forms/signals';

@Component({
  selector: 'app-profile',
  imports: [FormField],
  template: `
    <label>
      <input type="checkbox" [formField]="profileForm.isPublic" />
      Make profile public
    </label>

    @if (!profileForm.publicUrl().hidden()) {
      <label>
        Public URL
        <input [formField]="profileForm.publicUrl" />
      </label>
    }
  `,
})
export class Profile {
  profileModel = signal({
    isPublic: false,
    publicUrl: '',
  });

  profileForm = form(this.profileModel, (schemaPath) => {
    hidden(schemaPath.publicUrl, {when: ({valueOf}) => !valueOf(schemaPath.isPublic)});
  });
}
```

لا تشارك الحقول المخفية في التحقق (validation). فإذا كان هناك حقل مطلوب مخفي، فلن يمنع إرسال النموذج. تؤثر الحالة `hidden()` في الإتاحة والتحقق، لكنها لا تغيّر قيمة الحقل.

### حقول القراءة فقط {#readonly-fields}

يشير الـ signal `readonly()` إلى ما إذا كان الحقل للقراءة فقط. تعرض هذه الحقول قيمتها، لكن المستخدمين لا يستطيعون تعديلها:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, readonly} from '@angular/forms/signals';

@Component({
  selector: 'app-account',
  imports: [FormField],
  template: `
    <label>
      Username (cannot be changed)
      <input [formField]="accountForm.username" />
    </label>

    <label>
      Email
      <input [formField]="accountForm.email" />
    </label>
  `,
})
export class Account {
  accountModel = signal({
    username: 'johndoe',
    email: 'john@example.com',
  });

  accountForm = form(this.accountModel, (schemaPath) => {
    readonly(schemaPath.username);
  });
}
```

NOTE: يربط الـ directive `[formField]` تلقائيًا السمة `readonly` بناءً على حالة `readonly()` للحقل، فلا تحتاج إلى إضافة `[readonly]="field().readonly()"` يدويًا.

ومثل الحقول المعطَّلة والمخفية، فإن حقول القراءة فقط غير تفاعلية ولا تؤثر في حالة (state) النموذج الأب (parent). تؤثر الحالة `readonly()` في قابلية التعديل والتحقق (validation)، لكنها لا تغيّر قيمة الحقل.

### متى تستخدم كلًا منها {#when-to-use-each}

| الحالة | استخدمها عندما | يراه المستخدم | يتفاعل معه المستخدم | يسهم في التحقق |
| --- | --- | --- | --- | --- |
| `disabled()` | يكون الحقل غير متاح مؤقتًا (مثلًا بناءً على قيم حقول أخرى) | نعم | لا | لا |
| `hidden()` | يكون الحقل غير ذي صلة بالسياق الحالي | لا (مع @if) | لا | لا |
| `readonly()` | ينبغي أن تكون القيمة مرئية لكن غير قابلة للتعديل | نعم | لا | لا |

## الحالة على مستوى النموذج {#form-level-state}

النموذج الجذر هو أيضًا حقل في شجرة الحقول. فعندما تستدعيه بوصفه دالة (function)، يُرجع هو أيضًا كائن `FieldState` يجمّع حالة (state) جميع الحقول الأبناء (child).

### الوصول إلى حالة النموذج {#accessing-form-state}

```angular-ts
import {Component, signal} from '@angular/core';
import {FormField, FormRoot, form, required} from '@angular/forms/signals';

@Component({
  imports: [FormRoot, FormField],
  template: `
    <form [formRoot]="loginForm">
      <input [formField]="loginForm.email" />
      <input [formField]="loginForm.password" />

      <button type="submit" [disabled]="!loginForm().valid()">Sign In</button>
    </form>
  `,
})
export class Login {
  loginModel = signal({email: '', password: ''});
  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email);
    required(schemaPath.password);
  });
}
```

في هذا المثال، لا يكون النموذج صالحًا إلا عندما تكون جميع الحقول الأبناء (child) صالحة. ويتيح لك ذلك تفعيل أزرار الإرسال أو تعطيلها بناءً على صلاحية النموذج ككل.

### الـ signals على مستوى النموذج {#form-level-signals}

بما أن النموذج الجذر حقل، فلديه الـ signals نفسها (مثل `valid()` و`invalid()` و`touched()` و`dirty()` وغيرها).

| الـ signal | السلوك على مستوى النموذج |
| --- | --- |
| `valid()` | جميع الحقول التفاعلية صالحة ولا توجد validators معلّقة |
| `invalid()` | في حقل تفاعلي واحد على الأقل أخطاء تحقق |
| `pending()` | في حقل تفاعلي واحد على الأقل تحقق غير متزامن معلّق |
| `touched()` | النموذج، أو حقل تفاعلي واحد على الأقل متفرع منه، ملموس |
| `dirty()` | عدّل المستخدم حقلًا تفاعليًا واحدًا على الأقل |

### متى تستخدم مستوى النموذج ومتى مستوى الحقل {#when-to-use-form-level-vs-field-level}

**استخدم الحالة (state) على مستوى النموذج من أجل:**

- تفعيل زر الإرسال أو تعطيله
- حالة زر "Save"
- فحص صلاحية النموذج ككل
- التنبيه إلى التغييرات غير المحفوظة

**استخدم الحالة على مستوى الحقل من أجل:**

- رسائل الخطأ الخاصة بكل حقل
- التنسيق الخاص بحقل معين
- ملاحظات التحقق (validation) لكل حقل
- الإتاحة المشروطة للحقول

## انتشار الحالة {#state-propagation}

تنتشر حالة الحقل (field state) من الحقول الأبناء (child) صعودًا عبر مجموعات الحقول الآباء (parent) وصولًا إلى النموذج الجذر.

### كيف تؤثر حالة الأبناء في النماذج الآباء {#how-child-state-affects-parent-forms}

عندما يصبح حقل ابن (child) غير صالح، تصبح مجموعة الحقول الأب (parent) غير صالحة، وكذلك النموذج الجذر. وعندما يصبح ابن ملموسًا أو معدَّلًا، ينعكس هذا التغيير على مجموعة الحقول الأب وعلى النموذج الجذر. ويتيح لك هذا التجميع فحص الصلاحية على أي مستوى، سواء حقلًا أو النموذج بأكمله.

```ts
const userModel = signal({
  profile: {
    firstName: '',
    lastName: '',
  },
  address: {
    street: '',
    city: '',
  },
});

const userForm = form(userModel);

// If firstName is invalid, profile is invalid
userForm.profile.firstName().invalid() === true;
// → userForm.profile().invalid() === true
// → userForm().invalid() === true
```

### الحقول المخفية والمعطَّلة وحقول القراءة فقط {#hidden-disabled-and-readonly-fields}

الحقول المخفية والمعطَّلة وحقول القراءة فقط غير تفاعلية ولا تؤثر في حالة (state) النموذج الأب (parent):

```ts
const orderModel = signal({
  customerName: '',
  requiresShipping: false,
  shippingAddress: '',
});

const orderForm = form(orderModel, (schemaPath) => {
  hidden(schemaPath.shippingAddress, {when: ({valueOf}) => !valueOf(schemaPath.requiresShipping)});
});
```

في هذا المثال، عندما يكون `shippingAddress` مخفيًا، فإنه لا يؤثر في صلاحية النموذج. ونتيجةً لذلك، يمكن أن يكون النموذج صالحًا حتى لو كان `shippingAddress` فارغًا ومطلوبًا.

يمنع هذا السلوك الحقول المخفية أو المعطَّلة أو المخصصة للقراءة فقط من حجب إرسال النموذج أو التأثير في حالة التحقق (validation) واللمس والتعديل.

## استخدام الحالة في الـ templates {#using-state-in-templates}

تندمج الـ signals الخاصة بحالة الحقل (field state) بسلاسة مع الـ templates في Angular، مما يتيح تجارب نماذج تفاعلية دون معالجة يدوية للأحداث (event).

### العرض المشروط للأخطاء {#conditional-error-display}

اعرض الأخطاء فقط بعد أن يتفاعل المستخدم مع الحقل:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, email} from '@angular/forms/signals';

@Component({
  selector: 'app-signup',
  imports: [FormField],
  template: `
    <label>
      Email
      <input type="email" [formField]="signupForm.email" />
    </label>

    @if (signupForm.email().touched() && signupForm.email().invalid()) {
      <p class="error">{{ signupForm.email().errors()[0].message }}</p>
    }
  `,
})
export class Signup {
  signupModel = signal({email: '', password: ''});

  signupForm = form(this.signupModel, (schemaPath) => {
    email(schemaPath.email, {message: 'Enter a valid email'});
  });
}
```

يمنع هذا النمط عرض الأخطاء قبل أن تتاح للمستخدمين فرصة التفاعل مع الحقل. فلا تظهر الأخطاء إلا بعد أن يركّز المستخدم على الحقل ثم يغادره.

### الإتاحة المشروطة للحقول {#conditional-field-availability}

استخدم الـ signal `hidden()` مع `@if` لإظهار الحقول أو إخفائها بحسب شرط:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, hidden} from '@angular/forms/signals';

@Component({
  selector: 'app-order',
  imports: [FormField],
  template: `
    <label>
      <input type="checkbox" [formField]="orderForm.requiresShipping" />
      Requires shipping
    </label>

    @if (!orderForm.shippingAddress().hidden()) {
      <label>
        Shipping Address
        <input [formField]="orderForm.shippingAddress" />
      </label>
    }
  `,
})
export class Order {
  orderModel = signal({
    requiresShipping: false,
    shippingAddress: '',
  });

  orderForm = form(this.orderModel, (schemaPath) => {
    hidden(schemaPath.shippingAddress, {
      when: ({valueOf}) => !valueOf(schemaPath.requiresShipping),
    });
  });
}
```

لا تشارك الحقول المخفية في التحقق (validation)، مما يسمح بإرسال النموذج حتى لو كان الحقل المخفي سيُعدّ غير صالح لولا إخفاؤه.

### تتبّع القيم لحقول المصفوفات {#tracking-values-for-array-fields}

في الـ signal forms، ينبغي أن تتتبّع كتلة `@for` التي تمرّ على مجموعة من الحقول العناصرَ بحسب هوية الحقل.

```angular-ts
@Component({
  imports: [FormField],
  template: `
    @for (field of form.emails; track field) {
      <input [formField]="field" />
    }
  `,
})
export class App {
  formModel = signal({emails: ['john.doe@mail.com', 'max.musterman@mail.com']});
  form = form(this.formModel);
}
```

يتتبّع نظام النماذج بالفعل قيم نموذج البيانات داخل المصفوفة (array)، ويحافظ تلقائيًا على هوية ثابتة للحقول التي ينشئها.

عندما يتغير عنصر، فقد يمثل كيانًا منطقيًا جديدًا حتى لو بدت بعض خصائصه (property) كما هي. ويضمن التتبّع بحسب الهوية أن يعامله إطار العمل (framework) بوصفه عنصرًا مستقلًا بدلًا من إعادة استخدام عناصر (element) واجهة موجودة. وهذا يمنع مشاركة العناصر ذات الحالة، مثل عناصر الإدخال في النماذج، بشكل خاطئ، ويُبقي الـ bindings متوافقة مع الجزء الصحيح من نموذج البيانات.

## استخدام حالة الحقل في منطق الـ component {#using-field-state-in-component-logic}

تعمل الـ signals الخاصة بحالة الحقل (field state) مع العناصر التفاعلية الأساسية في Angular، مثل `computed()` و`effect()`، لبناء منطق متقدم للنماذج.

### التحقق قبل الإرسال {#validation-checks-before-submission}

افحص صلاحية النموذج في دوال الـ component:

```ts
export class Registration {
  registrationModel = signal({
    username: '',
    email: '',
    password: '',
  });

  registrationForm = form(this.registrationModel);

  async onSubmit() {
    // Wait for any pending async validation
    if (this.registrationForm().pending()) {
      console.log('Waiting for validation...');
      return;
    }

    // Guard against invalid submissions
    if (this.registrationForm().invalid()) {
      console.error('Form is invalid');
      return;
    }

    const data = this.registrationModel();
    await this.api.register(data);
  }
}
```

يضمن ذلك ألا تصل إلى الـ API لديك إلا البيانات الصالحة التي اكتمل التحقق (validation) منها.

### الحالة المشتقة باستخدام computed {#derived-state-with-computed}

أنشئ computed signals بناءً على حالة الحقل (field state)، لتتحدّث تلقائيًا عند تغيّر حالة الحقل التي تعتمد عليها:

```ts
export class Password {
  passwordModel = signal({password: '', confirmPassword: ''});
  passwordForm = form(this.passwordModel);

  // Compute password strength indicator
  passwordStrength = computed(() => {
    const password = this.passwordForm.password().value();
    if (password.length < 8) return 'weak';
    if (password.length < 12) return 'medium';
    return 'strong';
  });

  // Check if all required fields are filled
  allFieldsFilled = computed(() => {
    return (
      this.passwordForm.password().value().length > 0 &&
      this.passwordForm.confirmPassword().value().length > 0
    );
  });
}
```

### تغيير الحالة برمجيًا {#programmatic-state-changes}

مع أن حالة الحقل (field state) تتحدّث عادةً عبر تفاعلات المستخدم (الكتابة، والتركيز، والمغادرة)، فإنك تحتاج أحيانًا إلى التحكم فيها برمجيًا. ومن السيناريوهات الشائعة إرسال النماذج وإعادة تعيينها.

#### إرسال النموذج {#form-submission}

يوفّر Signal Forms الـ directive `FormRoot` الذي يبسّط إرسال النموذج. فهو يمنع تلقائيًا سلوك المتصفح الافتراضي عند إرسال النموذج، ويضبط السمة `novalidate` على العنصر `<form>`.

```angular-ts
import {FormField, FormRoot, form, required, email} from '@angular/forms/signals';
import {Component, signal} from '@angular/core';

@Component({
  imports: [FormRoot, FormField],
  template: `
    <form [formRoot]="registrationForm">
      <input [formField]="registrationForm.username" />
      <input type="email" [formField]="registrationForm.email" />
      <input type="password" [formField]="registrationForm.password" />

      <button type="submit">Register</button>
    </form>
  `,
})
export class Registration {
  registrationModel = signal({username: '', email: '', password: ''});

  registrationForm = form(
    this.registrationModel,
    (schemaPath) => {
      required(schemaPath.username);
      email(schemaPath.email);
      required(schemaPath.password);
    },
    {
      submission: {
        action: async () => this.submitToServer(),
      },
    },
  );

  private submitToServer() {
    // Send data to server
  }
}
```

عندما تستخدم `FormRoot` مع نموذج له خيار `submission`، فإن إرسال النموذج يستدعي تلقائيًا الدالة `submit()`، التي تسم جميع الحقول بأنها ملموسة (فتظهر أخطاء التحقق)، وتنفّذ الـ callback `action` الذي حددته إذا كان النموذج صالحًا.

يمكنك أيضًا إرسال النموذج يدويًا، دون استخدام الـ directive، باستدعاء `submit(this.registrationForm)`. وعند استدعاء الدالة `submit` صراحةً بهذه الطريقة، يمكنك تمرير `FormSubmitOptions` لتجاوز منطق `submission` الافتراضي للنموذج: `submit(this.registrationForm, {action: () => /* ... */ })`.

#### إعادة تعيين النماذج بعد الإرسال {#resetting-forms-after-submission}

بعد إرسال النموذج بنجاح، قد ترغب في إعادته إلى حالته الابتدائية (initial state)، مع مسح سجلّ تفاعل المستخدم وقيم الحقول معًا. تمسح الدالة `reset()` علامتي اللمس والتعديل. ويمكنك أيضًا تمرير قيمة اختيارية إلى `reset()` لتحديث نموذج البيانات:

```ts
export class Contact {
  private readonly INITIAL_MODEL = {name: '', email: '', message: ''};
  contactModel = signal({...this.INITIAL_MODEL});
  contactForm = form(this.contactModel, {
    submission: {
      action: async (f) => {
        await this.api.sendMessage(this.contactModel());
        // Clear interaction state (touched, dirty) and reset to initial values
        f().reset({...this.INITIAL_MODEL});
      },
    },
  });
}
```

يضمن ذلك أن يكون النموذج جاهزًا لإدخال جديد دون عرض رسائل خطأ قديمة أو مؤشرات على حالة التعديل (dirty state).

## التنسيق بناءً على حالة التحقق {#styling-based-on-validation-state}

يمكنك تطبيق أنماط مخصصة على نموذجك بربط أصناف CSS (CSS class) بناءً على حالة التحقق (validation state):

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, email} from '@angular/forms/signals';

@Component({
  imports: [FormField],
  template: `
    <input
      type="email"
      [formField]="form.email"
      [class.is-invalid]="form.email().touched() && form.email().invalid()"
      [class.is-valid]="form.email().touched() && form.email().valid()"
    />
  `,
  styles: `
    input.is-invalid {
      border: 2px solid red;
      background-color: white;
    }

    input.is-valid {
      border: 2px solid green;
    }
  `,
})
export class StyleExample {
  model = signal({email: ''});

  form = form(this.model, (schemaPath) => {
    email(schemaPath.email);
  });
}
```

يضمن فحص `touched()` مع حالة التحقق ألا تظهر الأنماط إلا بعد أن يتفاعل المستخدم مع الحقل.

## نقل التركيز إلى الـ form control المرتبط بحقل النموذج {#focus-a-form-control-bound-to-a-form-field}

يوفّر Angular Signal Forms الدالة `focusBoundControl()` على حالة الحقل (field state)، وهي تتيح لك نقل [التركيز](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus) برمجيًا إلى الـ form control المرتبط بحقل معين في النموذج.

من حالات الاستخدام الشائعة تحسين إمكانية الوصول (accessibility) عند إرسال النموذج: فعندما يكون النموذج غير صالح، اعرض رسائل الخطأ وانقل التركيز تلقائيًا إلى أول حقل غير صالح، لإرشاد المستخدم إلى تصحيحه.

### الاستخدام الأساسي {#basic-usage}

بافتراض وجود نموذج التسجيل التالي:

```ts
@Component({/* ... */})
export class Registration {
  registrationModel = signal({username: '', email: '', password: ''});
  registrationForm = form(this.registrationModel, (schemaPath) => {
    required(schemaPath.username);
    email(schemaPath.email);
    required(schemaPath.password);
  });
}
```

لنقل التركيز إلى الـ control المرتبط بالحقل `email`:

```ts
registrationForm.email().focusBoundControl();
```

### منع التمرير {#preventing-scroll}

إذا كان الـ control المستهدف خارج نافذة العرض (viewport) وأردت نقل التركيز إليه دون التسبب في تمرير الصفحة، فيمكنك ضبط الخيار [preventScroll](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#preventscroll) على `true` عند استدعاء الدالة `focusBoundControl()`.

```ts
registrationForm.email().focusBoundControl({preventScroll: true});
```

### التركيز على أول حقل غير صالح عند الإرسال {#focusing-the-first-invalid-field-on-submission}

استخدم `errorSummary()` لتحديد أول حقل غير صالح ونقل التركيز إليه عندما يرسل المستخدم النموذج وفيه أخطاء:

```ts
onSubmit() {
  const firstError = this.registrationForm().errorSummary()[0];
  if (firstError?.fieldTree) {
    firstError.fieldTree().focusBoundControl();
  } else {
    // proceed with submission
  }
}
```

### الـ controls المخصصة {#custom-controls}

افتراضيًا، يؤدي استدعاء `focusBoundControl()` على control مخصص إلى نقل التركيز إلى الـ host element الخاص بالـ control، وهو عادةً لا يستطيع استقبال التركيز. وقد يحتوي الـ control المخصص على عدة عناصر إدخال أصلية. فمثلًا، قد يحتوي منتقي التاريخ على حقول منفصلة لليوم والشهر والسنة. ولذلك لا يستطيع Angular تحديد العنصر (element) الذي ينبغي أن يستقبل التركيز، أو الإجراء الذي ينبغي تنفيذه.

لدعم التركيز البرمجي في control مخصص، نفّذ دالة `focus()`. فعندما تُستدعى `focusBoundControl()` على حالة الحقل (field state) المرتبطة بـ control مخصص، يستدعي Angular دالة `focus()` الخاصة بالـ control إن وُجدت.

لنفترض وجود عنصر إدخال مخصص لكلمة المرور:

```html
<div class="password-block">
  <input type="password" #passwordCtrl [value]="value()" (input)="value.set(passwordCtrl.value)" />
</div>
```

```ts
@Component({/* ... */})
export class PasswordInput implements FormValueControl<string> {
  readonly value = model<string>('');
  readonly passwordCtrl = viewChild.required<ElementRef<HTMLInputElement>>('passwordCtrl');

  // Called automatically when focusBoundControl() is invoked
  // on the field state associated with this custom control
  focus(): void {
    this.passwordCtrl().nativeElement.focus();
  }
}
```

## الخطوات التالية {#next-steps}

غطّى هذا الدليل التعامل مع حالة التحقق (validation) والإتاحة، وتتبّع التفاعل، وانتشار حالة الحقل (field state). وتستكشف الأدلة ذات الصلة جوانب أخرى من Signal Forms:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/models" title="الـ form models" />
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/custom-controls" title="الـ controls المخصصة" />
  <!-- <docs-pill href="guide/forms/signals/arrays" title="Working with Arrays" /> -->
</docs-pill-row>
