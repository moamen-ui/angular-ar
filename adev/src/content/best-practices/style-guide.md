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

افصل الكلمات داخل اسم الملف بشرطات (`-`). على سبيل المثال، الـ component المسمى `UserProfile`
يكون اسم ملفه `user-profile.ts`.

### استخدم اسم الملف نفسه لاختباراته مع إضافة `.spec` في النهاية {#use-the-same-name-for-a-files-tests-with-spec-at-the-end}

في اختبارات الوحدة (unit test)، أنهِ أسماء الملفات بـ `.spec.ts`. على سبيل المثال، ملف اختبار الوحدة
للـ component `UserProfile` يكون اسمه `user-profile.spec.ts`.

### طابق أسماء الملفات مع معرّف TypeScript الذي بداخلها {#match-file-names-to-the-typescript-identifier-within}

ينبغي أن تصف أسماء الملفات عمومًا محتوى الشيفرة في الملف. وعندما يحتوي الملف على
صنف (class) في TypeScript، ينبغي أن يعكس اسم الملف اسم ذلك الصنف. على سبيل المثال، الملف الذي يحتوي على
component اسمه `UserProfile` يكون اسمه `user-profile.ts`.

إذا كان الملف يحتوي على أكثر من معرّف رئيسي قابل للتسمية، فاختر اسمًا يصف
الموضوع المشترك للشيفرة بداخله. وإذا كانت الشيفرة في الملف لا تندرج ضمن موضوع مشترك أو مجال
ميزة واحد، ففكّر في تقسيمها إلى ملفات مختلفة. تجنب أسماء الملفات العامة أكثر من اللازم
مثل `helpers.ts` أو `utils.ts` أو `common.ts`.

### استخدم اسم الملف نفسه لملف TypeScript والـ template وأنماط الـ component {#use-the-same-file-name-for-a-components-typescript-template-and-styles}

تتكون الـ components عادةً من ملف TypeScript واحد وملف template واحد وملف أنماط واحد. ينبغي أن
تشترك هذه الملفات في الاسم نفسه مع امتدادات مختلفة. على سبيل المثال، يمكن أن يكون للـ component
`UserProfile` الملفات `user-profile.ts` و`user-profile.html` و`user-profile.css`.

إذا كان للـ component أكثر من ملف أنماط واحد، فألحق بالاسم كلمات إضافية تصف
الأنماط الخاصة بذلك الملف. على سبيل المثال، قد يكون لـ `UserProfile` ملفا
الأنماط `user-profile-settings.css` و`user-profile-subscription.css`.

## بنية المشروع {#project-structure}

### ضع شيفرة التطبيق كلها في مجلد اسمه `src` {#all-the-applications-code-goes-in-a-directory-named-src}

ينبغي أن توجد شيفرة واجهة المستخدم في Angular كلها (TypeScript وHTML والأنماط) داخل مجلد
اسمه `src`. أما الشيفرة غير المتعلقة بواجهة المستخدم، مثل ملفات الإعداد أو السكربتات، فينبغي أن توجد
خارج المجلد `src`.

يحافظ هذا على اتساق المجلد الجذر للتطبيق بين مشاريع Angular المختلفة، ويُنشئ
فصلًا واضحًا بين شيفرة واجهة المستخدم وبقية الشيفرة في مشروعك.

### اعمل bootstrap لتطبيقك في ملف اسمه `main.ts` داخل `src` مباشرة {#bootstrap-your-application-in-a-file-named-maints-directly-inside-src}

ينبغي أن توجد الشيفرة التي تشغّل تطبيق Angular، أو تعمل **bootstrap** له، دائمًا في ملف
اسمه `main.ts`. وهو يمثل نقطة الدخول الرئيسية إلى التطبيق.

### اجمع الملفات شديدة الارتباط معًا في المجلد نفسه {#group-closely-related-files-together-in-the-same-directory}

تتكون الـ components في Angular من ملف TypeScript، واختياريًا من template وملف أنماط واحد أو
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

يُفضَّل أن تركز ملفات المصدر على _مفهوم_ واحد. وفي أصناف (class) Angular تحديدًا، يعني هذا عادةً
component واحدًا أو directive واحدًا أو service واحدًا لكل ملف. ومع ذلك، لا بأس أن يحتوي الملف على أكثر من
component أو directive إذا كانت أصنافك صغيرة نسبيًا وترتبط ببعضها كجزء من
مفهوم واحد.

وعند الشك، اتبع النهج الذي يؤدي إلى ملفات أصغر.

## الـ dependency injection {#dependency-injection}

### فضّل الدالة `inject` على حقن معاملات الـ constructor {#prefer-the-inject-function-over-constructor-parameter-injection}

يُفضَّل استخدام الدالة [`inject`](/api/core/inject) بدلًا من حقن معاملات (parameter) الـ constructor. تعمل الدالة [`inject`](/api/core/inject) بالطريقة نفسها التي يعمل بها حقن معاملات الـ constructor، لكنها توفر عدة مزايا في الأسلوب:

- [`inject`](/api/core/inject) أسهل قراءةً عمومًا، خاصةً عندما يحقن الصنف (class) dependencies كثيرة.
- إضافة التعليقات إلى الـ dependencies المحقونة أبسط من الناحية الصياغية
- توفر [`inject`](/api/core/inject) استنتاجًا أفضل للأنواع (type inference).
- عند استهداف ES2022+ مع [`useDefineForClassFields`](https://www.typescriptlang.org/tsconfig/#useDefineForClassFields)، يمكنك تجنب فصل تعريف الحقل عن تهيئته عندما تقرأ الحقول من الـ dependencies المحقونة.

[يمكنك إعادة هيكلة الشيفرة الحالية لاستخدام `inject` بأداة آلية](reference/migrations/inject-function).

## الـ components والـ directives {#components-and-directives}

### اختيار الـ selectors للـ components {#choosing-component-selectors}

اطلع
على [دليل الـ components للتفاصيل حول اختيار الـ selectors للـ components](guide/components/selectors#choosing-a-selector).

### تسمية أعضاء الـ components والـ directives {#naming-component-and-directive-members}

اطلع على دليل الـ components للتفاصيل
حول [تسمية خصائص (property) الـ inputs](guide/components/inputs#choosing-input-names)
و[تسمية خصائص الـ outputs](guide/components/outputs#choosing-event-names).

### اختيار الـ selectors للـ directives {#choosing-directive-selectors}

ينبغي أن تستخدم الـ directives
[البادئة الخاصة بالتطبيق](guide/components/selectors#selector-prefixes)
نفسها التي تستخدمها الـ components.

عند استخدام selector سمة (attribute) لـ directive، استخدم اسم سمة بصيغة camelCase. على سبيل المثال، إذا
كان تطبيقك اسمه "MovieReel" وبنيت directive يضيف تلميحًا (tooltip) إلى عنصر (element)،
فقد تستخدم الـ selector `[mrTooltip]`.

### اجمع الخصائص الخاصة بـ Angular قبل الدوال {#group-angular-specific-properties-before-methods}

ينبغي أن تجمع الـ components والـ directives الخصائص (property) الخاصة بـ Angular معًا، عادةً قرب أعلى
تعريف الصنف (class). ويشمل ذلك الـ dependencies المحقونة والـ inputs والـ outputs والـ queries. عرّف
هذه الخصائص وغيرها قبل دوال الصنف (method).

تسهّل هذه الممارسة العثور على الـ APIs التي يتيحها الصنف للـ template وعلى الـ dependencies الخاصة به.

### أبقِ الـ components والـ directives مركزة على العرض {#keep-components-and-directives-focused-on-presentation}

ينبغي أن ترتبط الشيفرة داخل الـ components والـ directives عمومًا بواجهة المستخدم المعروضة في الصفحة. أما
الشيفرة التي لها معنى قائم بذاته بمعزل عن واجهة المستخدم، فيُفضَّل نقلها إلى ملفات أخرى. على
سبيل المثال، يمكنك استخراج قواعد التحقق (validation) من النماذج أو تحويلات البيانات إلى دوال (function) أو
أصناف (class) منفصلة.

### تجنب المنطق المعقد أكثر من اللازم في الـ templates {#avoid-overly-complex-logic-in-templates}

صُممت الـ templates في Angular
لتستوعب [تعبيرات (expression) شبيهة بتعبيرات JavaScript](guide/templates/expression-syntax).
ينبغي أن تستفيد من هذه التعبيرات لكتابة المنطق البسيط نسبيًا مباشرةً
في تعبيرات الـ template.

لكن عندما تصبح الشيفرة في الـ template معقدة جدًا، انقل المنطق إلى شيفرة TypeScript (عادةً باستخدام [computed](guide/signals#computed-signals)).

لا توجد قاعدة صارمة واحدة تحدد ما يُعد "معقدًا". استخدم
حسن تقديرك.

### استخدم `protected` لأعضاء الصنف التي لا يستخدمها إلا الـ template الخاص بالـ component {#use-protected-on-class-members-that-are-only-used-by-a-components-template}

تُعرِّف الأعضاء العامة لصنف (class) الـ component بطبيعتها API عامًا يمكن الوصول إليه عبر
الـ dependency injection و[الـ queries](guide/components/queries). يُفضَّل استخدام
`protected` لأي أعضاء يُقصد قراءتها من الـ template الخاص بالـ component.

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

اجعل خصائص (property) الـ components والـ directives التي يهيئها Angular للقراءة فقط باستخدام `readonly`. ويشمل ذلك
الخصائص المهيأة بـ `input` و`model` و`output` والـ queries. يضمن معدِّل الوصول readonly
عدم الكتابة فوق القيمة التي يعيّنها Angular.

```ts
@Component(/* ... */)
export class UserProfile {
  readonly userId = input();
  readonly userSaved = output();
  readonly userName = model();
}
```

بالنسبة للـ components والـ directives التي تستخدم `@Input` و`@Output` والـ query APIs المعتمدة على الـ decorators، تنطبق
هذه النصيحة على خصائص الـ outputs والـ queries، وليس على خصائص الـ inputs.

```ts
@Component(/* ... */)
export class UserProfile {
  @Output() readonly userSaved = new EventEmitter<void>();
  @ViewChildren(PaymentMethod) readonly paymentMethods?: QueryList<PaymentMethod>;
}
```

### فضّل `class` و`style` على `ngClass` و`ngStyle` {#prefer-class-and-style-over-ngclass-and-ngstyle}

يُفضَّل استخدام الـ bindings `class` و`style` بدلًا من الـ directives [`NgClass`](/api/common/NgClass) و[`NgStyle`](/api/common/NgStyle).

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

يستخدم كلٌّ من الـ binding `class` والـ binding `style` صياغة (syntax) أبسط تتوافق توافقًا وثيقًا مع
سمات (attribute) HTML القياسية. وهذا يجعل الـ templates أسهل قراءةً وفهمًا، خاصةً
للمطورين الملمين بأساسيات HTML.

إضافةً إلى ذلك، يترتب على الـ directives `NgClass` و`NgStyle` كلفة أداء إضافية مقارنةً
بصياغة الـ binding `class` و`style` المدمجة.

لمزيد من التفاصيل، راجع [دليل الـ bindings](/guide/templates/binding#css-class-and-style-property-bindings)

### سمّ معالجات الأحداث حسب ما _تفعله_، لا حسب الحدث الذي يشغّلها {#name-event-handlers-for-what-they-do-not-for-the-triggering-event}

يُفضَّل تسمية معالجات الأحداث (event handler) حسب الإجراء الذي تنفذه بدلًا من الحدث الذي يشغّلها:

```html {prefer}
<button (click)="saveUserData()">Save</button>
```

```html {avoid}
<button (click)="handleClick()">Save</button>
```

إن استخدام أسماء ذات معنى كهذه يسهّل معرفة ما يفعله الحدث بمجرد قراءة
الـ template.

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

تجنب وضع منطق طويل أو معقد داخل الـ lifecycle hooks مثل `ngOnInit`. ويُفضَّل بدلًا من ذلك إنشاء
دوال بأسماء جيدة تحتوي على ذلك المنطق ثم _استدعاء تلك الدوال_ في الـ lifecycle hooks.
تصف أسماء الـ lifecycle hooks _متى_ تُنفَّذ، وهذا يعني أن الشيفرة بداخلها ليس لها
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

### استخدم واجهات الـ lifecycle hooks {#use-lifecycle-hook-interfaces}

يوفر Angular واجهة (interface) في TypeScript لكل دالة من دوال دورة الحياة (lifecycle). عند إضافة lifecycle hook إلى
صنفك (class)، استورد هذه الواجهات ونفّذها باستخدام `implement` للتأكد من تسمية الدوال بشكل صحيح.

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
