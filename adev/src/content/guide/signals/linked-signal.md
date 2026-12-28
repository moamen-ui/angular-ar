# الحالة التابعة باستخدام `linkedSignal`

يمكنك استخدام الدالة `signal` للاحتفاظ بحالة ما في شيفرة Angular. وأحيانًا تعتمد هذه الحالة على حالة _أخرى_. تخيّل مثلًا مكوّنًا (component) يتيح للمستخدم اختيار طريقة شحن لطلب:

```typescript
@Component({
  /* ... */
})
export class ShippingMethodPicker {
  shippingOptions: Signal<ShippingMethod[]> = getShippingOptions();

  // Select the first shipping option by default.
  selectedOption = signal(this.shippingOptions()[0]);

  changeShipping(newOptionIndex: number) {
    this.selectedOption.set(this.shippingOptions()[newOptionIndex]);
  }
}
```

في هذا المثال، تكون القيمة الافتراضية لـ `selectedOption` هي الخيار الأول، لكنها تتغير إذا اختار المستخدم خيارًا آخر. غير أن `shippingOptions` إشارة (signal)، وقد تتغير قيمتها! فإذا تغيرت `shippingOptions`، فقد تحتوي `selectedOption` على قيمة لم تعد خيارًا صالحًا.

**تتيح لك الدالة `linkedSignal` إنشاء إشارة تحتفظ بحالة _مرتبطة_ ارتباطًا جوهريًا بحالة أخرى.** وبالعودة إلى المثال أعلاه، يمكن أن تحل `linkedSignal` محل `signal`:

```ts
@Component({
  /* ... */
})
export class ShippingMethodPicker {
  shippingOptions: Signal<ShippingMethod[]> = getShippingOptions();

  // Initialize selectedOption to the first shipping option.
  selectedOption = linkedSignal(() => this.shippingOptions()[0]);

  changeShipping(index: number) {
    this.selectedOption.set(this.shippingOptions()[index]);
  }
}
```

تعمل `linkedSignal` بطريقة مشابهة لـ `signal` مع اختلاف جوهري واحد: فبدلًا من تمرير قيمة افتراضية، تمرّر _دالة حساب_، تمامًا مثل `computed`. وعندما تتغير قيمة الحساب، تتغير قيمة `linkedSignal` إلى نتيجة الحساب. يساعد هذا على ضمان أن تحتوي `linkedSignal` دائمًا على قيمة صالحة.

يوضّح المثال التالي كيف يمكن أن تتغير قيمة `linkedSignal` بناءً على الحالة المرتبطة بها:

```ts
const shippingOptions = signal(['Ground', 'Air', 'Sea']);
const selectedOption = linkedSignal(() => shippingOptions()[0]);
console.log(selectedOption()); // 'Ground'

selectedOption.set(shippingOptions()[2]);
console.log(selectedOption()); // 'Sea'

shippingOptions.set(['Email', 'Will Call', 'Postal service']);
console.log(selectedOption()); // 'Email'
```

## مراعاة الحالة السابقة {#accounting-for-previous-state}

في بعض الحالات، يحتاج الحساب الخاص بـ `linkedSignal` إلى مراعاة القيمة السابقة لـ `linkedSignal`.

في المثال أعلاه، تعود `selectedOption` دائمًا إلى الخيار الأول عند تغيّر `shippingOptions`. لكنك قد ترغب في الحفاظ على اختيار المستخدم إذا كان الخيار الذي اختاره ما يزال موجودًا في القائمة. ولتحقيق ذلك، يمكنك إنشاء `linkedSignal` مع فصل _المصدر_ (source) عن _الحساب_ (computation):

```ts
interface ShippingMethod {
  id: number;
  name: string;
}

@Component({
  /* ... */
})
export class ShippingMethodPicker {
  constructor() {
    this.changeShipping(2);
    this.changeShippingOptions();
    console.log(this.selectedOption()); // {"id":2,"name":"Sea"}
  }

  shippingOptions = signal<ShippingMethod[]>([
    {id: 0, name: 'Ground'},
    {id: 1, name: 'Air'},
    {id: 2, name: 'Sea'},
  ]);

  selectedOption = linkedSignal<ShippingMethod[], ShippingMethod>({
    // `selectedOption` is set to the `computation` result whenever this `source` changes.
    source: this.shippingOptions,
    computation: (newOptions, previous) => {
      // If the newOptions contain the previously selected option, preserve that selection.
      // Otherwise, default to the first option.
      return newOptions.find((opt) => opt.id === previous?.value.id) ?? newOptions[0];
    },
  });

  changeShipping(index: number) {
    this.selectedOption.set(this.shippingOptions()[index]);
  }

  changeShippingOptions() {
    this.shippingOptions.set([
      {id: 0, name: 'Email'},
      {id: 1, name: 'Postal Service'},
      {id: 2, name: 'Sea'},
    ]);
  }
}
```

عند إنشاء `linkedSignal`، يمكنك تمرير كائن يحتوي على الخاصيتين المنفصلتين `source` و`computation` بدلًا من تقديم دالة حساب فقط.

يمكن أن تكون `source` أي إشارة، مثل `computed` أو مُدخل (`input`) لمكوّن. وتُحدِّث `linkedSignal` قيمتها عند تغيّر `source` أو عند تغيّر أي إشارة يُشار إليها داخل `computation`، محدِّثةً قيمتها بنتيجة دالة `computation` المقدَّمة.

أما `computation` فهي دالة تستقبل القيمة الجديدة لـ `source` وكائنًا باسم `previous`. ولكائن `previous` خاصيتان: `previous.source` وهي القيمة السابقة لـ `source`، و`previous.value` وهي القيمة السابقة لـ `linkedSignal`. يمكنك استخدام هاتين القيمتين السابقتين لتحديد النتيجة الجديدة للحساب.

HELPFUL: عند استخدام المعامل `previous`، من الضروري تحديد وسائط الأنواع العامة (generic) لـ `linkedSignal` صراحةً. يقابل النوع العام الأول نوع `source`، ويحدد النوع العام الثاني نوع مُخرج `computation`.

## مقارنة مساواة مخصصة {#custom-equality-comparison}

يمكن إعداد `linkedSignal`، مثل أي إشارة أخرى، بدالة مساواة مخصصة. تستخدم التبعيات (dependencies) اللاحقة هذه الدالة لتحديد ما إذا كانت قيمة `linkedSignal` (نتيجة الحساب) قد تغيرت:

```typescript
const activeUser = signal({id: 123, name: 'Morgan', isAdmin: true});

const activeUserEditCopy = linkedSignal(() => activeUser(), {
  // Consider the user as the same if it's the same `id`.
  equal: (a, b) => a.id === b.id,
});

// Or, if separating `source` and `computation`
const activeUserEditCopy = linkedSignal({
  source: activeUser,
  computation: (user) => user,
  equal: (a, b) => a.id === b.id,
});
```

## تخصيص عملية set {#customizing-the-set-operation}

قد ترغب أحيانًا في أن تنقل العمليتان `set` و`update` الخاصتان بـ `linkedSignal` القيمة الجديدة إلى مصدر الحقيقة (source of truth) بدلًا من تحديث قيمة `linkedSignal` مباشرة. يمكنك تخصيص هذا السلوك بتمرير دالة `set` ضمن الخيارات.

تستقبل دالة `set` المخصصة وسيطين:

1. القيمة الجديدة التي يجري تعيينها.
2. دالة `rawSet`، ويمكنك استدعاؤها لتحديث الحالة الداخلية لـ `linkedSignal` مباشرةً (بما يطابق السلوك الافتراضي).

NOTE: يتيح لك استخدام `rawSet` تحديث قيمة `linkedSignal` مباشرةً. وقد يفيد ذلك في منع تنفيذ الحساب، مثلًا إذا كان اشتقاقًا مكلفًا وكنت تعرف النتيجة مسبقًا.

### نقل القيمة الجديدة إلى إشارة المصدر {#writing-back-to-a-source-signal}

تأمّل مكوّنًا يعرض درجة الحرارة بالفهرنهايت ويتيح تعديلها، لكنه يستخدم إشارة بالدرجة المئوية (Celsius) بوصفها مصدر الحقيقة:

```typescript
const tempC = signal(0);
const tempF = linkedSignal(() => (tempC() * 9) / 5 + 32, {
  set: (valF) => tempC.set(((valF - 32) * 5) / 9),
});

console.log(tempF()); // 32

// Setting Fahrenheit updates Celsius, which reactively updates Fahrenheit
tempF.set(212);
console.log(tempC()); // 100
console.log(tempF()); // 212
```

### تحديث خاصية داخل كائن أب {#updating-a-property-inside-a-parent-object}

من السيناريوهات الشائعة الأخرى تحديث خاصية محددة داخل كائن أب. يُحتفظ بالكائن الأب في إشارة، وترتبط أنت بخاصية متداخلة:

```typescript
interface Order {
  id: number;
  shippingMethod: string;
}

const order = signal<Order>({
  id: 42,
  shippingMethod: 'Ground',
});

const shippingMethod = linkedSignal(() => order().shippingMethod, {
  set: (newMethod) => {
    // Perform an immutable update to write the change back to the order
    order.update((currentOrder) => ({
      ...currentOrder,
      shippingMethod: newMethod,
    }));
  },
});

console.log(shippingMethod()); // 'Ground'

// Updating the shippingMethod updates the parent order object
shippingMethod.set('Air');
console.log(order()); // { id: 42, shippingMethod: 'Air' }
console.log(shippingMethod()); // 'Air'
```
