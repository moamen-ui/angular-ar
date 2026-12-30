# الـ schemas وقابلية تركيبها

يستخدم Signal Forms بنية من طبقتين للفصل بين _كيفية تنظيم نموذجك_ و_كيفية تصرّفه وقت التشغيل (runtime)_.

عندما تمرّر دالة (function) الـ schema إلى `form()`، فإن تلك الدالة _تعمل مرة واحدة_ أثناء إنشاء النموذج. ومهمتها إعداد شجرة منطق النموذج (logic tree) بالتصريح عن الحقول التي لها قواعد تحقق (validation)، والحقول المعطّلة، والحقول التي تعتمد على حقول أخرى. وهذه هي **الطبقة البنيوية** لنموذجك.

داخل دالة الـ schema، تستدعي دوال القواعد مثل `disabled()` و`validate()`. وتقبل دوال القواعد هذه منطقًا تفاعليًا (reactive) يُعاد حسابه كلما تغيّرت الـ signals التي يشير إليها. وتقبل القواعد الشرطية مثل `disabled()` و`required()` إعدادات اختيارية، منها دالة `when` التي تُفعّل القاعدة. وتشكّل هذه معًا **الطبقة السلوكية** لنموذجك وقت التشغيل.

```ts
contactForm = form(this.contactModel, (schemaPath) => {
  // Schema function: runs ONCE during form creation
  required(schemaPath.name);
  disabled(schemaPath.couponCode, {when: ({valueOf}) => valueOf(schemaPath.total) < 50});
  //  ^^^ Reactive logic: recomputes when total changes
});
```

```mermaid
graph TD
    A["form(model, schemaFn)"] --> B["Schema function runs ONCE"]
    B --> C["required(path)"]
    B --> D["disabled(path, {when: logicFn})"]
    B --> E["validate(path, logicFn)"]
    B --> F["apply(path, schema)"]
    C --> G["Reactive: recomputes on signal change"]
    D --> G
    E --> G
    F --> B2["Nested schema function runs ONCE"]
    B2 --> G
```

هذا التمييز مهم حين تُركّب الـ schemas، لأن دوالًا مثل `apply()` و`applyWhen()` و`schema()` تعمل جميعها في الطبقة البنيوية. فالـ schemas تتحكم في _أي_ القواعد موجودة و_هل_ هي مفعّلة، بينما تحدّد دوال القواعد _ما_ الذي تقيّمه تلك القواعد.

## إنشاء schemas قابلة لإعادة الاستخدام باستخدام `schema()` {#create-reusable-schemas-with-schema}

عندما تشترك عدة نماذج في القواعد نفسها لشكل بيانات مشترك، يمكنك استخدام الدالة `schema()` لاستخراج تلك القواعد إلى schema قابل لإعادة الاستخدام.

```ts
import {schema, required, minLength} from '@angular/forms/signals';

const nameSchema = schema<{first: string; last: string}>((name) => {
  required(name.first);
  required(name.last);
  minLength(name.first, 2);
  minLength(name.last, 2);
});
```

تغلّف الدالة `schema()` دالةً (function) وتحوّلها إلى كائن `Schema<T>` قابل لإعادة الاستخدام. وكأي دالة schema، فإنها _تعمل مرة واحدة_ لكل نموذج، لكن يمكن مشاركة الكائن (object) نفسه بين أي عدد تحتاجه من النماذج.

TIP: إذا كانت القواعد تظهر في مكان واحد فقط، فإن دالة schema مضمّنة (inline) تؤدي الغرض بالقدر نفسه. استخدم `schema()` عندما تريد إعادة استخدام الـ schema نفسه في عدة نماذج أو تطبيق الـ schema نفسه على عدة مسارات. تُحفظ كائنات `Schema` القابلة لإعادة الاستخدام في الـ cache لكل عملية ترجمة برمجية للنموذج.

### استخدام الـ schema مع `apply()` {#using-the-schema-with-apply}

يمكنك تطبيق schema قابل لإعادة الاستخدام على مسار محدد في النموذج باستخدام الدالة `apply()`. عندما تستدعي `apply()`، يستقبل الـ schema مسارًا محدد النطاق لا يرى إلا الحقول الواقعة ضمن ذلك المسار الفرعي:

```ts
import {apply, form} from '@angular/forms/signals';

profileForm = form(this.profileModel, (schemaPath) => {
  apply(schemaPath.name, nameSchema);
});

registrationForm = form(this.registrationModel, (schemaPath) => {
  apply(schemaPath.name, nameSchema);
});
```

## الـ schemas الشرطية باستخدام `applyWhen()` {#conditional-schemas-with-applywhen}

NOTE: قدّم [دليل إضافة منطق النموذج](guide/forms/signals/form-logic) الدالة `applyWhen()` للقواعد الشرطية ذات المنطق المضمّن (inline). ويتناول هذا القسم كيفية تركيب `applyWhen()` مع schemas قابلة لإعادة الاستخدام.

ينبغي ألا تُطبَّق بعض القواعد إلا في ظروف معينة. فمثلًا، قد يحتاج حقل الرمز البريدي إلى التحقق (validation) فقط حين يكون البلد المحدد هو الولايات المتحدة.

تطبّق الدالة `applyWhen()` schema بشكل شرطي بناءً على الحالة التفاعلية (reactive state). وهي تقبل ثلاثة وسائط (argument):

1. المسار الذي سيُطبَّق عليه الـ schema
1. دالة منطق تفاعلية (reactive logic function) تُرجع `true` حين ينبغي أن يكون الـ schema مفعّلًا
1. schema أو دالة schema تحتوي على القواعد الشرطية

```ts
import {form, applyWhen, required, pattern} from '@angular/forms/signals';

addressForm = form(this.addressModel, (schemaPath) => {
  applyWhen(
    schemaPath,
    ({valueOf}) => valueOf(schemaPath.country) === 'US',
    (schemaPath) => {
      required(schemaPath.zipCode);
      pattern(schemaPath.zipCode, /^\d{5}(-\d{4})?$/);
    },
  );
});
```

تستقبل دالة المنطق كائن `FieldContext`، الذي يتيح الوصول إلى `value` و`valueOf` و`stateOf` وغيرها من الأدوات المساعدة التفاعلية. ولأنها تفاعلية، يُعاد تقييم الشرط كلما تغيّرت الـ signals التي تقرؤها. فعندما يصبح الشرط `false`، يتوقف تفعيل القواعد داخل الـ schema. وعندما يعود `true`، تتفعّل من جديد.

يبقى الـ schema نفسه بنيويًا، إذ تعمل دالة الـ schema مرة واحدة أثناء إنشاء النموذج. ويتحكم الشرط في ما إذا كانت تلك القواعد _مفعّلة_، لا في ما إذا كانت _موجودة_.

داخل الـ schema الشرطي، استخدم معامل (parameter) المسار محدد النطاق الممرَّر إلى دالة الـ schema تلك. فمسارات الـ schema المحيط ليست صالحة داخل schema متداخل (nested) فيه.

### الجمع بين `applyWhen()` والـ schemas القابلة لإعادة الاستخدام {#combining-applywhen-with-reusable-schemas}

بما أن `applyWhen()` تقبل كائن `Schema`، يمكنك إقرانها بـ `schema()` لتطبيق schemas قابلة لإعادة الاستخدام بشكل شرطي:

```ts
const usZipCodeSchema = schema<{zipCode: string}>((address) => {
  required(address.zipCode);
  pattern(address.zipCode, /^\d{5}(-\d{4})?$/);
});

const caPostalCodeSchema = schema<{postalCode: string}>((address) => {
  required(address.postalCode);
  pattern(address.postalCode, /^[A-Z]\d[A-Z] \d[A-Z]\d$/);
});

shippingForm = form(this.shippingModel, (schemaPath) => {
  applyWhen(
    schemaPath.address,
    ({valueOf}) => valueOf(schemaPath.country) === 'US',
    usZipCodeSchema,
  );
  applyWhen(
    schemaPath.address,
    ({valueOf}) => valueOf(schemaPath.country) === 'CA',
    caPostalCodeSchema,
  );
});
```

NOTE: تصل دالة المنطق (logic function) إلى `valueOf(schemaPath.country)` مع أن وسيط (argument) المسار هو `schemaPath.address`. وذلك لأن الأداة المساعدة `valueOf` تستطيع الوصول إلى أي حقل في النموذج، لا إلى الحقول الواقعة ضمن المسار محدد النطاق فقط.

يُبقي هذا النمط منطق التحقق (validation) مقسّمًا إلى وحدات مستقلة، إذ توجد قواعد العنوان الخاصة بكل بلد في schema خاص بها، ويختار النموذج أيّها يُفعّل بناءً على اختيار المستخدم.

## تضييق الأنواع باستخدام `applyWhenValue()` {#type-narrowing-with-applywhenvalue}

تبسّط الدالة `applyWhenValue()` الشروط التي لا تحتاج إلا إلى فحص قيمة الحقل. فبدلًا من استقبال `FieldContext`، تستقبل دالة الشرط (condition function) القيمة الخام للحقل مباشرةً.

```ts {header: "applyWhen — logic function receives FieldContext"}
applyWhen(schemaPath.payment, ({value}) => value().type === 'credit-card', creditCardSchema);
```

```ts {header: "applyWhenValue — condition receives the value directly"}
applyWhenValue(schemaPath.payment, (payment) => payment.type === 'credit-card', creditCardSchema);
```

الميزة الرئيسية لـ `applyWhenValue()` هي دعم حرّاس النوع (type guard) في TypeScript. فعندما تكون دالة الشرط حارس نوع، يضيق معامل (parameter) النوع الخاص بالـ schema إلى النوع المحروس. ويفيد ذلك خصوصًا في الاتحادات المميَّزة (discriminated unions)، حيث يحتوي كل متغيّر (variant) على حقول مختلفة تحتاج إلى قواعد مختلفة.

```ts
import {form, applyWhenValue, required} from '@angular/forms/signals';

interface CreditCard {
  type: 'credit-card';
  cardNumber: string;
  expiry: string;
  cvv: string;
}

interface BankTransfer {
  type: 'bank-transfer';
  accountNumber: string;
  routingNumber: string;
}

type PaymentMethod = CreditCard | BankTransfer;

function isCreditCard(value: PaymentMethod): value is CreditCard {
  return value.type === 'credit-card';
}

function isBankTransfer(value: PaymentMethod): value is BankTransfer {
  return value.type === 'bank-transfer';
}

paymentForm = form(this.paymentModel, (schemaPath) => {
  applyWhenValue(schemaPath, isCreditCard, (payment) => {
    // TypeScript knows payment is scoped to CreditCard
    required(payment.cardNumber);
    required(payment.expiry);
    required(payment.cvv);
  });

  applyWhenValue(schemaPath, isBankTransfer, (payment) => {
    // TypeScript knows payment is scoped to BankTransfer
    required(payment.accountNumber);
    required(payment.routingNumber);
  });
});
```

من دون حارس النوع، لن يعرف TypeScript الحقول المتاحة داخل كل دالة schema. ويضمن تضييق النوع أن يكون الوصول إلى `payment.cardNumber` آمن الأنواع (type-safe) في فرع بطاقة الائتمان، وأن يكون الوصول إلى `payment.accountNumber` آمن الأنواع في فرع التحويل المصرفي.

## عناصر المصفوفة باستخدام `applyEach()` {#array-items-with-applyeach}

عندما يحتوي النموذج على مصفوفة (array) من الكائنات (object)، تحتاج غالبًا إلى تطبيق القواعد نفسها على كل عنصر. تطبّق الدالة `applyEach()` schema على كل عنصر في حقل المصفوفة، أيًا كان عدد العناصر الموجودة.

```ts
import {form, applyEach, required, min} from '@angular/forms/signals';

type LineItem = {name: string; quantity: number};

orderForm = form(this.orderModel, (schemaPath) => {
  required(schemaPath.title);

  applyEach(schemaPath.items, (item) => {
    required(item.name);
    min(item.quantity, 1);
  });
});
```

تستقبل دالة (function) الـ schema الممرَّرة إلى `applyEach()` كائن `SchemaPathTree` محدد النطاق بعنصر واحد من المصفوفة. وتنطبق القواعد المصرَّح بها داخلها على كل عنصر في المصفوفة، بما في ذلك العناصر المضافة بعد إنشاء النموذج.

### الجمع بين `applyEach()` والـ schemas القابلة لإعادة الاستخدام {#combining-applyeach-with-reusable-schemas}

بما أن `applyEach()` تقبل كائن `Schema`، يمكنك استخراج القواعد الخاصة بالعنصر إلى schema قابل لإعادة الاستخدام ومشاركتها بين النماذج:

```ts
const lineItemSchema = schema<LineItem>((item) => {
  required(item.name);
  min(item.quantity, 1);
});

orderForm = form(this.orderModel, (schemaPath) => {
  required(schemaPath.title);
  applyEach(schemaPath.items, lineItemSchema);
});

invoiceForm = form(this.invoiceModel, (schemaPath) => {
  required(schemaPath.invoiceNumber);
  applyEach(schemaPath.lineItems, lineItemSchema);
});
```

TIP: لمعرفة المزيد عن التحقق (validation) من عناصر المصفوفة (array)، بما في ذلك رسائل الخطأ المخصصة لكل حقل، راجع [دليل التحقق](guide/forms/signals/validation).

## الخطوات التالية {#next-steps}

لمعرفة المزيد عن Signal Forms، اطّلع على هذه الأدلة ذات الصلة:

- [إضافة منطق النموذج](guide/forms/signals/form-logic) - تعرّف على كيفية إضافة المنطق الشرطي والسلوك الديناميكي والـ metadata إلى نماذجك
- [التحقق](guide/forms/signals/validation) - تعرّف على قواعد التحقق (validation) ومعالجة الأخطاء
- [العمليات غير المتزامنة](guide/forms/signals/async-operations) - تعرّف على كيفية معالجة إرسال النموذج والتحقق غير المتزامن (asynchronous)
