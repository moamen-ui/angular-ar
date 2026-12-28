# الموجّهات البنيوية

الموجّهات البنيوية (structural directives) هي موجّهات تُطبَّق على عنصر `<ng-template>` وتعرض محتوى ذلك العنصر `<ng-template>` بشكل مشروط أو متكرر.

للعرض المشروط والمتكرر في الاستخدام اليومي، استخدم [كتل التحكم في التدفق](guide/templates/control-flow) المدمجة في Angular (`@if` و`@for` و`@switch`). اكتب موجّهًا بنيويًا عندما تحتاج إلى سلوك عرض قابل لإعادة الاستخدام لا يغطيه التحكم في التدفق، مثل حجب المحتوى خلف فحص للصلاحيات، أو تزويد قالب (template) ببيانات من مصدر خارجي.

## مثال على حالة استخدام {#example-use-case}

يستخدم هذا الدليل موجّهًا اسمه `SelectDirective` مثالًا يرافقنا طوال الشرح. يجلب الموجّه البيانات من مصدر بيانات محدد، ويعرض قالبه عندما تتوفر تلك البيانات. سُمّي على اسم الكلمة المفتاحية `SELECT` في SQL، ويُطابَق بمحدِّد سمة هو `[select]`.

لدى `SelectDirective` مُدخل يحدد اسم مصدر البيانات المطلوب استخدامه، واسمه `selectFrom`. البادئة `select` لهذا المُدخل مهمة من أجل [الصياغة المختصرة](#structural-directive-shorthand). يُنشئ الموجّه نسخة من `<ng-template>` الخاص به مع سياق قالب يوفر البيانات المختارة.

يبدو استخدام هذا الموجّه مباشرة على `<ng-template>` هكذا:

```angular-html
<ng-template select let-data [selectFrom]="source">
  <p>The data is: {{ data }}</p>
</ng-template>
```

يستطيع الموجّه البنيوي انتظار توفر البيانات ثم عرض `<ng-template>` الخاص به.

HELPFUL: يعرّف عنصر `<ng-template>` في Angular قالبًا لا يعرض شيئًا بشكل افتراضي. إذا غلّفت عناصر داخل `<ng-template>` دون تطبيق موجّه بنيوي، فلن تُعرض تلك العناصر.

للمزيد من المعلومات، راجع توثيق [الواجهة البرمجية لـ ng-template](api/core/ng-template).

## الصياغة المختصرة للموجّهات البنيوية {#structural-directive-shorthand}

يدعم Angular صياغة مختصرة للموجّهات البنيوية تغنيك عن كتابة عنصر `<ng-template>` صراحةً.

يمكن تطبيق الموجّهات البنيوية مباشرة على عنصر بإضافة علامة النجمة (`*`) قبل محدِّد سمة الموجّه، مثل `*select`. يحوّل Angular النجمة التي تسبق الموجّه البنيوي إلى `<ng-template>` يستضيف الموجّه ويحيط بالعنصر وعناصره المتفرعة.

يمكنك استخدام ذلك مع `SelectDirective` كما يلي:

```angular-html
<p *select="let data; from: source">The data is: {{ data }}</p>
```

يبيّن هذا المثال مرونة الصياغة المختصرة للموجّهات البنيوية، التي تسمى أحيانًا _الصياغة المصغرة_ (microsyntax).

عند استخدامها بهذه الطريقة، لا يُطبَّق على `<ng-template>` سوى الموجّه البنيوي وربطه. أما أي سمات أو ربط آخر على وسم `<p>` فتُترك كما هي. على سبيل المثال، هاتان الصيغتان متكافئتان:

```angular-html
<!-- Shorthand syntax: -->
<p class="data-view" *select="let data; from: source">The data is: {{ data }}</p>

<!-- Long-form syntax: -->
<ng-template select let-data [selectFrom]="source">
  <p class="data-view">The data is: {{ data }}</p>
</ng-template>
```

تُوسَّع الصياغة المختصرة عبر مجموعة من الأعراف. تجد أدناه [قواعد صياغة](#structural-directive-syntax-reference) أكثر تفصيلًا، لكن يمكن شرح هذا التحويل في المثال أعلاه كما يلي:

الجزء الأول من التعبير `*select` هو `let data`، الذي يصرّح بمتغير قالب اسمه `data`. ولأنه لا يليه إسناد، يُربط متغير القالب بخاصية `$implicit` في سياق القالب.

الجزء الثاني من الصياغة هو زوج مفتاح وتعبير، `from source`. `from` هو مفتاح ربط، و`source` تعبير قالب عادي. تُحوَّل مفاتيح الربط إلى خصائص بتحويلها إلى صيغة PascalCase وإضافة محدِّد الموجّه البنيوي قبلها. يُحوَّل المفتاح `from` إلى `selectFrom`، ثم يُربط بالتعبير `source`. ولهذا تكون لكثير من الموجّهات البنيوية مُدخلات تبدأ جميعها بمحدِّد الموجّه البنيوي.

## موجّه بنيوي واحد لكل عنصر {#one-structural-directive-per-element}

لا يمكنك تطبيق أكثر من موجّه بنيوي واحد على العنصر عند استخدام الصياغة المختصرة. ذلك لأنه يوجد عنصر `<ng-template>` واحد فقط يُفرَد الموجّه عليه. تتطلب الموجّهات المتعددة عدة عناصر `<ng-template>` متداخلة، ولا يتضح أي الموجّهات يجب أن يأتي أولًا. يمكن استخدام `<ng-container>` لإنشاء طبقات تغليف عندما تحتاج إلى تطبيق عدة موجّهات بنيوية حول عنصر DOM الفعلي أو المكوّن نفسه، مما يسمح للمستخدم بتحديد البنية المتداخلة.

## إنشاء موجّه بنيوي {#creating-a-structural-directive}

الموجّه البنيوي هو صنف موجّه يحقن تبعيتين (dependencies):

- [`TemplateRef`](api/core/TemplateRef) يمنح الموجّه الوصول إلى محتوى `<ng-template>` المطبَّق عليه.
- [`ViewContainerRef`](api/core/ViewContainerRef) يمثل الموقع في DOM الذي يمكن للموجّه أن يعرض فيه ذلك القالب.

يتحكم الموجّه في العرض بإنشاء عروض (views) مضمّنة من القالب في حاوية العرض، أو عدم إنشائها. يبدو `SelectDirective` الكامل هكذا:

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

يحدد المُدخل `selectFrom` مصدر البيانات الذي يقرأ منه الموجّه. ويستخدم [`input.required()`](guide/components/inputs#required-inputs) لأن الموجّه لا يستطيع فعل شيء مفيد بدون مصدر بيانات.

عندما يهيئ Angular الموجّه، يحمّل الموجّه البيانات ثم يعرض القالب باستدعاء `createEmbeddedView()`. الوسيط الثاني هو _كائن السياق_ للقالب: وهي القيم التي يمكن للقالب الارتباط بها عبر تصريحات `let`. إسناد البيانات إلى المفتاح `$implicit` يجعلها القيمة الافتراضية التي تستقبلها `let-data` (أو `let data` في الصياغة المختصرة).

NOTE: يعرض هذا المثال قالبه مرة واحدة، عند تهيئة الموجّه. ولا يعيد العرض عند تغير مصدر البيانات المربوط.

بعد أن يعمل الموجّه، فكّر في [إضافة دعم التحقق من أنواع القالب](#typing-the-directives-context).

HELPFUL: يُنشئ أمر CLI [`ng generate directive`](tools/cli/schematics) هيكل موجّه مع ملف اختباره.

## مرجع صياغة الموجّهات البنيوية {#structural-directive-syntax-reference}

عند كتابة موجّهاتك البنيوية الخاصة، استخدم الصياغة التالية:

```ts {hideCopy}
_: prefix = "( :let | :expression ) (';' | ',')? ( :let | :as | :keyExp )_";
```

تصف الأنماط التالية كل جزء من قواعد صياغة الموجّهات البنيوية:

```ts
as = :export "as" :local ";"?
keyExp = :key ":"? :expression ("as" :local)? ";"?
let = "let" :local "=" :export ";"?
```

| الكلمة المفتاحية | التفاصيل                                   |
| :--------------- | :----------------------------------------- |
| `prefix`         | مفتاح سمة HTML                             |
| `key`            | مفتاح سمة HTML                             |
| `local`          | اسم المتغير المحلي المستخدم في القالب      |
| `export`         | قيمة يصدّرها الموجّه تحت اسم معين          |
| `expression`     | تعبير Angular قياسي                        |

### كيف يترجم Angular الصياغة المختصرة {#how-angular-translates-shorthand}

يترجم Angular الصياغة المختصرة للموجّهات البنيوية إلى صياغة الربط العادية كما يلي:

| الصيغة المختصرة                 | الترجمة                                                      |
| :------------------------------ | :----------------------------------------------------------- |
| `prefix` و`expression` مجرد     | `[prefix]="expression"`                                      |
| `keyExp`                        | `[prefixKey]="expression"` (تُضاف `prefix` إلى `key`)        |
| `let local`                     | `let-local="export"`                                         |

### أمثلة على الصياغة المختصرة {#shorthand-examples}

يقدم الجدول التالي أمثلة على الصياغة المختصرة:

| الصيغة المختصرة                                                       | كيف يفسر Angular الصياغة                                                                                      |
| :-------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| `*myDir="let item of [1,2,3]"`                                        | `<ng-template myDir let-item [myDirOf]="[1, 2, 3]">`                                                          |
| `*myDir="let item of [1,2,3] as items; trackBy: myTrack; index as i"` | `<ng-template myDir let-item [myDirOf]="[1,2,3]" let-items="myDirOf" [myDirTrackBy]="myTrack" let-i="index">` |
| `*ngComponentOutlet="componentClass"`                                 | `<ng-template [ngComponentOutlet]="componentClass">`                                                          |
| `*ngComponentOutlet="componentClass; inputs: myInputs"`               | `<ng-template [ngComponentOutlet]="componentClass" [ngComponentOutletInputs]="myInputs">`                     |
| `*myDir="exp as value"`                                               | `<ng-template [myDir]="exp" let-value="myDir">`                                                               |

## تحسين التحقق من أنواع القالب للموجّهات المخصصة {#improving-template-type-checking-for-custom-directives}

يمكنك تحسين التحقق من أنواع القالب للموجّهات المخصصة بإضافة حراس القالب (template guards) إلى تعريف موجّهك.
يساعد هذا النوع من الحراس مدقق أنواع القوالب في Angular على اكتشاف الأخطاء في القالب وقت التصريف (compile)، مما قد يجنبك أخطاء وقت التشغيل.
يتوفر نوعان مختلفان من الحراس:

- يتيح لك `ngTemplateGuard_(input)` التحكم في كيفية تضييق تعبير المُدخل بناءً على نوع مُدخل محدد.
- يُستخدم `ngTemplateContextGuard` لتحديد نوع كائن السياق للقالب، بناءً على نوع الموجّه نفسه.

يقدم هذا القسم أمثلة على النوعين من الحراس.
للمزيد من المعلومات، راجع [التحقق من أنواع القوالب](tools/cli/template-typecheck 'دليل التحقق من أنواع القوالب').

### تضييق الأنواع باستخدام حراس القالب {#type-narrowing-with-template-guards}

يتحكم الموجّه البنيوي الموجود في القالب فيما إذا كان ذلك القالب سيُعرض وقت التشغيل. تحتاج بعض الموجّهات البنيوية إلى تضييق الأنواع (type narrowing) بناءً على نوع تعبير المُدخل.

هناك نوعان من التضييق الممكن باستخدام حراس المُدخلات:

- تضييق تعبير المُدخل بناءً على دالة تأكيد نوع (type assertion function) في TypeScript.
- تضييق تعبير المُدخل بناءً على صحته المنطقية (truthiness).

لتضييق تعبير المُدخل بتعريف دالة تأكيد نوع:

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

سيتصرف التحقق من الأنواع داخل القالب كما لو أن التأكيد `ngTemplateGuard_actor` قد طُبِّق على التعبير المربوط بالمُدخل.

بعض الموجّهات لا تعرض قوالبها إلا عندما تكون قيمة المُدخل صحيحة منطقيًا. لا يمكن التعبير عن الدلالة الكاملة للصحة المنطقية في دالة تأكيد نوع، لذا يمكن بدلًا من ذلك استخدام النوع الحرفي `'binding'` لإعلام مدقق أنواع القوالب بأن تعبير الربط نفسه يجب أن يُستخدم حارسًا:

```ts
@Directive(...)
class CustomIf {
  condition = input.required<boolean>();

  static ngTemplateGuard_condition: 'binding';
}
```

سيتصرف مدقق أنواع القوالب كما لو أن التعبير المربوط بـ `condition` قد تأكد أنه صحيح منطقيًا داخل القالب.

### تحديد نوع سياق الموجّه {#typing-the-directives-context}

إذا كان موجّهك البنيوي يوفر سياقًا للقالب المنشأ، فيمكنك تحديد نوعه بشكل سليم داخل القالب بتوفير دالة تأكيد نوع ثابتة (static) باسم `ngTemplateContextGuard`. يمكن لهذه الدالة استخدام نوع الموجّه لاشتقاق نوع السياق، وهذا مفيد عندما يكون نوع الموجّه عامًّا (generic).

بالنسبة إلى `SelectDirective` الموصوف أعلاه، يمكنك تنفيذ `ngTemplateContextGuard` لتحديد نوع البيانات بشكل صحيح، حتى لو كان مصدر البيانات عامًّا.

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
  <docs-pill href="guide/directives/directive-composition-api" title="واجهة تركيب الموجّهات البرمجية"/>
  <docs-pill href="guide/templates/ng-template" title="ng-template"/>
  <docs-pill href="guide/templates/control-flow" title="التحكم في التدفق"/>
</docs-pill-row>
