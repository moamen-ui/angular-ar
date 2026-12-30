# ربط النص والخصائص والسمات الديناميكية

في Angular، يُنشئ **الـ binding** اتصالًا ديناميكيًا بين الـ template الخاص بالـ component وبياناته. ويضمن هذا الاتصال أن تؤدي التغييرات في بيانات الـ component إلى تحديث الـ template المعروض تلقائيًا.

## عرض النص الديناميكي باستخدام الـ text interpolation {#render-dynamic-text-with-text-interpolation}

يمكنك ربط نص ديناميكي في الـ templates باستخدام الأقواس المعقوفة المزدوجة، وهي تُخبر Angular بأنه مسؤول عن التعبير (expression) الموجود داخلها وعن ضمان تحديثه بشكل صحيح. ويُسمّى هذا **الـ text interpolation**.

```angular-ts
@Component({
  template: `
    <p>Your color preference is {{ theme }}.</p>
  `,
  ...
})
export class App {
  theme = 'dark';
}
```

في هذا المثال، عندما يُعرض المقطع على الصفحة، يضع Angular القيمة `dark` مكان `{{ theme }}`.

```angular-html
<!-- Rendered Output -->
<p>Your color preference is dark.</p>
```

ينبغي للـ bindings التي تتغيّر مع مرور الوقت أن تقرأ قيمها من [الـ signals](/guide/signals). يتتبّع Angular الـ signals المقروءة في الـ template، ويُحدِّث الصفحة المعروضة عندما تتغيّر قيم تلك الـ signals.

```angular-ts
@Component({
  template: `
    <!-- Does not necessarily update when `welcomeMessage` changes. -->
    <p>{{ welcomeMessage }}</p>

    <p>Your color preference is {{ theme() }}.</p> <!-- Always updates when the value of the `theme` signal changes. -->
  `
  ...
})
export class App {
  welcomeMessage = "Welcome, enjoy this app that we built for you";
  theme = signal('dark');
}
```

لمزيد من التفاصيل، راجع [دليل الـ signals](/guide/signals).

وبالعودة إلى مثال السمة اللونية، إذا نقر المستخدم على زر يُحدِّث الـ signal `theme` إلى `'light'` بعد تحميل الصفحة، فستتحدّث الصفحة وفقًا لذلك لتصبح:

```angular-html
<!-- Rendered Output -->
<p>Your color preference is light.</p>
```

يمكنك استخدام الـ text interpolation في أي موضع تكتب فيه عادةً نصًا في HTML.

تُحوَّل قيم التعبيرات إلى سلسلة نصية (string). وتُعرض القيمتان `null` و`undefined` كسلسلة فارغة. أما الكائنات (object) والمصفوفات (array) فتُحوَّل باستخدام الدالة `toString` الخاصة بالقيمة.

## ربط الخصائص والسمات الديناميكية {#binding-dynamic-properties-and-attributes}

يدعم Angular ربط القيم الديناميكية بالخصائص (property) في الكائنات (object) وبالسمات (attribute) في HTML باستخدام الأقواس المربعة.

يمكنك الربط بالخصائص في نسخة DOM الخاصة بالعنصر (element) في HTML، أو نسخة [الـ component](/guide/components)، أو نسخة [الـ directive](/guide/directives).

### خصائص العناصر الأصلية {#native-element-properties}

لكل عنصر (element) في HTML تمثيل مقابل في الـ DOM. فمثلًا، يقابل كلَّ عنصر HTML من النوع `<button>` نسخةٌ من `HTMLButtonElement` في الـ DOM. وفي Angular، تستخدم الـ property bindings لتعيين القيم مباشرةً إلى تمثيل العنصر في الـ DOM.

```angular-html
<!-- Bind the `disabled` property on the button element's DOM object -->
<button [disabled]="isFormValid()">Save</button>
```

في هذا المثال، كلما تغيّرت `isFormValid`، يعيّن Angular تلقائيًا الخاصية `disabled` لنسخة `HTMLButtonElement`.

### خصائص الـ components والـ directives {#component-and-directive-properties}

عندما يكون العنصر (element) من نوع component في Angular، يمكنك استخدام الـ property bindings لتعيين خصائص (property) الـ inputs في الـ component باستخدام صياغة (syntax) الأقواس المربعة نفسها.

```angular-html
<!-- Bind the `value` property on the `MyListbox` component instance. -->
<my-listbox [value]="mySelection()" />
```

في هذا المثال، كلما تغيّرت `mySelection`، يعيّن Angular تلقائيًا الخاصية `value` لنسخة `MyListbox`.

ويمكنك الربط بخصائص الـ directives أيضًا.

```angular-html
<!-- Bind to the `ngSrc` property of the `NgOptimizedImage` directive  -->
<img [ngSrc]="profilePhotoUrl()" alt="The current user's profile photo" />
```

### السمات {#attributes}

عندما تحتاج إلى تعيين سمات (attribute) في HTML ليس لها خصائص (property) مقابلة في الـ DOM، مثل سمات SVG، يمكنك ربط السمات بالعناصر (element) في الـ template باستخدام البادئة `attr.`.

<!-- prettier-ignore -->
```angular-html
<!-- Bind the `role` attribute on the `<ul>` element to the component's `listRole` property. -->
<ul [attr.role]="listRole()">
```

في هذا المثال، كلما تغيّرت `listRole`، يعيّن Angular تلقائيًا السمة `role` للعنصر `<ul>` باستدعاء `setAttribute`.

وإذا كانت قيمة الـ binding الخاص بالسمة `null` أو `undefined`، يزيل Angular السمة باستدعاء `removeAttribute`.

### الـ text interpolation في الخصائص والسمات {#text-interpolation-in-properties-and-attributes}

يمكنك أيضًا استخدام صياغة (syntax) الـ text interpolation في الخصائص (property) والسمات (attribute)، وذلك باستخدام الأقواس المعقوفة المزدوجة بدلًا من الأقواس المربعة حول اسم الخاصية أو السمة. وعند استخدام هذه الصياغة، يتعامل Angular مع الإسناد على أنه property binding.

```angular-html
<!-- Binds a value to the `alt` property of the image element's DOM object. -->
<img src="profile-photo.jpg" alt="Profile photo of {{ firstName() }}" />
```

## الـ bindings الخاصة بأصناف CSS وخصائص التنسيق {#css-class-and-style-property-bindings}

يدعم Angular ميزات إضافية لربط أصناف CSS (CSS class) وخصائص (property) تنسيق CSS بالعناصر (element).

### أصناف CSS {#css-classes}

يمكنك إنشاء binding لصنف CSS (CSS class) لإضافة صنف CSS إلى عنصر (element) أو إزالته منه بشكل مشروط، بناءً على ما إذا كانت القيمة المربوطة [صادقة أم زائفة (truthy or falsy)](https://developer.mozilla.org/en-US/docs/Glossary/Truthy).

<!-- prettier-ignore -->
```angular-html
<!-- When `isExpanded` is truthy, add the `expanded` CSS class. -->
<ul [class.expanded]="isExpanded()">
```

يمكنك أيضًا الربط مباشرةً بالخاصية `class`. يقبل Angular ثلاثة أنواع (type) من القيم:

| وصف قيمة `class`                                                                                                          | نوع TypeScript        |
| ------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| سلسلة نصية (string) تحتوي على صنف CSS واحد أو أكثر تفصل بينها مسافات                                                      | `string`              |
| مصفوفة (array) من سلاسل أسماء أصناف CSS                                                                                   | `string[]`            |
| كائن (object) يكون فيه اسم كل خاصية اسمَ صنف CSS، وتحدّد القيمة المقابلة ما إذا كان ذلك الصنف يُطبَّق على العنصر بناءً على كونها صادقة. | `Record<string, any>` |

```angular-ts
@Component({
  template: `
    <ul [class]="listClasses"> ... </ul>
    <section [class]="sectionClasses()"> ... </section>
    <button [class]="buttonClasses()"> ... </button>
  `,
  ...
})
export class UserProfile {
  listClasses = 'full-width outlined';
  sectionClasses = signal(['expandable', 'elevated']);
  buttonClasses = signal({
    highlighted: true,
    embiggened: false,
  });
}
```

يعرض المثال أعلاه الـ DOM التالي:

<!-- prettier-ignore -->
```angular-html
<ul class="full-width outlined"> ... </ul>
<section class="expandable elevated"> ... </section>
<button class="highlighted"> ... </button>
```

يقسّم Angular القيمة النصية عند المسافات البيضاء ويتجاهل السلاسل الفارغة.

عند استخدام أصناف CSS الثابتة (static)، والربط المباشر بـ`class`، وربط أصناف محددة، يجمع Angular بذكاء جميع الأصناف في النتيجة المعروضة.

```angular-ts
@Component({
  template: `<ul class="list" [class]="listType()" [class.expanded]="isExpanded()"> ...`,
  ...
})
export class Listbox {
  listType = signal('box');
  isExpanded = signal(true);
}
```

في المثال أعلاه، يعرض Angular العنصر `ul` بأصناف CSS الثلاثة جميعها.

<!-- prettier-ignore -->
```angular-html
<ul class="list box expanded">
```

لا يضمن Angular أي ترتيب محدد لأصناف CSS في العناصر المعروضة.

عند ربط `class` بمصفوفة أو كائن، يقارن Angular القيمة السابقة بالقيمة الحالية باستخدام عامل المساواة الثلاثي (`===`). ويجب عليك إنشاء نسخة جديدة من الكائن أو المصفوفة عند تعديل هذه القيم كي يطبّق Angular أي تحديثات.

إذا كان للعنصر عدة bindings لصنف CSS نفسه، يحلّ Angular التعارضات باتباع ترتيب أسبقية التنسيقات لديه.

NOTE: لا تدعم الـ bindings الخاصة بالأصناف أسماء أصناف مفصولة بمسافات داخل مفتاح واحد. كما أنها لا تدعم تعديل الكائنات نفسها (mutation)، لأن مرجع الـ binding يبقى نفسه. إذا احتجت إلى أحد هذين الأمرين، فاستخدم الـ directive [ngClass](/api/common/NgClass).

### خصائص تنسيق CSS {#css-style-properties}

يمكنك أيضًا الربط بخصائص (property) تنسيق CSS مباشرةً على عنصر (element).

<!-- prettier-ignore -->
```angular-html
<!-- Set the CSS `display` property based on the `isExpanded` property. -->
<section [style.display]="isExpanded() ? 'block' : 'none'">
```

ويمكنك كذلك تحديد وحدات لخصائص CSS التي تقبل الوحدات.

<!-- prettier-ignore -->
```angular-html
<!-- Set the CSS `height` property to a pixel value based on the `sectionHeightInPixels` property. -->
<section [style.height.px]="sectionHeightInPixels()">
```

يمكنك أيضًا تعيين عدة قيم تنسيق في binding واحد. يقبل Angular أنواع (type) القيم التالية:

| وصف قيمة `style`                                                                       | نوع TypeScript        |
| -------------------------------------------------------------------------------------- | --------------------- |
| سلسلة نصية (string) تحتوي على صفر أو أكثر من تصريحات CSS، مثل `"display: flex; margin: 8px"`. | `string`              |
| كائن (object) يكون فيه اسم كل خاصية اسمَ خاصية CSS، وتكون القيمة المقابلة هي قيمة تلك الخاصية. | `Record<string, any>` |

```angular-ts
@Component({
  template: `
    <ul [style]="listStyles()"> ... </ul>
    <section [style]="sectionStyles()"> ... </section>
  `,
  ...
})
export class UserProfile {
  listStyles = signal('display: flex; padding: 8px');
  sectionStyles = signal({
    border: '1px solid black',
    'font-weight': 'bold',
  });
}
```

يعرض المثال أعلاه الـ DOM التالي.

<!-- prettier-ignore -->
```angular-html
<ul style="display: flex; padding: 8px"> ... </ul>
<section style="border: 1px solid black; font-weight: bold"> ... </section>
```

عند ربط `style` بكائن، يقارن Angular القيمة السابقة بالقيمة الحالية باستخدام عامل المساواة الثلاثي (`===`). ويجب عليك إنشاء نسخة جديدة من الكائن عند تعديل هذه القيم كي يطبّق Angular أي تحديثات.

إذا كان للعنصر عدة bindings لخاصية التنسيق نفسها، يحلّ Angular التعارضات باتباع ترتيب أسبقية التنسيقات لديه.

## سمات ARIA {#aria-attributes}

يدعم Angular ربط القيم النصية بالسمات (attribute) الخاصة بـ ARIA.

```angular-html
<button type="button" [aria-label]="actionLabel()">
  {{ actionLabel() }}
</button>
```

يكتب Angular القيمة النصية في السمة `aria-label` للعنصر (element)، ويزيلها عندما تكون القيمة المربوطة `null` أو `undefined`.

تتيح بعض ميزات ARIA خصائص (property) في الـ DOM أو الـ inputs في الـ directives تقبل قيمًا منظّمة (مثل مراجع العناصر). استخدم الـ property bindings المعتادة في تلك الحالات. راجع [دليل إمكانية الوصول (accessibility)](/best-practices/a11y#aria-attributes-and-properties) للاطلاع على أمثلة وإرشادات إضافية.
