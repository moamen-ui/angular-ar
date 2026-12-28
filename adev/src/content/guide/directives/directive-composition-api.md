# واجهة تركيب الموجّهات البرمجية

تقدم موجّهات (directives) Angular طريقة رائعة لتغليف السلوكيات القابلة لإعادة الاستخدام. يمكن للموجّهات أن تطبق سمات وأصناف CSS ومستمعي أحداث على عنصر.

تتيح لك _واجهة تركيب الموجّهات البرمجية_ (directive composition API) تطبيق الموجّهات على العنصر المضيف (host element) للمكوّن من _داخل_ صنف TypeScript الخاص بالمكوّن.

## إضافة موجّهات إلى مكوّن {#adding-directives-to-a-component}

تطبّق الموجّهات على مكوّن (component) بإضافة خاصية `hostDirectives` إلى مزخرِف (decorator) المكوّن. تسمى هذه الموجّهات _موجّهات مضيفة_ (host directives).

في هذا المثال، يُطبَّق الموجّه `MenuBehavior` على العنصر المضيف لـ `AdminMenu`. يعمل هذا بطريقة مشابهة لتطبيق `MenuBehavior` على العنصر `<admin-menu>` في قالب (template).

```ts
@Component({
  selector: 'admin-menu',
  templateUrl: './admin-menu.html',
  hostDirectives: [MenuBehavior],
})
export class AdminMenu {}
```

عندما يعرض إطار العمل مكوّنًا، يُنشئ Angular أيضًا نسخة (instance) من كل موجّه مضيف. ويُطبَّق ربط العنصر المضيف الخاص بالموجّهات على العنصر المضيف للمكوّن. بشكل افتراضي، لا تُكشف مُدخلات (inputs) الموجّهات المضيفة ومُخرجاتها (outputs) ضمن الواجهة البرمجية العامة للمكوّن. راجع [تضمين المُدخلات والمُخرجات](#including-inputs-and-outputs) أدناه للمزيد من المعلومات.

تخضع الموجّهات المضيفة للقيود التالية:

- **يطبّق Angular الموجّهات المضيفة بشكل ساكن وقت التصريف (compile).** لا يمكنك إضافة
  موجّهات ديناميكيًا وقت التشغيل.
- **لا يجوز للموجّهات المستخدمة في `hostDirectives` أن تحدد `standalone: false`.**
- **يتجاهل Angular خاصية `selector` للموجّهات المطبقة في خاصية `hostDirectives`.**

## تضمين المُدخلات والمُخرجات {#including-inputs-and-outputs}

عندما تطبّق `hostDirectives` على مكوّنك، لا تُضمَّن مُدخلات الموجّهات المضيفة ومُخرجاتها في الواجهة البرمجية لمكوّنك بشكل افتراضي. يمكنك تضمين المُدخلات والمُخرجات صراحةً في الواجهة البرمجية لمكوّنك بتوسيع العنصر المقابل في `hostDirectives`:

```ts
@Component({
  selector: 'admin-menu',
  templateUrl: './admin-menu.html',
  hostDirectives: [
    {
      directive: MenuBehavior,
      inputs: ['menuId'],
      outputs: ['menuClosed'],
    },
  ],
})
export class AdminMenu {}
```

بتحديد المُدخلات والمُخرجات صراحةً، يمكن لمستخدمي المكوّن الذي يحمل `hostDirectives` ربطها في قالب:

```angular-html
<admin-menu menuId="top-menu" (menuClosed)="logMenuClosed()"></admin-menu>
```

علاوة على ذلك، يمكنك إعطاء أسماء مستعارة (alias) لمُدخلات موجّه مضيف ومُخرجاته لتخصيص الواجهة البرمجية لمكوّنك:

```ts
@Component({
  selector: 'admin-menu',
  templateUrl: './admin-menu.html',
  hostDirectives: [
    {
      directive: MenuBehavior,
      inputs: ['menuId: id'],
      outputs: ['menuClosed: closed'],
    },
  ],
})
export class AdminMenu {}
```

```angular-html
<admin-menu id="top-menu" (closed)="logMenuClosed()"></admin-menu>
```

## إضافة موجّهات إلى موجّه آخر {#adding-directives-to-another-directive}

يمكنك أيضًا إضافة `hostDirectives` إلى موجّهات أخرى، إضافة إلى المكوّنات. يتيح ذلك التجميع المتعدي لعدة سلوكيات.

يعرّف المثال التالي موجّهين، `Menu` و`Tooltip`، ثم يركّب سلوكهما في `MenuWithTooltip`. وأخيرًا، يطبّق `MenuWithTooltip` على `SpecializedMenuWithTooltip`.

عند استخدام `SpecializedMenuWithTooltip` في قالب، فإنه يُنشئ نسخًا من كل من `Menu` و`Tooltip` و`MenuWithTooltip`. ويُطبَّق ربط العنصر المضيف لكل من هذه الموجّهات على العنصر المضيف لـ `SpecializedMenuWithTooltip`.

```ts
@Directive({/* ... */})
export class Menu {}

@Directive({/* ... */})
export class Tooltip {}

// MenuWithTooltip can compose behaviors from multiple other directives
@Directive({
  hostDirectives: [Tooltip, Menu],
})
export class MenuWithTooltip {}

// CustomWidget can apply the already-composed behaviors from MenuWithTooltip
@Directive({
  hostDirectives: [MenuWithTooltip],
})
export class SpecializedMenuWithTooltip {}
```

## دلالات الموجّهات المضيفة {#host-directive-semantics}

### ترتيب تنفيذ الموجّهات {#directive-execution-order}

تمر الموجّهات المضيفة بدورة الحياة نفسها التي تمر بها المكوّنات والموجّهات المستخدمة مباشرة في قالب. لكن الموجّهات المضيفة تنفّذ دائمًا دالة البناء (constructor) وخطّافات دورة الحياة والربط الخاصة بها _قبل_ المكوّن أو الموجّه الذي طُبِّقت عليه.

يبيّن المثال التالي استخدامًا بسيطًا لموجّه مضيف:

```ts
@Component({
  selector: 'admin-menu',
  templateUrl: './admin-menu.html',
  hostDirectives: [MenuBehavior],
})
export class AdminMenu {}
```

ترتيب التنفيذ هنا هو:

1. إنشاء نسخة من `MenuBehavior`
2. إنشاء نسخة من `AdminMenu`
3. يستقبل `MenuBehavior` المُدخلات (`ngOnInit`)
4. يستقبل `AdminMenu` المُدخلات (`ngOnInit`)
5. يطبّق `MenuBehavior` ربط العنصر المضيف
6. يطبّق `AdminMenu` ربط العنصر المضيف

يعني ترتيب العمليات هذا أن المكوّنات التي لديها `hostDirectives` يمكنها تجاوز أي ربط للعنصر المضيف يحدده موجّه مضيف.

يمتد ترتيب العمليات هذا إلى سلاسل الموجّهات المضيفة المتداخلة، كما يبيّن المثال التالي.

```ts
@Directive({...})
export class Tooltip { }

@Directive({
  hostDirectives: [Tooltip],
})
export class CustomTooltip { }

@Directive({
  hostDirectives: [CustomTooltip],
})
export class EvenMoreCustomTooltip { }
```

في المثال أعلاه، ترتيب التنفيذ هو:

1. إنشاء نسخة من `Tooltip`
2. إنشاء نسخة من `CustomTooltip`
3. إنشاء نسخة من `EvenMoreCustomTooltip`
4. يستقبل `Tooltip` المُدخلات (`ngOnInit`)
5. يستقبل `CustomTooltip` المُدخلات (`ngOnInit`)
6. يستقبل `EvenMoreCustomTooltip` المُدخلات (`ngOnInit`)
7. يطبّق `Tooltip` ربط العنصر المضيف
8. يطبّق `CustomTooltip` ربط العنصر المضيف
9. يطبّق `EvenMoreCustomTooltip` ربط العنصر المضيف

### حقن التبعيات {#dependency-injection}

يمكن لمكوّن أو موجّه يحدد `hostDirectives` أن يحقن نسخ تلك الموجّهات المضيفة، والعكس صحيح.

عند تطبيق موجّهات مضيفة على مكوّن، يمكن لكل من المكوّن والموجّهات المضيفة تعريف مزوّدات (providers).

إذا كان كلٌّ من المكوّن أو الموجّه الذي لديه `hostDirectives` وتلك الموجّهات المضيفة يوفّر رمز الحقن (injection token) نفسه، فإن المزوّدات التي يعرّفها الصنف الذي لديه `hostDirectives` تكون لها الأولوية على المزوّدات التي تعرّفها الموجّهات المضيفة.

### إزالة تكرار الموجّهات المضيفة {#host-directive-de-duplication}

عندما يظهر الموجّه نفسه أكثر من مرة في شجرة الموجّهات المضيفة المحلولة، تُزال النسخ المكررة تلقائيًا بدلًا من رمي خطأ. تُستخدم قاعدتان حتميتان لتقرير أي مطابقة تبقى.

#### مطابقة القالب لها الأولوية {#template-match-takes-precedence}

إذا طابق موجّه عنصرًا مرة عبر **محدِّد قالب** (template selector) وظهر أيضًا بوصفه **موجّهًا مضيفًا**، فإن Angular يُبقي مطابقة القالب فقط ويتخلص من جميع مطابقات الموجّه المضيف.

النموذج الذهني هو أن مطابقة الموجّه المضيف تمثل `Partial<YourDirective>`، أي تطبيقًا جزئيًا تُكشف فيه فقط المُدخلات والمُخرجات المدرجة صراحةً في `hostDirectives`، بينما تمثل مطابقة القالب الموجّه الكامل بواجهته البرمجية العامة الكاملة.

```ts
@Directive({selector: '[hoverable]'})
export class Hoverable {}

@Component({
  selector: 'app-button',
  hostDirectives: [Hoverable],
})
export class Button {}
```

```angular-html
<!-- Hoverable is matched by selector AND as a host directive of Button. -->
<!-- Angular keeps only the selector match, which has the full public API. -->
<app-button hoverable></app-button>
```

#### تُدمج مطابقات الموجّه المضيف المتعددة {#multiple-host-directive-matches-are-merged}

إذا ظهر الموجّه نفسه **أكثر من مرة بوصفه موجّهًا مضيفًا**، على سبيل المثال عندما يصرّح موجّهان كلاهما بتبعية مشتركة في `hostDirectives` الخاصة بهما، يدمج Angular جميع النسخ في نسخة موجّه واحدة. وتُجمع تعيينات المُدخلات والمُخرجات من جميع النسخ.

يحل هذا [مشكلة الماسة](https://en.wikipedia.org/wiki/Multiple_inheritance#The_diamond_problem) (diamond problem) التقليدية في تركيب الموجّهات المضيفة:

```ts
// A shared behavior that both triggers need
@Directive({
  host: {
    '[attr.data-trigger-id]': 'triggerId()',
  },
})
export class TriggerRef {
  readonly triggerId = input(`trigger-${crypto.randomUUID()}`);
}

// Two separate triggers, each declaring TriggerRef as a host directive
@Directive({
  selector: '[popoverTrigger]',
  hostDirectives: [TriggerRef],
})
export class PopoverTrigger {
  readonly triggerRef = inject(TriggerRef);
}

@Directive({
  selector: '[dropdownTrigger]',
  hostDirectives: [TriggerRef],
})
export class DropdownTrigger {
  readonly triggerRef = inject(TriggerRef);
}
```

```angular-html
<!-- Angular keeps one TriggerRef instance, shared by both triggers. -->
<button popoverTrigger dropdownTrigger>Actions</button>
```

HELPFUL: لأن Angular ينتج نسخة واحدة فقط من الموجّه المشترك، فإن كلًا من `PopoverTrigger` و`DropdownTrigger` يستقبل نسخة `TriggerRef` نفسها عند حقنها.

#### الأسماء المستعارة المتعارضة {#conflicting-aliases}

عندما يدمج Angular مطابقات الموجّه المضيف المكررة، فإنه يدمج أيضًا تعيينات المُدخلات والمُخرجات الخاصة بها.

إذا كشفت نسختان من الموجّه المضيف نفسه **المُدخل أو المُخرج نفسه تحت أسماء بديلة مختلفة**، يرمي Angular خطأ وقت التصريف ([NG8024](errors/NG8024)).

```ts
@Directive({
  selector: '[popoverTrigger]',
  hostDirectives: [{directive: TriggerRef, inputs: ['triggerId: popoverTriggerId']}],
})
export class PopoverTrigger {}

@Directive({
  selector: '[dropdownTrigger]',
  hostDirectives: [
    {directive: TriggerRef, inputs: ['triggerId: dropdownTriggerId']}, // different alias!
  ],
})
export class DropdownTrigger {}
```

```angular-html
<!-- Error: triggerId is exposed as both "popoverTriggerId" and "dropdownTriggerId". -->
<button popoverTrigger dropdownTrigger></button>
```

لحل ذلك، تأكد من أن المسارين يكشفان المُدخل أو المُخرج المشترك تحت الاسم المستعار نفسه، أو لا يكشفانه إطلاقًا.

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/directives/structural-directives" title="الموجّهات البنيوية"/>
  <docs-pill href="guide/components/host-elements" title="العناصر المضيفة للمكوّنات"/>
</docs-pill-row>
