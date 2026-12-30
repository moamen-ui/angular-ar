# الـ controls المخصصة

NOTE: يفترض هذا الدليل أنك على دراية [بأساسيات Signal Forms](essentials/signal-forms).

تغطي الـ form controls المدمجة في المتصفح (مثل input وselect وtextarea) الحالات الشائعة، لكن التطبيقات كثيرًا ما تحتاج إلى حقول إدخال متخصصة. فمنتقي التاريخ بواجهة تقويم، أو محرر النصوص المنسقة بشريط أدوات للتنسيق، أو منتقي الوسوم مع الإكمال التلقائي، كلها تتطلب تنفيذًا مخصصًا.

يعمل Signal Forms مع أي component ينفّذ واجهات (interface) محددة. تعرّف **واجهة الـ control** الخصائص (property) والـ signals التي تتيح للـ component التواصل مع نظام النماذج. وعندما ينفّذ الـ component إحدى هذه الواجهات، يربط الـ directive `[formField]` الـ control تلقائيًا بحالة (state) النموذج والتحقق (validation) والـ data binding.

HELPFUL: [يمكن استخدام](guide/forms/signals/migration#custom-controls) الـ controls المخصصة لـ Signal Forms مع Signal Forms والـ reactive forms والـ template-driven forms دون أي شيفرة إضافية للتوافق.

## إنشاء control مخصص أساسي {#creating-a-basic-custom-control}

لنبدأ بأبسط تنفيذ ثم نضيف الميزات حسب الحاجة.

### أبسط control للإدخال {#minimal-input-control}

لا يحتاج حقل الإدخال المخصص الأساسي إلا إلى تنفيذ الواجهة `FormValueControl` وتعريف الـ model signal المطلوب `value`.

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

### أبسط control لمربع الاختيار {#minimal-checkbox-control}

يحتاج الـ control الذي على نمط مربع الاختيار إلى أمرين:

1. تنفيذ الواجهة `FormCheckboxControl` ليتعرف عليه الـ directive `FormField` بوصفه form control
2. توفير model signal باسم `checked`

```angular-ts
import {Component, model, ChangeDetectionStrategy} from '@angular/core';
import {FormCheckboxControl} from '@angular/forms/signals';

@Component({
  selector: 'app-basic-toggle',
  template: `
    <button type="button" [class.active]="checked()" (click)="toggle()">
      <span class="toggle-slider"></span>
    </button>
  `,
})
export class BasicToggle implements FormCheckboxControl {
  /** Whether the toggle is checked */
  checked = model<boolean>(false);

  toggle() {
    this.checked.update((val) => !val);
  }
}
```

### استخدام الـ control المخصص {#using-your-custom-control}

بعد إنشاء الـ control، يمكنك استخدامه في أي مكان تستخدم فيه حقل إدخال مدمجًا، وذلك بإضافة الـ directive `FormField` إليه:

```angular-ts
import {Component, signal, ChangeDetectionStrategy} from '@angular/core';
import {form, FormField, required} from '@angular/forms/signals';
import {BasicInput} from './basic-input';
import {BasicToggle} from './basic-toggle';

@Component({
  imports: [FormField, BasicInput, BasicToggle],
  template: `
    <form novalidate>
      <label>
        Email
        <app-basic-input [formField]="registrationForm.email" />
      </label>

      <label>
        Accept terms
        <app-basic-toggle [formField]="registrationForm.acceptTerms" />
      </label>

      <button type="submit" [disabled]="registrationForm().invalid()">Register</button>
    </form>
  `,
})
export class Registration {
  registrationModel = signal({
    email: '',
    acceptTerms: false,
  });

  registrationForm = form(this.registrationModel, (schemaPath) => {
    required(schemaPath.email, {message: 'Email is required'});
    required(schemaPath.acceptTerms, {message: 'You must accept the terms'});
  });
}
```

NOTE: معامل (parameter) الـ callback الخاص بالـ schema (وهو `schemaPath` في هذه الأمثلة) كائن (object) من النوع `SchemaPathTree` يوفر المسارات إلى جميع الحقول في نموذجك. يمكنك تسمية هذا المعامل بأي اسم تريده.

يعمل الـ directive `[formField]` بالطريقة نفسها تمامًا مع الـ controls المخصصة وحقول الإدخال المدمجة. فيعاملهما Signal Forms معاملة واحدة: يعمل التحقق (validation)، وتُحدَّث الحالة (state)، ويعمل الـ data binding تلقائيًا.

## فهم واجهات الـ controls {#understanding-control-interfaces}

بعد أن رأيت الـ controls المخصصة وهي تعمل، لنستكشف كيف تتكامل مع Signal Forms.

### واجهات الـ controls {#control-interfaces}

ينفّذ الـ component `BasicInput` والـ component `BasicToggle` اللذان أنشأتهما واجهات (interface) محددة للـ controls تخبر Signal Forms بكيفية التعامل معهما.

#### FormValueControl

`FormValueControl` هي الواجهة (interface) الخاصة بمعظم أنواع الإدخال: حقول النص، وحقول الأرقام، ومنتقيات التاريخ، والقوائم المنسدلة، وأي control يعدّل قيمة واحدة. عندما ينفّذ الـ component هذه الواجهة:

- **الخاصية المطلوبة (property)**: يجب أن يوفر الـ component model signal باسم `value`
- **ما يفعله الـ directive FormField**: يربط قيمة حقل النموذج بالـ signal `value` في الـ control

IMPORTANT: يجب ألا تحتوي الـ controls التي تنفّذ `FormValueControl` على خاصية `checked`

#### FormCheckboxControl

`FormCheckboxControl` هي الواجهة (interface) الخاصة بالـ controls الشبيهة بمربع الاختيار: أزرار التبديل، والمفاتيح، وأي control يمثّل حالة (state) منطقية من نوع تشغيل/إيقاف. عندما ينفّذ الـ component هذه الواجهة:

- **الخاصية المطلوبة (property)**: يجب أن يوفر الـ component model signal باسم `checked`
- **ما يفعله الـ directive FormField**: يربط قيمة حقل النموذج بالـ signal `checked` في الـ control

IMPORTANT: يجب ألا تحتوي الـ controls التي تنفّذ `FormCheckboxControl` على خاصية `value`

### خصائص الحالة الاختيارية {#optional-state-properties}

تمتد كلتا الواجهتين `FormValueControl` و`FormCheckboxControl` من `FormUiControl`، وهي واجهة (interface) أساسية توفر خصائص (property) اختيارية للتكامل مع حالة (state) النموذج.

جميع الخصائص اختيارية. نفّذ منها ما يحتاج إليه الـ control فقط.

#### حالة التفاعل {#interaction-state}

تتبّع تفاعل المستخدمين مع الـ control:

| الخاصية   | الغرض                                                        |
| --------- | ------------------------------------------------------------ |
| `touched` | هل تفاعل المستخدم مع الحقل                                   |
| `dirty`   | هل عدّل المستخدم القيمة، حتى لو أعادها إلى ما كانت عليه     |

#### حالة التحقق {#validation-state}

اعرض للمستخدمين ملاحظات التحقق (validation):

| الخاصية   | الغرض                              |
| --------- | ---------------------------------- |
| `errors`  | مصفوفة بأخطاء التحقق الحالية       |
| `invalid` | هل في الحقل أخطاء تحقق             |
| `pending` | هل التحقق غير المتزامن قيد التنفيذ |

#### حالة الإتاحة {#availability-state}

تحكّم في ما إذا كان بإمكان المستخدمين التفاعل مع الحقل:

| الخاصية           | الغرض                                       |
| ----------------- | ------------------------------------------- |
| `disabled`        | هل الحقل معطّل                              |
| `disabledReasons` | أسباب تعطيل الحقل                           |
| `readonly`        | هل الحقل للقراءة فقط (ظاهر لكنه غير قابل للتعديل) |
| `hidden`          | هل الحقل مخفي عن العرض                      |

NOTE: `disabledReasons` مصفوفة (array) من كائنات `DisabledReason`. لكل كائن (object) خاصية `fieldTree` (مرجع إلى شجرة الحقول) وخاصية (property) اختيارية `message`. يمكنك الوصول إلى الرسالة عبر `reason.message`.

#### قيود التحقق {#validation-constraints}

استقبل قيم قيود التحقق (validation) من النموذج:

| الخاصية     | الغرض                                                      |
| ----------- | ---------------------------------------------------------- |
| `required`  | هل الحقل مطلوب                                             |
| `min`       | أدنى قيمة رقمية (`undefined` إن لم يوجد قيد)               |
| `max`       | أقصى قيمة رقمية (`undefined` إن لم يوجد قيد)               |
| `minLength` | أدنى طول للسلسلة النصية (undefined إن لم يوجد قيد)         |
| `maxLength` | أقصى طول للسلسلة النصية (undefined إن لم يوجد قيد)         |
| `pattern`   | مصفوفة بأنماط التعابير النمطية التي يجب مطابقتها           |

#### الـ metadata الخاص بالحقل {#field-metadata}

| الخاصية | الغرض                                                                  |
| ------- | ---------------------------------------------------------------------- |
| `name`  | سمة name الخاصة بالحقل (وهي فريدة على مستوى النماذج والتطبيقات) |

يوضح قسم «[إضافة signals الحالة](#adding-state-signals)» أدناه كيفية تنفيذ هذه الخصائص (property) في الـ controls.

### كيف يعمل الـ directive FormField {#how-the-formfield-directive-works}

يكتشف الـ directive `[formField]` الواجهة (interface) التي ينفّذها الـ control ويربط الـ signals المناسبة تلقائيًا:

```angular-ts
import {Component, signal, ChangeDetectionStrategy} from '@angular/core';
import {form, FormField, required} from '@angular/forms/signals';
import {CustomInput} from './custom-input';
import {CustomToggle} from './custom-toggle';

@Component({
  selector: 'app-my-form',
  imports: [FormField, CustomInput, CustomToggle],
  template: `
    <form novalidate>
      <app-custom-input [formField]="userForm.username" />
      <app-custom-toggle [formField]="userForm.subscribe" />
    </form>
  `,
})
export class MyForm {
  formModel = signal({
    username: '',
    subscribe: false,
  });

  userForm = form(this.formModel, (schemaPath) => {
    required(schemaPath.username, {message: 'Username is required'});
  });
}
```

TIP: للاطلاع على شرح كامل لإنشاء الـ form models وإدارتها، راجع [دليل الـ form models](guide/forms/signals/models).

عندما تربط `[formField]="userForm.username"`، فإن الـ directive FormField:

1. يكتشف أن الـ control ينفّذ `FormValueControl`
2. يصل داخليًا إلى `userForm.username().value()` ويربطه بالـ model signal `value` في الـ control
3. يربط الـ signals الخاصة بحالة (state) النموذج (`disabled()` و`errors()` وغيرهما) بالـ input signals الاختيارية في الـ control
4. تحدث التحديثات تلقائيًا بفضل تفاعلية (reactivity) الـ signals

## إضافة signals الحالة {#adding-state-signals}

تعمل الـ controls البسيطة الموضحة أعلاه، لكنها لا تستجيب لحالة (state) النموذج. يمكنك إضافة input signals اختيارية لتجعل الـ controls تتفاعل مع حالة التعطيل، وتعرض أخطاء التحقق (validation)، وتتتبّع تفاعل المستخدم.

إليك مثالًا شاملًا ينفّذ خصائص (property) الحالة الشائعة:

```angular-ts
import {Component, model, input, output, ChangeDetectionStrategy} from '@angular/core';
import {
  FormValueControl,
  WithOptionalFieldTree,
  ValidationError,
  DisabledReason,
} from '@angular/forms/signals';

@Component({
  selector: 'app-stateful-input',
  template: `
    @if (!hidden()) {
      <div class="input-container">
        <input
          type="text"
          [value]="value()"
          (input)="value.set($event.target.value)"
          [disabled]="disabled()"
          [readonly]="readonly()"
          [class.invalid]="invalid()"
          [attr.aria-invalid]="invalid()"
          (blur)="touch.emit()"
        />

        @if (invalid()) {
          <div class="error-messages" role="alert">
            @for (error of errors(); track error) {
              <span class="error">{{ error.message }}</span>
            }
          </div>
        }

        @if (disabled() && disabledReasons().length > 0) {
          <div class="disabled-reasons">
            @for (reason of disabledReasons(); track reason) {
              <span>{{ reason.message }}</span>
            }
          </div>
        }
      </div>
    }
  `,
})
export class StatefulInput implements FormValueControl<string> {
  // Required
  value = model<string>('');

  // Writable interaction state - control updates these
  touched = input<boolean>(false);
  touch = output<void>();

  // Read-only state - form system manages these
  disabled = input<boolean>(false);
  disabledReasons = input<readonly WithOptionalFieldTree<DisabledReason>[]>([]);
  readonly = input<boolean>(false);
  hidden = input<boolean>(false);
  invalid = input<boolean>(false);
  errors = input<readonly WithOptionalFieldTree<ValidationError>[]>([]);
}
```

ونتيجة لذلك، يمكنك استخدام الـ control مع التحقق وإدارة الحالة:

```angular-ts
import {Component, signal, ChangeDetectionStrategy} from '@angular/core';
import {form, FormField, required, email} from '@angular/forms/signals';
import {StatefulInput} from './stateful-input';

@Component({
  imports: [FormField, StatefulInput],
  template: `
    <form novalidate>
      <label>
        Email
        <app-stateful-input [formField]="loginForm.email" />
      </label>
    </form>
  `,
})
export class Login {
  loginModel = signal({email: ''});

  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, {message: 'Email is required'});
    email(schemaPath.email, {message: 'Enter a valid email address'});
  });
}
```

عندما يكتب المستخدم بريدًا إلكترونيًا غير صالح، يحدّث الـ directive FormField كلًا من `invalid()` و`errors()` تلقائيًا. ويمكن للـ control عرض ملاحظات التحقق.

### العمل مع `debounce('blur')` {#working-with-debounceblur}

تؤخّر القاعدة [`debounce('blur')`](api/forms/signals/debounce) التحديثات من واجهة المستخدم إلى الـ form model إلى أن يفقد الحقل التركيز، بدلًا من تطبيقها مع كل ضغطة مفتاح. تُبلغ الـ controls المدمجة النموذج بفقدان التركيز تلقائيًا. أما الـ control المخصص فلا يشارك في ذلك إلا إذا أطلق الـ output `touch` استجابةً [للحدث `blur`](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event) الأصلي:

```angular-ts
import {Component, model, output} from '@angular/core';
import {FormValueControl} from '@angular/forms/signals';

@Component({
  selector: 'app-custom-input',
  template: `
    <input
      type="text"
      [value]="value()"
      (input)="value.set($event.target.value)"
      (blur)="touch.emit()"
    />
  `,
})
export class CustomInput implements FormValueControl<string> {
  value = model('');
  touch = output<void>();
}
```

ومع وجود الـ output `touch`، يتصرف `debounce('blur')` مع الـ control كما يتصرف تمامًا مع حقول الإدخال المدمجة:

```angular-ts
import {Component, signal} from '@angular/core';
import {debounce, form, FormField} from '@angular/forms/signals';
import {CustomInput} from './custom-input';

@Component({
  selector: 'app-root',
  imports: [CustomInput, FormField],
  template: `<app-custom-input [formField]="userForm.name" />`,
})
export class App {
  userModel = signal({name: ''});

  userForm = form(this.userModel, (schemaPath) => {
    debounce(schemaPath.name, 'blur');
  });
}
```

IMPORTANT: أطلق `touch` عند `blur` (أي عندما يغادر التركيز الـ control)، لا عند `focus`. إن لم يُطلق الـ control `touch`، فلن يُعلَّم الحقل أبدًا بأنه لُمس، ولن يكتب `debounce('blur')` إلى الـ form model القيمةَ التي يرسلها الـ control.

## تحويل القيم {#value-transformation}

تعرض الـ controls القيم أحيانًا بصورة تختلف عن طريقة تخزينها في الـ form model: فقد يعرض منتقي التاريخ "January 15, 2024" بينما يخزّن "2024-01-15"، وقد يُظهر حقل إدخال العملة "$1,234.56" بينما يخزّن 1234.56.

استخدم `transformedValue()` (من `@angular/forms/signals`) لإبقاء القيمة الخام المعروضة في واجهة المستخدم متزامنة مع قيمة الـ form model. تأخذ هذه الدالة (function) الـ model signal `value` الخاص بالـ control إضافة إلى دالتي `parse` و`format`، وتُرجع signal قابلًا للكتابة يحمل القيمة الخام:

- تحوّل `format` قيمة الـ form model إلى القيمة الخام التي يعرضها الـ template.
- وتحوّل `parse` ما كتبه المستخدم إلى قيمة للـ form model من جديد، ويمكنها بدلًا من ذلك الإبلاغ عن أخطاء التحليل.

```angular-ts
import {Component, model} from '@angular/core';
import {FormValueControl, transformedValue} from '@angular/forms/signals';

@Component({
  selector: 'number-input',
  template: `
    <input type="text" [value]="rawValue()" (input)="rawValue.set($event.target.value)" />
  `,
})
export class NumberInput implements FormValueControl<number | null> {
  readonly value = model.required<number | null>();

  protected readonly rawValue = transformedValue(this.value, {
    parse: (val: string): {value: number | null} => ({value: val ? Number(val) : null}),
    format: (val: number | null): string => val?.toString() ?? '',
  });
}
```

تؤدي الكتابة في الـ signal المُرجَع (`rawValue.set(...)`) إلى تشغيل `parse` وكتابة النتيجة في `value`. وكلما تغيّر الـ form model من مكان آخر، بسبب استدعاء `reset()` أو قاعدة في الـ schema أو جزء آخر من التطبيق، تعمل `format` من جديد وتُحدَّث القيمة الخام لتطابقه.

### الإبلاغ عن أخطاء التحليل {#reporting-parse-errors}

أحيانًا لا يكون للقيمة الخام تمثيل صالح في الـ form model، كتاريخ مكتوب جزئيًا، أو حروف في حقل رقمي. يعاني `NumberInput` أعلاه من هذه المشكلة: فناتج `Number('abc')` هو `NaN`، وتكتبه `parse` في الـ form model دون اعتراض.

أرجِع `{error}` بدلًا من ذلك:

```ts
export class NumberInput implements FormValueControl<number | null> {
  readonly value = model.required<number | null>();

  protected readonly rawValue = transformedValue(this.value, {
    parse: (val) => {
      const parsed = val ? Number(val) : null;

      return Number.isNaN(parsed)
        ? {error: {kind: 'parse', message: `${val} is not a number`}}
        : {value: parsed};
    },
    format: (val) => val?.toString() ?? '',
  });
}
```

أرجِع كلًا من `value` و`error` عندما تريد تحديث الـ form model _و_ الإشارة إلى وجود مشكلة.

عندما يكون الـ control مربوطًا بواسطة `[formField]`، يُبلَّغ الحقل تلقائيًا بأخطاء التحليل، فتظهر في الـ signal `errors()` الخاص بالحقل إلى جانب أخطاء التحقق (validation):

```angular-ts
@Component({
  imports: [NumberInput, FormField],
  template: `
    <number-input [formField]="orderForm.amount" />

    @for (error of orderForm.amount().errors(); track $index) {
      <!-- {kind: 'parse', message: '...'} is reported here too -->
      <p class="error">{{ error.message }}</p>
    }
  `,
})
export class Order {
  orderModel = signal<{amount: number | null}>({amount: null});
  orderForm = form(this.orderModel);
}
```

الحقل الذي فيه أخطاء تحليل يُعد غير صالح، وهذا يمنع الإرسال بالطريقة نفسها التي تمنعه بها قاعدة تحقق فاشلة.

HELPFUL: يستخدم Signal Forms الآلية نفسها مع حقول الإدخال الأصلية. فعندما يتعذر على المتصفح تحليل قيمة ما (مثل تاريخ مكتوب جزئيًا في `<input type="date">`)، يظهر ذلك على الحقل في صورة خطأ `parse`. راجع [التحقق الأصلي في HTML](guide/forms/signals/validation#native-html-validation) لمعرفة التفاصيل.

### إعادة الضبط {#resetting}

يؤدي استدعاء `reset()` على الحقل إلى مسح أي أخطاء تحليل معلّقة وإعادة تنسيق القيمة الخام من الـ form model، فيعود الـ control الذي تُرك في حالة (state) يتعذر تحليلها إلى قيمة معروضة سليمة:

```ts
orderForm.amount().reset();
```

## التكامل مع التحقق {#validation-integration}

تعرض الـ controls حالة (state) التحقق (validation) لكنها لا تُجري التحقق. فالتحقق يحدث في الـ schema الخاص بالنموذج، ويستقبل الـ control من الـ directive FormField الـ signals `invalid()` و`errors()` ويعرضها (كما يوضح مثال StatefulInput أعلاه).

يمرر الـ directive FormField أيضًا قيم قيود التحقق مثل `required` و`min` و`max` و`minLength` و`maxLength` و`pattern`. ويمكن للـ control استخدامها لتحسين واجهة المستخدم:

```ts
export class NumberInput implements FormValueControl<number> {
  value = model<number>(0);

  // Constraint values from schema validation rules
  required = input<boolean>(false);
  min = input<number | undefined>(undefined);
  max = input<number | undefined>(undefined);
}
```

عندما تضيف قاعدتي التحقق `min()` و`max()` إلى الـ schema، يمرر الـ directive FormField هاتين القيمتين إلى الـ control. استخدمهما لتطبيق سمات (attribute) HTML5 أو لعرض تلميحات بالقيود في الـ template.

IMPORTANT: لا تنفّذ منطق التحقق داخل الـ control. عرّف قواعد التحقق في الـ schema الخاص بالنموذج ودع الـ control يعرض النتائج:

```ts {avoid}
// Avoid: Validation in control
export class BadControl implements FormValueControl<string> {
  value = model<string>('');
  isValid() {
    return this.value().length >= 8;
  } // Don't do this!
}
```

```ts {prefer}
// Good: Validation in schema, control displays results
accountForm = form(this.accountModel, (schemaPath) => {
  minLength(schemaPath.password, 8, {message: 'Password must be at least 8 characters'});
});
```

## جعل الـ controls قابلة لإعادة الاستخدام {#making-controls-reusable}

كثيرًا ما يحمل الـ control المخصص توقعات ضمنية بشأن التحقق (validation). فحقل إدخال البريد الإلكتروني يحتاج إلى القاعدتين `required` و`email` في كل نموذج يستخدمه. وبدلًا من الاعتماد على أن يعيد كل مستهلك للعنصر التصريح بهاتين القاعدتين، ضع schema مرافقًا بجانب الـ control وصدّرهما معًا من الـ module نفسه:

```ts {header: 'email-input.ts'}
import {schema, required, email} from '@angular/forms/signals';

export const emailFieldSchema = schema<string>((path) => {
  required(path, {message: 'Email is required'});
  email(path, {message: 'Enter a valid email address'});
});
```

يستورد مستهلك العنصر الـ schema المرافق ويركّبه في نموذجه باستخدام `apply()`:

```ts {header: 'registration.ts'}
import {form, apply} from '@angular/forms/signals';
import {emailFieldSchema} from './email-input';

registrationForm = form(this.registrationModel, (path) => {
  apply(path.email, emailFieldSchema);
});
```

تدمج `apply()` قواعد الـ schema المرافق في النموذج الأب (parent) عند المسار المحدد. ويظل بإمكان مستهلك العنصر إضافة قواعد أخرى إلى الحقل نفسه، لأن `apply()` تتركّب مع القواعد الأخرى ولا تحل محلها. راجع [دليل المخططات](guide/forms/signals/schemas) للاطلاع على شرح كامل لكل من `schema()` و`apply()` والتركيب الشرطي باستخدام `applyWhen()`.

### اعتبارات التصميم {#design-considerations}

يجب أن يهيّئ الـ form model لدى مستهلك العنصر كل حقل بقيمة معرَّفة. ففي Signal Forms، تدل `undefined` على غياب الحقل لا على قيمة فارغة. وبالنسبة إلى control للبريد الإلكتروني قابل لإعادة الاستخدام، يعني ذلك أن على مستهلكه أن يستخدم `''` قيمةً أولية، وألا يترك الخاصية (property) غير معرَّفة. راجع [دليل الـ form models](guide/forms/signals/models) لمعرفة تفاصيل اختيار القيم الأولية.

إضافة إلى ذلك، ينبغي ألا تسجّل الـ controls effects خاصة بها لإدارة الحالة (state). فنظام النماذج يدير حالة الحقول عبر effects داخلية. وهذا يعني أن الـ control يتلقى تحديثات الحالة عبر الـ input signals. وإذا احتاج الـ control إلى تحويل القيم، فاستخدم `transformedValue()` كما هو موضح في قسم «[تحويل القيم](#value-transformation)» بدلًا من `effect()`.

## الخطوات التالية {#next-steps}

تناول هذا الدليل بناء controls مخصصة تتكامل مع Signal Forms. وتستكشف أدلة ذات صلة جوانب أخرى من Signal Forms:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/models" title="الـ form models" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة (state) الحقول" />
  <docs-pill href="guide/forms/signals/validation" title="التحقق (validation)" />
  <!-- <docs-pill href="guide/forms/signals/arrays" title="Working with Arrays" /> -->
</docs-pill-row>
