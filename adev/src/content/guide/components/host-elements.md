# الـ host elements الخاصة بالـ components

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

ينشئ Angular نسخة من الـ component لكل عنصر (element) HTML يطابق الـ selector
الخاص بالـ component. ويُسمى عنصر DOM الذي يطابق الـ selector الخاص بالـ component **الـ host element** لذلك الـ component.
تُعرض محتويات الـ template الخاص بالـ component داخل الـ host element الخاص به.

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

في المثال أعلاه، `<profile-photo>` هو الـ host element للـ component `ProfilePhoto`.

## الربط بالـ host element {#binding-to-the-host-element}

يمكن للـ component أن يربط الخصائص (property) والسمات (attribute) والأنماط والأحداث (event) بالـ host element الخاص به. ويتصرف هذا
تمامًا مثل الـ bindings على العناصر (element) داخل الـ template الخاص بالـ component، لكنه يُعرَّف بدلًا من ذلك
بالخاصية `host` في الـ decorator `@Component`:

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

## الـ decorators `@HostBinding` و`@HostListener` {#the-hostbinding-and-hostlistener-decorators}

يمكنك بدلًا من ذلك الربط بالـ host element بتطبيق الـ decorators `@HostBinding` و`@HostListener`
على أعضاء الصنف (class).

يتيح لك `@HostBinding` ربط خصائص (property) الـ host element وسماته (attribute) بخصائص الصنف والـ getters:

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

يتيح لك `@HostListener` ربط مستمعي الأحداث (event listener) بالـ host element. يقبل الـ decorator اسم
حدث ومصفوفة (array) اختيارية من الوسائط (argument):

```ts
export class CustomSlider {
  @HostListener('keydown', ['$event'])
  updateValue(event: KeyboardEvent) {
    /* ... */
  }
}
```

<docs-callout critical title="فضّل استخدام الخاصية `host` على الـ decorators">
  **فضّل دائمًا استخدام الخاصية `host` على `@HostBinding` و`@HostListener`.** هذه
الـ decorators موجودة حصرًا للتوافق مع الإصدارات السابقة.
</docs-callout>

## تعارضات الـ bindings {#binding-collisions}

عند استخدام component في template، يمكنك تطبيق الـ bindings على عنصر (element) ذلك الـ component. وقد يعرّف الـ component (أو directives مطبَّقة عليه) أيضًا host bindings للخصائص (property) أو السمات (attribute) أو أصناف CSS (CSS class) أو الأنماط نفسها.

تعتمد كيفية معالجة Angular لهذه التعارضات على نوع الـ binding:

### الـ bindings الخاصة بأصناف CSS والأنماط {#class-and-style-bindings}

للـ bindings الخاصة بأصناف CSS (CSS class) والأنماط ترتيب أسبقية محدد. فالـ bindings المعرَّفة في الـ template لها الأولوية على الـ host bindings المعرَّفة في الـ directives أو الـ components:

1. **الـ template bindings** (مثل `[class.active]` أو `[style.color]`)
2. **القيم الثابتة في الـ template** (مثل `class="..."` أو `style="..."` في الـ template)
3. **الـ host bindings في الـ directives**
4. **الـ host bindings في الـ component**
5. **القيم الثابتة للـ host element** (مثل `host: {class: '...'}`)

إذا كانت قيمة الـ binding `undefined`، ينتقل Angular إلى المستوى التالي. أما القيمة `null` فتزيل صنف CSS أو النمط دون الانتقال إلى ما بعده.

### تعارضات الخصائص والسمات {#property-and-attribute-collisions}

بالنسبة إلى الخصائص (property) والسمات (attribute) غير المتعلقة بالتنسيق (مثل `id` أو `role` أو `[attr.aria-*]`):

- **السمات الثابتة:** إذا صرّح كل من الـ template والـ component عن سمة ثابتة (مثل `<my-cmp id="parent">` و`host: {id: 'child'}`)، تغلب السمة المحددة في الـ template.
- **الثابتة والديناميكية:** إذا كانت إحدى القيمتين ثابتة والأخرى ديناميكية، تغلب القيمة الديناميكية.
- **الـ binding الديناميكي:** تجنب ربط خاصية DOM أو سمته نفسها في الـ template وعبر الـ host bindings معًا. لا يوفّق Angular بين الـ property bindings المكررة، وقد يؤدي تداخل الـ bindings الديناميكية إلى استبدال غير متوقع للقيم بحسب ترتيب تنفيذ الـ change detection.

## التنسيق باستخدام خصائص CSS المخصصة {#styling-with-css-custom-properties}

كثيرًا ما يعتمد المطورون على [خصائص (property) CSS المخصصة](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties) لإتاحة إعداد مرن لأنماط الـ components الخاصة بهم.
يمكنك ضبط مثل هذه الخصائص المخصصة على الـ host element باستخدام الـ [style binding](guide/templates/binding#css-style-properties).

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

في هذا المثال، ترتبط خاصية CSS المخصصة `--my-background` بالـ signal `color`. تُحدَّث قيمة الخاصية المخصصة تلقائيًا كلما تغيّر الـ signal `color`. وسيؤثر ذلك في الـ component الحالي وجميع الـ components الأبناء (child) له التي تعتمد على هذه الخاصية المخصصة.

### ضبط الخصائص المخصصة على الـ components الأبناء {#setting-custom-properties-on-children-components}

يمكنك أيضًا ضبط خصائص (property) CSS المخصصة على الـ host element للـ components الأبناء (child) باستخدام الـ [style binding](guide/templates/binding#css-style-properties).

```angular-ts
@Component({
  selector: 'my-component',
  template: `<my-child [style.--my-background]="color()" />`,
})
export class MyComponent {
  color = signal('lightgreen');
}
```

## حقن سمات الـ host element {#injecting-host-element-attributes}

يمكن للـ components والـ directives قراءة السمات (attribute) الثابتة من الـ host element الخاص بها باستخدام `HostAttributeToken` مع الدالة [`inject`](api/core/inject).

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
