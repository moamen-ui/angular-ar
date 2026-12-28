# عناصر التحكم المخصصة

NOTE: يفترض هذا الدليل أنك على دراية [بأساسيات نماذج الإشارات](essentials/signal-forms).

تغطي عناصر تحكم النماذج (form controls) المدمجة في المتصفح (مثل input وselect وtextarea) الحالات الشائعة، لكن التطبيقات كثيرًا ما تحتاج إلى حقول إدخال متخصصة. فمنتقي التاريخ بواجهة تقويم، أو محرر النصوص المنسقة بشريط أدوات للتنسيق، أو منتقي الوسوم مع الإكمال التلقائي، كلها تتطلب تنفيذًا مخصصًا.

تعمل نماذج الإشارات (Signal Forms) مع أي مكوّن (component) ينفّذ واجهات محددة. تعرّف **واجهة عنصر التحكم** الخصائص والإشارات (signals) التي تتيح لمكوّنك التواصل مع نظام النماذج. وعندما ينفّذ مكوّنك إحدى هذه الواجهات، يربط الموجّه (directive) `[formField]` عنصر التحكم تلقائيًا بحالة النموذج والتحقق (validation) وربط البيانات.

HELPFUL: [يمكن استخدام](guide/forms/signals/migration#custom-controls) عناصر التحكم المخصصة لنماذج الإشارات مع نماذج الإشارات والنماذج التفاعلية والنماذج المعتمدة على القالب دون أي شيفرة إضافية للتوافق.

## إنشاء عنصر تحكم مخصص أساسي {#creating-a-basic-custom-control}

لنبدأ بأبسط تنفيذ ثم نضيف الميزات حسب الحاجة.

### أبسط عنصر إدخال {#minimal-input-control}

لا يحتاج حقل الإدخال المخصص الأساسي إلا إلى تنفيذ الواجهة `FormValueControl` وتعريف إشارة النموذج (model signal) المطلوبة `value`.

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

### أبسط مربع اختيار {#minimal-checkbox-control}

يحتاج عنصر التحكم الذي على نمط مربع الاختيار إلى أمرين:

1. تنفيذ الواجهة `FormCheckboxControl` ليتعرف عليه الموجّه `FormField` بوصفه عنصر تحكم في النموذج
2. توفير إشارة نموذج باسم `checked`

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

### استخدام عنصر التحكم المخصص {#using-your-custom-control}

بعد إنشاء عنصر التحكم، يمكنك استخدامه في أي مكان تستخدم فيه حقل إدخال مدمجًا، وذلك بإضافة الموجّه `FormField` إليه:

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

NOTE: معامل دالة رد النداء (callback) للمخطط (schema) (وهو `schemaPath` في هذه الأمثلة) كائن من النوع `SchemaPathTree` يوفر المسارات إلى جميع الحقول في نموذجك. يمكنك تسمية هذا المعامل بأي اسم تريده.

يعمل الموجّه `[formField]` بالطريقة نفسها تمامًا مع عناصر التحكم المخصصة وحقول الإدخال المدمجة. فنماذج الإشارات تعاملهما معاملة واحدة: يعمل التحقق، وتُحدَّث الحالة، ويعمل ربط البيانات تلقائيًا.

## فهم واجهات عناصر التحكم {#understanding-control-interfaces}

بعد أن رأيت عناصر التحكم المخصصة وهي تعمل، لنستكشف كيف تتكامل مع نماذج الإشارات.

### واجهات عناصر التحكم {#control-interfaces}

ينفّذ المكوّنان `BasicInput` و`BasicToggle` اللذان أنشأتهما واجهات محددة لعناصر التحكم تخبر نماذج الإشارات بكيفية التعامل معهما.

#### FormValueControl

`FormValueControl` هي الواجهة الخاصة بمعظم أنواع الإدخال: حقول النص، وحقول الأرقام، ومنتقيات التاريخ، والقوائم المنسدلة، وأي عنصر تحكم يعدّل قيمة واحدة. عندما ينفّذ مكوّنك هذه الواجهة:

- **الخاصية المطلوبة**: يجب أن يوفر مكوّنك إشارة نموذج باسم `value`
- **ما يفعله الموجّه FormField**: يربط قيمة حقل النموذج بالإشارة `value` في عنصر التحكم

IMPORTANT: يجب ألا تحتوي عناصر التحكم التي تنفّذ `FormValueControl` على خاصية `checked`

#### FormCheckboxControl

`FormCheckboxControl` هي الواجهة الخاصة بعناصر التحكم الشبيهة بمربع الاختيار: أزرار التبديل، والمفاتيح، وأي عنصر تحكم يمثّل حالة منطقية من نوع تشغيل/إيقاف. عندما ينفّذ مكوّنك هذه الواجهة:

- **الخاصية المطلوبة**: يجب أن يوفر مكوّنك إشارة نموذج باسم `checked`
- **ما يفعله الموجّه FormField**: يربط قيمة حقل النموذج بالإشارة `checked` في عنصر التحكم

IMPORTANT: يجب ألا تحتوي عناصر التحكم التي تنفّذ `FormCheckboxControl` على خاصية `value`

### خصائص الحالة الاختيارية {#optional-state-properties}

تمتد كلتا الواجهتين `FormValueControl` و`FormCheckboxControl` من `FormUiControl`، وهي واجهة أساسية توفر خصائص اختيارية للتكامل مع حالة النموذج.

جميع الخصائص اختيارية. نفّذ منها ما يحتاج إليه عنصر التحكم فقط.

#### حالة التفاعل {#interaction-state}

تتبّع تفاعل المستخدمين مع عنصر التحكم:

| الخاصية   | الغرض                                                        |
| --------- | ------------------------------------------------------------ |
| `touched` | هل تفاعل المستخدم مع الحقل                                   |
| `dirty`   | هل عدّل المستخدم القيمة، حتى لو أعادها إلى ما كانت عليه     |

#### حالة التحقق {#validation-state}

اعرض للمستخدمين ملاحظات التحقق:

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

NOTE: `disabledReasons` مصفوفة من كائنات `DisabledReason`. لكل كائن خاصية `fieldTree` (مرجع إلى شجرة الحقول) وخاصية اختيارية `message`. يمكنك الوصول إلى الرسالة عبر `reason.message`.

#### قيود التحقق {#validation-constraints}

استقبل قيم قيود التحقق من النموذج:

| الخاصية     | الغرض                                                      |
| ----------- | ---------------------------------------------------------- |
| `required`  | هل الحقل مطلوب                                             |
| `min`       | أدنى قيمة رقمية (`undefined` إن لم يوجد قيد)               |
| `max`       | أقصى قيمة رقمية (`undefined` إن لم يوجد قيد)               |
| `minLength` | أدنى طول للسلسلة النصية (undefined إن لم يوجد قيد)         |
| `maxLength` | أقصى طول للسلسلة النصية (undefined إن لم يوجد قيد)         |
| `pattern`   | مصفوفة بأنماط التعابير النمطية التي يجب مطابقتها           |

#### البيانات الوصفية للحقل {#field-metadata}

| الخاصية | الغرض                                                                  |
| ------- | ---------------------------------------------------------------------- |
| `name`  | سمة name الخاصة بالحقل (وهي فريدة على مستوى النماذج والتطبيقات) |

يوضح قسم «[إضافة إشارات الحالة](#adding-state-signals)» أدناه كيفية تنفيذ هذه الخصائص في عناصر التحكم.

### كيف يعمل الموجّه FormField {#how-the-formfield-directive-works}

يكتشف الموجّه `[formField]` الواجهة التي ينفّذها عنصر التحكم ويربط الإشارات المناسبة تلقائيًا:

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

TIP: للاطلاع على شرح كامل لإنشاء نماذج البيانات (form models) وإدارتها، راجع [دليل نماذج البيانات](guide/forms/signals/models).

عندما تربط `[formField]="userForm.username"`، فإن الموجّه FormField:

1. يكتشف أن عنصر التحكم ينفّذ `FormValueControl`
2. يصل داخليًا إلى `userForm.username().value()` ويربطه بإشارة النموذج `value` في عنصر التحكم
3. يربط إشارات حالة النموذج (`disabled()` و`errors()` وغيرهما) بإشارات المُدخلات (input signals) الاختيارية في عنصر التحكم
4. تحدث التحديثات تلقائيًا بفضل تفاعلية الإشارات

## إضافة إشارات الحالة {#adding-state-signals}

تعمل عناصر التحكم البسيطة الموضحة أعلاه، لكنها لا تستجيب لحالة النموذج. يمكنك إضافة إشارات مُدخلات اختيارية لتجعل عناصر التحكم تتفاعل مع حالة التعطيل، وتعرض أخطاء التحقق، وتتتبّع تفاعل المستخدم.

إليك مثالًا شاملًا ينفّذ خصائص الحالة الشائعة:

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

ونتيجة لذلك، يمكنك استخدام عنصر التحكم مع التحقق وإدارة الحالة:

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

عندما يكتب المستخدم بريدًا إلكترونيًا غير صالح، يحدّث الموجّه FormField كلًا من `invalid()` و`errors()` تلقائيًا. ويمكن لعنصر التحكم عرض ملاحظات التحقق.

### العمل مع `debounce('blur')` {#working-with-debounceblur}

تؤخّر القاعدة [`debounce('blur')`](api/forms/signals/debounce) التحديثات من واجهة المستخدم إلى نموذج البيانات إلى أن يفقد الحقل التركيز، بدلًا من تطبيقها مع كل ضغطة مفتاح. تُبلغ عناصر التحكم المدمجة النموذج بفقدان التركيز تلقائيًا. أما عنصر التحكم المخصص فلا يشارك في ذلك إلا إذا أطلق المُخرج (output) `touch` استجابةً [للحدث `blur`](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event) الأصلي:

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

ومع وجود المُخرج `touch`، يتصرف `debounce('blur')` مع عنصر التحكم كما يتصرف تمامًا مع حقول الإدخال المدمجة:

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

IMPORTANT: أطلق `touch` عند `blur` (أي عندما يغادر التركيز عنصر التحكم)، لا عند `focus`. إن لم يُطلق عنصر التحكم `touch`، فلن يُعلَّم الحقل أبدًا بأنه لُمس، ولن يكتب `debounce('blur')` إلى نموذج البيانات القيمةَ التي يرسلها عنصر التحكم.

## تحويل القيم {#value-transformation}

تعرض عناصر التحكم القيم أحيانًا بصورة تختلف عن طريقة تخزينها في نموذج البيانات: فقد يعرض منتقي التاريخ "January 15, 2024" بينما يخزّن "2024-01-15"، وقد يُظهر حقل إدخال العملة "$1,234.56" بينما يخزّن 1234.56.

استخدم `transformedValue()` (من `@angular/forms/signals`) لإبقاء القيمة الخام المعروضة في واجهة المستخدم متزامنة مع قيمة نموذج البيانات. تأخذ هذه الدالة إشارة النموذج `value` الخاصة بعنصر التحكم إضافة إلى دالتي `parse` و`format`، وتُرجع إشارة قابلة للكتابة تحمل القيمة الخام:

- تحوّل `format` قيمة نموذج البيانات إلى القيمة الخام التي يعرضها القالب (template).
- وتحوّل `parse` ما كتبه المستخدم إلى قيمة لنموذج البيانات من جديد، ويمكنها بدلًا من ذلك الإبلاغ عن أخطاء التحليل.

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

تؤدي الكتابة في الإشارة المُرجَعة (`rawValue.set(...)`) إلى تشغيل `parse` وكتابة النتيجة في `value`. وكلما تغيّر نموذج البيانات من مكان آخر، بسبب استدعاء `reset()` أو قاعدة في المخطط أو جزء آخر من التطبيق، تعمل `format` من جديد وتُحدَّث القيمة الخام لتطابقه.

### الإبلاغ عن أخطاء التحليل {#reporting-parse-errors}

أحيانًا لا يكون للقيمة الخام تمثيل صالح في نموذج البيانات، كتاريخ مكتوب جزئيًا، أو حروف في حقل رقمي. يعاني `NumberInput` أعلاه من هذه المشكلة: فناتج `Number('abc')` هو `NaN`، وتكتبه `parse` في نموذج البيانات دون اعتراض.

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

أرجِع كلًا من `value` و`error` عندما تريد تحديث نموذج البيانات _و_ الإشارة إلى وجود مشكلة.

عندما يكون عنصر التحكم مربوطًا بواسطة `[formField]`، يُبلَّغ الحقل تلقائيًا بأخطاء التحليل، فتظهر في الإشارة `errors()` الخاصة بالحقل إلى جانب أخطاء التحقق:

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

HELPFUL: تستخدم نماذج الإشارات الآلية نفسها مع حقول الإدخال الأصلية. فعندما يتعذر على المتصفح تحليل قيمة ما (مثل تاريخ مكتوب جزئيًا في `<input type="date">`)، يظهر ذلك على الحقل في صورة خطأ `parse`. راجع [التحقق الأصلي في HTML](guide/forms/signals/validation#native-html-validation) لمعرفة التفاصيل.

### إعادة الضبط {#resetting}

يؤدي استدعاء `reset()` على الحقل إلى مسح أي أخطاء تحليل معلّقة وإعادة تنسيق القيمة الخام من نموذج البيانات، فيعود عنصر التحكم الذي تُرك في حالة يتعذر تحليلها إلى قيمة معروضة سليمة:

```ts
orderForm.amount().reset();
```

## التكامل مع التحقق {#validation-integration}

تعرض عناصر التحكم حالة التحقق لكنها لا تُجري التحقق. فالتحقق يحدث في مخطط النموذج، ويستقبل عنصر التحكم الإشارتين `invalid()` و`errors()` من الموجّه FormField ويعرضهما (كما يوضح مثال StatefulInput أعلاه).

يمرر الموجّه FormField أيضًا قيم قيود التحقق مثل `required` و`min` و`max` و`minLength` و`maxLength` و`pattern`. ويمكن لعنصر التحكم استخدامها لتحسين واجهة المستخدم:

```ts
export class NumberInput implements FormValueControl<number> {
  value = model<number>(0);

  // Constraint values from schema validation rules
  required = input<boolean>(false);
  min = input<number | undefined>(undefined);
  max = input<number | undefined>(undefined);
}
```

عندما تضيف قاعدتي التحقق `min()` و`max()` إلى المخطط، يمرر الموجّه FormField هاتين القيمتين إلى عنصر التحكم. استخدمهما لتطبيق سمات HTML5 أو لعرض تلميحات بالقيود في القالب.

IMPORTANT: لا تنفّذ منطق التحقق داخل عنصر التحكم. عرّف قواعد التحقق في مخطط النموذج ودع عنصر التحكم يعرض النتائج:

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

## جعل عناصر التحكم قابلة لإعادة الاستخدام {#making-controls-reusable}

كثيرًا ما يحمل عنصر التحكم المخصص توقعات ضمنية بشأن التحقق. فحقل إدخال البريد الإلكتروني يحتاج إلى القاعدتين `required` و`email` في كل نموذج يستخدمه. وبدلًا من الاعتماد على أن يعيد كل مستهلك للعنصر التصريح بهاتين القاعدتين، ضع مخططًا مرافقًا بجانب عنصر التحكم وصدّرهما معًا من الوحدة نفسها:

```ts {header: 'email-input.ts'}
import {schema, required, email} from '@angular/forms/signals';

export const emailFieldSchema = schema<string>((path) => {
  required(path, {message: 'Email is required'});
  email(path, {message: 'Enter a valid email address'});
});
```

يستورد مستهلك العنصر المخطط المرافق ويركّبه في نموذجه باستخدام `apply()`:

```ts {header: 'registration.ts'}
import {form, apply} from '@angular/forms/signals';
import {emailFieldSchema} from './email-input';

registrationForm = form(this.registrationModel, (path) => {
  apply(path.email, emailFieldSchema);
});
```

تدمج `apply()` قواعد المخطط المرافق في النموذج الأب عند المسار المحدد. ويظل بإمكان مستهلك العنصر إضافة قواعد أخرى إلى الحقل نفسه، لأن `apply()` تتركّب مع القواعد الأخرى ولا تحل محلها. راجع [دليل المخططات](guide/forms/signals/schemas) للاطلاع على شرح كامل لكل من `schema()` و`apply()` والتركيب الشرطي باستخدام `applyWhen()`.

### اعتبارات التصميم {#design-considerations}

يجب أن يهيّئ نموذج البيانات لدى مستهلك العنصر كل حقل بقيمة معرَّفة. ففي نماذج الإشارات، تدل `undefined` على غياب الحقل لا على قيمة فارغة. وبالنسبة إلى عنصر تحكم للبريد الإلكتروني قابل لإعادة الاستخدام، يعني ذلك أن على مستهلكه أن يستخدم `''` قيمةً ابتدائية، وألا يترك الخاصية غير معرَّفة. راجع [دليل نماذج البيانات](guide/forms/signals/models) لمعرفة تفاصيل اختيار القيم الابتدائية.

إضافة إلى ذلك، ينبغي ألا تسجّل عناصر التحكم تأثيرات (effects) خاصة بها لإدارة الحالة. فنظام النماذج يدير حالة الحقول عبر تأثيرات داخلية. وهذا يعني أن عنصر التحكم يتلقى تحديثات الحالة عبر إشارات المُدخلات. وإذا احتاج عنصر تحكم إلى تحويل القيم، فاستخدم `transformedValue()` كما هو موضح في قسم «[تحويل القيم](#value-transformation)» بدلًا من `effect()`.

## الخطوات التالية {#next-steps}

تناول هذا الدليل بناء عناصر تحكم مخصصة تتكامل مع نماذج الإشارات. وتستكشف أدلة ذات صلة جوانب أخرى من نماذج الإشارات:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/models" title="نماذج البيانات" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقول" />
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <!-- <docs-pill href="guide/forms/signals/arrays" title="Working with Arrays" /> -->
</docs-pill-row>
