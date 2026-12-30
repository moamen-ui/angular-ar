# إنشاء مقاطع الـ template باستخدام ng-template

استلهامًا من [العنصر الأصلي `<template>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template)، يتيح لك العنصر `<ng-template>` التصريح عن **مقطع من الـ template (template fragment)**، وهو قسم من المحتوى يمكنك عرضه ديناميكيًا أو برمجيًا.

## إنشاء مقطع من الـ template {#creating-a-template-fragment}

يمكنك إنشاء مقطع من الـ template داخل الـ template الخاص بأي component باستخدام العنصر `<ng-template>`:

```angular-html
<p>This is a normal element</p>

<ng-template>
  <p>This is a template fragment</p>
</ng-template>
```

عند عرض ما سبق، لا يُعرض محتوى العنصر `<ng-template>` على الصفحة. وبدلًا من ذلك، يمكنك الحصول على مرجع إلى مقطع الـ template وكتابة شيفرة لعرضه ديناميكيًا.

### سياق الـ binding في المقاطع {#binding-context-for-fragments}

قد تحتوي مقاطع الـ template على bindings تتضمّن تعبيرات (expression) ديناميكية:

```angular-ts
@Component({
  /* ... */,
  template: `<ng-template>You've selected {{count}} items.</ng-template>`,
})
export class ItemCounter {
  count: number = 0;
}
```

تُقيَّم التعبيرات أو العبارات (statement) في مقطع الـ template بالنسبة إلى الـ component الذي صُرِّح فيه عن المقطع، بصرف النظر عن المكان الذي يُعرض فيه المقطع.

## الحصول على مرجع إلى مقطع من الـ template {#getting-a-reference-to-a-template-fragment}

يمكنك الحصول على مرجع إلى مقطع من الـ template بإحدى ثلاث طرق:

- بالتصريح عن [الـ template reference variable](/guide/templates/variables#template-reference-variables) على العنصر `<ng-template>`
- بالاستعلام عن المقطع باستخدام [الـ query الخاص بالـ component أو الـ directive](/guide/components/queries)
- بحقن المقطع في directive مطبَّق مباشرةً على عنصر `<ng-template>`.

في الحالات الثلاث جميعها، يُمثَّل المقطع بكائن [TemplateRef](/api/core/TemplateRef).

### الرجوع إلى مقطع من الـ template باستخدام template reference variable {#referencing-a-template-fragment-with-a-template-reference-variable}

يمكنك إضافة template reference variable إلى عنصر `<ng-template>` للإشارة إلى مقطع الـ template ذاك في أجزاء أخرى من ملف الـ template نفسه:

```angular-html
<p>This is a normal element</p>

<ng-template #myFragment>
  <p>This is a template fragment</p>
</ng-template>
```

يمكنك بعد ذلك الإشارة إلى هذا المقطع في أي موضع آخر من الـ template عبر المتغيّر `myFragment`.

### الرجوع إلى مقطع من الـ template باستخدام الـ queries {#referencing-a-template-fragment-with-queries}

يمكنك الحصول على مرجع إلى مقطع من الـ template باستخدام أي [query API خاص بالـ component أو الـ directive](/guide/components/queries).

يمكنك الاستعلام عن الكائن `TemplateRef` مباشرةً باستخدام الـ query `viewChild`.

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

يمكنك بعد ذلك الإشارة إلى هذا المقطع في شيفرة الـ component أو في الـ template الخاص به مثل أي عضو آخر في الصنف (class).

إذا احتوى الـ template على عدة مقاطع، يمكنك إعطاء كل مقطع اسمًا بإضافة template reference variable إلى كل عنصر `<ng-template>` والاستعلام عن المقاطع بناءً على ذلك الاسم:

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

ومرة أخرى، يمكنك بعد ذلك الإشارة إلى هذه المقاطع في شيفرة الـ component أو في الـ template الخاص به مثل أي أعضاء آخرين في الصنف.

### حقن مقطع من الـ template {#injecting-a-template-fragment}

يمكن للـ directive أن يحقن `TemplateRef` إذا كان ذلك الـ directive مطبَّقًا مباشرةً على عنصر `<ng-template>`:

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

يمكنك بعد ذلك الإشارة إلى هذا المقطع في شيفرة الـ directive مثل أي عضو آخر في الصنف (class).

## عرض مقطع من الـ template {#rendering-a-template-fragment}

بمجرد حصولك على مرجع إلى كائن `TemplateRef` الخاص بمقطع الـ template، يمكنك عرض المقطع بإحدى طريقتين: في الـ template باستخدام الـ directive `NgTemplateOutlet`، أو في شيفرة TypeScript باستخدام `ViewContainerRef`.

### استخدام `NgTemplateOutlet` {#using-ngtemplateoutlet}

يقبل الـ directive `NgTemplateOutlet` من `@angular/common` كائن `TemplateRef` ويعرض المقطع بوصفه **عنصرًا شقيقًا (sibling)** للعنصر (element) الذي يحمل الـ outlet. وينبغي عمومًا أن تستخدم `NgTemplateOutlet` على [العنصر `<ng-container>`](/guide/templates/ng-container).

أولًا، استورد `NgTemplateOutlet`:

```typescript
import {NgTemplateOutlet} from '@angular/common';
```

يصرّح المثال التالي عن مقطع من الـ template ويعرضه في عنصر `<ng-container>` باستخدام `NgTemplateOutlet`:

```angular-html
<p>This is a normal element</p>

<ng-template #myFragment>
  <p>This is a fragment</p>
</ng-template>

<ng-container *ngTemplateOutlet="myFragment"></ng-container>
```

يُنتج هذا المثال الـ DOM المعروض التالي:

```angular-html
<p>This is a normal element</p>
<p>This is a fragment</p>
```

### استخدام `ViewContainerRef` {#using-viewcontainerref}

**الـ view container** هو عقدة (node) في شجرة الـ components في Angular يمكنها أن تحتوي على محتوى. ويمكن لأي component أو directive أن يحقن `ViewContainerRef` للحصول على مرجع إلى الـ view container المقابل لموقع ذلك الـ component أو الـ directive في الـ DOM.

يمكنك استخدام الدالة `createEmbeddedView` في `ViewContainerRef` لعرض مقطع من الـ template ديناميكيًا. وعندما تعرض مقطعًا باستخدام `ViewContainerRef`، يُلحقه Angular في الـ DOM بوصفه العنصر الشقيق التالي للـ component أو الـ directive الذي حقن `ViewContainerRef`.

يوضّح المثال التالي component يقبل مرجعًا إلى مقطع من الـ template بوصفه input، ويعرض ذلك المقطع في الـ DOM عند النقر على زر.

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

## تمرير المعاملات عند عرض مقطع من الـ template {#passing-parameters-when-rendering-a-template-fragment}

عند التصريح عن مقطع من الـ template باستخدام `<ng-template>`، يمكنك أيضًا التصريح عن المعاملات (parameter) التي يقبلها المقطع. وعندما تعرض مقطعًا، يمكنك اختياريًا تمرير كائن `context` يقابل هذه المعاملات. ويمكنك استخدام بيانات كائن (object) السياق هذا في تعبيرات (expression) وعبارات (statement) الـ binding، إضافةً إلى الإشارة إلى البيانات من الـ component الذي صُرِّح فيه عن المقطع.

يُكتب كل معامل على شكل سمة (attribute) تسبقها البادئة `let-`، وقيمتها تطابق اسم خاصية (property) في كائن السياق:

```angular-html
<ng-template let-pizzaTopping="topping">
  <p>You selected: {{ pizzaTopping }}</p>
</ng-template>
```

### استخدام `NgTemplateOutlet` {#using-ngtemplateoutlet-with-parameters}

يمكنك ربط كائن (object) سياق بالـ input `ngTemplateOutletContext`:

```angular-html
<ng-template #myFragment let-pizzaTopping="topping">
  <p>You selected: {{ pizzaTopping }}</p>
</ng-template>

<ng-container [ngTemplateOutlet]="myFragment" [ngTemplateOutletContext]="{topping: 'onion'}" />
```

### استخدام `ViewContainerRef` {#using-viewcontainerref-with-parameters}

يمكنك تمرير كائن (object) سياق بوصفه الوسيط (argument) الثاني للدالة `createEmbeddedView`:

```ts
this.viewContainer.createEmbeddedView(this.myFragment, {topping: 'onion'});
```

## توفير الـ injectors لمقاطع الـ template {#providing-injectors-to-template-fragments}

عندما تعرض مقطعًا من الـ template، يأتي سياق الـ injector الخاص به من **موقع التصريح عن الـ template**، لا من المكان الذي يُعرض فيه. ويمكنك تجاوز هذا السلوك بتوفير injector مخصص.

### استخدام `NgTemplateOutlet` {#using-ngtemplateoutlet-with-injectors}

يمكنك تمرير `Injector` مخصص إلى الـ input `ngTemplateOutletInjector`:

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

#### وراثة الـ injector الخاص بالـ outlet {#inheriting-the-outlets-injector}

يمكنك ضبط `ngTemplateOutletInjector` على السلسلة النصية `'outlet'` لجعل الـ embedded view يرث الـ injector الخاص به من موقع الـ outlet في الـ DOM، بدلًا من المكان الذي صُرِّح فيه عن الـ template.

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

يرث كل عرض تكراري (recursive) للـ template المسمى `node` الـ injector من `<item-component>` المحيط به، مما يتيح لكل مستوى متداخل (nested) الوصول إلى الـ providers المحدَّدة بنطاق الـ component الأب (parent).

NOTE: هذا مفيد لبناء البنى التكرارية، أو في أي موقف يحتاج فيه الـ template المعروض إلى الوصول إلى providers من شجرة الـ components عند موقع الـ outlet.

### استخدام `ViewContainerRef` {#using-viewcontainerref-with-injectors}

يمكنك تمرير injector مخصص ضمن كائن (object) الخيارات في `createEmbeddedView`:

```ts
this.viewContainer.createEmbeddedView(this.myFragment, context, {
  injector: myCustomInjector,
});
```

## الـ structural directives {#structural-directives}

**الـ structural directive** هو أي directive:

- يحقن `TemplateRef`
- يحقن `ViewContainerRef` ويعرض برمجيًا `TemplateRef` المحقون

يدعم Angular صياغة (syntax) مختصرة خاصة للـ structural directives. فإذا طبّقت الـ directive على عنصر (element) وسبقت الـ selector الخاص بالـ directive برمز النجمة (`*`)، فسيفسّر Angular العنصر بأكمله وكل محتواه على أنه مقطع من الـ template:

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

يستخدم المطورون عادةً الـ structural directives لعرض المقاطع بشكل مشروط أو لعرضها عدة مرات.

لمزيد من التفاصيل، راجع [الـ structural directives](/guide/directives/structural-directives).

## موارد إضافية {#additional-resources}

للاطلاع على أمثلة على كيفية استخدام `ng-template` في مكتبات أخرى، راجع:

- [الـ tabs من Angular Material](https://material.angular.dev/components/tabs/overview) - لا يُعرض شيء في الـ DOM إلى أن تُفعَّل علامة التبويب
- [الجدول من Angular Material](https://material.angular.dev/components/table/overview) - يتيح للمطورين تعريف طرق مختلفة لعرض البيانات
