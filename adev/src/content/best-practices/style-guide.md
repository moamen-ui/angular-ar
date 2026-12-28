# دليل أسلوب كتابة الشيفرة في Angular

## مقدمة {#introduction}

يغطي هذا الدليل مجموعة من أعراف الأسلوب لشيفرة تطبيقات Angular. هذه التوصيات
ليست ضرورية لكي يعمل Angular، بل ترسي مجموعة من ممارسات كتابة الشيفرة التي تعزز
الاتساق في منظومة Angular. إن اتباع مجموعة متسقة من الممارسات يسهّل مشاركة
الشيفرة والانتقال بين المشاريع.

لا يغطي هذا الدليل TypeScript ولا ممارسات كتابة الشيفرة العامة غير المتعلقة بـ Angular. وبخصوص
TypeScript،
اطلع على [دليل أسلوب TypeScript من Google](https://google.github.io/styleguide/tsguide.html).

### عند الشك، فضّل الاتساق {#when-in-doubt-prefer-consistency}

كلما واجهت موقفًا تتعارض فيه هذه القواعد مع أسلوب ملف معيّن،
فأعطِ الأولوية للحفاظ على الاتساق داخل الملف. إن خلط أعراف أسلوب مختلفة في ملف
واحد يسبب ارتباكًا أكبر من الابتعاد عن توصيات هذا الدليل.

## التسمية {#naming}

### افصل الكلمات في أسماء الملفات بشرطات {#separate-words-in-file-names-with-hyphens}

افصل الكلمات داخل اسم الملف بشرطات (`-`). على سبيل المثال، المكوّن (component) المسمى `UserProfile`
يكون اسم ملفه `user-profile.ts`.

### استخدم اسم الملف نفسه لاختباراته مع إضافة `.spec` في النهاية {#use-the-same-name-for-a-files-tests-with-spec-at-the-end}

في اختبارات الوحدة (unit test)، أنهِ أسماء الملفات بـ `.spec.ts`. على سبيل المثال، ملف اختبار الوحدة
للمكوّن `UserProfile` يكون اسمه `user-profile.spec.ts`.

### طابق أسماء الملفات مع معرّف TypeScript الذي بداخلها {#match-file-names-to-the-typescript-identifier-within}

ينبغي أن تصف أسماء الملفات عمومًا محتوى الشيفرة في الملف. وعندما يحتوي الملف على
صنف (class) في TypeScript، ينبغي أن يعكس اسم الملف اسم ذلك الصنف. على سبيل المثال، الملف الذي يحتوي على
مكوّن اسمه `UserProfile` يكون اسمه `user-profile.ts`.

إذا كان الملف يحتوي على أكثر من معرّف رئيسي قابل للتسمية، فاختر اسمًا يصف
الموضوع المشترك للشيفرة بداخله. وإذا كانت الشيفرة في الملف لا تندرج ضمن موضوع مشترك أو مجال
ميزة واحد، ففكّر في تقسيمها إلى ملفات مختلفة. تجنب أسماء الملفات العامة أكثر من اللازم
مثل `helpers.ts` أو `utils.ts` أو `common.ts`.

### استخدم اسم الملف نفسه لملف TypeScript وقالب المكوّن وأنماطه {#use-the-same-file-name-for-a-components-typescript-template-and-styles}

تتكون المكوّنات عادةً من ملف TypeScript واحد وملف قالب (template) واحد وملف أنماط واحد. ينبغي أن
تشترك هذه الملفات في الاسم نفسه مع امتدادات مختلفة. على سبيل المثال، يمكن أن يكون للمكوّن
`UserProfile` الملفات `user-profile.ts` و`user-profile.html` و`user-profile.css`.

إذا كان للمكوّن أكثر من ملف أنماط واحد، فألحق بالاسم كلمات إضافية تصف
الأنماط الخاصة بذلك الملف. على سبيل المثال، قد يكون لـ `UserProfile` ملفا
الأنماط `user-profile-settings.css` و`user-profile-subscription.css`.

## بنية المشروع {#project-structure}

### ضع شيفرة التطبيق كلها في مجلد اسمه `src` {#all-the-applications-code-goes-in-a-directory-named-src}

ينبغي أن توجد شيفرة واجهة المستخدم في Angular كلها (TypeScript وHTML والأنماط) داخل مجلد
اسمه `src`. أما الشيفرة غير المتعلقة بواجهة المستخدم، مثل ملفات الإعداد أو السكربتات، فينبغي أن توجد
خارج المجلد `src`.

يحافظ هذا على اتساق المجلد الجذر للتطبيق بين مشاريع Angular المختلفة، ويُنشئ
فصلًا واضحًا بين شيفرة واجهة المستخدم وبقية الشيفرة في مشروعك.

### أقلِع تطبيقك في ملف اسمه `main.ts` داخل `src` مباشرة {#bootstrap-your-application-in-a-file-named-maints-directly-inside-src}

ينبغي أن توجد الشيفرة التي تشغّل تطبيق Angular، أو **تُقلعه** (bootstrap)، دائمًا في ملف
اسمه `main.ts`. وهو يمثل نقطة الدخول الرئيسية إلى التطبيق.

### اجمع الملفات شديدة الارتباط معًا في المجلد نفسه {#group-closely-related-files-together-in-the-same-directory}

تتكون مكوّنات Angular من ملف TypeScript، واختياريًا من قالب وملف أنماط واحد أو
أكثر. ينبغي أن تجمع هذه الملفات معًا في المجلد نفسه.

ينبغي أن توجد اختبارات الوحدة في المجلد نفسه الذي توجد فيه الشيفرة المختبَرة. تجنب تجميع
اختبارات غير مترابطة في مجلد `tests` واحد.

### نظّم مشروعك حسب مجالات الميزات {#organize-your-project-by-feature-areas}

نظّم مشروعك في مجلدات فرعية بناءً على ميزات تطبيقك أو الموضوعات المشتركة
للشيفرة في تلك المجلدات. على سبيل المثال، قد تبدو بنية مشروع موقع لدار سينما اسمه
MovieReel هكذا:

```
src/
├─ movie-reel/
│ ├─ show-times/
│ │ ├─ film-calendar/
│ │ ├─ film-details/
│ ├─ reserve-tickets/
│ │ ├─ payment-info/
│ │ ├─ purchase-confirmation/
```

تجنب إنشاء مجلدات فرعية بناءً على نوع الشيفرة الموجودة فيها. على
سبيل المثال، تجنب إنشاء مجلدات مثل `components` و`directives` و`services`.

تجنب وضع ملفات كثيرة جدًا في مجلد واحد حتى تصعب قراءته أو التنقل فيه. ومع ازدياد
عدد الملفات في مجلد ما، فكّر في تقسيمه إلى مجلدات فرعية إضافية.

### مفهوم واحد لكل ملف {#one-concept-per-file}

يُفضَّل أن تركز ملفات المصدر على _مفهوم_ واحد. وفي أصناف Angular تحديدًا، يعني هذا عادةً
مكوّنًا واحدًا أو موجّهًا (directive) واحدًا أو خدمة (service) واحدة لكل ملف. ومع ذلك، لا بأس أن يحتوي الملف على أكثر من
مكوّن أو موجّه إذا كانت أصنافك صغيرة نسبيًا وترتبط ببعضها كجزء من
مفهوم واحد.

وعند الشك، اتبع النهج الذي يؤدي إلى ملفات أصغر.

## حقن التبعيات {#dependency-injection}

### فضّل الدالة `inject` على حقن معاملات الدالة البانية {#prefer-the-inject-function-over-constructor-parameter-injection}

يُفضَّل استخدام الدالة [`inject`](/api/core/inject) بدلًا من حقن معاملات الدالة البانية. تعمل الدالة [`inject`](/api/core/inject) بالطريقة نفسها التي يعمل بها حقن معاملات الدالة البانية، لكنها توفر عدة مزايا في الأسلوب:

- [`inject`](/api/core/inject) أسهل قراءةً عمومًا، خاصةً عندما يحقن الصنف تبعيات (dependencies) كثيرة.
- إضافة التعليقات إلى التبعيات المحقونة أبسط من الناحية الصياغية
- توفر [`inject`](/api/core/inject) استنتاجًا أفضل للأنواع.
- عند استهداف ES2022+ مع [`useDefineForClassFields`](https://www.typescriptlang.org/tsconfig/#useDefineForClassFields)، يمكنك تجنب فصل تعريف الحقل عن تهيئته عندما تقرأ الحقول من التبعيات المحقونة.

[يمكنك إعادة هيكلة الشيفرة الحالية لاستخدام `inject` بأداة آلية](reference/migrations/inject-function).

## المكوّنات والموجّهات {#components-and-directives}

### اختيار محدِّدات المكوّنات {#choosing-component-selectors}

اطلع
على [دليل المكوّنات للتفاصيل حول اختيار محدِّدات (selectors) المكوّنات](guide/components/selectors#choosing-a-selector).

### تسمية أعضاء المكوّنات والموجّهات {#naming-component-and-directive-members}

اطلع على دليل المكوّنات للتفاصيل
حول [تسمية خصائص المُدخلات (inputs)](guide/components/inputs#choosing-input-names)
و[تسمية خصائص المُخرجات (outputs)](guide/components/outputs#choosing-event-names).

### اختيار محدِّدات الموجّهات {#choosing-directive-selectors}

ينبغي أن تستخدم الموجّهات
[البادئة الخاصة بالتطبيق](guide/components/selectors#selector-prefixes)
نفسها التي تستخدمها مكوّناتك.

عند استخدام محدِّد سمة (attribute) لموجّه، استخدم اسم سمة بصيغة camelCase. على سبيل المثال، إذا
كان تطبيقك اسمه "MovieReel" وبنيت موجّهًا يضيف تلميحًا (tooltip) إلى عنصر،
فقد تستخدم المحدِّد `[mrTooltip]`.

### اجمع الخصائص الخاصة بـ Angular قبل الدوال {#group-angular-specific-properties-before-methods}

ينبغي أن تجمع المكوّنات والموجّهات الخصائص (properties) الخاصة بـ Angular معًا، عادةً قرب أعلى
تعريف الصنف. ويشمل ذلك التبعيات المحقونة والمُدخلات والمُخرجات والاستعلامات. عرّف
هذه الخصائص وغيرها قبل دوال الصنف.

تسهّل هذه الممارسة العثور على واجهات برمجية التي يتيحها الصنف للقالب وعلى تبعياته.

### أبقِ المكوّنات والموجّهات مركزة على العرض {#keep-components-and-directives-focused-on-presentation}

ينبغي أن ترتبط الشيفرة داخل مكوّناتك وموجّهاتك عمومًا بواجهة المستخدم المعروضة في الصفحة. أما
الشيفرة التي لها معنى قائم بذاته بمعزل عن واجهة المستخدم، فيُفضَّل نقلها إلى ملفات أخرى. على
سبيل المثال، يمكنك استخراج قواعد التحقق من النماذج أو تحويلات البيانات إلى دوال أو
أصناف منفصلة.

### تجنب المنطق المعقد أكثر من اللازم في القوالب {#avoid-overly-complex-logic-in-templates}

صُممت قوالب Angular
لتستوعب [تعبيرات شبيهة بتعبيرات JavaScript](guide/templates/expression-syntax).
ينبغي أن تستفيد من هذه التعبيرات لكتابة المنطق البسيط نسبيًا مباشرةً
في تعبيرات القالب.

لكن عندما تصبح الشيفرة في القالب معقدة جدًا، انقل المنطق إلى شيفرة TypeScript (عادةً باستخدام [computed](guide/signals#computed-signals)).

لا توجد قاعدة صارمة واحدة تحدد ما يُعد "معقدًا". استخدم
حسن تقديرك.

### استخدم `protected` لأعضاء الصنف التي لا يستخدمها إلا قالب المكوّن {#use-protected-on-class-members-that-are-only-used-by-a-components-template}

تُعرِّف الأعضاء العامة لصنف المكوّن بطبيعتها واجهة برمجية عامة يمكن الوصول إليها عبر
حقن التبعيات (dependency injection) و[الاستعلامات](guide/components/queries). يُفضَّل استخدام
`protected` لأي أعضاء يُقصد قراءتها من قالب المكوّن.

```ts
@Component({
  ...,
  template: `<p>{{ fullName() }}</p>`,
})
export class UserProfile {
  firstName = input();
  lastName = input();

// `fullName` is not part of the component's public API, but is used in the template.
  protected fullName = computed(() => `${this.firstName()} ${this.lastName()}`);
}
```

### استخدم `readonly` للخصائص التي لا ينبغي أن تتغير {#use-readonly-for-properties-that-shouldnt-change}

اجعل خصائص المكوّنات والموجّهات التي يهيئها Angular للقراءة فقط باستخدام `readonly`. ويشمل ذلك
الخصائص المهيأة بـ `input` و`model` و`output` والاستعلامات. يضمن معدِّل الوصول readonly
عدم الكتابة فوق القيمة التي يعيّنها Angular.

```ts
@Component(/* ... */)
export class UserProfile {
  readonly userId = input();
  readonly userSaved = output();
  readonly userName = model();
}
```

بالنسبة للمكوّنات والموجّهات التي تستخدم `@Input` و`@Output` وواجهات الاستعلام المعتمدة على المزخرِفات (decorators)، تنطبق
هذه النصيحة على خصائص المُخرجات والاستعلامات، وليس على خصائص المُدخلات.

```ts
@Component(/* ... */)
export class UserProfile {
  @Output() readonly userSaved = new EventEmitter<void>();
  @ViewChildren(PaymentMethod) readonly paymentMethods?: QueryList<PaymentMethod>;
}
```

### فضّل `class` و`style` على `ngClass` و`ngStyle` {#prefer-class-and-style-over-ngclass-and-ngstyle}

يُفضَّل استخدام ربط (binding) `class` و`style` بدلًا من الموجّهين [`NgClass`](/api/common/NgClass) و[`NgStyle`](/api/common/NgStyle).

```html {prefer}
<div [class.admin]="isAdmin" [class.dense]="density === 'high'">
  <div [style.color]="textColor" [style.background-color]="backgroundColor">
    <!-- OR -->
    <div [class]="{admin: isAdmin, dense: density === 'high'}">
      <div [style]="{'color': textColor, 'background-color': backgroundColor}"></div>
    </div>
  </div>
</div>
```

```html {avoid}
<div [ngClass]="{admin: isAdmin, dense: density === 'high'}">
  <div [ngStyle]="{'color': textColor, 'background-color': backgroundColor}"></div>
</div>
```

يستخدم كلٌّ من ربط `class` وربط `style` صياغة أبسط تتوافق توافقًا وثيقًا مع
سمات HTML القياسية. وهذا يجعل قوالبك أسهل قراءةً وفهمًا، خاصةً
للمطورين الملمين بأساسيات HTML.

إضافةً إلى ذلك، يترتب على الموجّهين `NgClass` و`NgStyle` كلفة أداء إضافية مقارنةً
بصياغة ربط `class` و`style` المدمجة.

لمزيد من التفاصيل، راجع [دليل الربط](/guide/templates/binding#css-class-and-style-property-bindings)

### سمّ معالجات الأحداث حسب ما _تفعله_، لا حسب الحدث الذي يشغّلها {#name-event-handlers-for-what-they-do-not-for-the-triggering-event}

يُفضَّل تسمية معالجات الأحداث (event handlers) حسب الإجراء الذي تنفذه بدلًا من الحدث الذي يشغّلها:

```html {prefer}
<button (click)="saveUserData()">Save</button>
```

```html {avoid}
<button (click)="handleClick()">Save</button>
```

إن استخدام أسماء ذات معنى كهذه يسهّل معرفة ما يفعله الحدث بمجرد قراءة
القالب.

بالنسبة لأحداث لوحة المفاتيح، يمكنك استخدام معدِّلات أحداث المفاتيح في Angular مع أسماء معالجات محددة:

```html
<textarea (keydown.control.enter)="commitNotes()" (keydown.control.space)="showSuggestions()">
```

في بعض الأحيان، يكون منطق معالجة الحدث طويلًا أو معقدًا بشكل خاص، مما يجعل تعريف
معالج واحد ذي اسم جيد أمرًا غير عملي. في هذه الحالات، لا بأس باللجوء إلى اسم مثل 'handleKeydown'
ثم التفويض إلى سلوكيات أكثر تحديدًا بناءً على تفاصيل الحدث:

```ts
@Component(/* ... */)
class RichText {
  handleKeydown(event: KeyboardEvent) {
    if (event.ctrlKey) {
      if (event.key === 'B') {
        this.activateBold();
      } else if (event.key === 'I') {
        this.activateItalic();
      }
      // ...
    }
  }
}
```

### أبقِ دوال دورة الحياة بسيطة {#keep-lifecycle-methods-simple}

تجنب وضع منطق طويل أو معقد داخل خطّافات (hooks) دورة الحياة (lifecycle) مثل `ngOnInit`. ويُفضَّل بدلًا من ذلك إنشاء
دوال بأسماء جيدة تحتوي على ذلك المنطق ثم _استدعاء تلك الدوال_ في خطّافات دورة الحياة.
تصف أسماء خطّافات دورة الحياة _متى_ تُنفَّذ، وهذا يعني أن الشيفرة بداخلها ليس لها
اسم ذو معنى يصف ما تفعله.

```ts {prefer}
ngOnInit() {
  this.startLogging();
  this.runBackgroundTask();
}
```

```ts {avoid}
ngOnInit() {
  this.logger.setMode('info');
  this.logger.monitorErrors();
  // ...and all the rest of the code that would be unrolled from these methods.
}
```

### استخدم واجهات خطّافات دورة الحياة {#use-lifecycle-hook-interfaces}

يوفر Angular واجهة (interface) في TypeScript لكل دالة من دوال دورة الحياة. عند إضافة خطّاف دورة حياة إلى
صنفك، استورد هذه الواجهات ونفّذها باستخدام `implement` للتأكد من تسمية الدوال بشكل صحيح.

```ts
import {Component, OnInit} from '@angular/core';

@Component(/* ... */)
export class UserProfile implements OnInit {
  // The `OnInit` interface ensures this method is named correctly.
  ngOnInit() {
    /* ... */
  }
}
```
