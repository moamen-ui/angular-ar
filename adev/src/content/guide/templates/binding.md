# ربط النص والخصائص والسمات الديناميكية

في Angular، يُنشئ **الربط (binding)** اتصالًا ديناميكيًا بين قالب (template) المكوّن (component) وبياناته. ويضمن هذا الاتصال أن تُحدِّث التغييراتُ في بيانات المكوّن القالبَ المعروض تلقائيًا.

## عرض النص الديناميكي باستخدام الاستيفاء النصي {#render-dynamic-text-with-text-interpolation}

يمكنك ربط نص ديناميكي في القوالب باستخدام الأقواس المعقوفة المزدوجة، وهي تُخبر Angular بأنه مسؤول عن التعبير الموجود داخلها وعن ضمان تحديثه بشكل صحيح. ويُسمّى هذا **الاستيفاء النصي (text interpolation)**.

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

ينبغي لعمليات الربط التي تتغيّر مع مرور الوقت أن تقرأ قيمها من [الإشارات (signals)](/guide/signals). يتتبّع Angular الإشارات المقروءة في القالب، ويُحدِّث الصفحة المعروضة عندما تتغيّر قيم تلك الإشارات.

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

لمزيد من التفاصيل، راجع [دليل الإشارات](/guide/signals).

وبالعودة إلى مثال السمة اللونية، إذا نقر المستخدم على زر يُحدِّث الإشارة `theme` إلى `'light'` بعد تحميل الصفحة، فستتحدّث الصفحة وفقًا لذلك لتصبح:

```angular-html
<!-- Rendered Output -->
<p>Your color preference is light.</p>
```

يمكنك استخدام الاستيفاء النصي في أي موضع تكتب فيه عادةً نصًا في HTML.

تُحوَّل قيم التعبيرات إلى سلسلة نصية. وتُعرض القيمتان `null` و`undefined` كسلسلة فارغة. أما الكائنات والمصفوفات فتُحوَّل باستخدام الدالة `toString` الخاص بالقيمة.

## ربط الخصائص والسمات الديناميكية {#binding-dynamic-properties-and-attributes}

يدعم Angular ربط القيم الديناميكية بخصائص الكائنات وسمات HTML باستخدام الأقواس المربعة.

يمكنك الربط بالخصائص في نسخة (instance) DOM الخاصة بعنصر HTML، أو نسخة [مكوّن](/guide/components)، أو نسخة [موجّه (directive)](/guide/directives).

### خصائص العناصر الأصلية {#native-element-properties}

لكل عنصر HTML تمثيل مقابل في DOM. فمثلًا، يقابل كلَّ عنصر HTML من النوع `<button>` نسخةٌ من `HTMLButtonElement` في DOM. وفي Angular، تستخدم ربط الخصائص (property binding) لتعيين القيم مباشرةً إلى تمثيل العنصر في DOM.

```angular-html
<!-- Bind the `disabled` property on the button element's DOM object -->
<button [disabled]="isFormValid()">Save</button>
```

في هذا المثال، كلما تغيّرت `isFormValid`، يعيّن Angular تلقائيًا الخاصية `disabled` لنسخة `HTMLButtonElement`.

### خصائص المكوّنات والموجّهات {#component-and-directive-properties}

عندما يكون العنصر مكوّنًا في Angular، يمكنك استخدام ربط الخصائص لتعيين خصائص مُدخلات المكوّن باستخدام صياغة الأقواس المربعة نفسها.

```angular-html
<!-- Bind the `value` property on the `MyListbox` component instance. -->
<my-listbox [value]="mySelection()" />
```

في هذا المثال، كلما تغيّرت `mySelection`، يعيّن Angular تلقائيًا الخاصية `value` لنسخة `MyListbox`.

ويمكنك الربط بخصائص الموجّهات أيضًا.

```angular-html
<!-- Bind to the `ngSrc` property of the `NgOptimizedImage` directive  -->
<img [ngSrc]="profilePhotoUrl()" alt="The current user's profile photo" />
```

### السمات {#attributes}

عندما تحتاج إلى تعيين سمات HTML ليس لها خصائص DOM مقابلة، مثل سمات SVG، يمكنك ربط السمات بالعناصر في قالبك باستخدام البادئة `attr.`.

<!-- prettier-ignore -->
```angular-html
<!-- Bind the `role` attribute on the `<ul>` element to the component's `listRole` property. -->
<ul [attr.role]="listRole()">
```

في هذا المثال، كلما تغيّرت `listRole`، يعيّن Angular تلقائيًا السمة `role` للعنصر `<ul>` باستدعاء `setAttribute`.

وإذا كانت قيمة ربط السمة `null` أو `undefined`، يزيل Angular السمة باستدعاء `removeAttribute`.

### الاستيفاء النصي في الخصائص والسمات {#text-interpolation-in-properties-and-attributes}

يمكنك أيضًا استخدام صياغة الاستيفاء النصي في الخصائص والسمات، وذلك باستخدام الأقواس المعقوفة المزدوجة بدلًا من الأقواس المربعة حول اسم الخاصية أو السمة. وعند استخدام هذه الصياغة، يتعامل Angular مع الإسناد على أنه ربط خاصية.

```angular-html
<!-- Binds a value to the `alt` property of the image element's DOM object. -->
<img src="profile-photo.jpg" alt="Profile photo of {{ firstName() }}" />
```

## ربط أصناف CSS وخصائص التنسيق {#css-class-and-style-property-bindings}

يدعم Angular ميزات إضافية لربط أصناف CSS وخصائص تنسيق CSS بالعناصر.

### أصناف CSS {#css-classes}

يمكنك إنشاء ربط صنف CSS لإضافة صنف CSS إلى عنصر أو إزالته منه بشكل مشروط، بناءً على ما إذا كانت القيمة المربوطة [صادقة أم زائفة (truthy or falsy)](https://developer.mozilla.org/en-US/docs/Glossary/Truthy).

<!-- prettier-ignore -->
```angular-html
<!-- When `isExpanded` is truthy, add the `expanded` CSS class. -->
<ul [class.expanded]="isExpanded()">
```

يمكنك أيضًا الربط مباشرةً بالخاصية `class`. يقبل Angular ثلاثة أنواع من القيم:

| وصف قيمة `class`                                                                                                          | نوع TypeScript        |
| ------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| سلسلة نصية تحتوي على صنف CSS واحد أو أكثر تفصل بينها مسافات                                                               | `string`              |
| مصفوفة من سلاسل أسماء أصناف CSS                                                                                           | `string[]`            |
| كائن يكون فيه اسم كل خاصية اسمَ صنف CSS، وتحدّد القيمة المقابلة ما إذا كان ذلك الصنف يُطبَّق على العنصر بناءً على كونها صادقة (truthy). | `Record<string, any>` |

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

يعرض المثال أعلاه DOM التالي:

<!-- prettier-ignore -->
```angular-html
<ul class="full-width outlined"> ... </ul>
<section class="expandable elevated"> ... </section>
<button class="highlighted"> ... </button>
```

يقسّم Angular القيمة النصية عند المسافات البيضاء ويتجاهل السلاسل الفارغة.

عند استخدام أصناف CSS الثابتة، والربط المباشر بـ`class`، وربط أصناف محددة، يجمع Angular بذكاء جميع الأصناف في النتيجة المعروضة.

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

إذا كان للعنصر عدة عمليات ربط لصنف CSS نفسه، يحلّ Angular التعارضات باتباع ترتيب أسبقية التنسيقات لديه.

NOTE: لا تدعم عمليات ربط الأصناف أسماء أصناف مفصولة بمسافات داخل مفتاح واحد. كما أنها لا تدعم تغيير الكائنات في مكانها، لأن مرجع الربط يبقى نفسه. إذا احتجت إلى أحد هذين الأمرين، فاستخدم الموجّه [ngClass](/api/common/NgClass).

### خصائص تنسيق CSS {#css-style-properties}

يمكنك أيضًا الربط بخصائص تنسيق CSS مباشرةً على عنصر.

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

يمكنك أيضًا تعيين عدة قيم تنسيق في ربط واحد. يقبل Angular أنواع القيم التالية:

| وصف قيمة `style`                                                                       | نوع TypeScript        |
| -------------------------------------------------------------------------------------- | --------------------- |
| سلسلة نصية تحتوي على صفر أو أكثر من تصريحات CSS، مثل `"display: flex; margin: 8px"`.   | `string`              |
| كائن يكون فيه اسم كل خاصية اسمَ خاصية CSS، وتكون القيمة المقابلة هي قيمة تلك الخاصية.   | `Record<string, any>` |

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

يعرض المثال أعلاه DOM التالي.

<!-- prettier-ignore -->
```angular-html
<ul style="display: flex; padding: 8px"> ... </ul>
<section style="border: 1px solid black; font-weight: bold"> ... </section>
```

عند ربط `style` بكائن، يقارن Angular القيمة السابقة بالقيمة الحالية باستخدام عامل المساواة الثلاثي (`===`). ويجب عليك إنشاء نسخة جديدة من الكائن عند تعديل هذه القيم كي يطبّق Angular أي تحديثات.

إذا كان للعنصر عدة عمليات ربط لخاصية التنسيق نفسها، يحلّ Angular التعارضات باتباع ترتيب أسبقية التنسيقات لديه.

## سمات ARIA {#aria-attributes}

يدعم Angular ربط القيم النصية بسمات ARIA.

```angular-html
<button type="button" [aria-label]="actionLabel()">
  {{ actionLabel() }}
</button>
```

يكتب Angular القيمة النصية في السمة `aria-label` للعنصر، ويزيلها عندما تكون القيمة المربوطة `null` أو `undefined`.

تتيح بعض ميزات ARIA خصائص DOM أو مُدخلات موجّهات تقبل قيمًا منظّمة (مثل مراجع العناصر). استخدم ربط الخصائص المعتاد في تلك الحالات. راجع [دليل إمكانية الوصول](/best-practices/a11y#aria-attributes-and-properties) للاطلاع على أمثلة وإرشادات إضافية.
