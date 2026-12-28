# ترحيل النماذج الحالية إلى نماذج الإشارات

يقدّم هذا الدليل استراتيجيات لترحيل قواعد الشيفرة الحالية إلى نماذج الإشارات (Signal Forms)، مع التركيز على قابلية التشغيل البيني مع
النماذج التفاعلية (Reactive Forms) الحالية.

## الترحيل من الأعلى إلى الأسفل باستخدام `compatForm` {#top-down-migration-using-compatform}

قد ترغب أحيانًا في استخدام نسخ (instance) تفاعلية موجودة من `FormControl` داخل نموذج إشارات. ويفيد هذا في
عناصر التحكم التي تتضمن:

- منطقًا غير متزامن معقدًا.
- معاملات RxJS (operators) معقدة لم تُنقل بعد.
- تكاملًا مع مكتبات خارجية موجودة.

### دمج `FormControl` في نموذج إشارات {#integrating-a-formcontrol-into-a-signal-form}

لنفترض وجود `passwordControl` يستخدم مدقِّقًا متخصصًا هو `enterprisePasswordValidator`. بدلًا من إعادة كتابة
المدقِّق، يمكنك وصل عنصر التحكم بحالة إشاراتك.

يمكننا فعل ذلك باستخدام `compatForm`:

```typescript
import {signal} from '@angular/core';
import {FormControl, Validators} from '@angular/forms';
import {compatForm} from '@angular/forms/signals/compat';

// 1. Existing control with a specialized validator
const passwordControl = new FormControl('', {
  validators: [Validators.required, enterprisePasswordValidator()],
  nonNullable: true,
});

// 2. Wrap it inside your form state signal
const user = signal({
  email: '',
  password: passwordControl, // Nest the existing control directly
});

// 3. Create the form
const f = compatForm(user);

// Access values via the signal tree
console.log(f.email().value()); // Current email value
console.log(f.password().value()); // Current value of passwordControl

// Reactive state is proxied automatically
const isPasswordValid = f.password().valid();
const passwordErrors = f.password().errors(); // Returns CompatValidationError if the existing validator fails
```

في القالب، استخدم الصياغة التفاعلية المعتادة بربط عنصر التحكم الأساسي:

```angular-html
<form novalidate>
  <div>
    <label>
      Email:
      <input [formField]="f.email" />
    </label>
  </div>

  <div>
    <label>
      Password:
      <input [formField]="f.password" type="password" />
    </label>

    @if (f.password().touched() && f.password().invalid()) {
      <div class="error-list">
        @for (error of f.password().errors(); track error) {
          <p>{{ errorMessage(error) }}</p>
        }
      </div>
    }
  </div>
</form>
```

الأخطاء الصادرة عن المدقِّقات الموجودة هي من النوع `CompatValidationError`. وهي لا تضبط `message`؛ بل يتاح كائن الخطأ الذي أرجعه المدقِّق في `context` بدلًا من ذلك:

```typescript
import {ValidationError} from '@angular/forms/signals';
import {CompatValidationError} from '@angular/forms/signals/compat';

errorMessage(error: ValidationError) {
  if (error instanceof CompatValidationError) {
    return (error.context as {message?: string} | null)?.message ?? error.kind;
  }
  return error.message ?? error.kind;
}
```

<docs-code-multifile preview path="adev/src/content/examples/signal-forms/src/compat-form-control-integration/app/app.ts">
  <docs-code header="app.ts" path="adev/src/content/examples/signal-forms/src/compat-form-control-integration/app/app.ts"/>
  <docs-code header="app.html" path="adev/src/content/examples/signal-forms/src/compat-form-control-integration/app/app.html"/>
</docs-code-multifile>

### دمج `FormGroup` في نموذج إشارات {#integrating-a-formgroup-into-a-signal-form}

يمكنك أيضًا تغليف `FormGroup` كاملة. ويشيع هذا عندما يكون قسم فرعي قابل لإعادة الاستخدام في نموذج، مثل
**كتلة العنوان**، ما زال يُدار بواسطة النماذج التفاعلية الموجودة.

```typescript
import {signal} from '@angular/core';
import {FormGroup, FormControl, Validators} from '@angular/forms';
import {compatForm} from '@angular/forms/signals/compat';
import {required} from '@angular/forms/signals';

// 1. An existing address group with its own validation logic
const addressGroup = new FormGroup({
  street: new FormControl('123 Angular Way', Validators.required),
  city: new FormControl('Mountain View', Validators.required),
  zip: new FormControl('94043', Validators.required),
});

// 2. Include it in the state like it's a value
const checkoutModel = signal({
  customerName: 'Pirojok the Cat',
  shippingAddress: addressGroup,
});

const f = compatForm(checkoutModel, (p) => {
  required(p.customerName);
});
```

يعمل الحقل `shippingAddress` بوصفه فرعًا في شجرة نموذج الإشارات. ويمكنك ربط عناصر التحكم المتداخلة هذه في
قالبك بالوصول إلى عناصر التحكم الأساسية الموجودة عبر `.control()`:

```angular-html
<form novalidate>
  <h3>Shipping Details</h3>

  <div>
    <label>
      Customer Name:
      <input [formField]="f.customerName" />
    </label>

    @if (f.customerName().touched() && f.customerName().invalid()) {
      <div class="error-list">
        <p>Customer name is required.</p>
      </div>
    }
  </div>

  <fieldset>
    <legend>Address</legend>

    @let street = f.shippingAddress().control().controls.street;
    <div>
      <label>
        Street:
        <input [formControl]="street" />
      </label>
      @if (street.touched && street.invalid) {
        <div class="error-list">
          <p>Street is required</p>
        </div>
      }
    </div>

    @let city = f.shippingAddress().control().controls.city;
    <div>
      <label>
        City:
        <input [formControl]="city" />
      </label>
      @if (city.touched && city.invalid) {
        <div class="error-list">
          <p>City is required</p>
        </div>
      }
    </div>

    @let zip = f.shippingAddress().control().controls.zip;
    <div>
      <label>
        Zip Code:
        <input [formControl]="zip" />
      </label>
      @if (zip.touched && zip.invalid) {
        <div class="error-list">
          <p>Zip Code is required</p>
        </div>
      }
    </div>
  </fieldset>
</form>
```

<docs-code-multifile preview path="adev/src/content/examples/signal-forms/src/compat-form-group-integration/app/app.ts">
  <docs-code header="app.ts" path="adev/src/content/examples/signal-forms/src/compat-form-group-integration/app/app.ts"/>
  <docs-code header="app.html" path="adev/src/content/examples/signal-forms/src/compat-form-group-integration/app/app.html"/>
</docs-code-multifile>

### الوصول إلى القيم {#accessing-values}

مع أن `compatForm` يعمل وسيطًا للوصول إلى القيمة على مستوى `FormControl`، فإن القيمة الكاملة للنموذج تحتفظ بعنصر التحكم:

```typescript
const passwordControl = new FormControl('password' /** ... */);

const user = signal({
  email: '',
  password: passwordControl, // Nest the existing control directly
});

const form = compatForm(user);
form.password().value(); // 'password'
form().value(); // { email: '', password: FormControl}
```

إذا احتجت إلى قيمة النموذج كاملةً مع فك تغليف عناصر التحكم، فاستخدم `extractValue` من `@angular/forms/signals/compat`:

```typescript
import {extractValue} from '@angular/forms/signals/compat';

const formValue = computed(() => extractValue(form)); // {email: '', password: 'password'}
```

## الترحيل من الأسفل إلى الأعلى {#bottom-up-migration}

### دمج نموذج إشارات في `FormGroup` {#integrating-a-signal-form-into-a-formgroup}

يمكنك استخدام `SignalFormControl` لإتاحة نموذج قائم على الإشارات على هيئة `FormControl` قياسي. ويفيد هذا عندما تريد
ترحيل العقد الطرفية لنموذج إلى الإشارات مع الإبقاء على بنية `FormGroup` الأب.

```typescript
import {Component, signal} from '@angular/core';
import {ReactiveFormsModule, FormGroup} from '@angular/forms';
import {SignalFormControl} from '@angular/forms/signals/compat';
import {required} from '@angular/forms/signals';

@Component({
  // ...
  imports: [ReactiveFormsModule],
})
export class UserProfile {
  // 1. Create a SignalFormControl, use signal form rules.
  emailControl = new SignalFormControl('', (p) => {
    required(p, {message: 'Email is required'});
  });

  // 2. Use it in an existing FormGroup
  form = new FormGroup({
    email: this.emailControl,
  });
}
```

يزامن `SignalFormControl` القيم في الاتجاهين بين نظام **نماذج الإشارات** ونظام **النماذج التفاعلية**:

- **من الإشارة إلى التفاعلي**: تحديث القيمة عبر نماذج الإشارات يحدّث عنصر تحكم النموذج التفاعلي فورًا.

```typescript
// Signal Forms update
this.emailControl.fieldTree().value.set('new@example.com');

// Reactive Forms reflects the change
console.log(this.form.value); // {email: 'new@example.com'}
```

- **من التفاعلي إلى الإشارة**: تحديث القيمة عبر `FormGroup` الأب يحدّث حالة نماذج الإشارات.

```typescript
// Reactive Forms update
this.form.patchValue({email: 'other@example.com'});

// Signal Forms reflects the change
console.log(this.emailControl.fieldTree().value()); // 'other@example.com'
```

### ربط `SignalFormControl` {#binding-signalformcontrol}

لاستخدام `SignalFormControl` في `FormGroup`، مرّره بوصفه عنصر تحكم واربطه في القالب باستخدام `.fieldTree`:

```typescript
readonly emailControl = new SignalFormControl('', (p) => { required(p); });

readonly form = new FormGroup({
  name: new FormControl('Alice'),
  email: this.emailControl,
});
```

```angular-html {prefer}
<form [formGroup]="form">
  <!-- Standard control -->
  <input formControlName="name" />

  <!-- Signal control -->
  <input [formField]="emailControl.fieldTree" />
</form>
```

```angular-html {avoid}
<!-- Avoid: Using formControlName or [formControl] for SignalFormControl -->
<input formControlName="email" />
<input [formControl]="emailControl" />
```

### لماذا يأخذ `SignalFormControl` قيمة بدلًا من إشارة {#why-signalformcontrol-takes-a-value-instead-of-a-signal}

في نماذج الإشارات القياسية، تنشئ النموذج بتمرير إشارة: `form(mySignal)`.

أما `SignalFormControl` فيأخذ **قيمة خام** (مثل سلسلة نصية أو كائن) بوصفها الوسيط الأول:

```typescript
// Takes a raw value, not a signal
const userControl = new SignalFormControl({
  email: 'pirojok@example.com',
});
```

ينشئ `SignalFormControl` الإشارة داخليًا لاعتراض عمليات الكتابة وإطلاق **التحديثات المتزامنة** التي تتوقعها النماذج التفاعلية.

ولا يزال بإمكانك الوصول إلى الإشارة الداخلية عبر `.sourceValue`:

```typescript
const value = userControl.sourceValue();
```

### تعطيل عنصر التحكم وتفعيله {#disabling-enabling-control}

واجهات البرمجة الأمرية (imperative) لتغيير حالة التفعيل والتعطيل (مثل `enable()` و`disable()`) غير مدعومة عمدًا
في `SignalFormControl`. وذلك لأن حالة عنصر التحكم ينبغي أن تُشتق من حالة الإشارة والقواعد.

ومحاولة استدعاء disable أو enable ترمي خطأً.

```typescript {avoid}
import {signal, effect} from '@angular/core';
import {SignalFormControl} from '@angular/forms/signals/compat';

export class UserProfile {
  readonly emailControl = new SignalFormControl('');

  readonly isLoading = signal(false);

  constructor() {
    // This will throw an error
    effect(() => {
      if (this.isLoading()) {
        this.emailControl.disable();
      } else {
        this.emailControl.enable();
      }
    });
  }
}
```

بدلًا من ذلك، استخدم قاعدة disabled:

```typescript {prefer}
import {signal} from '@angular/core';
import {SignalFormControl} from '@angular/forms/signals/compat';
import {disabled} from '@angular/forms/signals';

export class UserProfile {
  readonly isLoading = signal(false);

  readonly emailControl = new SignalFormControl('', (p) => {
    // The control becomes disabled whenever isLoading is true
    disabled(p, {when: () => this.isLoading()});
  });

  async saveData() {
    this.isLoading.set(true);
    // ... perform save ...
    this.isLoading.set(false);
  }
}
```

### التعديل الديناميكي {#dynamic-manipulation}

واجهات البرمجة الأمرية لإضافة المدقِّقات أو إزالتها (مثل `addValidators()` و`removeValidators()` و`setValidators()`) غير
مدعومة عمدًا في `SignalFormControl`.

ومحاولة استدعاء هذه الدوال ترمي خطأً.

```typescript {avoid}
export class UserProfile {
  readonly emailControl = new SignalFormControl('');
  readonly isRequired = signal(false);

  toggleRequired() {
    this.isRequired.update((v) => !v);
    // This will throw an error
    if (this.isRequired()) {
      this.emailControl.addValidators(Validators.required);
    } else {
      this.emailControl.removeValidators(Validators.required);
    }
  }
}
```

بدلًا من ذلك، استخدم قاعدة `applyWhen` لتطبيق المدقِّقات بشكل شرطي:

```typescript {prefer}
import {signal} from '@angular/core';
import {SignalFormControl} from '@angular/forms/signals/compat';
import {applyWhen, required} from '@angular/forms/signals';

export class UserProfile {
  readonly isRequired = signal(false);

  readonly emailControl = new SignalFormControl('', (p) => {
    // The control becomes required whenever isRequired is true
    applyWhen(
      p,
      () => this.isRequired(),
      (p) => {
        required(p);
      },
    );
  });
}
```

### تحديد الأخطاء يدويًا {#manual-error-selection}

الدالتان `setErrors()` و`markAsPending()` غير مدعومتين. ففي نماذج الإشارات، تُشتق الأخطاء من قواعد
التحقق وحالة التحقق غير المتزامن. وإذا احتجت إلى الإبلاغ عن خطأ، فينبغي أن يتم ذلك تصريحيًا عبر قاعدة تحقق
في المخطط (schema).

## أصناف CSS التلقائية للحالة {#automatic-status-classes}

تضيف النماذج التفاعلية والنماذج المعتمدة على القالب تلقائيًا [سمات الأصناف](/guide/forms/template-driven-forms#track-control-states) (
مثل `.ng-valid` أو `.ng-dirty`) لتسهيل تنسيق حالات عناصر التحكم. أما نماذج الإشارات فلا تفعل ذلك.

إذا أردت الإبقاء على هذا السلوك، يمكنك توفير الإعداد المسبق `NG_STATUS_CLASSES`:

```typescript
import {provideSignalFormsConfig} from '@angular/forms/signals';
import {NG_STATUS_CLASSES} from '@angular/forms/signals/compat';
import {bootstrapApplication} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [
    provideSignalFormsConfig({
      classes: NG_STATUS_CLASSES,
    }),
  ],
});
```

ويمكنك أيضًا توفير إعدادات مخصصة خاصة بك لتطبيق أي أصناف CSS تريدها بناءً على منطقك الخاص:

```typescript
import {provideSignalFormsConfig} from '@angular/forms/signals';
import {bootstrapApplication} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [
    provideSignalFormsConfig({
      classes: {
        'ng-valid': ({state}) => state().valid(),
        'ng-invalid': ({state}) => state().invalid(),
        'ng-touched': ({state}) => state().touched(),
        'ng-dirty': ({state}) => state().dirty(),
      },
    }),
  ],
});
```

## عناصر التحكم المخصصة {#custom-controls}

يمكن استخدام أي [عنصر تحكم مخصص لنماذج الإشارات](guide/forms/signals/custom-controls)
مع النماذج التفاعلية (والمعتمدة على القالب) كما هو. ويتيح لك هذا
ترحيل تنفيذات `ControlValueAccessor` الموجودة إلى
`FormValueControl`/`FormCheckboxControl` دون كسر الاستخدامات الحالية.

IMPORTANT: **لا** تنفّذ كلًّا من `ControlValueAccessor` و
`FormValueControl`/`FormCheckboxControl` على المكوّن نفسه. نفّذ أحدهما
فقط.

لنفترض عنصر التحكم المخصص التالي:

```angular-ts
import {Component, model} from '@angular/core';
import {FormValueControl} from '@angular/forms/signals';

@Component({
  selector: 'app-basic-input',
  template: `
    <div class="basic-input">
      <input
        type="text"
        [value]="value()"
        (input)="value.set($event.target.value)"
        placeholder="Enter text..."
      />
    </div>
  `,
})
export class BasicInput implements FormValueControl<string> {
  /** The current input value */
  value = model('');
}
```

يمكنك استخدام عنصر التحكم المخصص هذا مع النماذج التفاعلية كما تستخدم حقل إدخال أصليًا
أو عنصر تحكم مخصصًا قائمًا على `ControlValueAccessor`. مثلًا، لنأخذ هذا
المكوّن البسيط الذي يحتوي على نموذج تفاعلي.

```angular-ts
import {Component} from '@angular/core';
import {FormGroup, FormControl, ReactiveFormsModule} from '@angular/forms';
import {BasicInput} from './basic-input';

@Component({
  selector: 'app-example',
  template: `
    <form [formGroup]="reactiveFormGroup">
      <app-basic-input formControlName="reactiveControlName" />
    </form>
    <p>Text: {{ reactiveFormGroup.value.reactiveControlName }}</p>
  `,
  imports: [ReactiveFormsModule, BasicInput],
})
export class ExampleComponent {
  readonly reactiveFormGroup = new FormGroup({
    reactiveControlName: new FormControl(''),
  });
}
```

سينعكس أي تغيير في عنصر التحكم المخصص `app-basic-input` على
`FormControl` التفاعلي.
