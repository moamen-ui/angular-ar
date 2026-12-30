# المتغيّرات في الـ templates

في Angular نوعان من تصريحات المتغيّرات (variable) في الـ templates: متغيّرات الـ template المحلية والـ template reference variables.

HELPFUL: لا يعني «template» في هذا الدليل ملف الـ HTML template بأكمله، بل يشير فقط إلى بنية أو تعبير (expression) محدد من الـ template داخل الملف.

## متغيّرات الـ template المحلية باستخدام `@let` {#local-template-variables-with-let}

تتيح لك صياغة `@let` في Angular تعريف متغيّر (variable) محلي وإعادة استخدامه في أنحاء الـ template، على غرار [صياغة `let` في JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let).

### استخدام `@let` {#using-let}

استخدم `@let` للتصريح عن متغيّر (variable) تستند قيمته إلى نتيجة تعبير (expression) في الـ template. ويُبقي Angular قيمة المتغيّر محدَّثة تلقائيًا وفق التعبير المعطى، على غرار [الـ bindings](/guide/templates/binding).

```angular-html
@let name = user.name;
@let greeting = 'Hello, ' + name;
@let data = data$ | async;
@let pi = 3.14159;
@let coordinates = {x: 50, y: 100};
@let longExpression =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit ' +
  'sed do eiusmod tempor incididunt ut labore et dolore magna ' +
  'Ut enim ad minim veniam...';
```

يمكن لكل كتلة `@let` أن تصرّح عن متغيّر واحد بالضبط. ولا يمكنك التصريح عن عدة متغيّرات في الكتلة نفسها باستخدام الفاصلة.

### الرجوع إلى قيمة `@let` {#referencing-the-value-of-let}

بعد التصريح عن متغيّر (variable) باستخدام `@let`، يمكنك إعادة استخدامه في الـ template نفسه:

```angular-html
@let user = user$ | async;

@if (user) {
  <h1>Hello, {{ user.name }}</h1>
  <user-avatar [photo]="user.photo" />

  <ul>
    @for (snack of user.favoriteSnacks; track snack.id) {
      <li>{{ snack.name }}</li>
    }
  </ul>

  <button (click)="update(user)">Update profile</button>
}
```

### قابلية الإسناد {#assignability}

من الفروق الأساسية بين `@let` و`let` في JavaScript أن `@let` لا يمكن إعادة إسناده بعد التصريح عنه. غير أن Angular يُبقي قيمة المتغيّر (variable) محدَّثة تلقائيًا وفق التعبير (expression) المعطى.

```angular-html
@let value = 1;

<!-- Invalid - This does not work! -->
<button (click)="value = value + 1">Increment the value</button>
```

### نطاق المتغيّر {#variable-scope}

نطاق تصريحات `@let` هو الـ view الحالي وكل ما يتفرّع عنه. ويُنشئ Angular view جديدًا عند حدود الـ components، وحيثما يمكن أن يحتوي الـ template على محتوى ديناميكي، مثل كتل الـ control flow، وكتل `@defer`، والـ structural directives.

وبما أن تصريحات `@let` لا تُرفع (hoisted)، فإنه **لا يمكن** الوصول إليها من الـ view الأب (parent) أو الـ views الشقيقة:

```angular-html
@let topLevel = value;

<div>
  @let insideDiv = value;
</div>

<!-- Valid -->
{{ topLevel }}
<!-- Valid -->
{{ insideDiv }}

@if (condition) {
  <!-- Valid -->
  {{ topLevel + insideDiv }}

  @let nested = value;

  @if (condition) {
    <!-- Valid -->
    {{ topLevel + insideDiv + nested }}
  }
}

<!-- Error, not hoisted from @if -->
{{ nested }}
```

### الصياغة الكاملة {#full-syntax}

تُعرَّف صياغة `@let` رسميًا على النحو التالي:

- الكلمة المفتاحية `@let`.
- تليها مسافة بيضاء واحدة أو أكثر، دون أسطر جديدة.
- يليها اسم JavaScript صالح وصفر أو أكثر من المسافات البيضاء.
- يليه الرمز = وصفر أو أكثر من المسافات البيضاء.
- يليه تعبير (expression) Angular يمكن أن يمتد على عدة أسطر.
- تنتهي بالرمز `;`.

## الـ template reference variables {#template-reference-variables}

تتيح لك الـ template reference variables طريقة للتصريح عن متغيّر (variable) يشير إلى قيمة من عنصر (element) في الـ template.

يمكن لـ template reference variable أن يشير إلى ما يلي:

- عنصر DOM داخل الـ template (بما في ذلك [العناصر المخصصة](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements))
- component أو directive في Angular
- [TemplateRef](/api/core/TemplateRef) من [ng-template](/api/core/ng-template)

يمكنك استخدام الـ template reference variables لقراءة المعلومات من جزء في الـ template داخل جزء آخر من الـ template نفسه.

### التصريح عن template reference variable {#declaring-a-template-reference-variable}

يمكنك التصريح عن متغيّر (variable) على عنصر (element) في الـ template بإضافة سمة (attribute) تبدأ برمز المربّع (`#`) يليه اسم المتغيّر.

```angular-html
<!-- Create a template reference variable named "taskInput", referring to the HTMLInputElement. -->
<input #taskInput placeholder="Enter task name" />
```

### إسناد القيم إلى الـ template reference variables {#assigning-values-to-template-reference-variables}

يُسند Angular قيمة إلى متغيّرات (variable) الـ template بناءً على العنصر (element) الذي صُرِّح عن المتغيّر عليه.

إذا صرّحت عن المتغيّر على component في Angular، فإن المتغيّر يشير إلى نسخة الـ component.

```angular-html
<!-- The `startDate` variable is assigned the instance of `MyDatepicker`. -->
<my-datepicker #startDate />
```

إذا صرّحت عن المتغيّر على عنصر `<ng-template>`، فإن المتغيّر يشير إلى نسخة TemplateRef تمثّل الـ template. ولمزيد من المعلومات، راجع [كيف يستخدم Angular صياغة (syntax) النجمة \*](/guide/directives/structural-directives#structural-directive-shorthand) في [الـ structural directives](/guide/directives/structural-directives).

```angular-html
<!-- The `myFragment` variable is assigned the `TemplateRef` instance corresponding to this template fragment. -->
<ng-template #myFragment>
  <p>This is a template fragment</p>
</ng-template>
```

إذا صرّحت عن المتغيّر على أي عنصر معروض آخر، فإن المتغيّر يشير إلى نسخة `HTMLElement`.

```angular-html
<!-- The "taskInput" variable refers to the HTMLInputElement instance. -->
<input #taskInput placeholder="Enter task name" />
```

#### إسناد مرجع إلى directive في Angular {#assigning-a-reference-to-an-angular-directive}

قد تتضمن الـ directives في Angular خاصية `exportAs` تحدّد اسمًا يمكن الإشارة إلى الـ directive به في الـ template:

```angular-ts
@Directive({
  selector: '[dropZone]',
  exportAs: 'dropZone',
})
export class DropZone {
  /* ... */
}
```

عندما تصرّح عن متغيّر (variable) في الـ template على عنصر (element)، يمكنك أن تُسند إلى ذلك المتغيّر نسخة directive بتحديد اسم `exportAs` هذا:

```angular-html
<!-- The `firstZone` variable refers to the `DropZone` directive instance. -->
<section dropZone #firstZone="dropZone">...</section>
```

لا يمكنك الإشارة إلى directive لا يحدّد اسم `exportAs`.

### استخدام الـ template reference variables مع الـ queries {#using-template-reference-variables-with-queries}

إضافةً إلى استخدام متغيّرات (variable) الـ template لقراءة القيم من جزء آخر في الـ template نفسه، يمكنك أيضًا استخدام هذا الأسلوب من التصريح عن المتغيّرات «لتعليم» عنصر (element) من أجل [الـ queries الخاصة بالـ components والـ directives](/guide/components/queries).

عندما تريد الاستعلام عن عنصر محدد في الـ template، يمكنك التصريح عن متغيّر في الـ template على ذلك العنصر ثم الاستعلام عن العنصر بناءً على اسم المتغيّر.

```angular-html
<input #description value="Original description" />
```

```angular-ts
@Component({
  /* ... */,
  template: `<input #description value="Original description">`,
})
export class AppComponent {
  // Query for the input element based on the template variable name.
  @ViewChild('description') input: ElementRef | undefined;
}
```

راجع [الإشارة إلى العناصر الفرعية باستخدام الـ queries](/guide/components/queries) لمزيد من المعلومات حول الـ queries.

### نطاق متغيّرات الـ template {#template-variable-scope}

كما هو الحال مع المتغيّرات (variable) في شيفرة JavaScript أو TypeScript، يقتصر نطاق متغيّرات الـ template على الـ template الذي يصرّح عنها.

وبالمثل، تُنشئ [كتل الـ control flow](guide/templates/control-flow) مثل `@if` و`@for`، و[الـ structural directives](guide/directives/structural-directives)، وتصريحات `<ng-template>` نطاق template متداخلًا (nested) جديدًا، تمامًا كما تُنشئ عبارات (statement) الـ control flow في JavaScript مثل `if` و`for` نطاقات معجمية جديدة. ولا يمكنك الوصول إلى متغيّرات الـ template داخل أحد هذه الـ templates المتداخلة من خارج حدوده.

HELPFUL: عرّف المتغيّر مرة واحدة فقط في الـ template لتبقى القيمة في وقت التشغيل (runtime) قابلة للتوقّع.

#### الوصول من template متداخل {#accessing-in-a-nested-template}

يمكن للـ template الداخلي الوصول إلى متغيّرات (variable) الـ template التي يعرّفها الـ template الخارجي.

في المثال التالي، يؤدي تغيير النص في `<input>` إلى تغيير القيمة في `<span>`، لأن Angular يطبّق التغييرات فورًا عبر متغيّر الـ template `ref1`.

```angular-html
<input #ref1 type="text" [(ngModel)]="firstExample" />

@if (true) {
  <span>Value: {{ ref1.value }}</span>
}
```

في هذه الحالة، تُنشئ كتلة `@if` نطاق template جديدًا، يشمل المتغيّر `ref1` من النطاق الأب (parent).

لكنّ الوصول من الـ template الأب إلى متغيّر في الـ template من النطاق الابن (child) لا ينجح:

```angular-html {avoid}
@if (true) {
  <input #ref2 type="text" [(ngModel)]="secondExample" />
}

<span>Value: {{ ref2?.value }}</span>
```

هنا، صُرِّح عن `ref2` في النطاق الابن الذي أنشأته `@if`، ولا يمكن الوصول إليه من الـ template الأب.
