# استقبال البيانات بخصائص المُدخلات

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular. وإن كنت معتادًا على أطر عمل ويب أخرى، فإن خصائص المُدخلات (input) تشبه _props_.

عند استخدامك مكوّنًا (component)، غالبًا ما تريد تمرير بعض البيانات إليه. يحدد المكوّن البيانات التي يقبلها بالتصريح عن
**المُدخلات**:

```ts {highlight:[6]}
import {Component, input} from '@angular/core';

@Component(/* ... */)
export class CustomSlider {
  // Declare an input named 'value' with a default value of zero.
  value = input(0);
}
```

يتيح لك ذلك إجراء الربط (binding) بالخاصية في القالب (template):

```angular-html
<custom-slider [value]="50" />
```

إذا كان للمُدخل قيمة افتراضية، فإن TypeScript يستنتج النوع من القيمة الافتراضية:

```ts
@Component(/* ... */)
export class CustomSlider {
  // TypeScript infers that this input is a number, returning InputSignal<number>.
  value = input(0);
}
```

يمكنك التصريح صراحةً بنوع المُدخل بتحديد معامل نوع عام (generic) للدالة.

إذا لم يُعيَّن مُدخل ليست له قيمة افتراضية، فإن قيمته تكون `undefined`:

```ts
@Component(/* ... */)
export class CustomSlider {
  // Produces an InputSignal<number | undefined> because `value` may not be set.
  value = input<number>();
}
```

**يسجّل Angular المُدخلات بشكل ثابت في وقت التصريف (compile)**. لا يمكن إضافة المُدخلات أو إزالتها في وقت التشغيل.

للدالة `input` معنى خاص لدى مصرِّف Angular. **لا يمكنك استدعاء `input` إلا في مُهيِّئات خصائص المكوّنات والموجّهات.**

عند توسيع صنف مكوّن، **يرث الصنف الابن المُدخلات.**

**أسماء المُدخلات حساسة لحالة الأحرف.**

## قراءة المُدخلات {#reading-inputs}

تُرجع الدالة `input` كائنًا من نوع `InputSignal`. يمكنك قراءة القيمة باستدعاء الإشارة (signal):

```ts {highlight:[9]}
import {Component, input, computed} from '@angular/core';

@Component(/* ... */)
export class CustomSlider {
  // Declare an input named 'value' with a default value of zero.
  value = input(0);

  // Create a computed expression that reads the value input
  label = computed(() => `The slider's value is ${this.value()}`);
}
```

الإشارات التي تنشئها الدالة `input` للقراءة فقط.

## المُدخلات المطلوبة {#required-inputs}

يمكنك التصريح بأن المُدخل `required` باستدعاء `input.required` بدلًا من `input`:

```ts {highlight:[4]}
@Component(/* ... */)
export class CustomSlider {
  // Declare a required input named value. Returns an `InputSignal<number>`.
  value = input.required<number>();
}
```

يفرض Angular أنه _يجب_ تعيين المُدخلات المطلوبة عند استخدام المكوّن في قالب. فإذا حاولت استخدام مكوّن دون تحديد جميع مُدخلاته المطلوبة، يُبلغ Angular عن خطأ في وقت البناء.

لا تتضمن المُدخلات المطلوبة `undefined` تلقائيًا في المعامل العام للكائن `InputSignal` المُرجَع.

## إعداد المُدخلات {#configuring-inputs}

تقبل الدالة `input` كائن إعدادات كمعامل ثانٍ يتيح لك تغيير طريقة عمل ذلك المُدخل.

### تحويلات المُدخلات {#input-transforms}

يمكنك تحديد دالة `transform` لتغيير قيمة المُدخل عندما يعيّنها Angular.

```ts {highlight:[6]}
@Component({
  selector: 'custom-slider',
  /*...*/
})
export class CustomSlider {
  label = input('', {transform: trimString});
}

function trimString(value: string | undefined): string {
  return value?.trim() ?? '';
}
```

```angular-html
<custom-slider [label]="systemVolume" />
```

في المثال أعلاه، كلما تغيرت قيمة `systemVolume`، يشغّل Angular الدالة `trimString` ويعيّن النتيجة إلى `label`.

أكثر حالات استخدام تحويلات المُدخلات شيوعًا هي قبول نطاق أوسع من أنواع القيم في القوالب، وغالبًا ما يشمل ذلك `null` و`undefined`.

**يجب أن تكون دالة تحويل المُدخل قابلة للتحليل الثابت في وقت البناء.** لا يمكنك تعيين دوال التحويل بشكل شرطي أو نتيجةً لتقييم تعبير.

**يجب أن تكون دوال تحويل المُدخلات دائمًا [دوال نقية](https://en.wikipedia.org/wiki/Pure_function).** فالاعتماد على حالة من خارج دالة التحويل قد يؤدي إلى سلوك غير متوقع.

#### التحقق من الأنواع {#type-checking}

عندما تحدد تحويلًا لمُدخل، فإن نوع معامل دالة التحويل يحدد أنواع القيم التي يمكن تعيينها للمُدخل في القالب.

```ts
@Component(/* ... */)
export class CustomSlider {
  widthPx = input('', {transform: appendPx});
}

function appendPx(value: number): string {
  return `${value}px`;
}
```

في المثال أعلاه، يقبل المُدخل `widthPx` قيمة من نوع `number` بينما تُرجع خاصية `InputSignal` قيمة من نوع `string`.

#### التحويلات المدمجة {#built-in-transformations}

يتضمن Angular دالتي تحويل مدمجتين لأكثر حالتين شيوعًا: تحويل القيم إلى قيم منطقية وإلى أرقام.

```ts
import {Component, input, booleanAttribute, numberAttribute} from '@angular/core';

@Component(/* ... */)
export class CustomSlider {
  disabled = input(false, {transform: booleanAttribute});
  value = input(0, {transform: numberAttribute});
}
```

تحاكي `booleanAttribute` سلوك [السمات المنطقية](https://developer.mozilla.org/docs/Glossary/Boolean/HTML) القياسية في HTML، حيث يدل
_وجود_ السمة على القيمة "true". غير أن `booleanAttribute` في Angular تعامل السلسلة النصية الحرفية `"false"` على أنها القيمة المنطقية `false`.

تحاول `numberAttribute` تحليل القيمة المعطاة إلى رقم، وتنتج `NaN` إذا فشل التحليل.

### الأسماء المستعارة للمُدخلات {#input-aliases}

يمكنك تحديد الخيار `alias` لتغيير اسم المُدخل في القوالب.

```ts {highlight:[3]}
@Component(/* ... */)
export class CustomSlider {
  value = input(0, {alias: 'sliderValue'});
}
```

```angular-html
<custom-slider [sliderValue]="50" />
```

لا يؤثر هذا الاسم المستعار على استخدام الخاصية في شيفرة TypeScript.

ورغم أنه ينبغي عمومًا تجنب استخدام الأسماء البديلة لمُدخلات المكوّنات، فقد تكون هذه الميزة مفيدة لإعادة تسمية الخصائص مع الإبقاء على اسم بديل للاسم الأصلي، أو لتجنب التعارض مع أسماء خصائص عناصر DOM الأصلية.

## مُدخلات النموذج {#model-inputs}

**مُدخلات النموذج (model inputs)** نوع خاص من المُدخلات يتيح للمكوّن نشر القيم الجديدة إلى مكوّنه الأب.

عند إنشاء مكوّن، يمكنك تعريف مُدخل نموذج بطريقة مشابهة لإنشاء مُدخل عادي.

كلا نوعي المُدخلات يسمحان لمن يستخدمهما بربط قيمة بالخاصية. غير أن **مُدخلات النموذج تسمح لمؤلف المكوّن بكتابة القيم في الخاصية**. وإذا كانت الخاصية مربوطة بربط ثنائي الاتجاه، تنتشر القيمة الجديدة إلى ذلك الربط.

```ts
@Component(/* ... */)
export class CustomSlider {
  // Define a model input named "value".
  value = model(0);

  increment() {
    // Update the model input with a new value, propagating the value to any bindings.
    this.value.update((oldValue) => oldValue + 10);
  }
}

@Component({
  /* ... */
  // Using the two-way binding syntax means that any changes to the slider's
  // value automatically propagate back to the `volume` signal.
  // Note that this binding uses the signal *instance*, not the signal value.
  template: `<custom-slider [(value)]="volume" />`,
})
export class MediaControls {
  // Create a writable signal for the `volume` local state.
  volume = signal(0);
}
```

في المثال أعلاه، يستطيع `CustomSlider` كتابة القيم في مُدخل النموذج `value` الخاص به، فينشر هذه القيم بعدها إلى الإشارة `volume` في `MediaControls`. يُبقي هذا الربط قيمتي `value` و`volume` متزامنتين. لاحظ أن الربط يمرر نسخة (instance) الإشارة `volume`، لا _قيمة_ الإشارة.

أما في الجوانب الأخرى، فتعمل مُدخلات النموذج بطريقة مشابهة للمُدخلات العادية. يمكنك قراءة القيمة باستدعاء دالة الإشارة، بما في ذلك داخل [السياقات التفاعلية](guide/signals#reactive-contexts) مثل `computed` و`effect`.

راجع [الربط ثنائي الاتجاه](guide/templates/two-way-binding) لمزيد من التفاصيل حول الربط ثنائي الاتجاه في القوالب.

### الربط ثنائي الاتجاه مع الخصائص العادية {#two-way-binding-with-plain-properties}

يمكنك ربط خاصية JavaScript عادية بمُدخل نموذج.

```angular-ts
@Component({
  /* ... */
  // `value` is a model input.
  // The parenthesis-inside-square-brackets syntax (aka "banana-in-a-box") creates a two-way binding
  template: '<custom-slider [(value)]="volume" />',
})
export class MediaControls {
  protected volume = 0;
}
```

في المثال أعلاه، يستطيع `CustomSlider` كتابة القيم في مُدخل النموذج `value` الخاص به، فينشر هذه القيم بعدها إلى الخاصية `volume` في `MediaControls`. يُبقي هذا الربط قيمتي `value` و`volume` متزامنتين.

### أحداث `change` الضمنية {#implicit-change-events}

عندما تصرّح عن مُدخل نموذج في مكوّن أو موجّه (directive)، ينشئ Angular تلقائيًا [مُخرجًا](guide/components/outputs) (output) مقابلًا لذلك النموذج. اسم المُخرج هو اسم مُدخل النموذج مع إلحاق "Change" به.

```ts
@Directive(/* ... */)
export class CustomCheckbox {
  // This automatically creates an output named "checkedChange".
  // Can be subscribed to using `(checkedChange)="handler()"` in the template.
  checked = model(false);
}
```

يُصدر Angular حدث التغيير هذا كلما كتبت قيمة جديدة في مُدخل النموذج باستدعاء الدالة `set` أو `update` الخاصة به.

راجع [الأحداث المخصصة باستخدام المُخرجات](guide/components/outputs) لمزيد من التفاصيل حول المُخرجات.

### تخصيص مُدخلات النموذج {#customizing-model-inputs}

يمكنك تعليم مُدخل النموذج على أنه [مطلوب](#required-inputs) أو منحه [اسمًا مستعارًا](#input-aliases) بالطريقة نفسها المتبعة مع المُدخل العادي.

لا تدعم مُدخلات النموذج تحويلات المُدخلات.

### متى تستخدم مُدخلات النموذج {#when-to-use-model-inputs}

استخدم مُدخلات النموذج عندما تريد أن يدعم المكوّن الربط ثنائي الاتجاه. ويكون ذلك مناسبًا عادةً عندما يكون الغرض من المكوّن تعديل قيمة بناءً على تفاعل المستخدم. وفي الأغلب، ينبغي لعناصر التحكم المخصصة في النماذج، مثل منتقي التاريخ أو مربع التحرير والسرد (combobox)، أن تستخدم مُدخلات النموذج لقيمتها الأساسية.

## اختيار أسماء المُدخلات {#choosing-input-names}

تجنب اختيار أسماء مُدخلات تتعارض مع خصائص عناصر DOM مثل HTMLElement. فتعارض الأسماء يسبب التباسًا حول ما إذا كانت الخاصية المربوطة تنتمي إلى المكوّن أم إلى عنصر DOM.

تجنب إضافة بادئات لمُدخلات المكوّنات كما تفعل مع محدِّدات (selectors) المكوّنات. فبما أن العنصر الواحد لا يستضيف إلا مكوّنًا واحدًا، يمكن افتراض أن أي خصائص مخصصة تنتمي إلى المكوّن.

## التصريح عن المُدخلات بالمزخرِف `@Input` {#declaring-inputs-with-the-input-decorator}

TIP: رغم أن فريق Angular يوصي باستخدام الدالة `input` المعتمدة على الإشارات في المشاريع الجديدة، فإن واجهة `@Input` الأصلية المعتمدة على المزخرِفات تظل مدعومة بالكامل.

يمكنك بدلًا من ذلك التصريح عن مُدخلات المكوّن بإضافة المزخرِف (decorator) `@Input` إلى خاصية:

```ts {highlight:[3]}
@Component(/* ... */)
export class CustomSlider {
  @Input() value = 0;
}
```

الربط بالمُدخل متطابق في المُدخلات المعتمدة على الإشارات والمعتمدة على المزخرِفات:

```angular-html
<custom-slider [value]="50" />
```

### تخصيص المُدخلات المعتمدة على المزخرِفات {#customizing-decorator-based-inputs}

يقبل المزخرِف `@Input` كائن إعدادات يتيح لك تغيير طريقة عمل ذلك المُدخل.

#### المُدخلات المطلوبة {#required-inputs-decorator}

يمكنك تحديد الخيار `required` لفرض أن يكون لمُدخل معين قيمة دائمًا.

```ts {highlight:[3]}
@Component(/* ... */)
export class CustomSlider {
  @Input({required: true}) value = 0;
}
```

إذا حاولت استخدام مكوّن دون تحديد جميع مُدخلاته المطلوبة، يُبلغ Angular عن خطأ في وقت البناء.

#### تحويلات المُدخلات {#input-transforms-decorator}

يمكنك تحديد دالة `transform` لتغيير قيمة المُدخل عندما يعيّنها Angular. تعمل دالة التحويل هذه بطريقة مطابقة لدوال التحويل الخاصة بالمُدخلات المعتمدة على الإشارات الموضحة أعلاه.

```ts {highlight:[6]}
@Component({
  selector: 'custom-slider',
  ...
})
export class CustomSlider {
  @Input({transform: trimString}) label = '';
}

function trimString(value: string | undefined) {
  return value?.trim() ?? '';
}
```

#### الأسماء المستعارة للمُدخلات {#input-aliases-decorator}

يمكنك تحديد الخيار `alias` لتغيير اسم المُدخل في القوالب.

```ts {highlight:[3]}
@Component(/* ... */)
export class CustomSlider {
  @Input({alias: 'sliderValue'}) value = 0;
}
```

```angular-html
<custom-slider [sliderValue]="50" />
```

يقبل المزخرِف `@Input` أيضًا الاسم المستعار كمعامل أول له بدلًا من كائن الإعدادات.

تعمل الأسماء المستعارة للمُدخلات بالطريقة نفسها المتبعة مع المُدخلات المعتمدة على الإشارات الموضحة أعلاه.

### المُدخلات ذات دوال الجلب والتعيين {#inputs-with-getters-and-setters}

عند استخدام المُدخلات المعتمدة على المزخرِفات، يمكن لخاصية مُنفَّذة بدالة جلب (getter) ودالة تعيين (setter) أن تكون مُدخلًا:

```ts
export class CustomSlider {
  @Input()
  get value(): number {
    return this.internalValue;
  }

  set value(newValue: number) {
    this.internalValue = newValue;
  }

  private internalValue = 0;
}
```

بل يمكنك إنشاء مُدخل _للكتابة فقط_ بتعريف دالة تعيين عامة وحدها:

```ts
export class CustomSlider {
  @Input()
  set value(newValue: number) {
    this.internalValue = newValue;
  }

  private internalValue = 0;
}
```

**فضّل استخدام تحويلات المُدخلات على دوال الجلب والتعيين** إن أمكن.

تجنب دوال الجلب والتعيين المعقدة أو المكلفة. فقد يستدعي Angular دالة تعيين المُدخل عدة مرات، مما قد يؤثر سلبًا على أداء التطبيق إذا كانت دالة التعيين تنفذ أي سلوك مكلف، مثل التلاعب بـ DOM.

## تحديد المُدخلات في المزخرِف `@Component` {#specify-inputs-in-the-component-decorator}

بالإضافة إلى المزخرِف `@Input`، يمكنك أيضًا تحديد مُدخلات المكوّن باستخدام الخاصية `inputs` في المزخرِف `@Component`. قد يكون هذا مفيدًا عندما يرث المكوّن خاصية من صنف أساسي:

```ts {highlight:[4]}
// `CustomSlider` inherits the `disabled` property from `BaseSlider`.
@Component({
  ...,
  inputs: ['disabled'],
})
export class CustomSlider extends BaseSlider { }
```

ويمكنك كذلك تحديد اسم بديل لمُدخل في قائمة `inputs` بوضع الاسم البديل بعد نقطتين رأسيتين في السلسلة النصية:

```ts {highlight:[4]}
// `CustomSlider` inherits the `disabled` property from `BaseSlider`.
@Component({
  ...,
  inputs: ['disabled: sliderDisabled'],
})
export class CustomSlider extends BaseSlider { }
```
