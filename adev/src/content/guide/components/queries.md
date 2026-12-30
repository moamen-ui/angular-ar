# الرجوع إلى الـ components الأبناء باستخدام الـ queries

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل الأساسيات](essentials). اقرأه أولًا إذا كنت جديدًا على Angular.

يمكن للـ component أن يعرّف **queries** تعثر على العناصر (element) الأبناء (child) وتقرأ قيمًا من الـ injectors الخاصة بها.

يستخدم المطورون الـ queries في الغالب للحصول على مراجع إلى الـ components الأبناء، والـ directives، وعناصر DOM، وغير ذلك.

تُرجع جميع دوال (function) الـ query الـ signals التي تعكس أحدث النتائج. يمكنك قراءة
النتيجة باستدعاء دالة الـ signal، بما في ذلك داخل [السياقات التفاعلية (reactive context)](guide/signals#reactive-contexts) مثل `computed` و `effect`.

هناك فئتان من الـ queries: **الـ view queries** و**الـ content queries.**

## الـ view queries {#view-queries}

تجلب الـ view queries النتائج من العناصر (element) الموجودة في _view_ الـ component، أي العناصر المعرَّفة في الـ template الخاص بالـ component نفسه. يمكنك الاستعلام عن نتيجة واحدة باستخدام الدالة `viewChild`.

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

في هذا المثال، يستعلم الـ component `CustomCard` عن الابن (child) `CustomCardHeader` ويستخدم النتيجة في `computed`.

إذا لم يعثر الـ query على نتيجة، فإن قيمته تكون `undefined`. قد يحدث هذا إذا كان العنصر المستهدف مخفيًا بواسطة `@if`. ويُبقي Angular نتيجة `viewChild` محدَّثة مع تغير حالة (state) تطبيقك.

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

تنشئ `viewChildren` signal يحتوي على `Array` بنتائج الـ query.

**لا تخترق الـ queries حدود الـ components أبدًا.** فالـ view queries لا يمكنها جلب النتائج إلا من الـ template الخاص بالـ component.

## الـ content queries {#content-queries}

تجلب الـ content queries النتائج من العناصر (element) الموجودة في _محتوى_ الـ component، أي العناصر المتداخلة (nested) داخل الـ component في الـ template الذي يُستخدم فيه. يمكنك الاستعلام عن نتيجة واحدة باستخدام الدالة `contentChild`.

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

إذا لم يعثر الـ query على نتيجة، فإن قيمته تكون `undefined`. قد يحدث هذا إذا كان العنصر المستهدف غائبًا أو مخفيًا بواسطة `@if`. ويُبقي Angular نتيجة `contentChild` محدَّثة مع تغير حالة (state) تطبيقك.

افتراضيًا، تنزل الـ queries من نوع `contentChild` إلى العناصر المنحدرة، بينما لا تعثر الـ queries من نوع `contentChildren` إلا على الأبناء (child) _المباشرين_. راجع [العناصر المنحدرة من المحتوى](#content-descendants).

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

تنشئ `contentChildren` signal يحتوي على `Array` بنتائج الـ query.

**لا تخترق الـ queries حدود الـ components أبدًا.** فالـ content queries لا يمكنها جلب النتائج إلا من الـ template نفسه الذي يوجد فيه الـ component.

## الـ queries الإلزامية {#required-queries}

إذا لم يعثر الـ query الخاص بالابن (child)، وهو `viewChild` أو `contentChild`، على نتيجة، فإن قيمته تكون `undefined`. قد يحدث هذا إذا كان العنصر (element) المستهدف مخفيًا بواسطة عبارة (statement) من الـ control flow مثل `@if` أو `@for`. ولهذا السبب، تُرجع الـ queries الخاصة بالأبناء signal يتضمن نوع (type) قيمته `undefined`.

في بعض الحالات، خاصة مع `viewChild`، تعلم يقينًا أن ابنًا معينًا متاح دائمًا. وفي حالات أخرى، قد ترغب في أن تفرض بصرامة وجود ابن معين. في هذه الحالات، يمكنك استخدام _query إلزامي_.

```ts
@Component(/* ... */)
export class CustomCard {
  header = viewChild.required(CustomCardHeader);
  body = contentChild.required(CustomCardBody);
}
```

إذا لم يعثر query إلزامي على نتيجة مطابقة، فإن Angular يُبلغ عن خطأ. ولأن هذا يضمن توفر نتيجة، فإن الـ queries الإلزامية لا تضمّن `undefined` تلقائيًا في نوع قيمة الـ signal.

## محدِّدات موقع الـ query {#query-locators}

المعامل (parameter) الأول لكل decorator خاص بالـ query هو **محدِّد الموقع (locator)** الخاص به.

في أغلب الأحيان، سترغب في استخدام component أو directive محدِّدًا للموقع.

ويمكنك بدلًا من ذلك تحديد محدِّد موقع نصي يقابل
[الـ template reference variable](guide/templates/variables#template-reference-variables).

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

إذا عرّف أكثر من عنصر (element) الـ template reference variable نفسه، فإن الـ query يجلب أول عنصر مطابق.

لا يدعم Angular الـ CSS selectors بوصفها محدِّدات موقع للـ query.

### الـ queries وشجرة الـ injectors {#queries-and-the-injector-tree}

TIP: راجع [الـ Dependency Injection](guide/di) للحصول على خلفية عن الـ providers وشجرة الحقن في Angular.

للحالات الأكثر تقدمًا، يمكنك استخدام أي `ProviderToken` محدِّدًا للموقع. يتيح لك هذا تحديد مواقع العناصر (element) بناءً على الـ providers الخاصة بالـ components والـ directives.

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

## خيارات الـ query {#query-options}

تقبل جميع دوال (function) الـ query كائن (object) خيارات بوصفه المعامل (parameter) الثاني. تتحكم هذه الخيارات في كيفية عثور الـ query على نتائجه.

### قراءة قيم محددة من الـ injector الخاص بالعنصر {#reading-specific-values-from-an-elements-injector}

افتراضيًا، يشير محدِّد موقع (locator) الـ query إلى كلٍّ من العنصر (element) الذي تبحث عنه والقيمة المسترجَعة. ويمكنك بدلًا من ذلك تحديد الخيار `read` لاسترجاع قيمة مختلفة من العنصر الذي طابقه محدِّد الموقع.

```ts
@Component(/* ... */)
export class CustomExpando {
  toggle = contentChild(ExpandoContent, {read: TemplateRef});
}
```

يحدد المثال أعلاه موقع عنصر يحمل الـ directive `ExpandoContent` ويسترجع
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

يسترجع المثال أعلاه الـ node injector الخاص بالعنصر `third-party-table`، أي
الـ injector كما يُرى من موضع ذلك العنصر في الشجرة (tree). وتمريره إلى `NgTemplateOutlet` عبر
`ngTemplateOutletInjector` يتيح للـ directives في الـ template المُسقَط حقن القيم التي
يوفّرها الـ component الخارجي (من طرف ثالث).

### العناصر المنحدرة من المحتوى {#content-descendants}

افتراضيًا، لا تعثر الـ queries من نوع `contentChildren` إلا على الأبناء (child) _المباشرين_ للـ component ولا تنزل إلى العناصر (element) المنحدرة.
أما الـ queries من نوع `contentChild` فتنزل إلى العناصر المنحدرة افتراضيًا.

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

في المثال أعلاه، لا يستطيع `CustomExpando` العثور على `<custom-toggle>` باستخدام `contentChildren` لأنه ليس ابنًا مباشرًا لـ `<custom-expando>`. بتعيين `descendants: true`، تهيّئ الـ query ليمر على جميع العناصر المنحدرة في الـ template نفسه. لكن الـ queries _لا_ تخترق الـ components أبدًا للمرور على العناصر في templates أخرى.

لا تملك الـ view queries هذا الخيار لأنها تنزل إلى العناصر المنحدرة _دائمًا_.

## الـ queries المعتمدة على الـ decorators {#decorator-based-queries}

TIP: مع أن فريق Angular يوصي باستخدام دالة (function) الـ query المعتمدة على الـ signals في المشاريع الجديدة، فإن
الـ APIs الأصلية للـ queries المعتمدة على الـ decorators تظل مدعومة بالكامل.

يمكنك بدلًا من ذلك التصريح عن الـ queries بإضافة الـ decorator المقابل إلى خاصية (property). تتصرف الـ queries المعتمدة على الـ decorators مثل الـ queries المعتمدة على الـ signals، باستثناء ما هو موضح أدناه.

### الـ view queries {#decorator-view-queries}

يمكنك الاستعلام عن نتيجة واحدة باستخدام الـ decorator `@ViewChild`.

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

في هذا المثال، يستعلم الـ component `CustomCard` عن الابن (child) `CustomCardHeader` ويصل إلى النتيجة في `ngAfterViewInit`.

يُبقي Angular نتيجة `@ViewChild` محدَّثة مع تغير حالة (state) تطبيقك.

**تصبح نتائج الـ view queries متاحة في دالة دورة الحياة (lifecycle) `ngAfterViewInit`**. قبل هذه النقطة، تكون القيمة `undefined`. راجع قسم [دورة الحياة](guide/components/lifecycle) للتفاصيل حول دورة حياة الـ component.

يمكنك أيضًا الاستعلام عن نتائج متعددة باستخدام الـ decorator `@ViewChildren`.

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

ينشئ `@ViewChildren` كائن `QueryList` يحتوي على نتائج الـ query. يمكنك عمل subscribe في التغييرات التي تطرأ على نتائج الـ query بمرور الوقت عبر الخاصية `changes`.

### الـ content queries {#decorator-content-queries}

يمكنك الاستعلام عن نتيجة واحدة باستخدام الـ decorator `@ContentChild`.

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

في هذا المثال، يستعلم الـ component `CustomExpando` عن الابن (child) `CustomToggle` ويصل إلى النتيجة في `ngAfterContentInit`.

يُبقي Angular نتيجة `@ContentChild` محدَّثة مع تغير حالة (state) تطبيقك.

**تصبح نتائج الـ content queries متاحة في دالة دورة الحياة (lifecycle) `ngAfterContentInit`**. قبل هذه النقطة، تكون القيمة `undefined`. راجع قسم [دورة الحياة](guide/components/lifecycle) للتفاصيل حول دورة حياة الـ component.

يمكنك أيضًا الاستعلام عن نتائج متعددة باستخدام الـ decorator `@ContentChildren`.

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

ينشئ `@ContentChildren` كائن `QueryList` يحتوي على نتائج الـ query. يمكنك عمل subscribe في التغييرات التي تطرأ على نتائج الـ query بمرور الوقت عبر الخاصية `changes`.

### خيارات الـ queries المعتمدة على الـ decorators {#decorator-based-query-options}

تقبل جميع الـ decorators الخاصة بالـ query كائن (object) خيارات بوصفه المعامل (parameter) الثاني. تعمل هذه الخيارات بالطريقة نفسها التي تعمل بها في الـ queries المعتمدة على الـ signals، باستثناء ما هو موضح أدناه.

### الـ queries الثابتة {#static-queries}

تقبل الـ decorators `@ViewChild` و `@ContentChild` الخيار `static`.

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

بتعيين `static: true`، تضمن لـ Angular أن هدف هذا الـ query موجود _دائمًا_ ولا يُعرض بشكل شرطي. وهذا يجعل النتيجة متاحة في وقت أبكر، في دالة دورة الحياة (lifecycle) `ngOnInit`.

لا تُحدَّث نتائج الـ queries الثابتة (static) بعد التهيئة.

الخيار `static` غير متاح للـ queries من نوع `@ViewChildren` و `@ContentChildren`.

### استخدام QueryList {#using-querylist}

يوفّر كل من `@ViewChildren` و `@ContentChildren` كائن `QueryList` يحتوي على قائمة بالنتائج.

يقدّم `QueryList` عددًا من الـ APIs الملائمة للعمل مع النتائج بطريقة تشبه المصفوفات (array)، مثل `map` و `reduce` و `forEach`. ويمكنك الحصول على مصفوفة بالنتائج الحالية باستدعاء `toArray`.

يمكنك عمل subscribe في الخاصية `changes` لتنفيذ إجراء ما كلما تغيرت النتائج.

## أخطاء شائعة في استخدام الـ queries {#common-query-pitfalls}

عند استخدام الـ queries، يمكن للأخطاء الشائعة أن تجعل شيفرتك أصعب في الفهم والصيانة.

حافظ دائمًا على مصدر واحد موثوق (single source of truth) للحالة (state) المشتركة بين عدة components. فهذا يجنّبك السيناريوهات التي تفقد فيها الحالة المكررة في components مختلفة تزامنها.

تجنّب كتابة الحالة مباشرة في الـ components الأبناء (child). يمكن أن يؤدي هذا النمط إلى شيفرة هشة يصعب فهمها وتكون عرضة لأخطاء [ExpressionChangedAfterItHasBeenChecked](errors/NG0100).

لا تكتب الحالة مباشرة أبدًا في الـ components الآباء (parent) أو الأسلاف. يمكن أن يؤدي هذا النمط إلى شيفرة هشة يصعب فهمها وتكون عرضة لأخطاء [ExpressionChangedAfterItHasBeenChecked](errors/NG0100).
