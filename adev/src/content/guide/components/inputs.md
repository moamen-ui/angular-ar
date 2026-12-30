# استقبال البيانات بخصائص الـ input

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular. وإن كنت معتادًا على أطر عمل (framework) ويب أخرى، فإن خصائص الـ input تشبه _props_.

عند استخدامك component، غالبًا ما تريد تمرير بعض البيانات إليه. يحدد الـ component البيانات التي يقبلها بالتصريح عن
**الـ inputs**:

```ts {highlight:[6]}
import {Component, input} from '@angular/core';

@Component(/* ... */)
export class CustomSlider {
  // Declare an input named 'value' with a default value of zero.
  value = input(0);
}
```

يتيح لك ذلك إجراء الربط بالخاصية (property) في الـ template:

```angular-html
<custom-slider [value]="50" />
```

إذا كان للـ input قيمة افتراضية، فإن TypeScript يستنتج النوع (type) من القيمة الافتراضية:

```ts
@Component(/* ... */)
export class CustomSlider {
  // TypeScript infers that this input is a number, returning InputSignal<number>.
  value = input(0);
}
```

يمكنك التصريح صراحةً بنوع الـ input بتحديد معامل (parameter) من نوع generic للدالة (function).

إذا لم يُعيَّن input ليست له قيمة افتراضية، فإن قيمته تكون `undefined`:

```ts
@Component(/* ... */)
export class CustomSlider {
  // Produces an InputSignal<number | undefined> because `value` may not be set.
  value = input<number>();
}
```

**يسجّل Angular الـ inputs بشكل ثابت (static) في وقت التصريف (compile time)**. لا يمكن إضافة الـ inputs أو إزالتها في وقت التشغيل (runtime).

للدالة `input` معنى خاص لدى المصرِّف (compiler) في Angular. **لا يمكنك استدعاء `input` إلا في مُهيِّئات خصائص الـ components والـ directives.**

عند توسيع صنف (class) الـ component، **يرث الصنف الابن (child) الـ inputs.**

**أسماء الـ inputs حساسة لحالة الأحرف.**

## قراءة الـ inputs {#reading-inputs}

تُرجع الدالة `input` كائنًا (object) من نوع `InputSignal`. يمكنك قراءة القيمة باستدعاء الـ signal:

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

الـ signals التي تنشئها الدالة `input` للقراءة فقط.

## الـ inputs المطلوبة {#required-inputs}

يمكنك التصريح بأن الـ input `required` باستدعاء `input.required` بدلًا من `input`:

```ts {highlight:[4]}
@Component(/* ... */)
export class CustomSlider {
  // Declare a required input named value. Returns an `InputSignal<number>`.
  value = input.required<number>();
}
```

يفرض Angular أنه _يجب_ تعيين الـ inputs المطلوبة عند استخدام الـ component في الـ template. فإذا حاولت استخدام component دون تحديد جميع الـ inputs المطلوبة له، يُبلغ Angular عن خطأ في وقت البناء (build time).

لا تتضمن الـ inputs المطلوبة `undefined` تلقائيًا في الـ generic parameter الخاص بالكائن `InputSignal` المُرجَع.

## إعداد الـ inputs {#configuring-inputs}

تقبل الدالة `input` كائن (object) إعدادات كمعامل (parameter) ثانٍ يتيح لك تغيير طريقة عمل ذلك الـ input.

### تحويلات الـ inputs {#input-transforms}

يمكنك تحديد دالة (function) `transform` لتغيير قيمة الـ input عندما يعيّنها Angular.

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

أكثر حالات استخدام تحويلات الـ inputs شيوعًا هي قبول نطاق أوسع من أنواع القيم في الـ templates، وغالبًا ما يشمل ذلك `null` و`undefined`.

**يجب أن تكون دالة تحويل الـ input قابلة للتحليل الثابت (static) في وقت البناء (build time).** لا يمكنك تعيين دوال التحويل بشكل شرطي أو نتيجةً لتقييم تعبير (expression).

**يجب أن تكون دوال تحويل الـ inputs دائمًا [دوال نقية](https://en.wikipedia.org/wiki/Pure_function) (pure function).** فالاعتماد على حالة (state) من خارج دالة التحويل قد يؤدي إلى سلوك غير متوقع.

#### التحقق من الأنواع {#type-checking}

عندما تحدد تحويلًا لـ input، فإن نوع (type) معامل (parameter) دالة (function) التحويل يحدد أنواع القيم التي يمكن تعيينها للـ input في الـ template.

```ts
@Component(/* ... */)
export class CustomSlider {
  widthPx = input('', {transform: appendPx});
}

function appendPx(value: number): string {
  return `${value}px`;
}
```

في المثال أعلاه، يقبل الـ input `widthPx` قيمة من نوع `number` بينما تُرجع خاصية (property) `InputSignal` قيمة من نوع `string`.

#### التحويلات المدمجة {#built-in-transformations}

يتضمن Angular دالتي تحويل مدمجتين لأكثر حالتين شيوعًا: تحويل القيم إلى قيم منطقية (boolean) وإلى أرقام.

```ts
import {Component, input, booleanAttribute, numberAttribute} from '@angular/core';

@Component(/* ... */)
export class CustomSlider {
  disabled = input(false, {transform: booleanAttribute});
  value = input(0, {transform: numberAttribute});
}
```

تحاكي `booleanAttribute` سلوك [السمات (attribute) المنطقية](https://developer.mozilla.org/docs/Glossary/Boolean/HTML) القياسية في HTML، حيث يدل
_وجود_ السمة على القيمة "true". غير أن `booleanAttribute` في Angular تعامل السلسلة النصية الحرفية `"false"` على أنها القيمة المنطقية `false`.

تحاول `numberAttribute` تحليل القيمة المعطاة إلى رقم، وتنتج `NaN` إذا فشل التحليل.

### الأسماء المستعارة للـ inputs {#input-aliases}

يمكنك تحديد الخيار `alias` لتغيير اسم الـ input في الـ templates.

```ts {highlight:[3]}
@Component(/* ... */)
export class CustomSlider {
  value = input(0, {alias: 'sliderValue'});
}
```

```angular-html
<custom-slider [sliderValue]="50" />
```

لا يؤثر هذا الاسم المستعار على استخدام الخاصية (property) في شيفرة TypeScript.

ورغم أنه ينبغي عمومًا تجنب استخدام الأسماء البديلة للـ inputs في الـ components، فقد تكون هذه الميزة مفيدة لإعادة تسمية الخصائص مع الإبقاء على اسم بديل للاسم الأصلي، أو لتجنب التعارض مع أسماء خصائص عناصر (element) DOM الأصلية.

## الـ model inputs {#model-inputs}

**الـ model inputs** نوع خاص من الـ inputs يتيح للـ component نشر القيم الجديدة إلى الـ component الأب (parent).

عند إنشاء component، يمكنك تعريف model input بطريقة مشابهة لإنشاء input عادي.

كلا نوعي الـ inputs يسمحان لمن يستخدمهما بربط قيمة بالخاصية (property). غير أن **الـ model inputs تسمح لمؤلف الـ component بكتابة القيم في الخاصية**. وإذا كانت الخاصية مربوطة بـ two-way binding، تنتشر القيمة الجديدة إلى ذلك الـ binding.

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

في المثال أعلاه، يستطيع `CustomSlider` كتابة القيم في الـ model input `value` الخاص به، فينشر هذه القيم بعدها إلى الـ signal `volume` في `MediaControls`. يُبقي هذا الـ binding قيمتي `value` و`volume` متزامنتين. لاحظ أن الـ binding يمرر نسخة الـ signal `volume`، لا _قيمة_ الـ signal.

أما في الجوانب الأخرى، فتعمل الـ model inputs بطريقة مشابهة للـ inputs العادية. يمكنك قراءة القيمة باستدعاء دالة (function) الـ signal، بما في ذلك داخل [السياقات التفاعلية](guide/signals#reactive-contexts) (reactive context) مثل `computed` و`effect`.

راجع [الـ two-way binding](guide/templates/two-way-binding) لمزيد من التفاصيل حول الـ two-way binding في الـ templates.

### الـ two-way binding مع الخصائص العادية {#two-way-binding-with-plain-properties}

يمكنك ربط خاصية (property) JavaScript عادية بـ model input.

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

في المثال أعلاه، يستطيع `CustomSlider` كتابة القيم في الـ model input `value` الخاص به، فينشر هذه القيم بعدها إلى الخاصية `volume` في `MediaControls`. يُبقي هذا الـ binding قيمتي `value` و`volume` متزامنتين.

### أحداث `change` الضمنية {#implicit-change-events}

عندما تصرّح عن model input في component أو directive، ينشئ Angular تلقائيًا [output](guide/components/outputs) مقابلًا لذلك الـ model. اسم الـ output هو اسم الـ model input مع إلحاق "Change" به.

```ts
@Directive(/* ... */)
export class CustomCheckbox {
  // This automatically creates an output named "checkedChange".
  // Can be subscribed to using `(checkedChange)="handler()"` in the template.
  checked = model(false);
}
```

يُصدر Angular حدث (event) التغيير هذا كلما كتبت قيمة جديدة في الـ model input باستدعاء الدالة `set` أو `update` الخاصة به.

راجع [الأحداث المخصصة باستخدام الـ outputs](guide/components/outputs) لمزيد من التفاصيل حول الـ outputs.

### تخصيص الـ model inputs {#customizing-model-inputs}

يمكنك تعليم model input على أنه [مطلوب](#required-inputs) أو منحه [اسمًا مستعارًا](#input-aliases) بالطريقة نفسها المتبعة مع الـ input العادي.

لا تدعم الـ model inputs تحويلات الـ inputs.

### متى تستخدم الـ model inputs {#when-to-use-model-inputs}

استخدم الـ model inputs عندما تريد أن يدعم الـ component الـ two-way binding. ويكون ذلك مناسبًا عادةً عندما يكون الغرض من الـ component تعديل قيمة بناءً على تفاعل المستخدم. وفي الأغلب، ينبغي للـ form controls المخصصة، مثل منتقي التاريخ أو مربع التحرير والسرد (combobox)، أن تستخدم الـ model inputs لقيمتها الأساسية.

## اختيار أسماء الـ inputs {#choosing-input-names}

تجنب اختيار أسماء inputs تتعارض مع خصائص (property) عناصر (element) DOM مثل HTMLElement. فتعارض الأسماء يسبب التباسًا حول ما إذا كانت الخاصية المربوطة تنتمي إلى الـ component أم إلى عنصر DOM.

تجنب إضافة بادئات للـ inputs في الـ components كما تفعل مع الـ selectors الخاصة بالـ components. فبما أن العنصر الواحد لا يستضيف إلا component واحدًا، يمكن افتراض أن أي خصائص مخصصة تنتمي إلى الـ component.

## التصريح عن الـ inputs بالـ decorator `@Input` {#declaring-inputs-with-the-input-decorator}

TIP: رغم أن فريق Angular يوصي باستخدام الدالة `input` المعتمدة على الـ signals في المشاريع الجديدة، فإن الـ API الأصلي `@Input` المعتمد على الـ decorators يظل مدعومًا بالكامل.

يمكنك بدلًا من ذلك التصريح عن الـ inputs الخاصة بالـ component بإضافة الـ decorator `@Input` إلى خاصية (property):

```ts {highlight:[3]}
@Component(/* ... */)
export class CustomSlider {
  @Input() value = 0;
}
```

الربط بالـ input متطابق في الـ inputs المعتمدة على الـ signals والمعتمدة على الـ decorators:

```angular-html
<custom-slider [value]="50" />
```

### تخصيص الـ inputs المعتمدة على الـ decorators {#customizing-decorator-based-inputs}

يقبل الـ decorator `@Input` كائن (object) إعدادات يتيح لك تغيير طريقة عمل ذلك الـ input.

#### الـ inputs المطلوبة {#required-inputs-decorator}

يمكنك تحديد الخيار `required` لفرض أن يكون لـ input معين قيمة دائمًا.

```ts {highlight:[3]}
@Component(/* ... */)
export class CustomSlider {
  @Input({required: true}) value = 0;
}
```

إذا حاولت استخدام component دون تحديد جميع الـ inputs المطلوبة له، يُبلغ Angular عن خطأ في وقت البناء (build time).

#### تحويلات الـ inputs {#input-transforms-decorator}

يمكنك تحديد دالة (function) `transform` لتغيير قيمة الـ input عندما يعيّنها Angular. تعمل دالة التحويل هذه بطريقة مطابقة لدوال التحويل الخاصة بالـ inputs المعتمدة على الـ signals الموضحة أعلاه.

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

#### الأسماء المستعارة للـ inputs {#input-aliases-decorator}

يمكنك تحديد الخيار `alias` لتغيير اسم الـ input في الـ templates.

```ts {highlight:[3]}
@Component(/* ... */)
export class CustomSlider {
  @Input({alias: 'sliderValue'}) value = 0;
}
```

```angular-html
<custom-slider [sliderValue]="50" />
```

يقبل الـ decorator `@Input` أيضًا الاسم المستعار كمعامل (parameter) أول له بدلًا من كائن (object) الإعدادات.

تعمل الأسماء المستعارة للـ inputs بالطريقة نفسها المتبعة مع الـ inputs المعتمدة على الـ signals الموضحة أعلاه.

### الـ inputs ذات الـ getters والـ setters {#inputs-with-getters-and-setters}

عند استخدام الـ inputs المعتمدة على الـ decorators، يمكن لخاصية (property) مُنفَّذة بـ getter وsetter أن تكون input:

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

بل يمكنك إنشاء input _للكتابة فقط_ بتعريف setter عام وحده:

```ts
export class CustomSlider {
  @Input()
  set value(newValue: number) {
    this.internalValue = newValue;
  }

  private internalValue = 0;
}
```

**فضّل استخدام تحويلات الـ inputs على الـ getters والـ setters** إن أمكن.

تجنب الـ getters والـ setters المعقدة أو المكلفة. فقد يستدعي Angular الـ setter الخاص بالـ input عدة مرات، مما قد يؤثر سلبًا على أداء التطبيق إذا كان الـ setter ينفذ أي سلوك مكلف، مثل التلاعب بالـ DOM.

## تحديد الـ inputs في الـ decorator `@Component` {#specify-inputs-in-the-component-decorator}

بالإضافة إلى الـ decorator `@Input`، يمكنك أيضًا تحديد الـ inputs الخاصة بالـ component باستخدام الخاصية (property) `inputs` في الـ decorator `@Component`. قد يكون هذا مفيدًا عندما يرث الـ component خاصية من صنف (class) أساسي:

```ts {highlight:[4]}
// `CustomSlider` inherits the `disabled` property from `BaseSlider`.
@Component({
  ...,
  inputs: ['disabled'],
})
export class CustomSlider extends BaseSlider { }
```

ويمكنك كذلك تحديد اسم بديل لـ input في قائمة `inputs` بوضع الاسم البديل بعد نقطتين رأسيتين في السلسلة النصية (string):

```ts {highlight:[4]}
// `CustomSlider` inherits the `disabled` property from `BaseSlider`.
@Component({
  ...,
  inputs: ['disabled: sliderDisabled'],
})
export class CustomSlider extends BaseSlider { }
```
