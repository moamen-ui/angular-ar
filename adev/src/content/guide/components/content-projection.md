# الـ content projection باستخدام ng-content

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

كثيرًا ما تحتاج إلى إنشاء components تعمل حاويات لأنواع (type) مختلفة من المحتوى. على
سبيل المثال، قد ترغب في إنشاء component مخصص للبطاقة:

```angular-ts
@Component({
  selector: 'custom-card',
  template: '<div class="card-shadow"> <!-- card content goes here --> </div>',
})
export class CustomCard {
  /* ... */
}
```

**يمكنك استخدام العنصر `<ng-content>` عنصرًا نائبًا لتحديد المكان الذي يوضع فيه المحتوى**:

```angular-ts
@Component({
  selector: 'custom-card',
  template: '<div class="card-shadow"> <ng-content/> </div>',
})
export class CustomCard {
  /* ... */
}
```

TIP: يعمل `<ng-content>` بطريقة مشابهة
[للعنصر الأصلي `<slot>`](https://developer.mozilla.org/docs/Web/HTML/Element/slot)،
لكن مع بعض الوظائف الخاصة بـ Angular.

عندما تستخدم component يحتوي على `<ng-content>`، تُعرض أي عناصر (element) أبناء (child) للـ host element الخاص بالـ component،
أو **تُسقَط**، في موضع `<ng-content>` ذلك:

```angular-ts
// Component source
@Component({
  selector: 'custom-card',
  template: `
    <div class="card-shadow">
      <ng-content />
    </div>
  `,
})
export class CustomCard {
  /* ... */
}
```

```angular-html
<!-- Using the component -->
<custom-card>
  <p>This is the projected content</p>
</custom-card>
```

```angular-html
<!-- The rendered DOM -->
<custom-card>
  <div class="card-shadow">
    <p>This is the projected content</p>
  </div>
</custom-card>
```

يطلق Angular على أي عناصر أبناء لـ component تُمرَّر بهذه الطريقة اسم **محتوى** ذلك الـ component. وهذا
يختلف عن **الـ view** الخاص بالـ component، الذي يشير إلى العناصر المعرَّفة في الـ template
الخاص به.

**العنصر `<ng-content>` ليس component ولا عنصر DOM**. إنه عنصر نائب خاص
يخبر Angular بمكان عرض المحتوى. يعالج مصرِّف (compiler) Angular
جميع عناصر `<ng-content>` في وقت البناء (build time). لا يمكنك إدراج `<ng-content>` أو إزالته أو تعديله في
وقت التشغيل (runtime). ولا يمكنك إضافة directives أو أنماط أو سمات (attribute) اعتباطية إلى `<ng-content>`.

IMPORTANT: ينبغي ألا تضمّن `<ng-content>` بشكل شرطي باستخدام `@if` أو `@for` أو `@switch`. فـ Angular ينشئ دائمًا
نسخًا وعقد (node) DOM للمحتوى المعروض في العنصر النائب `<ng-content>`، حتى لو
كان ذلك العنصر النائب `<ng-content>` مخفيًا. للعرض الشرطي لمحتوى الـ component،
راجع [أجزاء الـ templates](api/core/ng-template).

## عناصر نائبة متعددة للمحتوى {#multiple-content-placeholders}

يدعم Angular إسقاط عدة عناصر (element) مختلفة في عناصر نائبة `<ng-content>` مختلفة
بناءً على الـ CSS selector. بتوسيع مثال البطاقة أعلاه، يمكنك إنشاء عنصرين نائبين
لعنوان البطاقة ومتنها باستخدام السمة `select`:

```angular-ts
@Component({
  selector: 'card-title',
  template: `<ng-content>card-title</ng-content>`,
})
export class CardTitle {}

@Component({
  selector: 'card-body',
  template: `<ng-content>card-body</ng-content>`,
})
export class CardBody {}
```

```angular-ts
<!-- Component template -->
@Component({
  selector: 'custom-card',
  template: `
  <div class="card-shadow">
    <ng-content select="card-title" />
    <div class="card-divider"></div>
    <ng-content select="card-body" />
  </div>
  `,
})
export class CustomCard {}
```

```angular-ts
<!-- Using the component -->
@Component({
  selector: 'app-root',
  imports: [CustomCard, CardTitle, CardBody],
  template: `
    <custom-card>
      <card-title>Hello</card-title>
      <card-body>Welcome to the example</card-body>
    </custom-card>
`,
})
export class App {}
```

```angular-html
<!-- Rendered DOM -->
<custom-card>
  <div class="card-shadow">
    <card-title>Hello</card-title>
    <div class="card-divider"></div>
    <card-body>Welcome to the example</card-body>
  </div>
</custom-card>
```

يدعم العنصر النائب `<ng-content>` الـ CSS selectors نفسها التي تدعمها
[الـ selectors الخاصة بالـ components](guide/components/selectors).

IMPORTANT: عند استخدام selector من نوع سمة (attribute) أو صنف CSS (CSS class)، يجب ضبطه بشكل ثابت (static)، أي `class="within"`.
لن يرى الـ selector `select` عمليات الـ binding الديناميكي مثل `[class.within]="isWithin()"`.

إذا ضمّنت عنصرًا نائبًا `<ng-content>` واحدًا أو أكثر بسمة `select`
وعنصرًا نائبًا `<ng-content>` واحدًا دون سمة `select`، فإن الأخير يلتقط جميع العناصر التي
لم تطابق سمة `select`:

```angular-html
<!-- Component template -->
<div class="card-shadow">
  <ng-content select="card-title" />
  <div class="card-divider"></div>
  <!-- capture anything except "card-title" -->
  <ng-content />
</div>
```

```angular-html
<!-- Using the component -->
<custom-card>
  <card-title>Hello</card-title>
  <img src="..." />
  <p>Welcome to the example</p>
</custom-card>
```

```angular-html
<!-- Rendered DOM -->
<custom-card>
  <div class="card-shadow">
    <card-title>Hello</card-title>
    <div class="card-divider"></div>
    <img src="..." />
    <p>Welcome to the example</p>
  </div>
</custom-card>
```

إذا لم يتضمن الـ component عنصرًا نائبًا `<ng-content>` دون سمة `select`، فإن أي
عناصر لا تطابق أحد العناصر النائبة للـ component لا تُعرض في الـ DOM.

## المحتوى الاحتياطي {#fallback-content}

يمكن لـ Angular إظهار _محتوى احتياطي_ للعنصر النائب `<ng-content>` في component ما إذا لم يكن لذلك الـ component أي محتوى ابن (child) مطابق. يمكنك تحديد المحتوى الاحتياطي بإضافة محتوى ابن إلى العنصر `<ng-content>` نفسه.

```angular-html
<!-- Component template -->
<div class="card-shadow">
  <ng-content select="card-title">Default Title</ng-content>
  <div class="card-divider"></div>
  <ng-content select="card-body">Default Body</ng-content>
</div>
```

```angular-html
<!-- Using the component -->
<custom-card>
  <card-title>Hello</card-title>
  <!-- No card-body provided -->
</custom-card>
```

```angular-html
<!-- Rendered DOM -->
<custom-card>
  <div class="card-shadow">
    <card-title>Hello</card-title>
    <div class="card-divider"></div>
    Default Body
  </div>
</custom-card>
```

## إعطاء المحتوى اسمًا مستعارًا للإسقاط {#aliasing-content-for-projection}

يدعم Angular سمة (attribute) خاصة هي `ngProjectAs`، تتيح لك تحديد CSS selector على
أي عنصر (element). كلما فُحص عنصر يحمل `ngProjectAs` مقابل عنصر نائب `<ng-content>`،
يقارن Angular بقيمة `ngProjectAs` بدلًا من هوية العنصر:

```angular-html
<!-- Component template -->
<div class="card-shadow">
  <ng-content select="card-title" />
  <div class="card-divider"></div>
  <ng-content />
</div>
```

```angular-html
<!-- Using the component -->
<custom-card>
  <h3 ngProjectAs="card-title">Hello</h3>

  <p>Welcome to the example</p>
</custom-card>
```

```angular-html
<!-- Rendered DOM -->
<custom-card>
  <div class="card-shadow">
    <h3>Hello</h3>
    <div class="card-divider"></div>
    <p>Welcome to the example</p>
  </div>
</custom-card>
```

لا تدعم `ngProjectAs` إلا القيم الثابتة، ولا يمكن ربطها بتعبيرات (expression) ديناميكية.

## محاذير {#caveats}

### المحتوى المُسقَط ينتمي إلى الـ view الخاص بالـ component الأب {#projected-content-lives-in-the-parents-view}

على الرغم من أن المحتوى المُسقَط _يُعرض_ داخل الـ component المستقبِل، فإنه يظل مملوكًا للـ component الذي صرّح عنه. يتتبعه Angular بوصفه جزءًا من الـ view الخاص بالـ component الأب (parent)، وهذا له أثران جانبيان يجدر بك معرفتهما.

**الـ change detection:** يُفحص المحتوى المُسقَط عندما يُجري _الأب_ الـ change detection. إذا كان الـ component المستقبِل يستخدم `OnPush`، يمكن لـ Angular تخطي فحص الـ template الخاص بذلك الـ component نفسه، لكنه لن يتخطى المحتوى المُسقَط، لأنه ينتمي إلى الأب.

```angular-html
<!-- Parent template (default change detection) -->
<onpush-wrapper>
  <!-- Still checked on every parent cycle, OnPush doesn't help here -->
  <expensive-component />
</onpush-wrapper>
```

**الـ dependency injection:** يحصل المحتوى المُسقَط على الـ dependencies الخاصة به من الـ injector الخاص بالـ component الأب، لا من `viewProviders` الخاصة بالـ component المستقبِل. راجع [الـ providers وviewProviders](guide/di/hierarchical-dependency-injection) للتفاصيل.

### بعض الـ components في المكتبات لا تدعم الأبناء المُسقَطين {#some-library-components-dont-support-projected-children}

بعض الـ components، مثل قوائم الأوامر (menus) وعلامات التبويب والقوائم (lists)، تستخدم `ContentChildren` للعثور على أبنائها (child) وربط سلوك مثل التنقل بلوحة المفاتيح أو إدارة التركيز أو سمات (attribute) ARIA. وقد كُتبت على افتراض أنها تملك أبناءها مباشرةً، لذا فإن الـ content projection لمحتوى خارجي فيها كثيرًا ما يسبب أعطالًا يصعب ملاحظتها.

على سبيل المثال، تغليف عناصر `<mat-menu-item>` بطبقة إضافية وإسقاطها في `<mat-menu>` قد يعطّل دون أي تنبيه التنقل بلوحة المفاتيح ودعم قارئ الشاشة. يظل الـ query يعثر على العناصر (element)، لكن الإعداد الداخلي الذي يجعلها تفاعلية قد لا يعمل بشكل صحيح عندما تأتي العناصر من سياق view مختلف.

إذا كان component من مكتبة يدير سلوك أبنائه، فراجع توثيقه قبل اللجوء إلى الـ content projection، فقد لا يكون مدعومًا.
