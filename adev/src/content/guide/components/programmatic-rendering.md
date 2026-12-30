# عرض الـ components برمجيًا

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

بالإضافة إلى استخدام الـ component مباشرةً في الـ template، يمكنك أيضًا عرض الـ components ديناميكيًا
بطريقة برمجية. يفيد هذا في الحالات التي يكون فيها الـ component غير معروف في البداية (ومن ثم لا يمكن
الإحالة إليه في الـ template مباشرةً) ويعتمد على بعض الشروط.

هناك طريقتان رئيسيتان لعرض component برمجيًا: في الـ template باستخدام `NgComponentOutlet`،
أو في شيفرة TypeScript باستخدام `ViewContainerRef`.

HELPFUL: في حالات الـ lazy loading (مثلًا إن أردت تأخير تحميل component ثقيل)، فكّر
في استخدام [ميزة `@defer`](/guide/templates/defer) المدمجة بدلًا من ذلك. تتيح ميزة `@defer`
استخراج شيفرة أي components وdirectives وpipes داخل كتلة `@defer` تلقائيًا إلى أجزاء
JavaScript منفصلة، وتحميلها فقط عند الحاجة، بناءً على الـ triggers المُهيَّأة.

## استخدام NgComponentOutlet {#using-ngcomponentoutlet}

`NgComponentOutlet` هو structural directive يعرض ديناميكيًا component معينًا في
الـ template.

```angular-ts
import {NgComponentOutlet} from '@angular/common';
import {Component, input, computed} from '@angular/core';

@Component({/*...*/})
export class AdminBio {
  /* ... */
}

@Component({/*...*/})
export class StandardBio {
  /* ... */
}

@Component({
  imports: [NgComponentOutlet],
  template: `
    <p>Profile for {{ user().name }}</p>
    <ng-container *ngComponentOutlet="bioComponent()" />
  `,
})
export class CustomDialog {
  user = input.required<User>();

  bioComponent = computed(() => {
    return this.user().isAdmin ? AdminBio : StandardBio;
  });
}
```

### تمرير الـ inputs إلى الـ components المعروضة ديناميكيًا {#passing-inputs-to-dynamically-rendered-components}

يمكنك تمرير الـ inputs إلى الـ component المعروض ديناميكيًا باستخدام الخاصية `ngComponentOutletInputs`. تقبل هذه الخاصية (property) كائنًا (object) مفاتيحه أسماء الـ inputs وقيمه هي قيم الـ inputs.

```angular-ts
@Component({
  selector: 'user-greeting',
  template: `
    <div>
      <p>User: {{ username() }}</p>
      <p>Role: {{ role() }}</p>
    </div>
  `,
})
export class UserGreeting {
  username = input.required<string>();
  role = input('guest');
}

@Component({
  selector: 'profile-view',
  imports: [NgComponentOutlet],
  template: `<ng-container *ngComponentOutlet="greetingComponent; inputs: greetingInputs()" />`,
})
export class ProfileView {
  greetingComponent = UserGreeting;
  greetingInputs = signal({username: 'ngAwesome', role: 'admin'});
}
```

تُحدَّث الـ inputs كلما تغير الـ signal `greetingInputs`، مما يبقي الـ component الديناميكي متزامنًا مع حالة (state) الـ component الأب (parent).

### توفير الـ content projection {#providing-content-projection}

استخدم `ngComponentOutletContent` لتمرير محتوى مُسقط (projected content) إلى الـ component المعروض ديناميكيًا. يفيد هذا عندما يستخدم الـ component الديناميكي `<ng-content>` لعرض المحتوى.

```angular-ts
@Component({
  selector: 'card-wrapper',
  template: `
    <div class="card">
      <ng-content />
    </div>
  `,
})
export class CardWrapper {}

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-container *ngComponentOutlet="cardComponent; content: cardContent()" />

    <ng-template #contentTemplate>
      <h3>Dynamic Content</h3>
      <p>This content is projected into the card.</p>
    </ng-template>
  `,
})
export class DynamicCard {
  private vcr = inject(ViewContainerRef);
  cardComponent = CardWrapper;

  private contentTemplate = viewChild<TemplateRef<unknown>>('contentTemplate');

  cardContent = computed(() => {
    const template = this.contentTemplate();
    if (!template) return [];
    // Returns an array of projection slots. Each element represents one <ng-content> slot.
    // CardWrapper has one <ng-content>, so we return an array with one element.
    return [this.vcr.createEmbeddedView(template).rootNodes];
  });
}
```

NOTE: لا يدعم الـ hydration إسقاط عقدة (node) DOM المنشأة بالـ DOM APIs الأصلية. يتسبب هذا في [الخطأ NG0503](/errors/NG0503). استخدم الـ APIs في Angular لإنشاء المحتوى المُسقط أو أضف `ngSkipHydration` إلى الـ component.

### توفير الـ injectors {#providing-injectors}

يمكنك توفير injector مخصص للـ component المنشأ ديناميكيًا باستخدام `ngComponentOutletInjector`. يفيد هذا في توفير services أو إعدادات خاصة بالـ component.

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
  selector: 'dynamic-panel',
  imports: [NgComponentOutlet],
  template: `<ng-container *ngComponentOutlet="panelComponent; injector: customInjector" />`,
})
export class DynamicPanel {
  panelComponent = ThemedPanel;

  customInjector = Injector.create({
    providers: [{provide: THEME_DATA, useValue: 'dark'}],
  });
}
```

### الوصول إلى نسخة الـ component {#accessing-the-component-instance}

يمكنك الوصول إلى نسخة الـ component المنشأ ديناميكيًا باستخدام ميزة `exportAs` في الـ directive:

```angular-ts
@Component({
  selector: 'counter',
  template: `<p>Count: {{ count() }}</p>`,
})
export class Counter {
  count = signal(0);
  increment() {
    this.count.update((c) => c + 1);
  }
}

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-container [ngComponentOutlet]="counterComponent" #outlet="ngComponentOutlet" />

    <button (click)="outlet.componentInstance?.increment()">Increment</button>
  `,
})
export class CounterHost {
  counterComponent = Counter;
}
```

NOTE: تكون قيمة الخاصية `componentInstance` هي `null` قبل عرض الـ component.

راجع [مرجع الـ API الخاص بـ NgComponentOutlet](api/common/NgComponentOutlet) لمزيد من المعلومات عن
إمكانيات الـ directive.

## استخدام ViewContainerRef {#using-viewcontainerref}

**الـ view container** عقدة (node) في شجرة (tree) الـ components في Angular يمكن أن تحتوي على محتوى. ويمكن لأي component
أو directive أن يحقن (inject) `ViewContainerRef` للحصول على مرجع إلى view container يقابل
موقع ذلك الـ component أو الـ directive في الـ DOM.

يمكنك استخدام الدالة `createComponent` على `ViewContainerRef` لإنشاء component وعرضه
ديناميكيًا. عندما تنشئ component جديدًا باستخدام `ViewContainerRef`، يُلحقه Angular في
الـ DOM باعتباره العنصر (element) الشقيق التالي للـ component أو الـ directive الذي حقن `ViewContainerRef`.

```angular-ts
@Component({
  selector: 'leaf-content',
  template: `This is the leaf content`,
})
export class LeafContent {}

@Component({
  selector: 'outer-container',
  template: `
    <p>This is the start of the outer container</p>
    <inner-item />
    <p>This is the end of the outer container</p>
  `,
})
export class OuterContainer {}

@Component({
  selector: 'inner-item',
  template: `<button (click)="loadContent()">Load content</button>`,
})
export class InnerItem {
  private viewContainer = inject(ViewContainerRef);

  loadContent() {
    this.viewContainer.createComponent(LeafContent);
  }
}
```

في المثال أعلاه، ينتج عن النقر على الزر "Load content" بنية DOM التالية

```angular-html
<outer-container>
  <p>This is the start of the outer container</p>
  <inner-item>
    <button>Load content</button>
  </inner-item>
  <leaf-content>This is the leaf content</leaf-content>
  <p>This is the end of the outer container</p>
</outer-container>
```

## الـ lazy loading للـ components {#lazy-loading-components}

HELPFUL: إن أردت تحميل بعض الـ components بأسلوب lazy، فيمكنك التفكير في استخدام [ميزة `@defer`](/guide/templates/defer)
المدمجة بدلًا من ذلك.

إذا لم تكن ميزة `@defer` تغطي حالة استخدامك، فيمكنك استخدام `NgComponentOutlet` أو
`ViewContainerRef` مع [استيراد ديناميكي](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/import) قياسي في JavaScript.

```angular-ts
@Component({
  ...,
  template: `
    <section>
      <h2>Basic settings</h2>
      <basic-settings />
    </section>
    <section>
      <h2>Advanced settings</h2>
      @if(!advancedSettings) {
        <button (click)="loadAdvanced()">
          Load advanced settings
        </button>
      }
      <ng-container *ngComponentOutlet="advancedSettings" />
    </section>
  `
})
export class AdminSettings {
  advancedSettings: {new(): AdvancedSettings} | undefined;

  async loadAdvanced() {
    const { AdvancedSettings } = await import('path/to/advanced_settings.js');
    this.advancedSettings = AdvancedSettings;
  }
}
```

يحمّل المثال أعلاه `AdvancedSettings` ويعرضه عند النقر على الزر.

## ربط الـ inputs والـ outputs وتعيين الـ host directives عند الإنشاء {#binding-inputs-outputs-and-setting-host-directives-at-creation}

عند إنشاء الـ components ديناميكيًا، قد يكون تعيين الـ inputs وعمل subscribe في الـ outputs يدويًا عرضةً للأخطاء. فكثيرًا ما تحتاج إلى كتابة شيفرة إضافية لمجرد توصيل الـ bindings بعد إنشاء نسخة الـ component.

لتبسيط ذلك، يدعم كل من `createComponent` و`ViewContainerRef.createComponent` تمرير مصفوفة (array) `bindings` مع دوال مساعدة مثل `inputBinding()` و`outputBinding()` و`twoWayBinding()` لإعداد الـ inputs والـ outputs مسبقًا. ويمكنك أيضًا تحديد مصفوفة `directives` لتطبيق أي host directives. يتيح هذا إنشاء الـ components برمجيًا مع bindings شبيهة بتلك التي في الـ templates في استدعاء تصريحي (declarative) واحد.

### الـ host view باستخدام `ViewContainerRef.createComponent` {#host-view-using-viewcontainerrefcreatecomponent}

تنشئ `ViewContainerRef.createComponent` component وتُدرج تلقائيًا الـ host view الخاص به والـ host element في التسلسل الهرمي للـ views الخاصة بالحاوية عند موقع الحاوية. استخدم هذا عندما ينبغي أن يصبح الـ component الديناميكي جزءًا من البنية المنطقية والمرئية للحاوية (مثل إضافة عناصر (element) قائمة أو واجهة مضمنة).

وفي المقابل، لا يُلحق الـ API `createComponent` من نوع standalone الـ component الجديد بأي view قائم أو موقع في الـ DOM، بل يُرجع `ComponentRef` ويمنحك تحكمًا صريحًا في مكان وضع الـ host element الخاص بالـ component.

```angular-ts
import {Component, input, model, output} from '@angular/core';

@Component({
  selector: 'app-warning',
  template: `
    @if (isExpanded()) {
      <section>
        <p>Warning: Action needed!</p>
        <button (click)="close.emit(true)">Close</button>
      </section>
    }
  `,
})
export class AppWarning {
  readonly canClose = input.required<boolean>();
  readonly isExpanded = model<boolean>();
  readonly close = output<boolean>();
}
```

```ts
import {
  Component,
  ViewContainerRef,
  signal,
  inputBinding,
  outputBinding,
  twoWayBinding,
  inject,
} from '@angular/core';
import {FocusTrap} from '@angular/cdk/a11y';
import {ThemeDirective} from '../theme.directive';

@Component({
  template: `<ng-container #container />`,
})
export class Host {
  private vcr = inject(ViewContainerRef);
  readonly canClose = signal(true);
  readonly isExpanded = signal(true);

  showWarning() {
    const compRef = this.vcr.createComponent(AppWarning, {
      bindings: [
        inputBinding('canClose', this.canClose),
        twoWayBinding('isExpanded', this.isExpanded),
        outputBinding<boolean>('close', (confirmed) => {
          console.log('Closed with result:', confirmed);
        }),
      ],
      directives: [
        FocusTrap,
        {type: ThemeDirective, bindings: [inputBinding('theme', () => 'warning')]},
      ],
    });
  }
}
```

في المثال أعلاه، يُنشأ الـ component الديناميكي **AppWarning** مع ربط الـ input `canClose` بـ signal تفاعلي (reactive)، والـ two-way binding على حالة (state) `isExpanded` الخاصة به، ومستمع (listener) للـ output `close`. ويُلحَق `FocusTrap` و`ThemeDirective` بالـ host element عبر `directives`.

### نافذة منبثقة ملحقة بـ `document.body` باستخدام `createComponent` و`hostElement` {#popup-attached-to-documentbody-with-createcomponent--hostelement}

استخدم هذا عند العرض خارج التسلسل الهرمي للـ views الحالية (مثل الـ overlays). يصبح `hostElement` المقدَّم هو مضيف الـ component في الـ DOM، لذا لا ينشئ Angular عنصرًا (element) جديدًا يطابق الـ selector. ويتيح لك إعداد **الـ bindings** مباشرةً.

```ts
import {
  ApplicationRef,
  createComponent,
  EnvironmentInjector,
  inject,
  Injectable,
  inputBinding,
  outputBinding,
  Service,
} from '@angular/core';
import {Popup} from './popup';

@Service()
export class PopupService {
  private readonly injector = inject(EnvironmentInjector);
  private readonly appRef = inject(ApplicationRef);

  show(message: string) {
    // Create a host element for the popup
    const host = document.createElement('popup-host');

    // Create the component and bind in one call
    const ref = createComponent(Popup, {
      environmentInjector: this.injector,
      hostElement: host,
      bindings: [
        inputBinding('message', () => message),
        outputBinding('closed', () => {
          document.body.removeChild(host);
          this.appRef.detachView(ref.hostView);
          ref.destroy();
        }),
      ],
    });

    // Registers the component’s view so it participates in change detection cycle.
    this.appRef.attachView(ref.hostView);
    // Inserts the provided host element into the DOM (outside the normal Angular view hierarchy).
    // This is what makes the popup visible on screen, typically used for overlays or modals.
    document.body.appendChild(host);
  }
}
```

## معالجة أخطاء العرض {#handling-rendering-errors}

IMPORTANT: الخيار `onError` ومعامله (parameter) `ErrorDetails` في مرحلة [المعاينة للمطورين (developer preview)](reference/releases#developer-preview).

عند إنشاء الـ components ديناميكيًا باستخدام `ViewContainerRef.createComponent` أو الدالة `createComponent` من نوع standalone، يمكنك تقديم callback `onError` في كائن (object) الخيارات لمعالجة الأخطاء التي تحدث خلال مرحلتي العرض أو الـ change detection. وهذا هو المكافئ البرمجي لاستخدام كتلة `@error` في الـ templates.

```ts
viewContainerRef.createComponent(DynamicComponent, {
  onError: (err: Error, details: ErrorDetails) => {
    console.error('Component rendering failed:', err);
    // Render an alternative UI or log metrics
  },
});
```

NOTE: لا يلتقط الـ callback `onError` إلا الأخطاء التي تحدث خلال مرحلتي العرض أو الـ change detection. ولا يلتقط الأخطاء التي تحدث أثناء إنشاء نسخة الـ component (مثلًا، في الـ constructor). يرمي Angular أخطاء الإنشاء بشكل متزامن (synchronous) عند استدعائك الـ API.
