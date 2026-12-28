# العناصر المضيفة للمكوّنات

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

ينشئ Angular نسخة (instance) من المكوّن (component) لكل عنصر HTML يطابق محدِّد (selector)
المكوّن. ويُسمى عنصر DOM الذي يطابق محدِّد المكوّن **العنصر المضيف** (host element) لذلك المكوّن.
تُعرض محتويات قالب (template) المكوّن داخل عنصره المضيف.

```angular-ts
// Component source
@Component({
  selector: 'profile-photo',
  template: `<img src="profile-photo.jpg" alt="Your profile photo" />`,
})
export class ProfilePhoto {}
```

```angular-html
<!-- Using the component -->
<h3>Your profile photo</h3>
<profile-photo />
<button>Upload a new profile photo</button>
```

```angular-html
<!-- Rendered DOM -->
<h3>Your profile photo</h3>
<profile-photo>
  <img src="profile-photo.jpg" alt="Your profile photo" />
</profile-photo>
<button>Upload a new profile photo</button>
```

في المثال أعلاه، `<profile-photo>` هو العنصر المضيف للمكوّن `ProfilePhoto`.

## الربط بالعنصر المضيف {#binding-to-the-host-element}

يمكن للمكوّن أن يربط (binding) الخصائص والسمات والأنماط والأحداث بعنصره المضيف. ويتصرف هذا
تمامًا كالربط على العناصر داخل قالب المكوّن، لكنه يُعرَّف بدلًا من ذلك
بالخاصية `host` في المزخرِف (decorator) `@Component`:

```angular-ts
@Component({
  ...,
  host: {
    'role': 'slider',
    '[attr.aria-valuenow]': 'value',
    '[class.active]': 'isActive()',
    '[style.background]' : `hasError() ? 'red' : 'green'`,
    '[tabIndex]': 'disabled ? -1 : 0',
    '(keydown)': 'updateValue($event)',
  },
})
export class CustomSlider {
  value: number = 0;
  disabled: boolean = false;
  isActive = signal(false);
  hasError = signal(false);
  updateValue(event: KeyboardEvent) { /* ... */ }

  /* ... */
}
```

NOTE: أسماء الأهداف العامة التي يمكن استخدامها بادئةً لاسم الحدث هي `document:` و`window:` و`body:`.

NOTE: تُطابَق أسماء المفاتيح مثل `'(keydown.enter)'` مع `KeyboardEvent.key`، الذي يعتمد على
تخطيط لوحة مفاتيح المستخدم ولغة الإدخال. لمطابقة مفتاح فعلي بصرف النظر عن التخطيط، استخدم
المُعدِّل `code` بدلًا من ذلك، مثل `'(keydown.code.Enter)'`. راجع
[استخدام مُعدِّلات المفاتيح](guide/templates/event-listeners#using-key-modifiers) للتفاصيل.

## المزخرِفان `@HostBinding` و`@HostListener` {#the-hostbinding-and-hostlistener-decorators}

يمكنك بدلًا من ذلك الربط بالعنصر المضيف بتطبيق المزخرِفين `@HostBinding` و`@HostListener`
على أعضاء الصنف.

يتيح لك `@HostBinding` ربط خصائص العنصر المضيف وسماته بخصائص الصنف ودوال الجلب (getters):

```ts
@Component({/* ... */})
export class CustomSlider {
  @HostBinding('attr.aria-valuenow')
  value: number = 0;

  @HostBinding('tabIndex')
  get tabIndex() {
    return this.disabled ? -1 : 0;
  }

  /* ... */
}
```

يتيح لك `@HostListener` ربط مستمعي الأحداث (event listeners) بالعنصر المضيف. يقبل المزخرِف اسم
حدث ومصفوفة اختيارية من الوسائط:

```ts
export class CustomSlider {
  @HostListener('keydown', ['$event'])
  updateValue(event: KeyboardEvent) {
    /* ... */
  }
}
```

<docs-callout critical title="فضّل استخدام الخاصية `host` على المزخرِفات">
  **فضّل دائمًا استخدام الخاصية `host` على `@HostBinding` و`@HostListener`.** هذان
المزخرِفان موجودان حصرًا للتوافق مع الإصدارات السابقة.
</docs-callout>

## تعارضات الربط {#binding-collisions}

عند استخدام مكوّن في قالب، يمكنك تطبيق الربط على عنصر ذلك المكوّن. وقد يعرّف المكوّن (أو الموجّهات (directives) المطبَّقة عليه) أيضًا ربطًا على العنصر المضيف (host bindings) للخصائص أو السمات أو أصناف CSS أو الأنماط نفسها.

تعتمد كيفية معالجة Angular لهذه التعارضات على نوع الربط:

### ربط أصناف CSS والأنماط {#class-and-style-bindings}

لربط أصناف CSS والأنماط ترتيب أسبقية محدد. فالربط المعرَّف في القالب له الأولوية على ربط العنصر المضيف المعرَّف في الموجّهات أو المكوّنات:

1. **ربط القالب** (مثل `[class.active]` أو `[style.color]`)
2. **قيم القالب الثابتة** (مثل `class="..."` أو `style="..."` في القالب)
3. **ربط العنصر المضيف في الموجّهات**
4. **ربط العنصر المضيف في المكوّن**
5. **القيم الثابتة للعنصر المضيف** (مثل `host: {class: '...'}`)

إذا كانت قيمة الربط `undefined`، ينتقل Angular إلى المستوى التالي. أما القيمة `null` فتزيل صنف CSS أو النمط دون الانتقال إلى ما بعده.

### تعارضات الخصائص والسمات {#property-and-attribute-collisions}

بالنسبة إلى الخصائص (properties) والسمات (attributes) غير المتعلقة بالتنسيق (مثل `id` أو `role` أو `[attr.aria-*]`):

- **السمات الثابتة:** إذا أعلن كل من القالب والمكوّن سمة ثابتة (مثل `<my-cmp id="parent">` و`host: {id: 'child'}`)، تغلب السمة المحددة في القالب.
- **الثابتة والديناميكية:** إذا كانت إحدى القيمتين ثابتة والأخرى ديناميكية، تغلب القيمة الديناميكية.
- **الربط الديناميكي:** تجنب ربط خاصية DOM أو سمته نفسها في القالب وعبر ربط العنصر المضيف معًا. لا يوفّق Angular بين عمليات ربط الخصائص المكررة، وقد يؤدي تداخل عمليات الربط الديناميكية إلى استبدال غير متوقع للقيم بحسب ترتيب تنفيذ كشف التغييرات (change detection).

## التنسيق باستخدام خصائص CSS المخصصة {#styling-with-css-custom-properties}

كثيرًا ما يعتمد المطورون على [خصائص CSS المخصصة](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties) لإتاحة إعداد مرن لأنماط مكوّناتهم.
يمكنك ضبط مثل هذه الخصائص المخصصة على العنصر المضيف باستخدام [ربط الأنماط](guide/templates/binding#css-style-properties).

```angular-ts
@Component({
  /* ... */
  host: {
    '[style.--my-background]': 'color()',
  },
})
export class MyComponent {
  color = signal('lightgreen');
}
```

في هذا المثال، ترتبط خاصية CSS المخصصة `--my-background` بالإشارة (signal) `color`. تُحدَّث قيمة الخاصية المخصصة تلقائيًا كلما تغيرت الإشارة `color`. وسيؤثر ذلك في المكوّن الحالي وجميع مكوّناته الأبناء التي تعتمد على هذه الخاصية المخصصة.

### ضبط الخصائص المخصصة على المكوّنات الأبناء {#setting-custom-properties-on-children-components}

يمكنك أيضًا ضبط خصائص CSS المخصصة على العنصر المضيف للمكوّنات الأبناء باستخدام [ربط الأنماط](guide/templates/binding#css-style-properties).

```angular-ts
@Component({
  selector: 'my-component',
  template: `<my-child [style.--my-background]="color()" />`,
})
export class MyComponent {
  color = signal('lightgreen');
}
```

## حقن سمات العنصر المضيف {#injecting-host-element-attributes}

يمكن للمكوّنات والموجّهات قراءة السمات الثابتة من العنصر المضيف لها باستخدام `HostAttributeToken` مع الدالة [`inject`](api/core/inject).

```ts
import { Component, HostAttributeToken, inject } from '@angular/core';

@Component({
  selector: 'app-button',
  ...,
})
export class Button {
  variation = inject(new HostAttributeToken('variation'));
}
```

```angular-html
<app-button variation="primary">Click me</app-button>
```

HELPFUL: يرمي `HostAttributeToken` خطأً إذا كانت السمة مفقودة، ما لم يُحدَّد الحقن على أنه اختياري.
