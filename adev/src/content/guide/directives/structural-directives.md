# الـ structural directives

الـ structural directives هي directives تُطبَّق على عنصر (element) `<ng-template>` وتعرض محتوى ذلك العنصر `<ng-template>` بشكل مشروط أو متكرر.

للعرض المشروط والمتكرر في الاستخدام اليومي، استخدم [كتل الـ control flow](guide/templates/control-flow) المدمجة في Angular (`@if` و`@for` و`@switch`). اكتب structural directive عندما تحتاج إلى سلوك عرض قابل لإعادة الاستخدام لا يغطيه الـ control flow، مثل حجب المحتوى خلف فحص للصلاحيات، أو تزويد template ببيانات من مصدر خارجي.

## مثال على حالة استخدام {#example-use-case}

يستخدم هذا الدليل directive اسمه `SelectDirective` مثالًا يرافقنا طوال الشرح. يجلب الـ directive البيانات من مصدر بيانات محدد، ويعرض الـ template الخاص به عندما تتوفر تلك البيانات. سُمّي على اسم الكلمة المفتاحية `SELECT` في SQL، ويُطابَق بـ selector لسمة (attribute) هو `[select]`.

لدى `SelectDirective` input يحدد اسم مصدر البيانات المطلوب استخدامه، واسمه `selectFrom`. البادئة `select` لهذا الـ input مهمة من أجل [الصياغة (syntax) المختصرة](#structural-directive-shorthand). يُنشئ الـ directive نسخة من `<ng-template>` الخاص به مع سياق الـ template يوفر البيانات المختارة.

يبدو استخدام هذا الـ directive مباشرة على `<ng-template>` هكذا:

```angular-html
<ng-template select let-data [selectFrom]="source">
  <p>The data is: {{ data }}</p>
</ng-template>
```

يستطيع الـ structural directive انتظار توفر البيانات ثم عرض `<ng-template>` الخاص به.

HELPFUL: يعرّف عنصر (element) `<ng-template>` في Angular template لا يعرض شيئًا بشكل افتراضي. إذا غلّفت عناصر داخل `<ng-template>` دون تطبيق structural directive، فلن تُعرض تلك العناصر.

للمزيد من المعلومات، راجع توثيق [الـ API الخاص بـ ng-template](api/core/ng-template).

## الصياغة المختصرة للـ structural directives {#structural-directive-shorthand}

يدعم Angular صياغة (syntax) مختصرة للـ structural directives تغنيك عن كتابة عنصر (element) `<ng-template>` صراحةً.

يمكن تطبيق الـ structural directives مباشرة على عنصر بإضافة علامة النجمة (`*`) قبل الـ selector الخاص بسمة (attribute) الـ directive، مثل `*select`. يحوّل Angular النجمة التي تسبق الـ structural directive إلى `<ng-template>` يستضيف الـ directive ويحيط بالعنصر وعناصره المتفرعة.

يمكنك استخدام ذلك مع `SelectDirective` كما يلي:

```angular-html
<p *select="let data; from: source">The data is: {{ data }}</p>
```

يبيّن هذا المثال مرونة الصياغة المختصرة للـ structural directives، التي تسمى أحيانًا _الصياغة المصغرة_ (microsyntax).

عند استخدامها بهذه الطريقة، لا يُطبَّق على `<ng-template>` سوى الـ structural directive والـ bindings الخاصة به. أما أي سمات أو bindings أخرى على وسم `<p>` فتُترك كما هي. على سبيل المثال، هاتان الصيغتان متكافئتان:

```angular-html
<!-- Shorthand syntax: -->
<p class="data-view" *select="let data; from: source">The data is: {{ data }}</p>

<!-- Long-form syntax: -->
<ng-template select let-data [selectFrom]="source">
  <p class="data-view">The data is: {{ data }}</p>
</ng-template>
```

تُوسَّع الصياغة المختصرة عبر مجموعة من الأعراف. تجد أدناه [قواعد صياغة](#structural-directive-syntax-reference) أكثر تفصيلًا، لكن يمكن شرح هذا التحويل في المثال أعلاه كما يلي:

الجزء الأول من التعبير (expression) `*select` هو `let data`، الذي يصرّح عن متغير (variable) خاص بالـ template اسمه `data`. ولأنه لا يليه إسناد، يُربط متغير الـ template بخاصية (property) `$implicit` في سياق الـ template.

الجزء الثاني من الصياغة هو زوج مفتاح وتعبير، `from source`. `from` هو مفتاح binding، و`source` تعبير عادي في الـ template. تُحوَّل مفاتيح الـ binding إلى خصائص بتحويلها إلى صيغة PascalCase وإضافة الـ selector الخاص بالـ structural directive قبلها. يُحوَّل المفتاح `from` إلى `selectFrom`، ثم يُربط بالتعبير `source`. ولهذا تكون لكثير من الـ structural directives inputs تبدأ جميعها بالـ selector الخاص بالـ structural directive.

## استخدام structural directive واحد لكل عنصر {#one-structural-directive-per-element}

لا يمكنك تطبيق أكثر من structural directive واحد على العنصر (element) عند استخدام الصياغة (syntax) المختصرة. ذلك لأنه يوجد عنصر `<ng-template>` واحد فقط يُفرَد الـ directive عليه. تتطلب الـ directives المتعددة عدة عناصر `<ng-template>` متداخلة (nested)، ولا يتضح أي الـ directives يجب أن تأتي أولًا. يمكن استخدام `<ng-container>` لإنشاء طبقات تغليف عندما تحتاج إلى تطبيق عدة structural directives حول عنصر DOM الفعلي أو الـ component نفسه، مما يسمح للمستخدم بتحديد البنية المتداخلة.

## إنشاء structural directive {#creating-a-structural-directive}

الـ structural directive هو صنف (class) خاص بالـ directive يحقن اثنين من الـ dependencies:

- [`TemplateRef`](api/core/TemplateRef) يمنح الـ directive الوصول إلى محتوى `<ng-template>` المطبَّق عليه.
- [`ViewContainerRef`](api/core/ViewContainerRef) يمثل الموقع في الـ DOM الذي يمكن للـ directive أن يعرض فيه ذلك الـ template.

يتحكم الـ directive في العرض بإنشاء الـ embedded views من الـ template في الـ view container، أو عدم إنشائها. يبدو `SelectDirective` الكامل هكذا:

```ts
import {Directive, TemplateRef, ViewContainerRef, inject, input} from '@angular/core';

export interface DataSource<T> {
  load(): Promise<T>;
}

@Directive({
  selector: '[select]',
})
export class SelectDirective {
  private templateRef = inject(TemplateRef);
  private viewContainerRef = inject(ViewContainerRef);

  selectFrom = input.required<DataSource<unknown>>();

  async ngOnInit() {
    const data = await this.selectFrom().load();
    this.viewContainerRef.createEmbeddedView(this.templateRef, {
      // Create the embedded view with a context object that contains
      // the data via the key `$implicit`.
      $implicit: data,
    });
  }
}
```

يحدد الـ input `selectFrom` مصدر البيانات الذي يقرأ منه الـ directive. ويستخدم [`input.required()`](guide/components/inputs#required-inputs) لأن الـ directive لا يستطيع فعل شيء مفيد بدون مصدر بيانات.

عندما يهيئ Angular الـ directive، يحمّل الـ directive البيانات ثم يعرض الـ template باستدعاء `createEmbeddedView()`. الوسيط (argument) الثاني هو _كائن (object) السياق_ للـ template: وهي القيم التي يمكن للـ template الارتباط بها عبر تصريحات `let`. إسناد البيانات إلى المفتاح `$implicit` يجعلها القيمة الافتراضية التي تستقبلها `let-data` (أو `let data` في الصياغة المختصرة).

NOTE: يعرض هذا المثال الـ template الخاص به مرة واحدة، عند تهيئة الـ directive. ولا يعيد العرض عند تغير مصدر البيانات المربوط.

بعد أن يعمل الـ directive، فكّر في [إضافة دعم التحقق من الأنواع (type) في الـ template](#typing-the-directives-context).

HELPFUL: يُنشئ أمر الـ CLI [`ng generate directive`](tools/cli/schematics) هيكل directive مع ملف اختباره.

## مرجع صياغة الـ structural directives {#structural-directive-syntax-reference}

عند كتابة الـ structural directives الخاصة بك، استخدم الصياغة (syntax) التالية:

```ts {hideCopy}
_: prefix = "( :let | :expression ) (';' | ',')? ( :let | :as | :keyExp )_";
```

تصف الأنماط التالية كل جزء من قواعد صياغة الـ structural directives:

```ts
as = :export "as" :local ";"?
keyExp = :key ":"? :expression ("as" :local)? ";"?
let = "let" :local "=" :export ";"?
```

| الكلمة المفتاحية | التفاصيل                                   |
| :--------------- | :----------------------------------------- |
| `prefix`         | مفتاح سمة (attribute) HTML                 |
| `key`            | مفتاح سمة HTML                             |
| `local`          | اسم المتغير (variable) المحلي المستخدم في الـ template |
| `export`         | قيمة يصدّرها الـ directive تحت اسم معين    |
| `expression`     | تعبير (expression) Angular قياسي           |

### كيف يترجم Angular الصياغة المختصرة {#how-angular-translates-shorthand}

يترجم Angular الصياغة (syntax) المختصرة للـ structural directives إلى صياغة الـ binding العادية كما يلي:

| الصياغة المختصرة                 | الترجمة                                                      |
| :------------------------------ | :----------------------------------------------------------- |
| `prefix` و`expression` مجرد     | `[prefix]="expression"`                                      |
| `keyExp`                        | `[prefixKey]="expression"` (تُضاف `prefix` إلى `key`)        |
| `let local`                     | `let-local="export"`                                         |

### أمثلة على الصياغة المختصرة {#shorthand-examples}

يقدم الجدول التالي أمثلة على الصياغة (syntax) المختصرة:

| الصياغة المختصرة                                                       | كيف يفسر Angular الصياغة                                                                                      |
| :-------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| `*myDir="let item of [1,2,3]"`                                        | `<ng-template myDir let-item [myDirOf]="[1, 2, 3]">`                                                          |
| `*myDir="let item of [1,2,3] as items; trackBy: myTrack; index as i"` | `<ng-template myDir let-item [myDirOf]="[1,2,3]" let-items="myDirOf" [myDirTrackBy]="myTrack" let-i="index">` |
| `*ngComponentOutlet="componentClass"`                                 | `<ng-template [ngComponentOutlet]="componentClass">`                                                          |
| `*ngComponentOutlet="componentClass; inputs: myInputs"`               | `<ng-template [ngComponentOutlet]="componentClass" [ngComponentOutletInputs]="myInputs">`                     |
| `*myDir="exp as value"`                                               | `<ng-template [myDir]="exp" let-value="myDir">`                                                               |

## تحسين التحقق من الأنواع في الـ template للـ directives المخصصة {#improving-template-type-checking-for-custom-directives}

يمكنك تحسين التحقق من الأنواع (type) في الـ template للـ directives المخصصة بإضافة الـ template guards إلى تعريف الـ directive.
يساعد هذا النوع من الـ guards مدقق الأنواع في الـ template في Angular على اكتشاف الأخطاء في الـ template وقت التصريف (compile time)، مما قد يجنبك أخطاء وقت التشغيل (runtime).
يتوفر نوعان مختلفان من الـ guards:

- يتيح لك `ngTemplateGuard_(input)` التحكم في كيفية تضييق تعبير (expression) الـ input بناءً على نوع input محدد.
- يُستخدم `ngTemplateContextGuard` لتحديد نوع كائن (object) السياق للـ template، بناءً على نوع الـ directive نفسه.

يقدم هذا القسم أمثلة على النوعين من الـ guards.
للمزيد من المعلومات، راجع [التحقق من الأنواع في الـ templates](tools/cli/template-typecheck 'دليل التحقق من الأنواع في الـ template').

### تضييق الأنواع باستخدام الـ template guards {#type-narrowing-with-template-guards}

يتحكم الـ structural directive الموجود في الـ template فيما إذا كان ذلك الـ template سيُعرض وقت التشغيل (runtime). تحتاج بعض الـ structural directives إلى تضييق الأنواع (type narrowing) بناءً على نوع تعبير (expression) الـ input.

هناك نوعان من التضييق الممكن باستخدام الـ input guards:

- تضييق تعبير الـ input بناءً على دالة تأكيد نوع (type assertion function) في TypeScript.
- تضييق تعبير الـ input بناءً على صحته المنطقية (truthiness).

لتضييق تعبير الـ input بتعريف دالة تأكيد نوع:

```ts
// This directive only renders its template if the actor is a user.
// You want to assert that within the template, the type of the `actor`
// expression is narrowed to `User`.
@Directive(...)
class ActorIsUser {
  actor = input<User | Robot>();

  static ngTemplateGuard_actor(dir: ActorIsUser, expr: User | Robot): expr is User {
    // The return statement is unnecessary in practice, but included to
    // prevent TypeScript errors.
    return true;
  }
}
```

سيتصرف التحقق من الأنواع داخل الـ template كما لو أن التأكيد `ngTemplateGuard_actor` قد طُبِّق على التعبير المربوط بالـ input.

بعض الـ directives لا تعرض الـ templates الخاصة بها إلا عندما تكون قيمة الـ input صحيحة منطقيًا. لا يمكن التعبير عن الدلالة الكاملة للصحة المنطقية في دالة تأكيد نوع، لذا يمكن بدلًا من ذلك استخدام النوع الحرفي `'binding'` لإعلام مدقق الأنواع في الـ template بأن تعبير الـ binding نفسه يجب أن يُستخدم بوصفه guard:

```ts
@Directive(...)
class CustomIf {
  condition = input.required<boolean>();

  static ngTemplateGuard_condition: 'binding';
}
```

سيتصرف مدقق الأنواع في الـ template كما لو أن التعبير المربوط بـ `condition` قد تأكد أنه صحيح منطقيًا داخل الـ template.

### تحديد نوع سياق الـ directive {#typing-the-directives-context}

إذا كان الـ structural directive يوفر سياقًا للـ template المنشأ، فيمكنك تحديد نوعه (type) بشكل سليم داخل الـ template بتوفير دالة (function) تأكيد نوع ثابتة (static) باسم `ngTemplateContextGuard`. يمكن لهذه الدالة استخدام نوع الـ directive لاشتقاق نوع السياق، وهذا مفيد عندما يكون نوع الـ directive generic.

بالنسبة إلى `SelectDirective` الموصوف أعلاه، يمكنك تنفيذ `ngTemplateContextGuard` لتحديد نوع البيانات بشكل صحيح، حتى لو كان مصدر البيانات generic.

```ts
// Declare an interface for the template context:
export interface SelectTemplateContext<T> {
  $implicit: T;
}

@Directive(...)
export class SelectDirective<T> {
  // The directive's generic type `T` will be inferred from the `DataSource` type
  // passed to the input.
  selectFrom = input.required<DataSource<T>>();

  // Narrow the type of the context using the generic type of the directive.
  static ngTemplateContextGuard<T>(dir: SelectDirective<T>, ctx: any): ctx is SelectTemplateContext<T> {
    // As before the guard body is not used at runtime, and included only to avoid
    // TypeScript errors.
    return true;
  }
}
```

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/directives/directive-composition-api" title="الـ API لتركيب الـ directives"/>
  <docs-pill href="guide/templates/ng-template" title="ng-template"/>
  <docs-pill href="guide/templates/control-flow" title="الـ control flow"/>
</docs-pill-row>
