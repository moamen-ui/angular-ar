# الرجوع إلى أبناء المكوّن باستخدام الاستعلامات

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل الأساسيات](essentials). اقرأه أولًا إذا كنت جديدًا على Angular.

يمكن للمكوّن (component) أن يعرّف **استعلامات (queries)** تعثر على العناصر الأبناء وتقرأ قيمًا من حاقناتها (injectors).

يستخدم المطورون الاستعلامات في الغالب للحصول على مراجع إلى المكوّنات الأبناء، والموجّهات (directives)، وعناصر DOM، وغير ذلك.

تُرجع جميع دوال الاستعلام إشارات (signals) تعكس أحدث النتائج. يمكنك قراءة
النتيجة باستدعاء دالة الإشارة، بما في ذلك داخل [السياقات التفاعلية](guide/signals#reactive-contexts) مثل `computed` و `effect`.

هناك فئتان من الاستعلامات: **استعلامات العرض** و**استعلامات المحتوى.**

## استعلامات العرض {#view-queries}

تجلب استعلامات العرض النتائج من العناصر الموجودة في _عرض (view)_ المكوّن، أي العناصر المعرَّفة في قالب (template) المكوّن نفسه. يمكنك الاستعلام عن نتيجة واحدة باستخدام الدالة `viewChild`.

```angular-ts {highlight: [14, 15]}
@Component({
  selector: 'custom-card-header',
  /*...*/
})
export class CustomCardHeader {
  text: string;
}

@Component({
  selector: 'custom-card',
  template: '<custom-card-header>Visit sunny California!</custom-card-header>',
})
export class CustomCard {
  header = viewChild(CustomCardHeader);
  headerText = computed(() => this.header()?.text);
}
```

في هذا المثال، يستعلم المكوّن `CustomCard` عن الابن `CustomCardHeader` ويستخدم النتيجة في `computed`.

إذا لم يعثر الاستعلام على نتيجة، فإن قيمته تكون `undefined`. قد يحدث هذا إذا كان العنصر المستهدف مخفيًا بواسطة `@if`. ويُبقي Angular نتيجة `viewChild` محدَّثة مع تغير حالة (state) تطبيقك.

يمكنك أيضًا الاستعلام عن نتائج متعددة باستخدام الدالة `viewChildren`.

```angular-ts {highlight: [17]}
@Component({
  selector: 'custom-card-action',
  /*...*/
})
export class CustomCardAction {
  text: string;
}

@Component({
  selector: 'custom-card',
  template: `
    <custom-card-action>Save</custom-card-action>
    <custom-card-action>Cancel</custom-card-action>
  `,
})
export class CustomCard {
  actions = viewChildren(CustomCardAction);
  actionsTexts = computed(() => this.actions().map((action) => action.text));
}
```

تنشئ `viewChildren` إشارة تحتوي على `Array` بنتائج الاستعلام.

**لا تخترق الاستعلامات حدود المكوّنات أبدًا.** فاستعلامات العرض لا يمكنها جلب النتائج إلا من قالب المكوّن.

## استعلامات المحتوى {#content-queries}

تجلب استعلامات المحتوى النتائج من العناصر الموجودة في _محتوى_ المكوّن، أي العناصر المتداخلة داخل المكوّن في القالب الذي يُستخدم فيه. يمكنك الاستعلام عن نتيجة واحدة باستخدام الدالة `contentChild`.

```angular-ts {highlight: [14, 15]}
@Component({
  selector: 'custom-toggle',
  /*...*/
})
export class CustomToggle {
  text: string;
}

@Component({
  selector: 'custom-expando',
  /* ... */
})
export class CustomExpando {
  toggle = contentChild(CustomToggle);
  toggleText = computed(() => this.toggle()?.text);
}

@Component({
  /* ... */
  // CustomToggle is used inside CustomExpando as content.
  template: `
    <custom-expando>
      <custom-toggle>Show</custom-toggle>
    </custom-expando>
  `,
})
export class UserProfile {}
```

إذا لم يعثر الاستعلام على نتيجة، فإن قيمته تكون `undefined`. قد يحدث هذا إذا كان العنصر المستهدف غائبًا أو مخفيًا بواسطة `@if`. ويُبقي Angular نتيجة `contentChild` محدَّثة مع تغير حالة تطبيقك.

افتراضيًا، تنزل استعلامات `contentChild` إلى العناصر المنحدرة، بينما لا تعثر استعلامات `contentChildren` إلا على الأبناء _المباشرين_. راجع [العناصر المنحدرة من المحتوى](#content-descendants).

يمكنك أيضًا الاستعلام عن نتائج متعددة باستخدام الدالة `contentChildren`.

```angular-ts {highlight: [14, 15]}
@Component({
  selector: 'custom-menu-item',
  /*...*/
})
export class CustomMenuItem {
  text: string;
}

@Component({
  selector: 'custom-menu',
  /*...*/
})
export class CustomMenu {
  items = contentChildren(CustomMenuItem);
  itemTexts = computed(() => this.items().map((item) => item.text));
}

@Component({
  selector: 'user-profile',
  template: `
    <custom-menu>
      <custom-menu-item>Cheese</custom-menu-item>
      <custom-menu-item>Tomato</custom-menu-item>
    </custom-menu>
  `,
})
export class UserProfile {}
```

تنشئ `contentChildren` إشارة تحتوي على `Array` بنتائج الاستعلام.

**لا تخترق الاستعلامات حدود المكوّنات أبدًا.** فاستعلامات المحتوى لا يمكنها جلب النتائج إلا من القالب نفسه الذي يوجد فيه المكوّن.

## الاستعلامات الإلزامية {#required-queries}

إذا لم يعثر استعلام عن ابن (`viewChild` أو `contentChild`) على نتيجة، فإن قيمته تكون `undefined`. قد يحدث هذا إذا كان العنصر المستهدف مخفيًا بواسطة عبارة تحكم في التدفق مثل `@if` أو `@for`. ولهذا السبب، تُرجع استعلامات الأبناء إشارة يتضمن نوع (type) قيمتها `undefined`.

في بعض الحالات، خاصة مع `viewChild`، تعلم يقينًا أن ابنًا معينًا متاح دائمًا. وفي حالات أخرى، قد ترغب في أن تفرض بصرامة وجود ابن معين. في هذه الحالات، يمكنك استخدام _استعلام إلزامي_.

```ts
@Component(/* ... */)
export class CustomCard {
  header = viewChild.required(CustomCardHeader);
  body = contentChild.required(CustomCardBody);
}
```

إذا لم يعثر استعلام إلزامي على نتيجة مطابقة، فإن Angular يُبلغ عن خطأ. ولأن هذا يضمن توفر نتيجة، فإن الاستعلامات الإلزامية لا تضمّن `undefined` تلقائيًا في نوع قيمة الإشارة.

## محدِّدات موقع الاستعلام {#query-locators}

المعامل الأول لكل مزخرِف (decorator) استعلام هو **محدِّد الموقع (locator)** الخاص به.

في أغلب الأحيان، سترغب في استخدام مكوّن أو موجّه محدِّدًا للموقع.

ويمكنك بدلًا من ذلك تحديد محدِّد موقع نصي يقابل
[متغير مرجع القالب](guide/templates/variables#template-reference-variables).

```angular-ts
@Component({
  /*...*/
  template: `
    <button #save>Save</button>
    <button #cancel>Cancel</button>
  `,
})
export class ActionBar {
  saveButton = viewChild<ElementRef<HTMLButtonElement>>('save');
}
```

إذا عرّف أكثر من عنصر متغير مرجع القالب نفسه، فإن الاستعلام يجلب أول عنصر مطابق.

لا يدعم Angular محدِّدات CSS بوصفها محدِّدات موقع للاستعلام.

### الاستعلامات وشجرة الحاقنات {#queries-and-the-injector-tree}

TIP: راجع [حقن التبعيات (dependency injection)](guide/di) للحصول على خلفية عن المزوّدات (providers) وشجرة الحقن في Angular.

للحالات الأكثر تقدمًا، يمكنك استخدام أي `ProviderToken` محدِّدًا للموقع. يتيح لك هذا تحديد مواقع العناصر بناءً على مزوّدات المكوّنات والموجّهات.

```angular-ts
const SUB_ITEM = new InjectionToken<string>('sub-item');

@Component({
  /*...*/
  providers: [{provide: SUB_ITEM, useValue: 'special-item'}],
})
export class SpecialItem {}

@Component(/* ... */)
export class CustomList {
  subItemType = contentChild(SUB_ITEM);
}
```

يستخدم المثال أعلاه `InjectionToken` محدِّدًا للموقع، لكن يمكنك استخدام أي `ProviderToken` لتحديد مواقع عناصر معينة.

## خيارات الاستعلام {#query-options}

تقبل جميع دوال الاستعلام كائن خيارات بوصفه المعامل الثاني. تتحكم هذه الخيارات في كيفية عثور الاستعلام على نتائجه.

### قراءة قيم محددة من حاقن العنصر {#reading-specific-values-from-an-elements-injector}

افتراضيًا، يشير محدِّد موقع الاستعلام إلى كلٍّ من العنصر الذي تبحث عنه والقيمة المسترجَعة. ويمكنك بدلًا من ذلك تحديد الخيار `read` لاسترجاع قيمة مختلفة من العنصر الذي طابقه محدِّد الموقع.

```ts
@Component(/* ... */)
export class CustomExpando {
  toggle = contentChild(ExpandoContent, {read: TemplateRef});
}
```

يحدد المثال أعلاه موقع عنصر يحمل الموجّه `ExpandoContent` ويسترجع
`TemplateRef` المرتبط بذلك العنصر.

يستخدم المطورون `read` في الغالب لاسترجاع `ElementRef` و `TemplateRef`.

يمكنك أيضًا تمرير `Injector` إلى `read`.

```angular-ts
@Component({
  selector: 'custom-table',
  template: `
    <third-party-table #inner>
      <ng-template>
        <ng-container [ngTemplateOutlet]="columns()" [ngTemplateOutletInjector]="innerInjector()" />
      </ng-template>
    </third-party-table>
  `,
})
export class CustomTable {
  columns = contentChild(TemplateRef);
  innerInjector = viewChild('inner', {read: Injector});
}
```

يسترجع المثال أعلاه حاقن العقدة (node injector) الخاص بالعنصر `third-party-table`، أي
الحاقن كما يُرى من موضع ذلك العنصر في الشجرة. وتمريره إلى `NgTemplateOutlet` عبر
`ngTemplateOutletInjector` يتيح للموجّهات في القالب المُسقَط حقن القيم التي
يوفّرها المكوّن الخارجي (من طرف ثالث).

### العناصر المنحدرة من المحتوى {#content-descendants}

افتراضيًا، لا تعثر استعلامات `contentChildren` إلا على الأبناء _المباشرين_ للمكوّن ولا تنزل إلى العناصر المنحدرة.
أما استعلامات `contentChild` فتنزل إلى العناصر المنحدرة افتراضيًا.

```angular-ts {highlight: [13, 14, 15, 16, 17]}
@Component({
  selector: 'custom-expando',
  /*...*/
})
export class CustomExpando {
  toggle = contentChildren(CustomToggle); // none found
  // toggle = contentChild(CustomToggle); // found
}

@Component({
  selector: 'user-profile',
  template: `
    <custom-expando>
      <some-other-component>
        <custom-toggle>Show</custom-toggle>
      </some-other-component>
    </custom-expando>
  `,
})
export class UserProfile {}
```

في المثال أعلاه، لا يستطيع `CustomExpando` العثور على `<custom-toggle>` باستخدام `contentChildren` لأنه ليس ابنًا مباشرًا لـ `<custom-expando>`. بتعيين `descendants: true`، تهيّئ الاستعلام ليمر على جميع العناصر المنحدرة في القالب نفسه. لكن الاستعلامات _لا_ تخترق المكوّنات أبدًا للمرور على العناصر في قوالب أخرى.

لا تملك استعلامات العرض هذا الخيار لأنها تنزل إلى العناصر المنحدرة _دائمًا_.

## الاستعلامات المعتمدة على المزخرِفات {#decorator-based-queries}

TIP: مع أن فريق Angular يوصي باستخدام دالة الاستعلام المعتمدة على الإشارات في المشاريع الجديدة، فإن
واجهات الاستعلام البرمجية الأصلية المعتمدة على المزخرِفات تظل مدعومة بالكامل.

يمكنك بدلًا من ذلك التصريح عن الاستعلامات بإضافة المزخرِف المقابل إلى خاصية (property). تتصرف الاستعلامات المعتمدة على المزخرِفات مثل الاستعلامات المعتمدة على الإشارات، باستثناء ما هو موضح أدناه.

### استعلامات العرض {#decorator-view-queries}

يمكنك الاستعلام عن نتيجة واحدة باستخدام المزخرِف `@ViewChild`.

```angular-ts {highlight: [14, 16, 17, 18]}
@Component({
  selector: 'custom-card-header',
  /*...*/
})
export class CustomCardHeader {
  text: string;
}

@Component({
  selector: 'custom-card',
  template: '<custom-card-header>Visit sunny California!</custom-card-header>',
})
export class CustomCard implements AfterViewInit {
  @ViewChild(CustomCardHeader) header: CustomCardHeader;

  ngAfterViewInit() {
    console.log(this.header.text);
  }
}
```

في هذا المثال، يستعلم المكوّن `CustomCard` عن الابن `CustomCardHeader` ويصل إلى النتيجة في `ngAfterViewInit`.

يُبقي Angular نتيجة `@ViewChild` محدَّثة مع تغير حالة تطبيقك.

**تصبح نتائج استعلامات العرض متاحة في دالة دورة الحياة (lifecycle) `ngAfterViewInit`**. قبل هذه النقطة، تكون القيمة `undefined`. راجع قسم [دورة الحياة](guide/components/lifecycle) للتفاصيل حول دورة حياة المكوّن.

يمكنك أيضًا الاستعلام عن نتائج متعددة باستخدام المزخرِف `@ViewChildren`.

```angular-ts {highlight: [17, 19, 20, 21, 22, 23]}
@Component({
  selector: 'custom-card-action',
  /*...*/
})
export class CustomCardAction {
  text: string;
}

@Component({
  selector: 'custom-card',
  template: `
    <custom-card-action>Save</custom-card-action>
    <custom-card-action>Cancel</custom-card-action>
  `,
})
export class CustomCard implements AfterViewInit {
  @ViewChildren(CustomCardAction) actions: QueryList<CustomCardAction>;

  ngAfterViewInit() {
    this.actions.forEach((action) => {
      console.log(action.text);
    });
  }
}
```

ينشئ `@ViewChildren` كائن `QueryList` يحتوي على نتائج الاستعلام. يمكنك الاشتراك (subscribe) في التغييرات التي تطرأ على نتائج الاستعلام بمرور الوقت عبر الخاصية `changes`.

### استعلامات المحتوى {#decorator-content-queries}

يمكنك الاستعلام عن نتيجة واحدة باستخدام المزخرِف `@ContentChild`.

```angular-ts {highlight: [14, 16, 17, 18]}
@Component({
  selector: 'custom-toggle',
  /*...*/
})
export class CustomToggle {
  text: string;
}

@Component({
  selector: 'custom-expando',
  /*...*/
})
export class CustomExpando implements AfterContentInit {
  @ContentChild(CustomToggle) toggle: CustomToggle;

  ngAfterContentInit() {
    console.log(this.toggle.text);
  }
}

@Component({
  selector: 'user-profile',
  template: `
    <custom-expando>
      <custom-toggle>Show</custom-toggle>
    </custom-expando>
  `,
})
export class UserProfile {}
```

في هذا المثال، يستعلم المكوّن `CustomExpando` عن الابن `CustomToggle` ويصل إلى النتيجة في `ngAfterContentInit`.

يُبقي Angular نتيجة `@ContentChild` محدَّثة مع تغير حالة تطبيقك.

**تصبح نتائج استعلامات المحتوى متاحة في دالة دورة الحياة `ngAfterContentInit`**. قبل هذه النقطة، تكون القيمة `undefined`. راجع قسم [دورة الحياة](guide/components/lifecycle) للتفاصيل حول دورة حياة المكوّن.

يمكنك أيضًا الاستعلام عن نتائج متعددة باستخدام المزخرِف `@ContentChildren`.

```angular-ts {highlight: [14, 16, 17, 18, 19, 20]}
@Component({
  selector: 'custom-menu-item',
  /*...*/
})
export class CustomMenuItem {
  text: string;
}

@Component({
  selector: 'custom-menu',
  /*...*/
})
export class CustomMenu implements AfterContentInit {
  @ContentChildren(CustomMenuItem) items: QueryList<CustomMenuItem>;

  ngAfterContentInit() {
    this.items.forEach((item) => {
      console.log(item.text);
    });
  }
}

@Component({
  selector: 'user-profile',
  template: `
    <custom-menu>
      <custom-menu-item>Cheese</custom-menu-item>
      <custom-menu-item>Tomato</custom-menu-item>
    </custom-menu>
  `,
})
export class UserProfile {}
```

ينشئ `@ContentChildren` كائن `QueryList` يحتوي على نتائج الاستعلام. يمكنك الاشتراك في التغييرات التي تطرأ على نتائج الاستعلام بمرور الوقت عبر الخاصية `changes`.

### خيارات الاستعلامات المعتمدة على المزخرِفات {#decorator-based-query-options}

تقبل جميع مزخرِفات الاستعلام كائن خيارات بوصفه المعامل الثاني. تعمل هذه الخيارات بالطريقة نفسها التي تعمل بها في الاستعلامات المعتمدة على الإشارات، باستثناء ما هو موضح أدناه.

### الاستعلامات الثابتة (static) {#static-queries}

يقبل المزخرِفان `@ViewChild` و `@ContentChild` الخيار `static`.

```angular-ts
@Component({
  selector: 'custom-card',
  template: '<custom-card-header>Visit sunny California!</custom-card-header>',
})
export class CustomCard implements OnInit {
  @ViewChild(CustomCardHeader, {static: true}) header: CustomCardHeader;

  ngOnInit() {
    console.log(this.header.text);
  }
}
```

بتعيين `static: true`، تضمن لـ Angular أن هدف هذا الاستعلام موجود _دائمًا_ ولا يُعرض بشكل شرطي. وهذا يجعل النتيجة متاحة في وقت أبكر، في دالة دورة الحياة `ngOnInit`.

لا تُحدَّث نتائج الاستعلامات الثابتة بعد التهيئة.

الخيار `static` غير متاح لاستعلامات `@ViewChildren` و `@ContentChildren`.

### استخدام QueryList {#using-querylist}

يوفّر كل من `@ViewChildren` و `@ContentChildren` كائن `QueryList` يحتوي على قائمة بالنتائج.

يقدّم `QueryList` عددًا من واجهات البرمجة الملائمة للعمل مع النتائج بطريقة تشبه المصفوفات، مثل `map` و `reduce` و `forEach`. ويمكنك الحصول على مصفوفة بالنتائج الحالية باستدعاء `toArray`.

يمكنك الاشتراك في الخاصية `changes` لتنفيذ إجراء ما كلما تغيرت النتائج.

## أخطاء شائعة في استخدام الاستعلامات {#common-query-pitfalls}

عند استخدام الاستعلامات، يمكن للأخطاء الشائعة أن تجعل شيفرتك أصعب في الفهم والصيانة.

حافظ دائمًا على مصدر واحد موثوق (single source of truth) للحالة المشتركة بين عدة مكوّنات. فهذا يجنّبك السيناريوهات التي تفقد فيها الحالة المكررة في مكوّنات مختلفة تزامنها.

تجنّب كتابة الحالة مباشرة في المكوّنات الأبناء. يمكن أن يؤدي هذا النمط إلى شيفرة هشة يصعب فهمها وتكون عرضة لأخطاء [ExpressionChangedAfterItHasBeenChecked](errors/NG0100).

لا تكتب الحالة مباشرة أبدًا في المكوّنات الآباء أو الأسلاف. يمكن أن يؤدي هذا النمط إلى شيفرة هشة يصعب فهمها وتكون عرضة لأخطاء [ExpressionChangedAfterItHasBeenChecked](errors/NG0100).
