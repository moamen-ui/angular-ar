# عرض المكوّنات برمجيًا

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

بالإضافة إلى استخدام المكوّن (component) مباشرةً في القالب (template)، يمكنك أيضًا عرض المكوّنات ديناميكيًا
بطريقة برمجية. يفيد هذا في الحالات التي يكون فيها المكوّن غير معروف في البداية (ومن ثم لا يمكن
الإشارة إليه في القالب مباشرةً) ويعتمد على بعض الشروط.

هناك طريقتان رئيسيتان لعرض مكوّن برمجيًا: في القالب باستخدام `NgComponentOutlet`،
أو في شيفرة TypeScript باستخدام `ViewContainerRef`.

HELPFUL: في حالات التحميل الكسول (lazy loading) (مثلًا إن أردت تأخير تحميل مكوّن ثقيل)، فكّر
في استخدام [ميزة `@defer`](/guide/templates/defer) المدمجة بدلًا من ذلك. تتيح ميزة `@defer`
استخراج شيفرة أي مكوّنات وموجّهات (directives) وأنابيب (pipes) داخل كتلة `@defer` تلقائيًا إلى أجزاء
JavaScript منفصلة، وتحميلها فقط عند الحاجة، بناءً على المشغّلات المُهيَّأة.

## استخدام NgComponentOutlet {#using-ngcomponentoutlet}

`NgComponentOutlet` موجّه بنيوي يعرض ديناميكيًا مكوّنًا معينًا في
القالب.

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

### تمرير المُدخلات إلى المكوّنات المعروضة ديناميكيًا {#passing-inputs-to-dynamically-rendered-components}

يمكنك تمرير المُدخلات (inputs) إلى المكوّن المعروض ديناميكيًا باستخدام الخاصية `ngComponentOutletInputs`. تقبل هذه الخاصية كائنًا مفاتيحه أسماء المُدخلات وقيمه هي قيم المُدخلات.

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

تُحدَّث المُدخلات كلما تغيرت الإشارة (signal) `greetingInputs`، مما يبقي المكوّن الديناميكي متزامنًا مع حالة المكوّن الأب.

### توفير إسقاط المحتوى {#providing-content-projection}

استخدم `ngComponentOutletContent` لتمرير محتوى مُسقط (projected content) إلى المكوّن المعروض ديناميكيًا. يفيد هذا عندما يستخدم المكوّن الديناميكي `<ng-content>` لعرض المحتوى.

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

NOTE: لا يدعم الترطيب (hydration) إسقاط عقد DOM المنشأة بواجهات DOM الأصلية. يتسبب هذا في [الخطأ NG0503](/errors/NG0503). استخدم واجهات Angular البرمجية لإنشاء المحتوى المُسقط أو أضف `ngSkipHydration` إلى المكوّن.

### توفير الحاقنات {#providing-injectors}

يمكنك توفير حاقن (injector) مخصص للمكوّن المنشأ ديناميكيًا باستخدام `ngComponentOutletInjector`. يفيد هذا في توفير خدمات (services) أو إعدادات خاصة بالمكوّن.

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

### الوصول إلى نسخة المكوّن {#accessing-the-component-instance}

يمكنك الوصول إلى نسخة (instance) المكوّن المنشأ ديناميكيًا باستخدام ميزة `exportAs` في الموجّه:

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

NOTE: تكون قيمة الخاصية `componentInstance` هي `null` قبل عرض المكوّن.

راجع [مرجع واجهة NgComponentOutlet البرمجية](api/common/NgComponentOutlet) لمزيد من المعلومات عن
إمكانيات الموجّه.

## استخدام ViewContainerRef {#using-viewcontainerref}

**حاوية العرض (view container)** عقدة في شجرة مكوّنات Angular يمكن أن تحتوي على محتوى. ويمكن لأي مكوّن
أو موجّه أن يحقن (inject) `ViewContainerRef` للحصول على مرجع إلى حاوية عرض تقابل
موقع ذلك المكوّن أو الموجّه في DOM.

يمكنك استخدام الدالة `createComponent` على `ViewContainerRef` لإنشاء مكوّن وعرضه
ديناميكيًا. عندما تنشئ مكوّنًا جديدًا باستخدام `ViewContainerRef`، يُلحقه Angular في
DOM باعتباره العنصر الشقيق التالي للمكوّن أو الموجّه الذي حقن `ViewContainerRef`.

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

## التحميل الكسول للمكوّنات {#lazy-loading-components}

HELPFUL: إن أردت تحميل بعض المكوّنات تحميلًا كسولًا، فيمكنك التفكير في استخدام [ميزة `@defer`](/guide/templates/defer)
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

## ربط المُدخلات والمُخرجات وتعيين موجّهات المضيف عند الإنشاء {#binding-inputs-outputs-and-setting-host-directives-at-creation}

عند إنشاء المكوّنات ديناميكيًا، قد يكون تعيين المُدخلات والاشتراك في المُخرجات (outputs) يدويًا عرضةً للأخطاء. فكثيرًا ما تحتاج إلى كتابة شيفرة إضافية لمجرد توصيل عمليات الربط (bindings) بعد إنشاء نسخة المكوّن.

لتبسيط ذلك، يدعم كل من `createComponent` و`ViewContainerRef.createComponent` تمرير مصفوفة `bindings` مع دوال مساعدة مثل `inputBinding()` و`outputBinding()` و`twoWayBinding()` لإعداد المُدخلات والمُخرجات مسبقًا. ويمكنك أيضًا تحديد مصفوفة `directives` لتطبيق أي موجّهات مضيف. يتيح هذا إنشاء المكوّنات برمجيًا مع عمليات ربط شبيهة بتلك التي في القوالب في استدعاء تصريحي واحد.

### العرض المضيف باستخدام `ViewContainerRef.createComponent` {#host-view-using-viewcontainerrefcreatecomponent}

تنشئ `ViewContainerRef.createComponent` مكوّنًا وتُدرج تلقائيًا عرضه المضيف (host view) وعنصره المضيف في التسلسل الهرمي لعروض الحاوية عند موقع الحاوية. استخدم هذا عندما ينبغي أن يصبح المكوّن الديناميكي جزءًا من البنية المنطقية والمرئية للحاوية (مثل إضافة عناصر قائمة أو واجهة مضمنة).

وفي المقابل، لا تُلحق واجهة `createComponent` المستقلة المكوّن الجديد بأي عرض قائم أو موقع في DOM، بل تُرجع `ComponentRef` وتمنحك تحكمًا صريحًا في مكان وضع العنصر المضيف للمكوّن.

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

في المثال أعلاه، يُنشأ المكوّن الديناميكي **AppWarning** مع ربط مُدخله `canClose` بإشارة تفاعلية، وربط ثنائي الاتجاه على حالة `isExpanded` الخاصة به، ومستمع للمُخرج `close`. ويُلحَق `FocusTrap` و`ThemeDirective` بالعنصر المضيف عبر `directives`.

### نافذة منبثقة ملحقة بـ `document.body` باستخدام `createComponent` و`hostElement` {#popup-attached-to-documentbody-with-createcomponent--hostelement}

استخدم هذا عند العرض خارج التسلسل الهرمي للعروض الحالي (مثل الطبقات المتراكبة (overlays)). يصبح `hostElement` المقدَّم هو مضيف المكوّن في DOM، لذا لا ينشئ Angular عنصرًا جديدًا يطابق المحدِّد. ويتيح لك إعداد **عمليات الربط** مباشرةً.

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

IMPORTANT: الخيار `onError` ومعامله `ErrorDetails` في مرحلة [المعاينة للمطورين](reference/releases#developer-preview).

عند إنشاء المكوّنات ديناميكيًا باستخدام `ViewContainerRef.createComponent` أو الدالة المستقلة `createComponent`، يمكنك تقديم دالة رد نداء (callback) `onError` في كائن الخيارات لمعالجة الأخطاء التي تحدث خلال مرحلتي العرض أو كشف التغييرات (change detection). وهذا هو المكافئ البرمجي لاستخدام كتلة `@error` في القوالب.

```ts
viewContainerRef.createComponent(DynamicComponent, {
  onError: (err: Error, details: ErrorDetails) => {
    console.error('Component rendering failed:', err);
    // Render an alternative UI or log metrics
  },
});
```

NOTE: لا تلتقط دالة رد النداء `onError` إلا الأخطاء التي تحدث خلال مرحلتي العرض أو كشف التغييرات. ولا تلتقط الأخطاء التي تحدث أثناء إنشاء نسخة المكوّن (مثلًا، في دالة البناء). يرمي Angular أخطاء الإنشاء بشكل متزامن عند استدعائك الواجهة البرمجية.
