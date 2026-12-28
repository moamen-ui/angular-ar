# المتغيّرات في القوالب

في Angular نوعان من تصريحات المتغيّرات في القوالب (templates): متغيّرات القالب المحلية ومتغيّرات مرجع القالب.

HELPFUL: لا يعني «القالب» في هذا الدليل ملف قالب HTML بأكمله، بل يشير فقط إلى بنية أو تعبير محدد من القالب داخل الملف.

## متغيّرات القالب المحلية باستخدام `@let` {#local-template-variables-with-let}

تتيح لك صياغة `@let` في Angular تعريف متغيّر محلي وإعادة استخدامه في أنحاء القالب، على غرار [صياغة `let` في JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let).

### استخدام `@let` {#using-let}

استخدم `@let` لتعريف متغيّر تستند قيمته إلى نتيجة تعبير قالب. ويُبقي Angular قيمة المتغيّر محدَّثة تلقائيًا وفق التعبير المعطى، على غرار [عمليات الربط](/guide/templates/binding).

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

يمكن لكل كتلة `@let` أن تعرّف متغيّرًا واحدًا بالضبط. ولا يمكنك تعريف عدة متغيّرات في الكتلة نفسها باستخدام الفاصلة.

### الرجوع إلى قيمة `@let` {#referencing-the-value-of-let}

بعد تعريف متغيّر باستخدام `@let`، يمكنك إعادة استخدامه في القالب نفسه:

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

من الفروق الأساسية بين `@let` و`let` في JavaScript أن `@let` لا يمكن إعادة إسناده بعد تعريفه. غير أن Angular يُبقي قيمة المتغيّر محدَّثة تلقائيًا وفق التعبير المعطى.

```angular-html
@let value = 1;

<!-- Invalid - This does not work! -->
<button (click)="value = value + 1">Increment the value</button>
```

### نطاق المتغيّر {#variable-scope}

نطاق تصريحات `@let` هو العرض (view) الحالي وكل ما يتفرّع عنه. ويُنشئ Angular عرضًا جديدًا عند حدود المكوّنات (components)، وحيثما يمكن أن يحتوي القالب على محتوى ديناميكي، مثل كتل التحكم في التدفق، وكتل `@defer`، والموجّهات (directives) البنيوية.

وبما أن تصريحات `@let` لا تُرفع (hoisted)، فإنه **لا يمكن** الوصول إليها من العروض الأم أو العروض الشقيقة:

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
- يليه تعبير Angular يمكن أن يمتد على عدة أسطر.
- تنتهي بالرمز `;`.

## متغيّرات مرجع القالب {#template-reference-variables}

تتيح لك متغيّرات مرجع القالب (template reference variables) تعريف متغيّر يشير إلى قيمة من عنصر في قالبك.

يمكن لمتغيّر مرجع القالب أن يشير إلى ما يلي:

- عنصر DOM داخل القالب (بما في ذلك [العناصر المخصصة](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements))
- مكوّن أو موجّه في Angular
- [TemplateRef](/api/core/TemplateRef) من [ng-template](/api/core/ng-template)

يمكنك استخدام متغيّرات مرجع القالب لقراءة المعلومات من جزء في القالب داخل جزء آخر من القالب نفسه.

### تعريف متغيّر مرجع القالب {#declaring-a-template-reference-variable}

يمكنك تعريف متغيّر على عنصر في القالب بإضافة سمة تبدأ برمز المربّع (`#`) يليه اسم المتغيّر.

```angular-html
<!-- Create a template reference variable named "taskInput", referring to the HTMLInputElement. -->
<input #taskInput placeholder="Enter task name" />
```

### إسناد القيم إلى متغيّرات مرجع القالب {#assigning-values-to-template-reference-variables}

يُسند Angular قيمة إلى متغيّرات القالب بناءً على العنصر الذي عُرِّف عليه المتغيّر.

إذا عرّفت المتغيّر على مكوّن في Angular، فإن المتغيّر يشير إلى نسخة المكوّن.

```angular-html
<!-- The `startDate` variable is assigned the instance of `MyDatepicker`. -->
<my-datepicker #startDate />
```

إذا عرّفت المتغيّر على عنصر `<ng-template>`، فإن المتغيّر يشير إلى نسخة TemplateRef تمثّل القالب. ولمزيد من المعلومات، راجع [كيف يستخدم Angular صياغة النجمة \*](/guide/directives/structural-directives#structural-directive-shorthand) في [الموجّهات البنيوية](/guide/directives/structural-directives).

```angular-html
<!-- The `myFragment` variable is assigned the `TemplateRef` instance corresponding to this template fragment. -->
<ng-template #myFragment>
  <p>This is a template fragment</p>
</ng-template>
```

إذا عرّفت المتغيّر على أي عنصر معروض آخر، فإن المتغيّر يشير إلى نسخة `HTMLElement`.

```angular-html
<!-- The "taskInput" variable refers to the HTMLInputElement instance. -->
<input #taskInput placeholder="Enter task name" />
```

#### إسناد مرجع إلى موجّه في Angular {#assigning-a-reference-to-an-angular-directive}

قد تتضمن موجّهات Angular خاصية `exportAs` تحدّد اسمًا يمكن الإشارة إلى الموجّه به في القالب:

```angular-ts
@Directive({
  selector: '[dropZone]',
  exportAs: 'dropZone',
})
export class DropZone {
  /* ... */
}
```

عندما تعرّف متغيّر قالب على عنصر، يمكنك أن تُسند إلى ذلك المتغيّر نسخة موجّه بتحديد اسم `exportAs` هذا:

```angular-html
<!-- The `firstZone` variable refers to the `DropZone` directive instance. -->
<section dropZone #firstZone="dropZone">...</section>
```

لا يمكنك الإشارة إلى موجّه لا يحدّد اسم `exportAs`.

### استخدام متغيّرات مرجع القالب مع الاستعلامات {#using-template-reference-variables-with-queries}

إضافةً إلى استخدام متغيّرات القالب لقراءة القيم من جزء آخر في القالب نفسه، يمكنك أيضًا استخدام هذا الأسلوب من تعريف المتغيّرات «لتعليم» عنصر من أجل [استعلامات المكوّنات والموجّهات](/guide/components/queries).

عندما تريد الاستعلام عن عنصر محدد في قالب، يمكنك تعريف متغيّر قالب على ذلك العنصر ثم الاستعلام عن العنصر بناءً على اسم المتغيّر.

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

راجع [الإشارة إلى العناصر الفرعية باستخدام الاستعلامات](/guide/components/queries) لمزيد من المعلومات حول الاستعلامات.

### نطاق متغيّرات القالب {#template-variable-scope}

كما هو الحال مع المتغيّرات في شيفرة JavaScript أو TypeScript، يقتصر نطاق متغيّرات القالب على القالب الذي يعرّفها.

وبالمثل، تُنشئ [كتل التحكم في التدفق](guide/templates/control-flow) مثل `@if` و`@for`، و[الموجّهات البنيوية](guide/directives/structural-directives)، وتصريحات `<ng-template>` نطاق قالب متداخلًا جديدًا، تمامًا كما تُنشئ عبارات التحكم في التدفق في JavaScript مثل `if` و`for` نطاقات معجمية جديدة. ولا يمكنك الوصول إلى متغيّرات القالب داخل أحد هذه القوالب المتداخلة من خارج حدوده.

HELPFUL: عرّف المتغيّر مرة واحدة فقط في القالب لتبقى القيمة في وقت التشغيل قابلة للتوقّع.

#### الوصول من قالب متداخل {#accessing-in-a-nested-template}

يمكن للقالب الداخلي الوصول إلى متغيّرات القالب التي يعرّفها القالب الخارجي.

في المثال التالي، يؤدي تغيير النص في `<input>` إلى تغيير القيمة في `<span>`، لأن Angular يطبّق التغييرات فورًا عبر متغيّر القالب `ref1`.

```angular-html
<input #ref1 type="text" [(ngModel)]="firstExample" />

@if (true) {
  <span>Value: {{ ref1.value }}</span>
}
```

في هذه الحالة، تُنشئ كتلة `@if` نطاق قالب جديدًا، يشمل المتغيّر `ref1` من النطاق الأب.

لكنّ الوصول من القالب الأب إلى متغيّر قالب في نطاق فرعي لا ينجح:

```angular-html {avoid}
@if (true) {
  <input #ref2 type="text" [(ngModel)]="secondExample" />
}

<span>Value: {{ ref2?.value }}</span>
```

هنا، عُرِّف `ref2` في النطاق الفرعي الذي أنشأته `@if`، ولا يمكن الوصول إليه من القالب الأب.
