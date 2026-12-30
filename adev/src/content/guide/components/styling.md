# تنسيق الـ components

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

يمكن للـ component أن يتضمن اختياريًا أنماط CSS تُطبَّق على الـ DOM الخاص به:

```angular-ts {highlight:[4]}
@Component({
  selector: 'profile-photo',
  template: `<img src="profile-photo.jpg" alt="Your profile photo" />`,
  styles: `
    img {
      border-radius: 50%;
    }
  `,
})
export class ProfilePhoto {}
```

ويمكنك أيضًا اختيار كتابة أنماطك في ملفات منفصلة:

```angular-ts {highlight:[4]}
@Component({
  selector: 'profile-photo',
  templateUrl: 'profile-photo.html',
  styleUrl: 'profile-photo.css',
})
export class ProfilePhoto {}
```

عندما يترجم Angular الـ component، تُصدَر هذه الأنماط مع ناتج JavaScript
الخاص بالـ component. وهذا يعني أن أنماط الـ component تشارك في نظام الـ modules في JavaScript. وعندما
تعرض component في Angular، يُضمّن إطار العمل (framework) أنماطه المرتبطة به تلقائيًا، حتى عند
تحميل الـ component بأسلوب lazy.

يعمل Angular مع أي أداة تُخرج CSS،
بما في ذلك [Sass](https://sass-lang.com) و[Less](https://lesscss.org)
و[Stylus](https://stylus-lang.com).

## حصر نطاق الأنماط {#style-scoping}

لكل component إعداد **view encapsulation** الذي يحدد كيف يحصر إطار العمل (framework) نطاق
أنماط الـ component. توجد أربعة أوضاع لـ view encapsulation: `Emulated` و`ShadowDom` و`ExperimentalIsolatedShadowDom` و`None`.
يمكنك تحديد الوضع في الـ decorator `@Component`:

```angular-ts {highlight:[3]}
@Component({
  ...,
  encapsulation: ViewEncapsulation.None,
})
export class ProfilePhoto { }
```

### ViewEncapsulation.Emulated

يستخدم Angular افتراضيًا التغليف المُحاكى بحيث لا تُطبَّق أنماط الـ component إلا على العناصر (element)
المعرّفة في الـ template الخاص بذلك الـ component. في هذا الوضع، يولّد إطار العمل (framework) سمة (attribute) HTML فريدة
لكل تعريف component، ويضيف تلك السمة إلى العناصر في الـ template الخاص بالـ component،
ويدرج تلك السمة في الـ CSS selectors المعرّفة في أنماط الـ component.

يضمن هذا الوضع ألا تتسرب أنماط الـ component إلى الخارج وتؤثر على components أخرى. غير أن
الأنماط العامة المعرّفة خارج الـ component قد تظل تؤثر على العناصر داخل component يستخدم
التغليف المُحاكى.

في الوضع المُحاكى، يدعم Angular
الصنف الزائف [`:host`](https://developer.mozilla.org/docs/Web/CSS/:host).
ورغم أن الصنف الزائف [`:host-context()`](https://developer.mozilla.org/docs/Web/CSS/:host-context)
مهمل (deprecated) في المتصفحات الحديثة، فإن مصرِّف (compiler) Angular يوفر له دعمًا كاملًا. ويمكن استخدام
كلا الصنفين الزائفين (pseudo-class) دون الاعتماد على
[Shadow DOM](https://developer.mozilla.org/docs/Web/Web_Components/Using_shadow_DOM) الأصلي.
أثناء الترجمة البرمجية، يحوّل إطار العمل هذه الأصناف الزائفة إلى سمات، فلا يلتزم
بقواعد هذه الأصناف الزائفة الأصلية في وقت التشغيل (runtime)، مثل التوافق مع المتصفحات والأولوية (specificity). ولا
يدعم وضع التغليف المُحاكى في Angular أي أصناف زائفة أخرى متعلقة بـ Shadow DOM، مثل
`::shadow` أو `::part`.

#### `::ng-deep`

يدعم وضع التغليف المُحاكى في Angular صنفًا زائفًا (pseudo-class) مخصصًا، هو `::ng-deep`.
**ينصح فريق Angular بشدة بعدم استخدام `::ng-deep` في شيفرة جديدة**. تبقى هذه الـ APIs
لأغراض التوافق مع الإصدارات السابقة حصرًا.

عندما يحتوي selector على `::ng-deep`، يتوقف Angular عن تطبيق حدود الـ view encapsulation بعد تلك النقطة في الـ selector. ويمكن لأي جزء من الـ selector يلي `::ng-deep` أن يطابق عناصر (element) خارج الـ template الخاص بالـ component.

على سبيل المثال:

- selector في قاعدة CSS مثل `p a`، عند استخدام التغليف المُحاكى، يطابق عناصر `<a>` المنحدرة من عنصر `<p>`،
  بشرط أن يكون كلاهما داخل الـ template الخاص بالـ component نفسه.

- selector مثل `::ng-deep p a` يطابق عناصر `<a>` في أي مكان في التطبيق، المنحدرة من عنصر `<p>` في أي مكان في التطبيق.

  وهذا يجعله يتصرف فعليًا كنمط عام.

- في `p ::ng-deep a`، يشترط Angular أن يأتي العنصر `<p>` من الـ template الخاص بالـ component نفسه، أما العنصر `<a>` فيمكن أن يكون في أي مكان في التطبيق.

  ومن ثم، يمكن عمليًا أن يكون العنصر `<a>` في الـ template الخاص بالـ component، أو في أي من محتواه المُسقط أو محتوى أبنائه (child).

- مع `:host ::ng-deep p a`، يجب أن يكون كلا العنصرين `<a>` و`<p>` من المنحدرين من الـ host element الخاص بالـ component.

  ويمكن أن يأتيا من الـ template الخاص بالـ component أو من الـ views الخاصة بالـ components الأبناء التابعة له، ولكن ليس من أي مكان آخر في التطبيق.

### ViewEncapsulation.ShadowDom

يحصر هذا الوضع نطاق الأنماط داخل الـ component
باستخدام [الـ Shadow DOM API القياسي في الويب](https://developer.mozilla.org/docs/Web/Web_Components/Using_shadow_DOM).
عند تفعيل هذا الوضع، يُلحق Angular جذر ظل (shadow root) بالـ host element الخاص بالـ component ويعرض
الـ template الخاص بالـ component وأنماطه داخل شجرة الظل المقابلة.

لا يمكن للأنماط داخل شجرة الظل أن تؤثر على العناصر (element) خارج تلك الشجرة.

غير أن تفعيل تغليف `ShadowDom` يؤثر على ما هو أكثر من حصر نطاق الأنماط. فعرض
الـ component في شجرة ظل يؤثر على انتشار الأحداث (event)، والتفاعل
مع [الـ API الخاص بـ `<slot>`](https://developer.mozilla.org/docs/Web/Web_Components/Using_templates_and_slots)،
وطريقة عرض أدوات مطوري المتصفح للعناصر. احرص دائمًا على فهم جميع تبعات استخدام
Shadow DOM في تطبيقك قبل تفعيل هذا الخيار.

### ViewEncapsulation.ExperimentalIsolatedShadowDom

يتصرف هذا الوضع كما سبق، إلا أنه يضمن ضمانًا صارمًا ألا تُطبَّق على العناصر (element) في الـ template الخاص بالـ component
_سوى_ أنماط ذلك الـ component. فلا يمكن للأنماط العامة أن تؤثر على العناصر في شجرة الظل، ولا يمكن للأنماط داخل
شجرة الظل أن تؤثر على العناصر خارج تلك الشجرة.

### ViewEncapsulation.None

يعطّل هذا الوضع تغليف الأنماط بالكامل للـ component. وتتصرف أي أنماط مرتبطة
بالـ component كأنماط عامة.

NOTE: في وضعي `Emulated` و`ShadowDom`، لا يضمن Angular بنسبة 100% أن تتجاوز أنماط الـ component دائمًا الأنماط القادمة من خارجه.
ويُفترض في حال التعارض أن لهذه الأنماط أولوية (specificity) مساوية لأولوية أنماط الـ component.

## تعريف الأنماط في الـ templates {#defining-styles-in-templates}

يمكنك استخدام العنصر `<style>` في الـ template الخاص بالـ component لتعريف أنماط إضافية. ويُطبَّق
الـ view encapsulation الخاص بالـ component على الأنماط المعرّفة بهذه الطريقة.

لا يدعم Angular الـ bindings داخل عناصر (element) style.

## الإشارة إلى ملفات أنماط خارجية {#referencing-external-style-files}

يمكن أن تستخدم CSS
[قاعدة `@import`](https://developer.mozilla.org/docs/Web/CSS/@import) للإشارة إلى
ملفات CSS. يتعامل Angular مع هذه الإحالات على أنها أنماط _خارجية_. ولا تتأثر الأنماط الخارجية
بالـ view encapsulation المُحاكى.

## وضع خصائص CSS المخصصة في فضاء أسماء {#namespacing-css-custom-properties}

يمكن لـ Angular إضافة بادئة إلى خصائص (property) CSS المخصصة، وتسمى أيضًا متغيرات (variable) CSS، التي تصرّح عنها أنماط
الـ component وتقرؤها. تُورَّث الخصائص المخصصة نزولًا في شجرة DOM، لذا عندما يعرّف شيء
خارج تطبيقك خاصية مخصصة مثل `--primary-color` في عنصر (element)
سلف، تقرأ الـ components تلك القيمة. وهذا مهم عندما يتشارك تطبيقك صفحة مع تطبيق
آخر أو مع ترميز لا تتحكم فيه. لا يضيف Angular فضاء أسماء للخصائص المخصصة حتى
تطلب منه ذلك، والتطبيق الذي يملك صفحته لا يحتاج إلى فضاء أسماء.

لحصر نطاق الخصائص المخصصة في أنماط الـ components على تطبيقك، أضف
[`provideCssVarNamespacing`](api/platform-browser/provideCssVarNamespacing) إلى الـ providers الخاصة
بتطبيقك. تستخدم هذه الدالة [`APP_ID`](api/core/APP_ID) الخاص بالتطبيق فضاءَ أسماء:

```ts {header: "app.config.ts"}
import {APP_ID, ApplicationConfig} from '@angular/core';
import {provideCssVarNamespacing} from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [{provide: APP_ID, useValue: 'my-app'}, provideCssVarNamespacing()],
};
```

يضيف Angular إلى الخصائص المخصصة في أنماط الـ components بادئة هي فضاء الأسماء متبوعًا بشرطة
سفلية، فتصبح `--primary-color` هي `--my-app_primary-color`. تنطبق البادئة على
التصريحات، والإحالات إلى `var()`، وقواعد `@property`، والـ style bindings مثل
`[style.--primary-color]`، بما في ذلك الـ style bindings التي يصرّح عنها الـ component في كائن `host` الخاص به.

قيمة `APP_ID` هي `ng` ما لم تعيّنها، لذا امنح كل تطبيق في الصفحة `APP_ID` خاصًا به.
وإلا ستتشارك التطبيقات البادئة نفسها وتتعارض من جديد. ولاستخدام فضاء أسماء يختلف عن
معرّف التطبيق، مرّره إلى `provideCssVarNamespacing`. يلحق Angular الشرطة السفلية بنفسه:
فاستدعاء `provideCssVarNamespacing('my-app_')` ينتج `--my-app__primary-color`.

يضيف Angular فضاء الأسماء إلى الأنماط التي يترجمها داخل الـ component: `styles` و`styleUrl` الخاصة
بالـ component، والأنماط التي [تكتبها في عنصر `<style>`](#defining-styles-in-templates) في
الـ template الخاص به، وأوراق الأنماط التي يشير إليها الـ template بـ `<link rel="stylesheet">` نسبي، وأنماط
الـ component الذي يستخدم `ViewEncapsulation.None`. ولا يضيف Angular فضاء أسماء إلى ورقة أنماط يحمّلها المتصفح
في وقت التشغيل (runtime)، مثل ورقة أنماط عامة يسردها إعداد البناء لديك أو
[نمط خارجي](#referencing-external-style-files) لا يضمّنه البناء لديك داخليًا.

تنطبق إضافة فضاء الأسماء على كل component يترجمه Angular، بما في ذلك الـ components الخاصة بالمكتبات
التي تثبتها. وعندما تقرأ أنماط مكتبة خاصية مخصصة تعرّفها ورقة أنماط عامة، مثل
خصائص مظهر (theme)، لا تعود الإحالة متطابقة، فيستخدم المتصفح القيمة الاحتياطية
لـ `var()` إن وُجدت، وإلا فيستخدم
[القيمة الموروثة أو الأولية للخاصية](https://www.w3.org/TR/css-variables-1/#invalid-variables)،
ولا يُبلغ أي شيء عن خطأ. قبل تفعيل إضافة فضاء الأسماء في
تطبيق قائم، راجع الخصائص المخصصة التي تعبر بين أوراق الأنماط العامة لديك
والـ components.

IMPORTANT: لا يعيد Angular كتابة أسماء الخصائص المخصصة إلا في الأنماط والـ bindings التي يصرّفها.
أما في أي موضع آخر فيبقى الاسم كما كتبته، ولا يُبلغ أي شيء عن عدم التطابق.

لا يعيد Angular كتابة الاسم في:

- سمات (attribute) style الثابتة، مثل `style="--primary-color: red"`، بما في ذلك المفتاح `style` في
  كائن `host` الخاص بالـ component.
- الـ style bindings بالكائنات (object) والسلاسل النصية، مثل `[style]="{'--primary-color': color}"`،
  و`[style]="'--primary-color: red'"` و`ngStyle`، بما في ذلك المفتاح `[style]` في كائن
  `host` الخاص بالـ component.
- أسماء الخصائص المخصصة داخل قيمة الـ binding، مثل
  `[style.border-color]="'var(--primary-color)'"`.
- استدعاءات `Renderer2.setStyle`.

ينتج كل من هذه الحالات خاصية لم تعد أنماطك ذات فضاء الأسماء تقرؤها. أضف فضاء الأسماء إلى تلك
الأسماء بنفسك، كما هو موضح في
[استخدام الخصائص ذات فضاء الأسماء في TypeScript](#using-namespaced-properties-in-typescript).

### الاستثناء من فضاء الأسماء {#opting-out-of-namespacing}

للتصريح عن خاصية (property) مخصصة لا يضيف Angular إليها فضاء أسماء أو قراءتها، مثل خاصية معرّفة في
ورقة أنماط عامة، ابدأ اسمها بـ `--global--`. يزيل Angular الجزء `--global` ويترك
`--` المتبقية وبقية الاسم دون تغيير:

```css
:host {
  /* Declares --accent-color and reads --brand-color, not --my-app_brand-color. */
  --global--accent-color: navy;
  color: var(--global--brand-color);
}
```

اكتب شرطتين بعد `global`. فالشرطة الواحدة، كما في `--global-brand-color`، لا تستثني الاسم من فضاء الأسماء،
ويضيف Angular فضاء الأسماء إلى ذلك الاسم كأي اسم آخر. تجنب الأسماء التي تبدأ بـ `--global-` متبوعة
بأي شيء غير شرطة ثانية؛ فمن المخطط أن يرفضها إصدار رئيسي مستقبلي في وقت البناء (build time).
يزيل Angular الجزء `--global` في كل تطبيق، بما في ذلك التطبيقات التي لا تهيئ
فضاء أسماء أبدًا.

### استخدام الخصائص ذات فضاء الأسماء في TypeScript {#using-namespaced-properties-in-typescript}

فضّل الـ style binding مثل `[style.--primary-color]`، الذي يضيف Angular إليه فضاء الأسماء نيابةً عنك. وعندما
تلجأ إلى الـ DOM API بدلًا من ذلك، مرّر الاسم الذي كتبته في أنماطك إلى
[`CssVarNamespacer`](api/platform-browser/CssVarNamespacer)، بما في ذلك `--` في أوله:

```angular-ts {header: "profile-photo.ts"}
import {Component, ElementRef, inject} from '@angular/core';
import {CssVarNamespacer} from '@angular/platform-browser';

@Component({
  selector: 'profile-photo',
  template: `<img src="profile-photo.jpg" alt="Your profile photo" />`,
  styles: `
    img {
      border: 2px solid var(--primary-color);
    }
  `,
})
export class ProfilePhoto {
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly cssVarNamespacer = inject(CssVarNamespacer);

  setPrimaryColor(color: string): void {
    this.host.style.setProperty(this.cssVarNamespacer.namespace('--primary-color'), color);
  }
}
```

استخدم الاسم العادي للخاصية (property) التي صرّحت عنها بـ `--global--`، لأن Angular لا يضيف إلى تلك الخصائص
فضاء أسماء أبدًا. وفيما عدا ذلك، تُرجع `namespace` الاسم دون تغيير عندما لا يهيئ التطبيق
أي فضاء أسماء، لذا يمكن للمكتبة استدعاؤها للخصائص المخصصة التي تصرّح عنها أنماطها.
