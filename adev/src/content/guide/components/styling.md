# تنسيق المكوّنات

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

يمكن للمكوّن (component) أن يتضمن اختياريًا أنماط CSS تُطبَّق على DOM الخاص به:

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

عندما يترجم Angular مكوّنك، تُصدَر هذه الأنماط مع ناتج JavaScript
الخاص بالمكوّن. وهذا يعني أن أنماط المكوّن تشارك في نظام وحدات JavaScript. وعندما
تعرض مكوّن Angular، يُضمّن إطار العمل أنماطه المرتبطة به تلقائيًا، حتى عند
التحميل الكسول (lazy loading) للمكوّن.

يعمل Angular مع أي أداة تُخرج CSS،
بما في ذلك [Sass](https://sass-lang.com) و[Less](https://lesscss.org)
و[Stylus](https://stylus-lang.com).

## حصر نطاق الأنماط {#style-scoping}

لكل مكوّن إعداد **تغليف العرض (view encapsulation)** الذي يحدد كيف يحصر إطار العمل نطاق
أنماط المكوّن. توجد أربعة أوضاع لتغليف العرض: `Emulated` و`ShadowDom` و`ExperimentalIsolatedShadowDom` و`None`.
يمكنك تحديد الوضع في المزخرِف (decorator) `@Component`:

```angular-ts {highlight:[3]}
@Component({
  ...,
  encapsulation: ViewEncapsulation.None,
})
export class ProfilePhoto { }
```

### ViewEncapsulation.Emulated

يستخدم Angular افتراضيًا التغليف المُحاكى بحيث لا تُطبَّق أنماط المكوّن إلا على العناصر
المعرّفة في قالب (template) ذلك المكوّن. في هذا الوضع، يولّد إطار العمل سمة HTML فريدة
لكل تعريف مكوّن، ويضيف تلك السمة إلى العناصر في قالب المكوّن،
ويدرج تلك السمة في محدِّدات (selectors) CSS المعرّفة في أنماط مكوّنك.

يضمن هذا الوضع ألا تتسرب أنماط المكوّن إلى الخارج وتؤثر على مكوّنات أخرى. غير أن
الأنماط العامة المعرّفة خارج المكوّن قد تظل تؤثر على العناصر داخل مكوّن يستخدم
التغليف المُحاكى.

في الوضع المُحاكى، يدعم Angular
الصنف الزائف [`:host`](https://developer.mozilla.org/docs/Web/CSS/:host).
ورغم أن الصنف الزائف [`:host-context()`](https://developer.mozilla.org/docs/Web/CSS/:host-context)
مهمل في المتصفحات الحديثة، فإن مصرِّف Angular يوفر له دعمًا كاملًا. ويمكن استخدام
كلا الصنفين الزائفين دون الاعتماد على
[Shadow DOM](https://developer.mozilla.org/docs/Web/Web_Components/Using_shadow_DOM) الأصلي.
أثناء الترجمة البرمجية، يحوّل إطار العمل هذه الأصناف الزائفة إلى سمات، فلا يلتزم
بقواعد هذه الأصناف الزائفة الأصلية في وقت التشغيل (مثل التوافق مع المتصفحات والأولوية (specificity)). ولا
يدعم وضع التغليف المُحاكى في Angular أي أصناف زائفة أخرى متعلقة بـ Shadow DOM، مثل
`::shadow` أو `::part`.

#### `::ng-deep`

يدعم وضع التغليف المُحاكى في Angular صنفًا زائفًا مخصصًا، هو `::ng-deep`.
**ينصح فريق Angular بشدة بعدم استخدام `::ng-deep` في شيفرة جديدة**. تبقى هذه الواجهات البرمجية
لأغراض التوافق مع الإصدارات السابقة حصرًا.

عندما يحتوي محدِّد على `::ng-deep`، يتوقف Angular عن تطبيق حدود تغليف العرض بعد تلك النقطة في المحدِّد. ويمكن لأي جزء من المحدِّد يلي `::ng-deep` أن يطابق عناصر خارج قالب المكوّن.

على سبيل المثال:

- محدِّد قاعدة CSS مثل `p a`، عند استخدام التغليف المُحاكى، يطابق عناصر `<a>` المنحدرة من عنصر `<p>`،
  بشرط أن يكون كلاهما داخل قالب المكوّن نفسه.

- محدِّد مثل `::ng-deep p a` يطابق عناصر `<a>` في أي مكان في التطبيق، المنحدرة من عنصر `<p>` في أي مكان في التطبيق.

  وهذا يجعله يتصرف فعليًا كنمط عام.

- في `p ::ng-deep a`، يشترط Angular أن يأتي العنصر `<p>` من قالب المكوّن نفسه، أما العنصر `<a>` فيمكن أن يكون في أي مكان في التطبيق.

  ومن ثم، يمكن عمليًا أن يكون العنصر `<a>` في قالب المكوّن، أو في أي من محتواه المُسقط أو محتوى أبنائه.

- مع `:host ::ng-deep p a`، يجب أن يكون كلا العنصرين `<a>` و`<p>` من المنحدرين من العنصر المضيف للمكوّن.

  ويمكن أن يأتيا من قالب المكوّن أو من عروض (views) مكوّناته الأبناء، ولكن ليس من أي مكان آخر في التطبيق.

### ViewEncapsulation.ShadowDom

يحصر هذا الوضع نطاق الأنماط داخل المكوّن
باستخدام [واجهة Shadow DOM القياسية في الويب](https://developer.mozilla.org/docs/Web/Web_Components/Using_shadow_DOM).
عند تفعيل هذا الوضع، يُلحق Angular جذر ظل (shadow root) بالعنصر المضيف للمكوّن ويعرض
قالب المكوّن وأنماطه داخل شجرة الظل المقابلة.

لا يمكن للأنماط داخل شجرة الظل أن تؤثر على العناصر خارج تلك الشجرة.

غير أن تفعيل تغليف `ShadowDom` يؤثر على ما هو أكثر من حصر نطاق الأنماط. فعرض
المكوّن في شجرة ظل يؤثر على انتشار الأحداث، والتفاعل
مع [واجهة `<slot>`](https://developer.mozilla.org/docs/Web/Web_Components/Using_templates_and_slots)،
وطريقة عرض أدوات مطوري المتصفح للعناصر. احرص دائمًا على فهم جميع تبعات استخدام
Shadow DOM في تطبيقك قبل تفعيل هذا الخيار.

### ViewEncapsulation.ExperimentalIsolatedShadowDom

يتصرف هذا الوضع كما سبق، إلا أنه يضمن ضمانًا صارمًا ألا تُطبَّق على العناصر في قالب المكوّن
_سوى_ أنماط ذلك المكوّن. فلا يمكن للأنماط العامة أن تؤثر على العناصر في شجرة الظل، ولا يمكن للأنماط داخل
شجرة الظل أن تؤثر على العناصر خارج تلك الشجرة.

### ViewEncapsulation.None

يعطّل هذا الوضع تغليف الأنماط بالكامل للمكوّن. وتتصرف أي أنماط مرتبطة
بالمكوّن كأنماط عامة.

NOTE: في وضعي `Emulated` و`ShadowDom`، لا يضمن Angular بنسبة 100% أن تتجاوز أنماط مكوّنك دائمًا الأنماط القادمة من خارجه.
ويُفترض في حال التعارض أن لهذه الأنماط أولوية (specificity) مساوية لأولوية أنماط مكوّنك.

## تعريف الأنماط في القوالب {#defining-styles-in-templates}

يمكنك استخدام العنصر `<style>` في قالب المكوّن لتعريف أنماط إضافية. ويُطبَّق
وضع تغليف العرض الخاص بالمكوّن على الأنماط المعرّفة بهذه الطريقة.

لا يدعم Angular الربط داخل عناصر style.

## الإشارة إلى ملفات أنماط خارجية {#referencing-external-style-files}

يمكن أن تستخدم CSS الخاصة بك
[قاعدة `@import`](https://developer.mozilla.org/docs/Web/CSS/@import) للإشارة إلى
ملفات CSS. يتعامل Angular مع هذه الإشارات على أنها أنماط _خارجية_. ولا تتأثر الأنماط الخارجية
بتغليف العرض المُحاكى.

## وضع خصائص CSS المخصصة في فضاء أسماء {#namespacing-css-custom-properties}

يمكن لـ Angular إضافة بادئة إلى خصائص CSS المخصصة (وتسمى أيضًا متغيرات CSS) التي تصرّح عنها أنماط
مكوّنك وتقرؤها. تُورَّث الخصائص المخصصة نزولًا في شجرة DOM، لذا عندما يعرّف شيء
خارج تطبيقك خاصية مخصصة مثل `--primary-color` في عنصر
سلف، تقرأ مكوّناتك تلك القيمة. وهذا مهم عندما يتشارك تطبيقك صفحة مع تطبيق
آخر أو مع ترميز لا تتحكم فيه. لا يضيف Angular فضاء أسماء للخصائص المخصصة حتى
تطلب منه ذلك، والتطبيق الذي يملك صفحته لا يحتاج إلى فضاء أسماء.

لحصر نطاق الخصائص المخصصة في أنماط مكوّناتك على تطبيقك، أضف
[`provideCssVarNamespacing`](api/platform-browser/provideCssVarNamespacing) إلى مزوّدي (providers)
تطبيقك. تستخدم هذه الدالة [`APP_ID`](api/core/APP_ID) الخاص بالتطبيق فضاءَ أسماء:

```ts {header: "app.config.ts"}
import {APP_ID, ApplicationConfig} from '@angular/core';
import {provideCssVarNamespacing} from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [{provide: APP_ID, useValue: 'my-app'}, provideCssVarNamespacing()],
};
```

يضيف Angular إلى الخصائص المخصصة في أنماط مكوّناتك بادئة هي فضاء الأسماء متبوعًا بشرطة
سفلية، فتصبح `--primary-color` هي `--my-app_primary-color`. تنطبق البادئة على
التصريحات، وإشارات `var()`، وقواعد `@property`، وربط الأنماط مثل
`[style.--primary-color]`، بما في ذلك ربط الأنماط الذي يصرّح عنه المكوّن في كائن `host` الخاص به.

قيمة `APP_ID` هي `ng` ما لم تعيّنها، لذا امنح كل تطبيق في الصفحة `APP_ID` خاصًا به.
وإلا ستتشارك التطبيقات البادئة نفسها وتتعارض من جديد. ولاستخدام فضاء أسماء يختلف عن
معرّف التطبيق، مرّره إلى `provideCssVarNamespacing`. يلحق Angular الشرطة السفلية بنفسه:
فاستدعاء `provideCssVarNamespacing('my-app_')` ينتج `--my-app__primary-color`.

يضيف Angular فضاء الأسماء إلى الأنماط التي يترجمها داخل المكوّن: `styles` و`styleUrl` الخاصة
بالمكوّن، والأنماط التي [تكتبها في عنصر `<style>`](#defining-styles-in-templates) في
قالبه، وأوراق الأنماط التي يشير إليها قالبه بـ `<link rel="stylesheet">` نسبي، وأنماط
المكوّن الذي يستخدم `ViewEncapsulation.None`. ولا يضيف Angular فضاء أسماء إلى ورقة أنماط يحمّلها المتصفح
في وقت التشغيل، مثل ورقة أنماط عامة يسردها إعداد البناء لديك أو
[نمط خارجي](#referencing-external-style-files) لا يضمّنه البناء لديك داخليًا.

تنطبق إضافة فضاء الأسماء على كل مكوّن يترجمه Angular، بما في ذلك مكوّنات المكتبات
التي تثبتها. وعندما تقرأ أنماط مكتبة خاصية مخصصة تعرّفها ورقة أنماط عامة، مثل
خصائص مظهر (theme)، لا تعود الإشارة متطابقة، فيستخدم المتصفح القيمة الاحتياطية
لـ `var()` إن وُجدت، وإلا فيستخدم
[القيمة الموروثة أو الأولية للخاصية](https://www.w3.org/TR/css-variables-1/#invalid-variables)،
ولا يُبلغ أي شيء عن خطأ. قبل تفعيل إضافة فضاء الأسماء في
تطبيق قائم، راجع الخصائص المخصصة التي تعبر بين أوراق الأنماط العامة لديك
ومكوّناتك.

IMPORTANT: لا يعيد Angular كتابة أسماء الخصائص المخصصة إلا في الأنماط وعمليات الربط التي يصرّفها.
أما في أي موضع آخر فيبقى الاسم كما كتبته، ولا يُبلغ أي شيء عن عدم التطابق.

لا يعيد Angular كتابة الاسم في:

- سمات style الثابتة، مثل `style="--primary-color: red"`، بما في ذلك المفتاح `style` في
  كائن `host` الخاص بالمكوّن.
- ربط الأنماط بالكائنات والسلاسل النصية، مثل `[style]="{'--primary-color': color}"`،
  و`[style]="'--primary-color: red'"` و`ngStyle`، بما في ذلك المفتاح `[style]` في كائن
  `host` الخاص بالمكوّن.
- أسماء الخصائص المخصصة داخل قيمة الربط، مثل
  `[style.border-color]="'var(--primary-color)'"`.
- استدعاءات `Renderer2.setStyle`.

ينتج كل من هذه الحالات خاصية لم تعد أنماطك ذات فضاء الأسماء تقرؤها. أضف فضاء الأسماء إلى تلك
الأسماء بنفسك، كما هو موضح في
[استخدام الخصائص ذات فضاء الأسماء في TypeScript](#using-namespaced-properties-in-typescript).

### الاستثناء من فضاء الأسماء {#opting-out-of-namespacing}

للتصريح عن خاصية مخصصة لا يضيف Angular إليها فضاء أسماء أو قراءتها، مثل خاصية معرّفة في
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
بأي شيء غير شرطة ثانية؛ فمن المخطط أن يرفضها إصدار رئيسي مستقبلي في وقت البناء.
يزيل Angular الجزء `--global` في كل تطبيق، بما في ذلك التطبيقات التي لا تهيئ
فضاء أسماء أبدًا.

### استخدام الخصائص ذات فضاء الأسماء في TypeScript {#using-namespaced-properties-in-typescript}

فضّل ربط الأنماط مثل `[style.--primary-color]`، الذي يضيف Angular إليه فضاء الأسماء نيابةً عنك. وعندما
تلجأ إلى واجهة DOM البرمجية بدلًا من ذلك، مرّر الاسم الذي كتبته في أنماطك إلى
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

استخدم الاسم العادي للخاصية التي صرّحت عنها بـ `--global--`، لأن Angular لا يضيف إلى تلك الخصائص
فضاء أسماء أبدًا. وفيما عدا ذلك، تُرجع `namespace` الاسم دون تغيير عندما لا يهيئ التطبيق
أي فضاء أسماء، لذا يمكن للمكتبة استدعاؤها للخصائص المخصصة التي تصرّح عنها أنماطها.
