# الانتقال بالنماذج الحالية إلى Signal Forms

يقدّم هذا الدليل استراتيجيات للانتقال بقواعد الشيفرة الحالية إلى Signal Forms، مع التركيز على قابلية التشغيل البيني مع
الـ Reactive Forms الحالية.

## الـ migration من الأعلى إلى الأسفل باستخدام `compatForm` {#top-down-migration-using-compatform}

قد ترغب أحيانًا في استخدام نسخ تفاعلية (reactive) موجودة من `FormControl` داخل signal form. ويفيد هذا في
الـ controls التي تتضمن:

- منطقًا غير متزامن (asynchronous) معقدًا.
- الـ operators المعقدة في RxJS التي لم تُنقل بعد.
- تكاملًا مع مكتبات خارجية موجودة.

### دمج `FormControl` في signal form {#integrating-a-formcontrol-into-a-signal-form}

لنفترض وجود `passwordControl` يستخدم validator متخصصًا هو `enterprisePasswordValidator`. بدلًا من إعادة كتابة
الـ validator، يمكنك وصل الـ control بحالة (state) الـ signals.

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

في الـ template، استخدم الصياغة (syntax) التفاعلية المعتادة بربط الـ control الأساسي:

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

الأخطاء الصادرة عن الـ validators الموجودة هي من النوع (type) `CompatValidationError`. وهي لا تضبط `message`؛ بل يتاح كائن (object) الخطأ الذي أرجعه الـ validator في `context` بدلًا من ذلك:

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

### دمج `FormGroup` في signal form {#integrating-a-formgroup-into-a-signal-form}

يمكنك أيضًا تغليف `FormGroup` كاملة. ويشيع هذا عندما يكون قسم فرعي قابل لإعادة الاستخدام في نموذج، مثل
**كتلة العنوان**، ما زال يُدار بواسطة الـ Reactive Forms الموجودة.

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

يعمل الحقل `shippingAddress` بوصفه فرعًا في شجرة الـ signal form. ويمكنك ربط الـ controls المتداخلة (nested) هذه في
الـ template بالوصول إلى الـ controls الأساسية الموجودة عبر `.control()`:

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

مع أن `compatForm` يعمل وسيطًا للوصول إلى القيمة على مستوى `FormControl`، فإن القيمة الكاملة للنموذج تحتفظ بالـ control:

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

إذا احتجت إلى قيمة النموذج كاملةً مع فك تغليف الـ controls، فاستخدم `extractValue` من `@angular/forms/signals/compat`:

```typescript
import {extractValue} from '@angular/forms/signals/compat';

const formValue = computed(() => extractValue(form)); // {email: '', password: 'password'}
```

## الـ migration من الأسفل إلى الأعلى {#bottom-up-migration}

### دمج signal form في `FormGroup` {#integrating-a-signal-form-into-a-formgroup}

يمكنك استخدام `SignalFormControl` لإتاحة نموذج قائم على الـ signals على هيئة `FormControl` قياسي. ويفيد هذا عندما تريد
الانتقال بالعقد (node) الطرفية لنموذج إلى الـ signals مع الإبقاء على بنية `FormGroup` الأب (parent).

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

يزامن `SignalFormControl` القيم في الاتجاهين بين نظام **Signal Forms** ونظام **Reactive Forms**:

- **من Signal إلى Reactive**: تحديث القيمة عبر Signal Forms يحدّث الـ control في الـ Reactive Form فورًا.

```typescript
// Signal Forms update
this.emailControl.fieldTree().value.set('new@example.com');

// Reactive Forms reflects the change
console.log(this.form.value); // {email: 'new@example.com'}
```

- **من Reactive إلى Signal**: تحديث القيمة عبر `FormGroup` الأب يحدّث حالة (state) Signal Forms.

```typescript
// Reactive Forms update
this.form.patchValue({email: 'other@example.com'});

// Signal Forms reflects the change
console.log(this.emailControl.fieldTree().value()); // 'other@example.com'
```

### ربط `SignalFormControl` {#binding-signalformcontrol}

لاستخدام `SignalFormControl` في `FormGroup`، مرّره بوصفه control واربطه في الـ template باستخدام `.fieldTree`:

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

### لماذا يأخذ `SignalFormControl` قيمة بدلًا من signal {#why-signalformcontrol-takes-a-value-instead-of-a-signal}

في الاستخدام القياسي لـ Signal Forms، تنشئ النموذج بتمرير signal: `form(mySignal)`.

أما `SignalFormControl` فيأخذ **قيمة خام** (مثل سلسلة نصية (string) أو كائن (object)) بوصفها الوسيط (argument) الأول:

```typescript
// Takes a raw value, not a signal
const userControl = new SignalFormControl({
  email: 'pirojok@example.com',
});
```

ينشئ `SignalFormControl` الـ signal داخليًا لاعتراض عمليات الكتابة وإطلاق **التحديثات المتزامنة** (synchronous) التي تتوقعها الـ Reactive Forms.

ولا يزال بإمكانك الوصول إلى الـ signal الداخلي عبر `.sourceValue`:

```typescript
const value = userControl.sourceValue();
```

### تعطيل الـ control وتفعيله {#disabling-enabling-control}

الـ APIs الأمرية (imperative) لتغيير حالة (state) التفعيل والتعطيل (مثل `enable()` و`disable()`) غير مدعومة عمدًا
في `SignalFormControl`. وذلك لأن حالة الـ control ينبغي أن تُشتق من حالة الـ signal والقواعد.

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

الـ APIs الأمرية (imperative) لإضافة الـ validators أو إزالتها (مثل `addValidators()` و`removeValidators()` و`setValidators()`) غير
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

بدلًا من ذلك، استخدم قاعدة `applyWhen` لتطبيق الـ validators بشكل شرطي:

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

الدالتان `setErrors()` و`markAsPending()` غير مدعومتين. ففي Signal Forms، تُشتق الأخطاء من قواعد
التحقق (validation) وحالة (state) التحقق غير المتزامن. وإذا احتجت إلى الإبلاغ عن خطأ، فينبغي أن يتم ذلك تصريحيًا (declarative) عبر قاعدة تحقق
في الـ schema.

## أصناف CSS التلقائية للحالة {#automatic-status-classes}

تضيف الـ Reactive Forms والـ Template-Driven Forms تلقائيًا [سمات (attribute) الأصناف](/guide/forms/template-driven-forms#track-control-states) (
مثل `.ng-valid` أو `.ng-dirty`) لتسهيل تنسيق حالات (state) الـ controls. أما Signal Forms فلا يفعل ذلك.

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

ويمكنك أيضًا توفير إعدادات مخصصة خاصة بك لتطبيق أي أصناف CSS (CSS class) تريدها بناءً على منطقك الخاص:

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

## الـ controls المخصصة {#custom-controls}

يمكن استخدام أي [control مخصص لـ Signal Forms](guide/forms/signals/custom-controls)
مع الـ Reactive Forms (والـ Template-Driven Forms) كما هو. ويتيح لك هذا
الانتقال بتنفيذات `ControlValueAccessor` الموجودة إلى
`FormValueControl`/`FormCheckboxControl` دون كسر الاستخدامات الحالية.

IMPORTANT: **لا** تنفّذ كلًّا من `ControlValueAccessor` و
`FormValueControl`/`FormCheckboxControl` على الـ component نفسه. نفّذ أحدهما
فقط.

لنفترض الـ control المخصص التالي:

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

يمكنك استخدام هذا الـ control المخصص مع الـ Reactive Forms كما تستخدم حقل إدخال أصليًا
أو control مخصصًا قائمًا على `ControlValueAccessor`. مثلًا، لنأخذ هذا
الـ component البسيط الذي يحتوي على Reactive Form.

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

سينعكس أي تغيير في الـ control المخصص `app-basic-input` على
`FormControl` التفاعلي (reactive).
