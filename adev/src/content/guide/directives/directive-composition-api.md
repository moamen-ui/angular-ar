# الـ directive composition API

تقدم الـ directives في Angular طريقة رائعة لتغليف السلوكيات القابلة لإعادة الاستخدام. يمكن للـ directives أن تطبق سمات (attribute) وأصناف CSS (CSS class) ومستمعي أحداث (event listener) على عنصر (element).

تتيح لك الـ _directive composition API_ تطبيق الـ directives على الـ host element للـ component من _داخل_ صنف TypeScript الخاص بالـ component.

## إضافة directives إلى component {#adding-directives-to-a-component}

تطبّق الـ directives على component بإضافة خاصية `hostDirectives` إلى الـ decorator الخاص بالـ component. تسمى هذه الـ directives _host directives_.

في هذا المثال، يُطبَّق الـ directive `MenuBehavior` على الـ host element لـ `AdminMenu`. يعمل هذا بطريقة مشابهة لتطبيق `MenuBehavior` على العنصر `<admin-menu>` في الـ template.

```ts
@Component({
  selector: 'admin-menu',
  templateUrl: './admin-menu.html',
  hostDirectives: [MenuBehavior],
})
export class AdminMenu {}
```

عندما يعرض إطار العمل (framework) component، يُنشئ Angular أيضًا نسخة من كل host directive. وتُطبَّق الـ host bindings الخاصة بالـ directives على الـ host element للـ component. بشكل افتراضي، لا تُكشف الـ inputs والـ outputs الخاصة بالـ host directives ضمن الـ API العام للـ component. راجع [تضمين الـ inputs والـ outputs](#including-inputs-and-outputs) أدناه للمزيد من المعلومات.

تخضع الـ host directives للقيود التالية:

- **يطبّق Angular الـ host directives بشكل ثابت (static) وقت التصريف (compile time).** لا يمكنك إضافة
  directives ديناميكيًا وقت التشغيل (runtime).
- **لا يجوز للـ directives المستخدمة في `hostDirectives` أن تحدد `standalone: false`.**
- **يتجاهل Angular خاصية `selector` للـ directives المطبقة في خاصية `hostDirectives`.**

## تضمين الـ inputs والـ outputs {#including-inputs-and-outputs}

عندما تطبّق `hostDirectives` على الـ component، لا تُضمَّن الـ inputs والـ outputs الخاصة بالـ host directives في الـ API الخاص بالـ component بشكل افتراضي. يمكنك تضمين الـ inputs والـ outputs صراحةً في الـ API الخاص بالـ component بتوسيع العنصر المقابل في `hostDirectives`:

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

بتحديد الـ inputs والـ outputs صراحةً، يمكن لمستخدمي الـ component الذي يحمل `hostDirectives` ربطها في الـ template:

```angular-html
<admin-menu menuId="top-menu" (menuClosed)="logMenuClosed()"></admin-menu>
```

علاوة على ذلك، يمكنك إعطاء أسماء مستعارة (alias) للـ inputs والـ outputs الخاصة بـ host directive لتخصيص الـ API الخاص بالـ component:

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

## إضافة directives إلى directive آخر {#adding-directives-to-another-directive}

يمكنك أيضًا إضافة `hostDirectives` إلى directives أخرى، إضافة إلى الـ components. يتيح ذلك التجميع المتعدي لعدة سلوكيات.

يعرّف المثال التالي اثنين من الـ directives، `Menu` و`Tooltip`، ثم يركّب سلوكهما في `MenuWithTooltip`. وأخيرًا، يطبّق `MenuWithTooltip` على `SpecializedMenuWithTooltip`.

عند استخدام `SpecializedMenuWithTooltip` في الـ template، فإنه يُنشئ نسخًا من كل من `Menu` و`Tooltip` و`MenuWithTooltip`. وتُطبَّق الـ host bindings الخاصة بكل من هذه الـ directives على الـ host element لـ `SpecializedMenuWithTooltip`.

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

## دلالات الـ host directives {#host-directive-semantics}

### ترتيب تنفيذ الـ directives {#directive-execution-order}

تمر الـ host directives بدورة الحياة (lifecycle) نفسها التي تمر بها الـ components والـ directives المستخدمة مباشرة في الـ template. لكن الـ host directives تنفّذ دائمًا الـ constructor والـ lifecycle hooks والـ bindings الخاصة بها _قبل_ الـ component أو الـ directive الذي طُبِّقت عليه.

يبيّن المثال التالي استخدامًا بسيطًا لـ host directive:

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
3. يستقبل `MenuBehavior` الـ inputs (`ngOnInit`)
4. يستقبل `AdminMenu` الـ inputs (`ngOnInit`)
5. يطبّق `MenuBehavior` الـ host bindings
6. يطبّق `AdminMenu` الـ host bindings

يعني ترتيب العمليات هذا أن الـ components التي لديها `hostDirectives` يمكنها تجاوز أي host binding يحدده host directive.

يمتد ترتيب العمليات هذا إلى سلاسل الـ host directives المتداخلة (nested)، كما يبيّن المثال التالي.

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
4. يستقبل `Tooltip` الـ inputs (`ngOnInit`)
5. يستقبل `CustomTooltip` الـ inputs (`ngOnInit`)
6. يستقبل `EvenMoreCustomTooltip` الـ inputs (`ngOnInit`)
7. يطبّق `Tooltip` الـ host bindings
8. يطبّق `CustomTooltip` الـ host bindings
9. يطبّق `EvenMoreCustomTooltip` الـ host bindings

### الـ dependency injection {#dependency-injection}

يمكن للـ component أو الـ directive الذي يحدد `hostDirectives` أن يحقن نسخ تلك الـ host directives، والعكس صحيح.

عند تطبيق host directives على component، يمكن لكل من الـ component والـ host directives تعريف providers.

إذا كان كلٌّ من الـ component أو الـ directive الذي لديه `hostDirectives` وتلك الـ host directives يوفّر injection token نفسه، فإن الـ providers التي يعرّفها الصنف (class) الذي لديه `hostDirectives` تكون لها الأولوية على الـ providers التي تعرّفها الـ host directives.

### إزالة تكرار الـ host directives {#host-directive-de-duplication}

عندما يظهر الـ directive نفسه أكثر من مرة في شجرة (tree) الـ host directives المحلولة، تُزال النسخ المكررة تلقائيًا بدلًا من رمي خطأ. تُستخدم قاعدتان حتميتان لتقرير أي مطابقة تبقى.

#### مطابقة الـ template لها الأولوية {#template-match-takes-precedence}

إذا طابق directive عنصرًا (element) مرة عبر **الـ template selector** وظهر أيضًا بوصفه **host directive**، فإن Angular يُبقي مطابقة الـ template فقط ويتخلص من جميع مطابقات الـ host directive.

النموذج الذهني هو أن مطابقة الـ host directive تمثل `Partial<YourDirective>`، أي تطبيقًا جزئيًا تُكشف فيه فقط الـ inputs والـ outputs المدرجة صراحةً في `hostDirectives`، بينما تمثل مطابقة الـ template الـ directive الكامل بالـ API العام الكامل الخاص به.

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

#### تُدمج مطابقات الـ host directive المتعددة {#multiple-host-directive-matches-are-merged}

إذا ظهر الـ directive نفسه **أكثر من مرة بوصفه host directive**، على سبيل المثال عندما يصرّح اثنان من الـ directives كلاهما عن dependency مشتركة في `hostDirectives` الخاصة بهما، يدمج Angular جميع النسخ في نسخة directive واحدة. وتُجمع تعيينات الـ inputs والـ outputs من جميع النسخ.

يحل هذا [مشكلة الماسة](https://en.wikipedia.org/wiki/Multiple_inheritance#The_diamond_problem) (diamond problem) التقليدية في تركيب الـ host directives:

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

HELPFUL: لأن Angular ينتج نسخة واحدة فقط من الـ directive المشترك، فإن كلًا من `PopoverTrigger` و`DropdownTrigger` يستقبل نسخة `TriggerRef` نفسها عند حقنها.

#### الأسماء المستعارة المتعارضة {#conflicting-aliases}

عندما يدمج Angular مطابقات الـ host directive المكررة، فإنه يدمج أيضًا تعيينات الـ inputs والـ outputs الخاصة بها.

إذا كشفت نسختان من الـ host directive نفسه **الـ input أو الـ output نفسه تحت أسماء بديلة مختلفة**، يرمي Angular خطأ وقت التصريف (compile time) ([NG8024](errors/NG8024)).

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

لحل ذلك، تأكد من أن المسارين يكشفان الـ input أو الـ output المشترك تحت الاسم المستعار نفسه، أو لا يكشفانه إطلاقًا.

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/directives/structural-directives" title="الـ structural directives"/>
  <docs-pill href="guide/components/host-elements" title="الـ host elements الخاصة بالـ components"/>
</docs-pill-row>
