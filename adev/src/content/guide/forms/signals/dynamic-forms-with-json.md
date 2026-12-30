# النماذج الديناميكية باستخدام JSON

بعض النماذج لا يمكن تعريف بنيتها في وقت التصريف (compile time). فالنماذج التي يقودها الخادم (server)، ولوحات الإدارة، والتطبيقات متعددة المستأجرين، والمحتوى المُدار عبر أنظمة إدارة المحتوى (CMS)، تحتاج جميعها إلى عرض الحقول من إعدادات تُسلَّم وقت التشغيل (runtime)، عادةً على هيئة JSON من الـ backend أو من أداة إدارية أو من إعدادات خاصة بكل مستأجر.

يوضّح هذا الدليل كيفية بناء نماذج يُشتق الـ form model الخاص بها والـ schema الخاص بها والتحقق (validation) منها وعرضها كلها من إعدادات واحدة وقت التشغيل.

## متى تستخدم النماذج المعتمدة على JSON {#when-to-use-json-driven-forms}

هذا النمط خيار جيد عندما:

- يحدّد الـ backend الحقول التي تظهر بناءً على دور المستخدم أو الـ feature flags أو قواعد العمل
- يضبط غير المطوّرين بنية النموذج عبر لوحة إدارة أو نظام إدارة محتوى
- يكون لكل مستأجر في تطبيق متعدد المستأجرين بنية نموذج خاصة به مخزّنة على هيئة إعدادات
- تحتاج النماذج إلى التطور دون إعادة نشر الواجهة الأمامية (frontend)

استخدم نموذجًا ثابتًا (static) (تُعرَّف فيه الحقول مباشرةً في الـ component) عندما تكون البنية معروفة وقت البناء (build time). فالنماذج الثابتة تحظى بفحص TypeScript كامل لكل حقل، إضافةً إلى سهولة الاختبار ودعم الأدوات.

## تعريف إعدادات حقل محددة الأنواع {#defining-a-typed-field-config}

عندما تريد عرض الحقول من إعدادات وقت التشغيل (runtime)، ابدأ بنوع (type) TypeScript يصف شكل كل حقل. ويتيح الاتحاد المميَّز (discriminated union) حسب `kind` لكل صيغة أن تصرّح بخيارات التحقق (validation) الخاصة بها:

```ts
type FieldConfig =
  | {kind: 'text'; name: string; label: string; required?: boolean}
  | {kind: 'number'; name: string; label: string; required?: boolean; min?: number; max?: number};
```

لكل صيغة اسم وتسمية وعلامة `required` اختيارية. وتقبل حقول الأرقام إضافةً إلى ذلك الحدّين `min` و`max`. أضف صيغًا جديدة بإضافة فروع `kind` جديدة.

قد يبدو مثال فعلي على الإعدادات هكذا:

```ts
const profileConfig: FieldConfig[] = [
  {kind: 'text', name: 'fullName', label: 'Full Name', required: true},
  {kind: 'number', name: 'age', label: 'Age', required: true, min: 18, max: 120},
];
```

عمليًا، تصل مصفوفة `FieldConfig[]` هذه عادةً من الـ backend أو من لوحة إدارة أو من نظام إدارة محتوى. وللاختصار، تستخدم الأمثلة أدناه قيمة حرفية داخل الـ component.

## بناء الـ form model من الإعدادات {#building-the-model-from-config}

يحتاج الـ form model إلى مدخلة واحدة لكل حقل، بقيمة افتراضية تطابق نوع الحقل (kind). وتتولى ذلك دالة مساعدة صغيرة:

```ts
function buildModel(configs: FieldConfig[]): Record<string, string | number | null> {
  const initial: Record<string, string | number | null> = {};
  for (const config of configs) {
    initial[config.name] = config.kind === 'number' ? null : '';
  }
  return initial;
}
```

يستخدم الـ form model `Record<string, string | number | null>` لأن المفاتيح غير معروفة مسبقًا.

إضافةً إلى ذلك، تُهيَّأ الحقول الرقمية بالقيمة `null` لا `0`، لكي يُقرأ الحقل الفارغ على أنه فارغ. فمع `0` ستعدّ [`required()`](api/forms/signals/required) الحقل معبّأً من قبل، وسيجعل أي قيد [`min()`](api/forms/signals/min) أكبر من الصفر الحقل غير صالح قبل أن يُدخل المستخدم أي شيء.

## بناء الـ schema من الإعدادات {#building-the-schema-from-config}

يُشتق الـ schema أيضًا من الإعدادات. يمكنك المرور على كل مدخلة وتطبيق الـ validators التي تطابق نوعها:

```ts
import {required, min, max, SchemaFn, SchemaPath} from '@angular/forms/signals';

function buildSchema(configs: FieldConfig[]): SchemaFn<Record<string, string | number | null>> {
  return (path) => {
    for (const config of configs) {
      const fieldPath = path[config.name];

      if (config.required) {
        required(fieldPath);
      }

      if (config.kind === 'number') {
        const numberPath = fieldPath as unknown as SchemaPath<number | null>;
        if (config.min !== undefined) min(numberPath, config.min);
        if (config.max !== undefined) max(numberPath, config.max);
      }
    }
  };
}
```

يضيّق الاتحاد المميَّز (discriminated union) نوع `config` داخل كل فرع، ولذلك يكون نوعا `config.min` و`config.max` صحيحين عندما `config.kind === 'number'`.

## التعبير عن القواعد الشرطية في الإعدادات {#expressing-conditional-rules-in-config}

بعض قواعد التحقق (validation) لا تكون منطقية إلا في ظروف معينة. مثلًا، لا تحتاج رموز الولايات الأمريكية إلى التحقق إلا عندما تكون الدولة هي الولايات المتحدة. عبّر عن هذه الـ dependencies في الإعدادات بإضافة مميِّز `when` يسمّي حقلًا آخر والقيمة التي يجب أن يساويها:

```ts
type WhenCondition = {field: string; equals: string | number};

type FieldConfig =
  | {kind: 'text'; name: string; label: string; required?: boolean; when?: WhenCondition}
  | {
      kind: 'number';
      name: string;
      label: string;
      required?: boolean;
      min?: number;
      max?: number;
      when?: WhenCondition;
    };
```

حدّث `buildSchema()` لتحويل `when` إلى استدعاء [`applyWhen()`](api/forms/signals/applyWhen). وينتقل منطق تطبيق القواعد المشترك إلى دالة إغلاق (closure) صغيرة، بحيث يستدعي الفرعان الشرطي وغير الشرطي الدالة (function) نفسها:

```ts
import {applyWhen, required, min, max, SchemaFn, SchemaPath} from '@angular/forms/signals';

function buildSchema(configs: FieldConfig[]): SchemaFn<Record<string, string | number | null>> {
  return (rootPath) => {
    for (const config of configs) {
      const applyRules = (path: typeof rootPath) => {
        const fieldPath = path[config.name];
        if (config.required) required(fieldPath);
        if (config.kind === 'number') {
          const numberPath = fieldPath as unknown as SchemaPath<number | null>;
          if (config.min !== undefined) min(numberPath, config.min);
          if (config.max !== undefined) max(numberPath, config.max);
        }
      };

      if (config.when) {
        const {field, equals} = config.when;
        applyWhen(rootPath, ({valueOf}) => valueOf(rootPath[field]) === equals, applyRules);
      } else {
        applyRules(rootPath);
      }
    }
  };
}
```

عندما يتحقق شرط `applyWhen()`، تُفعَّل القواعد التي بداخلها. وعندما يصبح الشرط غير متحقق، تُعطَّل القواعد وتُمسح حالة (state) التحقق للحقل. ولأن دالة الشرط تقرأ عبر `valueOf(rootPath[field])`، فإن النموذج يعيد تقييم الشرط في كل مرة يتغير فيها الحقل المشار إليه.

تبدو الإعدادات التي تستخدم `when` هكذا:

```ts
const addressConfig: FieldConfig[] = [
  {kind: 'text', name: 'country', label: 'Country', required: true},
  {
    kind: 'text',
    name: 'stateCode',
    label: 'State',
    required: true,
    when: {field: 'country', equals: 'US'},
  },
];
```

لا يتطلب الحقل `stateCode` قيمة إلا عندما تكون `country` هي `'US'`. ويمكن للمستخدمين الذين يُدخلون أي دولة أخرى أن يتركوا `stateCode` فارغًا دون أن يعيق ذلك الإرسال.

للشروط الأكثر تعقيدًا (حقول متعددة، أو نطاقات، أو فحوصات غير المساواة)، وسّع `WhenCondition` بمميِّزات إضافية (مثل `in: string[]` أو `notEquals: string | number`) وحوّل كل صيغة داخل `buildSchema()`. والمبدأ نفسه: الإعدادات تحمل البيانات، و`buildSchema()` تحوّلها إلى استدعاءات `applyWhen()`.

للتحكم في الظهور بدلًا من التحقق، اتبع النمط نفسه باستخدام [`hidden()`](api/forms/signals/hidden) على مسار الحقل. راجع [ضبط حالة `hidden()` على الحقول](guide/forms/signals/form-logic#configuring-hidden-state-on-fields) للتفاصيل.

## التعبير عن الحقول المتكررة في الإعدادات {#expressing-repeating-fields-in-config}

تحتاج بعض الإعدادات إلى حقول يزداد عددها وينقص وقت التشغيل (runtime)، مثل قائمة أرقام هواتف أو وسوم أو بنود فاتورة. أضف النوع `array` إلى الإعدادات وحوّله إلى [`applyEach()`](api/forms/signals/applyEach) لتنطبق قواعد كل عنصر بشكل موحّد مع إضافة العناصر وإزالتها.

وسّع `FieldConfig` بصيغة `array`. يستخدم هذا المثال مصفوفات (array) من السلاسل النصية (string)؛ والأسلوب نفسه يتسع لمصفوفات الكائنات (object) بأن يصبح شكل العنصر سجلًا (record):

```ts
type FieldConfig =
  | {kind: 'text'; name: string; label: string; required?: boolean; when?: WhenCondition}
  | {
      kind: 'number';
      name: string;
      label: string;
      required?: boolean;
      min?: number;
      max?: number;
      when?: WhenCondition;
    }
  | {kind: 'array'; name: string; label: string; itemRequired?: boolean; when?: WhenCondition};
```

حدّث `buildModel()` لتهيئة حقول المصفوفات بمصفوفة فارغة. ويتسع الـ form model ليشمل `string[]`:

```ts
function buildModel(configs: FieldConfig[]): Record<string, string | number | null | string[]> {
  const initial: Record<string, string | number | null | string[]> = {};
  for (const config of configs) {
    if (config.kind === 'number') initial[config.name] = null;
    else if (config.kind === 'array') initial[config.name] = [];
    else initial[config.name] = '';
  }
  return initial;
}
```

حدّث `buildSchema()` لتطبيق قواعد كل عنصر باستخدام `applyEach()`. إن المسار الآتي من form model من النوع `Record<string, string | number | null | string[]>` أوسع من أن يجتاز فحص الأنواع مباشرةً مع `applyEach()` (وكذلك مع `min()` / `max()`)، لذا حوّل نوع `fieldPath` (cast) إلى الشكل المناسب داخل كل فرع من فروع `kind`:

```ts
import {
  applyEach,
  applyWhen,
  required,
  min,
  max,
  SchemaFn,
  SchemaPath,
} from '@angular/forms/signals';

function buildSchema(
  configs: FieldConfig[],
): SchemaFn<Record<string, string | number | null | string[]>> {
  return (rootPath) => {
    for (const config of configs) {
      const applyRules = (path: typeof rootPath) => {
        const fieldPath = path[config.name];

        if (config.kind === 'array') {
          const arrayPath = fieldPath as unknown as SchemaPath<string[]>;
          if (config.itemRequired) {
            applyEach(arrayPath, (item) => required(item));
          }
          return;
        }

        if (config.required) required(fieldPath);

        if (config.kind === 'number') {
          const numberPath = fieldPath as unknown as SchemaPath<number | null>;
          if (config.min !== undefined) min(numberPath, config.min);
          if (config.max !== undefined) max(numberPath, config.max);
        }
      };

      if (config.when) {
        const {field, equals} = config.when;
        applyWhen(rootPath, ({valueOf}) => valueOf(rootPath[field]) === equals, applyRules);
      } else {
        applyRules(rootPath);
      }
    }
  };
}
```

تحويلات الأنواع داخل كل فرع مخارج استثنائية (escape hatches) مقصودة: فأنت تتخلى عن الضمانة البنيوية التي يقدمها المصرِّف (compiler) مقابل شرط ثابت (invariant) وقت التشغيل يفرضه فحص `kind` المحيط. وكل تحويل محصور في كتلة `kind`، فيبقى الافتراض محليًا وسهل المراجعة.

تبدو الإعدادات التي تستخدم النوع `array` هكذا:

```ts
const contactConfig: FieldConfig[] = [
  {kind: 'text', name: 'fullName', label: 'Full name', required: true},
  {kind: 'array', name: 'phoneNumbers', label: 'Phone numbers', itemRequired: true},
];
```

لعرض حقل مصفوفة، مرّ على عناصره باستخدام `@for` ودع المستخدمين يضيفون العناصر أو يزيلونها بتحديث الـ model signal. أضف دالة وصول محددة النوع تُرجع [`FieldTree`](api/forms/signals/FieldTree) لكي يرى التكرار بنية المصفوفة، وعرّف دوال الصنف (method) لإضافة العناصر إلى الـ form model وإزالتها منه:

```ts
import {FieldTree} from '@angular/forms/signals';

// inside the component class
asArrayField(name: string): FieldTree<string[]> {
  return this.dynamicForm[name] as unknown as FieldTree<string[]>;
}

addItem(name: string) {
  this.model.update(current => ({
    ...current,
    [name]: [...(current[name] as string[]), ''],
  }));
}

removeItem(name: string, index: number) {
  this.model.update(current => ({
    ...current,
    [name]: (current[name] as string[]).filter((_, i) => i !== index),
  }));
}
```

النوع `FieldTree<string[]>` قابل للتكرار، ولذلك يمكن لـ `@for` المرور عليه؛ وكل عنصر فيه `FieldTree<string>` يلبّي `[formField]` مباشرةً. أما الحقول الطرفية فيمكنها استخدام دوال وصول من النوع `Field<T>`، لأن `Field<T>` هو التوقيع القابل للاستدعاء دون إمكانية المرور على العناصر.

في الـ template، اعرض حالة المصفوفة هكذا:

```angular-html
@case ('array') {
  <fieldset>
    <legend>{{ config.label }}</legend>
    @for (item of asArrayField(config.name); track item) {
      <input type="text" [formField]="item" />
      <button type="button" (click)="removeItem(config.name, $index)">Remove</button>
    }
    <button type="button" (click)="addItem(config.name)">Add</button>
  </fieldset>
}
```

توسّع الدالة `addItem()` الـ form model؛ ويعيد النموذج اشتقاق حقول المصفوفة تلقائيًا. وتبدأ العناصر الجديدة بحالة (state) تحقق (validation) جديدة. وتصفّي الدالة `removeItem()` الـ form model. ولأن مصفوفات القيم الأولية [تُتعقَّب حسب الموضع](#tracking-item-identity)، فإن حالة الحقل مرتبطة بالفهرس لا بالقيمة: فعند إزالة عنصر، تنزاح القيم التالية إلى مواضع أسبق وترث حالة الحقل الموجودة فيها، بينما يُحذف الحقل الأخير.

### تعقّب هوية العناصر {#tracking-item-identity}

يتعقّب Signal Forms كل عنصر في مصفوفة (array) كائنات (object) حسب هويته. فعندما تخزّن مرجعًا إلى حقل في موضع معين، فإن ذلك المرجع يتبع البيانات الأساسية لا الموضع. وقراءة الحالة (state) عبر المرجع المحتفظ به تُرجع البيانات حتى لو انتقلت:

```ts
const contactModel = signal([
  {name: 'Alice', phone: '555-0001'},
  {name: 'Bob', phone: '555-0002'},
]);

const contactForm = form(contactModel);

// Hold a reference to the field that's currently at index 0 (Alice).
const aliceField = contactForm[0];

// Swap the array items so Bob is at index 0, Alice at index 1.
contactModel.update(([alice, bob]) => [bob, alice]);

// The held reference still points to Alice's field, even after the swap.
console.log(aliceField().value().phone); // '555-0001' (Alice's number)
console.log(contactForm[0]().value().phone); // '555-0002' (Bob, now at index 0)
```

يمنع تعقّب الهوية هذا الأخطاء عند الفرز أو إعادة الترتيب أو التصفية، ما دام العنصر المشار إليه باقيًا في المصفوفة. وتبقى مراجع الحقول المخزّنة صالحة حتى عندما يتغير ترتيب المصفوفة؛ أما إزالة العنصر المشار إليه نفسه فتجعل المرجع المحتفظ به يتيمًا.

أما في مصفوفات القيم الأولية (مثل مثال `phoneNumbers` أعلاه)، فيتعقّب Signal Forms العناصر حسب الموضع: فالفهرس 0 يشير دائمًا إلى القيمة الموجودة حاليًا في الموضع 0 أيًّا كانت.

الهوية هنا تعني مرجع كائن JavaScript، لا معرّفًا منطقيًا مثل مفتاح قاعدة البيانات. فإذا استبدلت المصفوفة بكائنات ناتجة حديثًا عن الـ deserialization (بعد إعادة التحميل من الخادم (server) مثلًا)، فإن حالة الحقل لا تتبع العنصر المنطقي حتى لو لم يتغير `id` لكل عنصر. وتشمل هذه الضمانة العمليات التي تجري في الذاكرة مثل الفرز وإعادة الترتيب والتصفية، لا تحديث البيانات.

## التحقق من الإعدادات {#validating-the-config}

تحتاج الإعدادات الآتية من مصادر خارجية إلى التحقق (validation) قبل بناء النموذج. فقد تختبئ عدة أنماط من الإخفاق في JSON غير الموثوق:

- قيم `name` المكررة تكتب فوق مدخلات الـ form model السابقة وتُفسد تعبير `track config.name` في الـ template.
- عبارة `when` التي تسمّي حقلًا غير موجود تفشل وقت التشغيل (runtime) عند أول تقييم للشرط.
- عبارة `when` التي تقارن بحقل من النوع `array` ليس لها دلالة مساواة محددة.
- قيمة `when.equals` التي لا يطابق نوعها نوع الحقل المشار إليه لا تتطابق أبدًا دون أي إشعار، فيختفي السلوك الشرطي كأن القاعدة لم تكن مفعّلة قط.

التقط الحالات الأربع كلها عند الحد الفاصل:

```ts
function validateConfigs(configs: FieldConfig[]): FieldConfig[] {
  const knownNames = new Set<string>();

  for (const config of configs) {
    if (knownNames.has(config.name)) {
      throw new Error(`Duplicate field name in config: "${config.name}"`);
    }
    knownNames.add(config.name);
  }

  for (const config of configs) {
    if (!config.when) continue;
    if (!knownNames.has(config.when.field)) {
      throw new Error(
        `Field "${config.name}" references unknown field "${config.when.field}" in its 'when' condition.`,
      );
    }
    const referenced = configs.find((c) => c.name === config.when!.field)!;
    if (referenced.kind === 'array') {
      throw new Error(
        `Field "${config.name}" cannot use 'when' to compare against array field "${config.when.field}".`,
      );
    }
    const expected = referenced.kind === 'text' ? 'string' : 'number';
    if (typeof config.when.equals !== expected) {
      throw new Error(
        `Field "${config.name}" compares ${referenced.kind} field "${config.when.field}" against a ${typeof config.when.equals} value; expected a ${expected}.`,
      );
    }
  }

  return configs;
}
```

تفرض الجولة الأولى تفرّد الأسماء؛ وتمر الجولة الثانية على كل عبارة `when` للتأكد من أن الحقل المشار إليه موجود، وأنه ليس مصفوفة (array)، وأنه يُقارَن بقيمة من النوع الصحيح. وتُرجع الدالة (function) الإعدادات دون تغيير عند النجاح، ولذلك تتركّب بسلاسة مع مُهيِّئ الحقل الذي يحمل الإعدادات في الـ component. وتظهر الإخفاقات عند الحد الفاصل بين تطبيقك والمصدر الأصلي، لا على هيئة سلوك غامض للنموذج لاحقًا.

## عرض النموذج ديناميكيًا {#rendering-the-form-dynamically}

في الـ component، استخدم `@for` للتكرار على الإعدادات و`@switch` على `kind` لاختيار الـ control المناسب للإدخال:

```angular-ts
import {Component, signal} from '@angular/core';
import {Field, FieldTree, form, FormField, FormRoot} from '@angular/forms/signals';

@Component({
  selector: 'app-dynamic-form',
  imports: [FormField, FormRoot],
  template: `
    <form [formRoot]="dynamicForm">
      @for (config of configs; track config.name) {
        @switch (config.kind) {
          @case ('text') {
            <label>
              {{ config.label }}
              <input type="text" [formField]="asTextField(config.name)" />
            </label>
          }
          @case ('number') {
            <label>
              {{ config.label }}
              <input type="number" [formField]="asNumberField(config.name)" />
            </label>
          }
          @case ('array') {
            <fieldset>
              <legend>{{ config.label }}</legend>
              @for (item of asArrayField(config.name); track item; let i = $index) {
                <input type="text" [formField]="item" />
                <button type="button" (click)="removeItem(config.name, i)">Remove</button>
              }
              <button type="button" (click)="addItem(config.name)">Add</button>
            </fieldset>
          }
        }
      }
    </form>
  `,
})
export class DynamicForm {
  configs: FieldConfig[] = validateConfigs([
    {kind: 'text', name: 'fullName', label: 'Full Name', required: true},
    {kind: 'number', name: 'age', label: 'Age', required: true, min: 18, max: 120},
    {kind: 'array', name: 'phoneNumbers', label: 'Phone numbers', itemRequired: true},
  ]);

  model = signal(buildModel(this.configs));

  dynamicForm = form(this.model, buildSchema(this.configs));

  asTextField(name: string): Field<string> {
    // <input type="text"> requires Field<string>.
    return this.dynamicForm[name] as unknown as Field<string>;
  }

  asNumberField(name: string): Field<number | null> {
    // <input type="number"> requires Field<number | null>.
    return this.dynamicForm[name] as unknown as Field<number | null>;
  }

  asArrayField(name: string): FieldTree<string[]> {
    // FieldTree (not Field) so @for can iterate the array.
    return this.dynamicForm[name] as unknown as FieldTree<string[]>;
  }

  addItem(name: string) {
    this.model.update((current) => ({
      ...current,
      [name]: [...(current[name] as string[]), ''],
    }));
  }

  removeItem(name: string, index: number) {
    this.model.update((current) => ({
      ...current,
      [name]: (current[name] as string[]).filter((_, i) => i !== index),
    }));
  }
}
```

يعامل فحص أنواع الـ template التعبير `dynamicForm[name]` بوصفه تعبيرًا (expression) مستقلًا، ولذلك لا يسري تضييق `@switch` لـ `config.kind` على الوصول المفهرس. وتعيد دوال الوصول صياغة ذلك التضييق على هيئة تحويل نوع عند موضع الـ binding، ويضمن فرع `kind` المطابق أن يكون النوع المضيَّق صحيحًا وقت التشغيل (runtime).

ولأن الـ form model والـ schema يُشتقان كلاهما من `FieldConfig[]` نفسها عند إنشاء الـ component، فلا يمكن أن يتباعدا بالنسبة لإعدادات معينة. ويفترض المثال أعلاه أن الإعدادات متاحة بشكل متزامن (synchronous) عند إنشاء الـ component.

## الخطوات التالية {#next-steps}

تحافظ النماذج المعتمدة على JSON على اتساق الـ form model والـ schema باشتقاقهما من `FieldConfig[]` نفسها. وكل امتداد في هذا الدليل (القواعد الشرطية، الحقول المتكررة) يوسّع النوع ويضيف خطوة تحويل داخل `buildSchema()` مع الحفاظ على ذلك الاتساق. ويبقى الـ form model والـ schema متلازمين، أيًّا كان مصدر الإعدادات وكيفما نمت.

للأدلة ذات الصلة التي تغطي جوانب أخرى من Signal Forms، راجع:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/schemas" title="المخططات وقابلية تركيبها" />
  <docs-pill href="guide/forms/signals/validation" title="التحقق (validation)" />
  <docs-pill href="guide/forms/signals/form-logic" title="إضافة منطق النموذج" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة (state) الحقل" />
</docs-pill-row>

للاطلاع على توثيق مفصّل للـ API، راجع:

- [`form()`](api/forms/signals/form) - إنشاء نموذج من الـ model signal
- [`applyWhen()`](api/forms/signals/applyWhen) - تطبيق schema بشكل شرطي بناءً على الحالة التفاعلية (reactive)
- [`applyEach()`](api/forms/signals/applyEach) - تطبيق schema على كل عنصر في حقل مصفوفة (array)
- [`FieldTree`](api/forms/signals/FieldTree) - شجرة (tree) حقول قابلة للتنقل تكشفها `form()`
- [`SchemaFn`](api/forms/signals/SchemaFn) - توقيع النوع لدوال (function) الـ schema
