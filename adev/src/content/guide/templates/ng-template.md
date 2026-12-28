# إنشاء مقاطع القوالب باستخدام ng-template

استلهامًا من [العنصر الأصلي `<template>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template)، يتيح لك العنصر `<ng-template>` تعريف **مقطع قالب (template fragment)**، وهو قسم من المحتوى يمكنك عرضه ديناميكيًا أو برمجيًا.

## إنشاء مقطع قالب {#creating-a-template-fragment}

يمكنك إنشاء مقطع قالب داخل قالب (template) أي مكوّن (component) باستخدام العنصر `<ng-template>`:

```angular-html
<p>This is a normal element</p>

<ng-template>
  <p>This is a template fragment</p>
</ng-template>
```

عند عرض ما سبق، لا يُعرض محتوى العنصر `<ng-template>` على الصفحة. وبدلًا من ذلك، يمكنك الحصول على مرجع إلى مقطع القالب وكتابة شيفرة لعرضه ديناميكيًا.

### سياق الربط في المقاطع {#binding-context-for-fragments}

قد تحتوي مقاطع القوالب على عمليات ربط (bindings) تتضمّن تعبيرات ديناميكية:

```angular-ts
@Component({
  /* ... */,
  template: `<ng-template>You've selected {{count}} items.</ng-template>`,
})
export class ItemCounter {
  count: number = 0;
}
```

تُقيَّم التعبيرات أو العبارات في مقطع القالب بالنسبة إلى المكوّن الذي عُرِّف فيه المقطع، بصرف النظر عن المكان الذي يُعرض فيه المقطع.

## الحصول على مرجع إلى مقطع قالب {#getting-a-reference-to-a-template-fragment}

يمكنك الحصول على مرجع إلى مقطع قالب بإحدى ثلاث طرق:

- بتعريف [متغيّر مرجع القالب](/guide/templates/variables#template-reference-variables) على العنصر `<ng-template>`
- بالاستعلام عن المقطع باستخدام [استعلام المكوّن أو الموجّه](/guide/components/queries)
- بحقن المقطع في موجّه (directive) مطبَّق مباشرةً على عنصر `<ng-template>`.

في الحالات الثلاث جميعها، يُمثَّل المقطع بكائن [TemplateRef](/api/core/TemplateRef).

### الرجوع إلى مقطع قالب باستخدام متغيّر مرجع القالب {#referencing-a-template-fragment-with-a-template-reference-variable}

يمكنك إضافة متغيّر مرجع القالب إلى عنصر `<ng-template>` للإشارة إلى مقطع القالب ذاك في أجزاء أخرى من ملف القالب نفسه:

```angular-html
<p>This is a normal element</p>

<ng-template #myFragment>
  <p>This is a template fragment</p>
</ng-template>
```

يمكنك بعد ذلك الإشارة إلى هذا المقطع في أي موضع آخر من القالب عبر المتغيّر `myFragment`.

### الرجوع إلى مقطع قالب باستخدام الاستعلامات {#referencing-a-template-fragment-with-queries}

يمكنك الحصول على مرجع إلى مقطع قالب باستخدام أي [واجهة برمجية لاستعلام المكوّن أو الموجّه](/guide/components/queries).

يمكنك الاستعلام عن الكائن `TemplateRef` مباشرةً باستخدام استعلام `viewChild`.

```angular-ts
@Component({
  /* ... */,
  template: `
    <p>This is a normal element</p>

    <ng-template>
      <p>This is a template fragment</p>
    </ng-template>
  `,
})
export class ComponentWithFragment {
  templateRef = viewChild<TemplateRef<unknown>>(TemplateRef);
}
```

يمكنك بعد ذلك الإشارة إلى هذا المقطع في شيفرة المكوّن أو في قالبه مثل أي عضو آخر في الصنف.

إذا احتوى القالب على عدة مقاطع، يمكنك إعطاء كل مقطع اسمًا بإضافة متغيّر مرجع القالب إلى كل عنصر `<ng-template>` والاستعلام عن المقاطع بناءً على ذلك الاسم:

```angular-ts
@Component({
  /* ... */,
  template: `
    <p>This is a normal element</p>

    <ng-template #fragmentOne>
      <p>This is one template fragment</p>
    </ng-template>

    <ng-template #fragmentTwo>
      <p>This is another template fragment</p>
    </ng-template>
  `,
})
export class ComponentWithFragment {
    fragmentOne = viewChild<TemplateRef<unknown>>('fragmentOne');
    fragmentTwo = viewChild<TemplateRef<unknown>>('fragmentTwo');
}
```

ومرة أخرى، يمكنك بعد ذلك الإشارة إلى هذه المقاطع في شيفرة المكوّن أو في قالبه مثل أي أعضاء آخرين في الصنف.

### حقن مقطع قالب {#injecting-a-template-fragment}

يمكن للموجّه أن يحقن `TemplateRef` إذا كان ذلك الموجّه مطبَّقًا مباشرةً على عنصر `<ng-template>`:

```angular-ts
@Directive({
  selector: '[myDirective]',
})
export class MyDirective {
  private fragment = inject(TemplateRef);
}
```

```angular-html
<ng-template myDirective>
  <p>This is one template fragment</p>
</ng-template>
```

يمكنك بعد ذلك الإشارة إلى هذا المقطع في شيفرة الموجّه مثل أي عضو آخر في الصنف.

## عرض مقطع قالب {#rendering-a-template-fragment}

بمجرد حصولك على مرجع إلى كائن `TemplateRef` الخاص بمقطع القالب، يمكنك عرض المقطع بإحدى طريقتين: في قالبك باستخدام الموجّه `NgTemplateOutlet`، أو في شيفرة TypeScript باستخدام `ViewContainerRef`.

### استخدام `NgTemplateOutlet` {#using-ngtemplateoutlet}

يقبل الموجّه `NgTemplateOutlet` من `@angular/common` كائن `TemplateRef` ويعرض المقطع بوصفه **عنصرًا شقيقًا (sibling)** للعنصر الذي يحمل المنفذ. وينبغي عمومًا أن تستخدم `NgTemplateOutlet` على [العنصر `<ng-container>`](/guide/templates/ng-container).

أولًا، استورد `NgTemplateOutlet`:

```typescript
import {NgTemplateOutlet} from '@angular/common';
```

يعرّف المثال التالي مقطع قالب ويعرضه في عنصر `<ng-container>` باستخدام `NgTemplateOutlet`:

```angular-html
<p>This is a normal element</p>

<ng-template #myFragment>
  <p>This is a fragment</p>
</ng-template>

<ng-container *ngTemplateOutlet="myFragment"></ng-container>
```

يُنتج هذا المثال DOM المعروض التالي:

```angular-html
<p>This is a normal element</p>
<p>This is a fragment</p>
```

### استخدام `ViewContainerRef` {#using-viewcontainerref}

**حاوية العرض (view container)** هي عقدة في شجرة مكوّنات Angular يمكنها أن تحتوي على محتوى. ويمكن لأي مكوّن أو موجّه أن يحقن `ViewContainerRef` للحصول على مرجع إلى حاوية العرض المقابلة لموقع ذلك المكوّن أو الموجّه في DOM.

يمكنك استخدام الدالة `createEmbeddedView` في `ViewContainerRef` لعرض مقطع قالب ديناميكيًا. وعندما تعرض مقطعًا باستخدام `ViewContainerRef`، يُلحقه Angular في DOM بوصفه العنصر الشقيق التالي للمكوّن أو الموجّه الذي حقن `ViewContainerRef`.

يوضّح المثال التالي مكوّنًا يقبل مرجعًا إلى مقطع قالب بوصفه مُدخلًا، ويعرض ذلك المقطع في DOM عند النقر على زر.

```angular-ts
@Component({
  /* ... */,
  selector: 'component-with-fragment',
  template: `
    <h2>Component with a fragment</h2>
    <ng-template #myFragment>
      <p>This is the fragment</p>
    </ng-template>
    <my-outlet [fragment]="myFragment" />
  `,
})
export class ComponentWithFragment { }

@Component({
  /* ... */,
  selector: 'my-outlet',
  template: `<button (click)="showFragment()">Show</button>`,
})
export class MyOutlet {
  private viewContainer = inject(ViewContainerRef);
  fragment = input.required<TemplateRef<unknown>>();

  showFragment() {
    this.viewContainer.createEmbeddedView(this.fragment());
  }
}
```

في المثال أعلاه، يؤدي النقر على الزر "Show" إلى الناتج التالي:

```angular-html
<component-with-fragment>
  <h2>Component with a fragment</h2>
  <my-outlet>
    <button>Show</button>
  </my-outlet>
  <p>This is the fragment</p>
</component-with-fragment>
```

## تمرير المعاملات عند عرض مقطع قالب {#passing-parameters-when-rendering-a-template-fragment}

عند تعريف مقطع قالب باستخدام `<ng-template>`، يمكنك أيضًا تعريف المعاملات التي يقبلها المقطع. وعندما تعرض مقطعًا، يمكنك اختياريًا تمرير كائن `context` يقابل هذه المعاملات. ويمكنك استخدام بيانات كائن السياق هذا في تعبيرات الربط وعباراته، إضافةً إلى الإشارة إلى البيانات من المكوّن الذي عُرِّف فيه المقطع.

يُكتب كل معامل على شكل سمة تسبقها البادئة `let-`، وقيمتها تطابق اسم خاصية في كائن السياق:

```angular-html
<ng-template let-pizzaTopping="topping">
  <p>You selected: {{ pizzaTopping }}</p>
</ng-template>
```

### استخدام `NgTemplateOutlet` {#using-ngtemplateoutlet-with-parameters}

يمكنك ربط كائن سياق بالمُدخل `ngTemplateOutletContext`:

```angular-html
<ng-template #myFragment let-pizzaTopping="topping">
  <p>You selected: {{ pizzaTopping }}</p>
</ng-template>

<ng-container [ngTemplateOutlet]="myFragment" [ngTemplateOutletContext]="{topping: 'onion'}" />
```

### استخدام `ViewContainerRef` {#using-viewcontainerref-with-parameters}

يمكنك تمرير كائن سياق بوصفه المعامل الثاني للدالة `createEmbeddedView`:

```ts
this.viewContainer.createEmbeddedView(this.myFragment, {topping: 'onion'});
```

## توفير الحاقنات لمقاطع القوالب {#providing-injectors-to-template-fragments}

عندما تعرض مقطع قالب، يأتي سياق الحاقن (injector) الخاص به من **موقع تعريف القالب**، لا من المكان الذي يُعرض فيه. ويمكنك تجاوز هذا السلوك بتوفير حاقن مخصص.

### استخدام `NgTemplateOutlet` {#using-ngtemplateoutlet-with-injectors}

يمكنك تمرير `Injector` مخصص إلى المُدخل `ngTemplateOutletInjector`:

```angular-ts
export const THEME_DATA = new InjectionToken<string>('THEME_DATA', {
  factory: () => 'light',
});

@Component({
  selector: 'themed-panel',
  template: `<div [class]="theme">...</div>`,
})
export class ThemedPanel {
  theme = inject(THEME_DATA);
}

@Component({
  selector: 'root',
  imports: [NgTemplateOutlet, ThemedPanel],
  template: `
    <ng-template #myFragment>
      <themed-panel />
    </ng-template>
    <ng-container *ngTemplateOutlet="myFragment; injector: customInjector" />
  `,
})
export class Root {
  customInjector = Injector.create({
    providers: [{provide: THEME_DATA, useValue: 'dark'}],
  });
}
```

#### وراثة حاقن المنفذ {#inheriting-the-outlets-injector}

يمكنك ضبط `ngTemplateOutletInjector` على السلسلة النصية `'outlet'` لجعل العرض المضمَّن يرث حاقنه من موقع المنفذ في DOM، بدلًا من المكان الذي عُرِّف فيه القالب.

```angular-html
<ng-template #node let-items>
  <item-component>
    @for (child of items; track $index) {
      <ng-container
        *ngTemplateOutlet="node; context: {$implicit: child.children}; injector: 'outlet'"
      />
    }
  </item-component>
</ng-template>

<ng-container *ngTemplateOutlet="node; context: {$implicit: topLevelItems}" />
```

يرث كل عرض تكراري (recursive) للقالب `node` الحاقنَ من `<item-component>` المحيط به، مما يتيح لكل مستوى متداخل الوصول إلى المزوّدات (providers) المحدَّدين بنطاق مكوّنه الأب.

NOTE: هذا مفيد لبناء البنى التكرارية، أو في أي موقف يحتاج فيه القالب المعروض إلى الوصول إلى مزوّدات من شجرة المكوّنات عند موقع المنفذ.

### استخدام `ViewContainerRef` {#using-viewcontainerref-with-injectors}

يمكنك تمرير حاقن مخصص ضمن كائن الخيارات في `createEmbeddedView`:

```ts
this.viewContainer.createEmbeddedView(this.myFragment, context, {
  injector: myCustomInjector,
});
```

## الموجّهات البنيوية {#structural-directives}

**الموجّه البنيوي (structural directive)** هو أي موجّه:

- يحقن `TemplateRef`
- يحقن `ViewContainerRef` ويعرض برمجيًا `TemplateRef` المحقون

يدعم Angular صياغة مختصرة خاصة للموجّهات البنيوية. فإذا طبّقت الموجّه على عنصر وسبقت محدِّد الموجّه برمز النجمة (`*`)، فسيفسّر Angular العنصر بأكمله وكل محتواه على أنه مقطع قالب:

```angular-html
<section *myDirective>
  <p>This is a fragment</p>
</section>
```

وهذا يعادل:

```angular-html
<ng-template myDirective>
  <section>
    <p>This is a fragment</p>
  </section>
</ng-template>
```

يستخدم المطورون عادةً الموجّهات البنيوية لعرض المقاطع بشكل مشروط أو لعرضها عدة مرات.

لمزيد من التفاصيل، راجع [الموجّهات البنيوية](/guide/directives/structural-directives).

## موارد إضافية {#additional-resources}

للاطلاع على أمثلة على كيفية استخدام `ng-template` في مكتبات أخرى، راجع:

- [علامات التبويب من Angular Material](https://material.angular.dev/components/tabs/overview) - لا يُعرض شيء في DOM إلى أن تُفعَّل علامة التبويب
- [الجدول من Angular Material](https://material.angular.dev/components/table/overview) - يتيح للمطورين تحديد طرق مختلفة لعرض البيانات
