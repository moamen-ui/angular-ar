# الحاقنات الهرمية

يتناول هذا الدليل بالتفصيل نظام حقن التبعيات (dependency injection) الهرمي في Angular، بما في ذلك قواعد تحليل التبعيات، والمعدِّلات، والأنماط المتقدمة.

NOTE: للتعرف على المفاهيم الأساسية لتسلسل الحاقنات (injector) الهرمي ونطاق المزوّدات (providers)، راجع [دليل تعريف مزوّدات التبعيات](guide/di/defining-dependency-providers#injector-hierarchy-in-angular).

## أنواع تسلسلات الحاقنات الهرمية {#types-of-injector-hierarchies}

يوجد في Angular تسلسلان هرميان للحاقنات:

| تسلسلات الحاقنات الهرمية          | التفاصيل                                                                                                                                                                  |
| :------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| تسلسل `EnvironmentInjector`      | اضبط `EnvironmentInjector` في هذا التسلسل باستخدام `@Service()` أو مصفوفة `providers` في `ApplicationConfig`.                                                             |
| تسلسل `ElementInjector`          | يُنشأ ضمنيًا عند كل عنصر DOM. يكون `ElementInjector` فارغًا افتراضيًا ما لم تضبطه في خاصية `providers` في `@Directive()` أو `@Component()`.                                |

<docs-callout title="التطبيقات المعتمدة على NgModule">
في التطبيقات المعتمدة على `NgModule`، يمكنك توفير التبعيات (dependency) عبر تسلسل `ModuleInjector` باستخدام التوصيف `@NgModule()` أو `@Injectable()`.
</docs-callout>

### `EnvironmentInjector`

يمكن ضبط `EnvironmentInjector` بإحدى طريقتين باستخدام:

- `@Service()`
- مصفوفة `providers` في `ApplicationConfig`

<docs-callout title="إزالة الشيفرة غير المستخدمة و@Service()">

استخدام المزخرِف (decorator) `@Service()` أفضل من استخدام مصفوفة `providers` في `ApplicationConfig`. فمع `@Service`، يمكن لأدوات التحسين إجراء إزالة الشيفرة غير المستخدمة (tree shaking)، التي تزيل الخدمات (service) التي لا يستخدمها تطبيقك. ويؤدي ذلك إلى حزم أصغر حجمًا.

وتفيد إزالة الشيفرة غير المستخدمة المكتبات (library) بوجه خاص، لأن التطبيق الذي يستخدم المكتبة قد لا يحتاج إلى حقنها.

</docs-callout>

يُضبط `EnvironmentInjector` من خلال `ApplicationConfig.providers`.

وفّر الخدمات باستخدام `@Service()` على النحو التالي:

```ts {highlight:[4]}
import {Service} from '@angular/core';

@Service() // <--provides this service in the root EnvironmentInjector
export class ItemService {
  name = 'telephone';
}
```

يحدِّد المزخرِف `@Service()` أو `@Injectable()` صنف (class) الخدمة.

### ModuleInjector

في التطبيقات المعتمدة على `NgModule`، يمكن ضبط ModuleInjector بإحدى طريقتين باستخدام:

- المزخرِف `@Service()`،
- خاصية `providedIn` في `@Injectable()` للإشارة إلى `root` أو `platform`
- مصفوفة `providers` في `@NgModule()`

يُضبط `ModuleInjector` من خلال `@NgModule.providers` وخاصية `NgModule.imports`. و`ModuleInjector` هو دمج مسطَّح لكل مصفوفات providers التي يمكن الوصول إليها باتباع `NgModule.imports` بشكل تعاودي.

تُنشأ تسلسلات `ModuleInjector` الفرعية عند التحميل الكسول (lazy loading) لوحدات `@NgModules` أخرى.

### حاقن المنصة {#platform-injector}

يوجد حاقنان آخران فوق `root`، هما `EnvironmentInjector` إضافي و`NullInjector()`.

لننظر كيف يبدأ Angular تشغيل التطبيق (bootstrap) بالشيفرة التالية في `main.ts`:

```ts
bootstrapApplication(App, appConfig);
```

تنشئ الدالة `bootstrapApplication()` حاقنًا فرعيًا لحاقن المنصة، ويُضبط هذا الحاقن من خلال نسخة (instance) `ApplicationConfig`.
وهذا هو `EnvironmentInjector` المسمى `root`.

تنشئ الدالة `bootstrapApplication()` أيضًا حاقن المنصة (أو تعيد استخدامه)، وهو يحتوي على تبعيات خاصة بالمنصة.
ويتيح ذلك لعدة تطبيقات مشاركة إعدادات المنصة.
فعلى سبيل المثال، لا يملك المتصفح سوى شريط عنوان واحد، مهما كان عدد التطبيقات التي تشغّلها.
ويمكنك ضبط مزوّدات إضافية خاصة بالمنصة على مستوى المنصة بتمرير `extraProviders` باستخدام الدالة `platformBrowser()`.

الحاقن الأب التالي في التسلسل هو `NullInjector()`، وهو قمة الشجرة.
إذا صعدت في الشجرة حتى صرت تبحث عن خدمة في `NullInjector()`، فستحصل على خطأ ما لم تكن قد استخدمت `@Optional()`، لأن كل الطلبات تنتهي آخر الأمر عند `NullInjector()` فيُرجع خطأ، أو يُرجع `null` في حالة `@Optional()`.
لمزيد من المعلومات عن `@Optional()`، راجع [قسم `@Optional()`](#optional) في هذا الدليل.

يمثل المخطط التالي العلاقة بين `ModuleInjector` المسمى `root` وحاقناته الآباء كما تصفها الفقرات السابقة.

```mermaid
stateDiagram-v2
    elementInjector: EnvironmentInjector<br>(configured by Angular)<br>has special things like PlatformLocation => providedIn 'platform'
    rootInjector: root EnvironmentInjector<br>(configured by AppConfig)<br>has things for your app => bootstrapApplication(..., AppConfig)
    nullInjector: NullInjector<br>always throws an error unless<br>you use @Optional()

    direction BT
    rootInjector --> elementInjector
    elementInjector --> nullInjector
```

مع أن الاسم `root` اسم بديل خاص، فإن تسلسلات `EnvironmentInjector` الأخرى لا تملك أسماء بديلة.
ولديك خيار إنشاء تسلسلات `EnvironmentInjector` كلما أُنشئ مكوّن (component) محمَّل ديناميكيًا، كما يحدث مع الموجِّه (Router) الذي ينشئ تسلسلات `EnvironmentInjector` فرعية.

تُمرَّر كل الطلبات صعودًا إلى الحاقن الجذر، سواء أضبطته بنسخة `ApplicationConfig` الممررة إلى الدالة `bootstrapApplication()`، أم سجّلت كل المزوّدات مع `root` في خدماتها.

<docs-callout title="@Injectable() مقابل ApplicationConfig">

إذا ضبطت مزوّدًا على مستوى التطبيق كله في `ApplicationConfig` الخاص بـ`bootstrapApplication`، فإنه يتجاوز (override) المزوّد المضبوط لـ`root` في البيانات الوصفية (metadata) لـ`@Injectable()`.
ويمكنك فعل ذلك لضبط مزوّد غير افتراضي لخدمة تتشاركها عدة تطبيقات.

إليك مثالًا على حالة يتضمن فيها إعداد الموجِّه [استراتيجية مواقع](guide/routing/common-router-tasks#locationstrategy-and-browser-url-styles) غير افتراضية بإدراج مزوّدها في قائمة `providers` الخاصة بـ`ApplicationConfig`.

```ts
providers: [{provide: LocationStrategy, useClass: HashLocationStrategy}];
```

في التطبيقات المعتمدة على `NgModule`، اضبط المزوّدات على مستوى التطبيق كله في `providers` الخاصة بـ`AppModule`.

</docs-callout>

### `ElementInjector`

ينشئ Angular تسلسلات `ElementInjector` ضمنيًا لكل عنصر DOM.

يؤدي توفير خدمة في المزخرِف `@Component()` باستخدام خاصيته `providers` أو `viewProviders` إلى ضبط `ElementInjector`.
فعلى سبيل المثال، يضبط المكوّن `TestComponent` التالي `ElementInjector` بتوفير الخدمة على النحو التالي:

```ts {highlight:[3]}
@Component({
  /* … */
  providers: [{ provide: ItemService, useValue: { name: 'lamp' } }]
})
export class TestComponent
```

HELPFUL: راجع قسم [قواعد التحليل](#resolution-rules) لفهم العلاقة بين شجرة `EnvironmentInjector` و`ModuleInjector` وشجرة `ElementInjector`.

عندما توفّر خدمة في مكوّن، تصبح تلك الخدمة متاحة عبر `ElementInjector` في نسخة ذلك المكوّن.
وقد تكون مرئية أيضًا للمكوّنات والموجّهات (directive) الأبناء وفقًا لقواعد الرؤية الموضحة في قسم [قواعد التحليل](#resolution-rules).

وعند تدمير نسخة المكوّن، تُدمَّر نسخة الخدمة معها.

#### `@Directive()` و`@Component()` {#directive-and-component}

المكوّن نوع خاص من الموجّهات، وهذا يعني أنه كما يملك `@Directive()` خاصية `providers`، يملكها `@Component()` أيضًا.
ويعني ذلك أنه يمكن للموجّهات وكذلك المكوّنات ضبط المزوّدات باستخدام خاصية `providers`.
وعندما تضبط مزوّدًا لمكوّن أو موجّه باستخدام خاصية `providers`، ينتمي ذلك المزوّد إلى `ElementInjector` الخاص بذلك المكوّن أو الموجّه.
وتتشارك المكوّنات والموجّهات الموجودة على العنصر نفسه حاقنًا واحدًا.

## قواعد التحليل {#resolution-rules}

عند تحليل رمز (token) لمكوّن أو موجّه، يحلله Angular على مرحلتين:

1. بالبحث في آبائه ضمن تسلسل `ElementInjector`.
2. بالبحث في آبائه ضمن تسلسل `EnvironmentInjector`.

عندما يعلن مكوّن تبعية، يحاول Angular تلبيتها باستخدام `ElementInjector` الخاص به.
وإذا لم يكن المزوّد موجودًا في حاقن المكوّن، فإنه يمرر الطلب صعودًا إلى `ElementInjector` الخاص بالمكوّن الأب.

وتستمر الطلبات في الصعود حتى يجد Angular حاقنًا قادرًا على معالجة الطلب، أو تنفد تسلسلات `ElementInjector` العليا.

إذا لم يجد Angular المزوّد في أي من تسلسلات `ElementInjector`، يعود إلى العنصر الذي صدر منه الطلب ويبحث في تسلسل `EnvironmentInjector`.
وإذا لم يجد Angular المزوّد بعد ذلك، يرمي خطأ.

إذا سجّلت مزوّدًا لرمز الحقن نفسه في مستويات مختلفة، فإن أول مزوّد يصادفه Angular هو الذي يستخدمه لتحليل التبعية.
فمثلًا، إذا كان المزوّد مسجَّلًا محليًا في المكوّن الذي يحتاج إلى خدمة،
فلن يبحث Angular عن مزوّد آخر للخدمة نفسها.

HELPFUL: في التطبيقات المعتمدة على `NgModule`، يبحث Angular في تسلسل `ModuleInjector` إذا لم يجد مزوّدًا في تسلسلات `ElementInjector`.

## معدِّلات التحليل {#resolution-modifiers}

يمكن تعديل سلوك التحليل في Angular باستخدام `optional` و`self` و`skipSelf` و`host`.
مرّر أيًّا منها خيارًا إلى [`inject`](/api/core/inject) عند حقن (inject) خدمتك، مثل `inject(FlowerService, {self: true})`.

### أنواع المعدِّلات {#types-of-modifiers}

تنقسم معدِّلات التحليل إلى ثلاث فئات:

- ما يجب فعله إذا لم يجد Angular ما تبحث عنه، وهو `optional`
- من أين يبدأ البحث، وهو `skipSelf`
- أين يتوقف البحث، وهما `host` و`self`

افتراضيًا، يبدأ Angular دائمًا من `Injector` الحالي ويستمر في البحث صعودًا حتى النهاية.
وتتيح لك المعدِّلات تغيير موضع البداية، أي الموضع _الذاتي_، وموضع النهاية.

وفوق ذلك، يمكنك الجمع بين كل المعدِّلات ما عدا:

- `host` و`self`
- `skipSelf` و`self`.

### `optional`

يتيح `optional` لـAngular اعتبار الخدمة التي تحقنها اختيارية.
وبهذه الطريقة، إذا تعذّر تحليلها وقت التشغيل، يحلل Angular الخدمة على أنها `null` بدلًا من رمي خطأ.
في المثال التالي، لم تُوفَّر الخدمة `OptionalService` في الخدمة ولا في `ApplicationConfig` ولا في `@NgModule()` ولا في صنف المكوّن، ولذلك فهي غير متاحة في أي مكان من التطبيق.

```ts {header:"src/app/optional/optional.ts"}
export class Optional {
  public optional? = inject(OptionalService, {optional: true});
}
```

### `self`

استخدم `self` لكي ينظر Angular في `ElementInjector` الخاص بالمكوّن أو الموجّه الحالي فقط.

ومن حالات استخدام `self` المناسبة حقن خدمة بشرط أن تكون متاحة على العنصر المضيف (host element) الحالي فقط.
ولتجنب الأخطاء في هذه الحالة، اجمع بين `self` و`optional`.

فعلى سبيل المثال، في `SelfNoData` التالي، لاحظ حقن `LeafService` بوصفها خاصية.

```ts {header: 'self-no-data.ts', highlight: [7]}
@Component({
  selector: 'app-self-no-data',
  templateUrl: './self-no-data.html',
  styleUrls: ['./self-no-data.css'],
})
export class SelfNoData {
  public leaf = inject(LeafService, {optional: true, self: true});
}
```

في هذا المثال، يوجد مزوّد في الأب، وحقن الخدمة سيُرجع القيمة، لكن حقنها مع `self` و`optional` سيُرجع `null` لأن `self` يطلب من الحاقن التوقف عن البحث عند العنصر المضيف الحالي.

ويعرض مثال آخر صنف المكوّن مع مزوّد لـ`FlowerService`.
في هذه الحالة، لا يبحث الحاقن أبعد من `ElementInjector` الحالي لأنه يجد `FlowerService` فيُرجع زهرة التوليب 🌷.

```ts {header:"src/app/self/self.ts"}
@Component({
  selector: 'app-self',
  templateUrl: './self.html',
  styleUrls: ['./self.css'],
  providers: [{provide: FlowerService, useValue: {emoji: '🌷'}}],
})
export class Self {
  public flower = inject(FlowerService, {self: true});
}
```

### `skipSelf`

`skipSelf` هو عكس `self`.
فمع `skipSelf`، يبدأ Angular البحث عن الخدمة في `ElementInjector` الأب بدلًا من الحالي.
فلو كان `ElementInjector` الأب يستخدم قيمة السرخس <code>🌿</code> لـ`emoji`، وكانت لديك ورقة القيقب <code>🍁</code> في مصفوفة `providers` الخاصة بالمكوّن، فسيتجاهل Angular ورقة القيقب <code>🍁</code> ويستخدم السرخس <code>🌿</code>.

لرؤية ذلك في الشيفرة، افترض أن القيمة التالية لـ`emoji` هي التي يستخدمها المكوّن الأب، كما في هذه الخدمة:

```ts {header: 'leaf.service.ts'}
export class LeafService {
  emoji = '🌿';
}
```

تخيّل أن لديك في المكوّن الابن قيمة مختلفة، وهي ورقة القيقب 🍁، لكنك تريد استخدام قيمة الأب بدلًا منها.
عندئذٍ تستخدم `skipSelf`:

```ts {header:"skipself.ts" highlight:[[6],[10]]}
@Component({
  selector: 'app-skipself',
  templateUrl: './skipself.html',
  styleUrls: ['./skipself.css'],
  // Angular would ignore this LeafService instance
  providers: [{provide: LeafService, useValue: {emoji: '🍁'}}],
})
export class Skipself {
  // Use skipSelf as inject option
  public leaf = inject(LeafService, {skipSelf: true});
}
```

في هذه الحالة، تكون القيمة التي تحصل عليها لـ`emoji` هي السرخس <code>🌿</code>، لا ورقة القيقب <code>🍁</code>.

#### خيار `skipSelf` مع `optional` {#skipself-option-with-optional}

استخدم خيار `skipSelf` مع `optional` لمنع حدوث خطأ إذا كانت القيمة `null`.

في المثال التالي، تُحقن الخدمة `Person` أثناء تهيئة الخاصية.
يطلب `skipSelf` من Angular تخطي الحاقن الحالي، ويمنع `optional` حدوث خطأ إذا كانت الخدمة `Person` تساوي `null`.

```ts
class Person {
  parent = inject(Person, {optional: true, skipSelf: true});
}
```

### `host`

<!-- TODO: Remove ambiguity between host and self. -->

يتيح لك `host` تعيين مكوّن ليكون المحطة الأخيرة في شجرة الحاقنات عند البحث عن المزوّدات.

وحتى لو وُجدت نسخة من الخدمة أعلى في الشجرة، فلن يواصل Angular البحث.
استخدم `host` على النحو التالي:

```ts {header:"host.ts" highlight:[[6],[9]]}
@Component({
  selector: 'app-host',
  templateUrl: './host.html',
  styleUrls: ['./host.css'],
  // provide the service
  providers: [{provide: FlowerService, useValue: {emoji: '🌷'}}],
})
export class Host {
  // use host when injecting the service
  flower = inject(FlowerService, {host: true, optional: true});
}
```

بما أن `Host` يستخدم الخيار `host`، فمهما كانت قيمة `flower.emoji` في أب `Host`، سيستخدم `Host` زهرة التوليب <code>🌷</code>.

### المعدِّلات مع الحقن عبر الدالة البانية {#modifiers-with-constructor-injection}

كما عرضنا سابقًا، يمكن تعديل سلوك الحقن عبر الدالة البانية (constructor) باستخدام `@Optional()` و`@Self()` و`@SkipSelf()` و`@Host()`.

استورد أيًّا منها من `@angular/core` واستخدمه في الدالة البانية لصنف المكوّن عند حقن خدمتك.

```ts {header:"self-no-data.ts" highlight:[2]}
export class SelfNoData {
  constructor(@Self() @Optional() public leaf?: LeafService) {}
}
```

## البنية المنطقية للقالب {#logical-structure-of-the-template}

عندما توفّر خدمات في صنف المكوّن، تكون مرئية داخل شجرة `ElementInjector` بحسب مكان توفيرها وطريقته.

ويمنحك فهم البنية المنطقية الكامنة لقالب (template) Angular أساسًا لضبط الخدمات، ومن ثَمّ التحكم في رؤيتها.

تُستخدم المكوّنات في قوالبك، كما في المثال التالي:

```html
<app-root> <app-child />; </app-root>
```

HELPFUL: عادةً ما تصرّح بالمكوّنات وقوالبها في ملفات منفصلة.
ولفهم طريقة عمل نظام الحقن، يفيد النظر إليها من منظور شجرة منطقية مدمجة.
ويميّزها المصطلح _منطقية_ عن شجرة العرض، وهي شجرة DOM الخاصة بتطبيقك.
ولتحديد مواضع قوالب المكوّنات، يستخدم هذا الدليل العنصر الزائف `<#VIEW>`، وهو غير موجود فعليًا في شجرة العرض، وإنما وُضع لأغراض النموذج الذهني فقط.

يوضح المثال التالي كيف تُدمج شجرتا العرض (view) الخاصتان بـ`<app-root>` و`<app-child>` في شجرة منطقية واحدة:

```html
<app-root>
  <#VIEW>
    <app-child>
     <#VIEW>
       …content goes here…
     </#VIEW>
    </app-child>
  </#VIEW>
</app-root>
```

إن فهم فكرة الحد الفاصل `<#VIEW>` مهم بوجه خاص عند ضبط الخدمات في صنف المكوّن.

## مثال: توفير الخدمات في `@Component()` {#example-providing-services-in-component}

تحدد طريقة توفيرك للخدمات باستخدام المزخرِف `@Component()` (أو `@Directive()`) مدى رؤيتها.
توضح الأقسام التالية `providers` و`viewProviders` إضافةً إلى طرق تعديل رؤية الخدمة باستخدام `skipSelf` و`host`.

يمكن لصنف المكوّن توفير الخدمات بطريقتين:

| المصفوفات                     | التفاصيل                                       |
| :--------------------------- | :--------------------------------------------- |
| بمصفوفة `providers`          | `@Component({ providers: [SomeService] })`     |
| بمصفوفة `viewProviders`      | `@Component({ viewProviders: [SomeService] })` |

في الأمثلة أدناه، سترى الشجرة المنطقية لتطبيق Angular.
ولتوضيح كيف يعمل الحاقن في سياق القوالب، تمثل الشجرة المنطقية بنية HTML الخاصة بالتطبيق.
فمثلًا، تُظهر الشجرة المنطقية أن `<child-component>` ابن مباشر لـ`<parent-component>`.

في الشجرة المنطقية، سترى سمات خاصة: `@Provide` و`@Inject` و`@ApplicationConfig`.
وهذه ليست سمات حقيقية، بل وُضعت لتوضيح ما يجري خلف الكواليس.

| سمة خدمة Angular          | التفاصيل                                                                                 |
| :------------------------ | :--------------------------------------------------------------------------------------- |
| `@Inject(Token)=>Value`   | إذا حُقن `Token` في هذا الموضع من الشجرة المنطقية، فستكون قيمته `Value`.                   |
| `@Provide(Token=Value)`   | تشير إلى أن `Token` موفَّر بالقيمة `Value` في هذا الموضع من الشجرة المنطقية.               |
| `@ApplicationConfig`      | توضح أنه ينبغي استخدام `EnvironmentInjector` احتياطي في هذا الموضع.                       |

### بنية التطبيق المثال {#example-app-structure}

يحتوي التطبيق المثال على `FlowerService` موفَّرة في `root` بقيمة `emoji` هي زهرة الخطمي الحمراء <code>🌺</code>.

```ts {header:"flower.service.ts"}
@Service()
export class FlowerService {
  emoji = '🌺';
}
```

لنفترض تطبيقًا لا يحتوي إلا على `App` و`Child`.
سيبدو أبسط عرض ناتج كعناصر HTML متداخلة كما يلي:

```html
<app-root>
  <!-- App selector -->
  <app-child> <!-- Child selector --> </app-child>
</app-root>
```

لكن خلف الكواليس، يستخدم Angular تمثيلًا منطقيًا للعرض على النحو التالي عند تحليل طلبات الحقن:

```html
<app-root> <!-- App selector -->
  <#VIEW>
    <app-child> <!-- Child selector -->
      <#VIEW>
      </#VIEW>
    </app-child>
  </#VIEW>
</app-root>
```

يمثل `<#VIEW>` هنا نسخة من قالب.
ولاحظ أن لكل مكوّن `<#VIEW>` خاصًا به.

ويمكن أن تساعدك معرفة هذه البنية في تحديد طريقة توفير خدماتك وحقنها، وتمنحك تحكمًا كاملًا في رؤية الخدمات.

الآن، لنفترض أن `<app-root>` يحقن `FlowerService`:

```typescript
export class App {
  flower = inject(FlowerService);
}
```

أضف ربطًا (binding) إلى قالب `<app-root>` لعرض النتيجة:

```html
<p>Emoji from FlowerService: {{flower.emoji}}</p>
```

سيكون الناتج في العرض:

```text {hideCopy}
Emoji from FlowerService: 🌺
```

وفي الشجرة المنطقية، يُمثَّل ذلك على النحو التالي:

```html
<app-root @ApplicationConfig
        @Inject(FlowerService) flower=>"🌺">
  <#VIEW>
    <p>Emoji from FlowerService: {{flower.emoji}} (🌺)</p>
    <app-child>
      <#VIEW>
      </#VIEW>
    </app-child>
  </#VIEW>
</app-root>
```

عندما يطلب `<app-root>` الخدمة `FlowerService`، تكون مهمة الحاقن تحليل الرمز `FlowerService`.
ويجري تحليل الرمز على مرحلتين:

1. يحدد الحاقن موضع بداية البحث في الشجرة المنطقية وموضع نهايته.
   يبدأ الحاقن من موضع البداية ويبحث عن الرمز في كل مستوى عرض في الشجرة المنطقية.
   وإذا عُثر على الرمز، يُعاد.

1. إذا لم يُعثر على الرمز، يبحث الحاقن عن أقرب `EnvironmentInjector` أب ليفوّض الطلب إليه.

في المثال، تكون القيود كما يلي:

1. ابدأ من `<#VIEW>` التابع لـ`<app-root>` وانتهِ عند `<app-root>`.
   - عادةً تكون نقطة بداية البحث هي موضع الحقن.
     لكن في هذه الحالة `<app-root>` مكوّن. ولمكوّنات `@Component` وضع خاص لأنها تشمل أيضًا `viewProviders` الخاصة بها، ولهذا يبدأ البحث من `<#VIEW>` التابع لـ`<app-root>`.
     ولن يكون الأمر كذلك لموجّه مطابق في الموضع نفسه.
   - ويتصادف أن موضع النهاية هو المكوّن نفسه، لأنه أعلى مكوّن في هذا التطبيق.

1. يعمل `EnvironmentInjector` الذي يوفّره `ApplicationConfig` حاقنًا احتياطيًا عندما يتعذر العثور على رمز الحقن في تسلسلات `ElementInjector`.

### استخدام مصفوفة `providers` {#using-the-providers-array}

الآن، أضف في صنف `Child` مزوّدًا لـ`FlowerService` لتوضيح قواعد تحليل أكثر تعقيدًا في الأقسام القادمة:

```ts
@Component({
  selector: 'app-child',
  templateUrl: './child.html',
  styleUrls: ['./child.css'],
  // use the providers array to provide a service
  providers: [{provide: FlowerService, useValue: {emoji: '🌻'}}],
})
export class Child {
  // inject the service
  flower = inject(FlowerService);
}
```

وبما أن `FlowerService` صارت موفَّرة الآن في المزخرِف `@Component()`، فعندما يطلب `<app-child>` الخدمة، لا يحتاج الحاقن إلى البحث أبعد من `ElementInjector` في `<app-child>`.
ولن يضطر إلى مواصلة البحث أبعد من ذلك في شجرة الحاقنات.

الخطوة التالية هي إضافة ربط إلى قالب `Child`.

```html
<p>Emoji from FlowerService: {{flower.emoji}}</p>
```

لعرض القيم الجديدة، أضف `<app-child>` إلى أسفل قالب `App` حتى تظهر في العرض أيضًا زهرة عباد الشمس:

```text {hideCopy}
Child Component
Emoji from FlowerService: 🌻
```

وفي الشجرة المنطقية، يُمثَّل ذلك على النحو التالي:

```html
<app-root @ApplicationConfig
          @Inject(FlowerService) flower=>"🌺">
  <#VIEW>

  <p>Emoji from FlowerService: {{flower.emoji}} (🌺)</p>
  <app-child @Provide(FlowerService="🌻" )
             @Inject(FlowerService)=>"🌻"> <!-- search ends here -->
    <#VIEW> <!-- search starts here -->
    <h2>Child Component</h2>
    <p>Emoji from FlowerService: {{flower.emoji}} (🌻)</p>
  </
  #VIEW>
  </app-child>
</#VIEW>
</app-root>
```

عندما يطلب `<app-child>` الخدمة `FlowerService`، يبدأ الحاقن بحثه من `<#VIEW>` التابع لـ`<app-child>` \(يُشمل `<#VIEW>` لأن الحقن يجري من `@Component()`\) وينتهي عند `<app-child>`.
في هذه الحالة، تُحلَّل `FlowerService` في مصفوفة `providers` الخاصة بـ`<app-child>` بقيمة عباد الشمس <code>🌻</code>.
ولا يحتاج الحاقن إلى البحث أبعد من ذلك في شجرة الحاقنات.
فهو يتوقف حالما يجد `FlowerService` ولا يرى زهرة الخطمي الحمراء <code>🌺</code> أبدًا.

### استخدام مصفوفة `viewProviders` {#using-the-viewproviders-array}

استخدم مصفوفة `viewProviders` طريقةً أخرى لتوفير الخدمات في المزخرِف `@Component()`.
يؤدي استخدام `viewProviders` إلى جعل الخدمات مرئية في `<#VIEW>`.

HELPFUL: الخطوات هي نفسها كما في استخدام مصفوفة `providers`، باستثناء استخدام مصفوفة `viewProviders` بدلًا منها.

للحصول على تعليمات خطوة بخطوة، تابع هذا القسم.
وإذا كان بإمكانك إعداده بنفسك، فانتقل مباشرة إلى [تعديل إتاحة الخدمة](#visibility-of-provided-tokens).

للتوضيح، سنبني `AnimalService` لشرح `viewProviders`.
أولًا، أنشئ `AnimalService` بخاصية `emoji` قيمتها الحوت <code>🐳</code>:

```typescript
import {Service} from '@angular/core';

@Service()
export class AnimalService {
  emoji = '🐳';
}
```

باتباع النمط نفسه المستخدم مع `FlowerService`، احقن `AnimalService` في صنف `App`:

```ts
export class App {
  public flower = inject(FlowerService);
  public animal = inject(AnimalService);
}
```

HELPFUL: يمكنك إبقاء كل الشيفرة المتعلقة بـ`FlowerService` في مكانها، لأنها ستتيح المقارنة مع `AnimalService`.

أضف مصفوفة `viewProviders` واحقن `AnimalService` في صنف `<app-child>` أيضًا، لكن امنح `emoji` قيمة مختلفة.
وقيمتها هنا هي الكلب 🐶.

```typescript
@Component({
  selector: 'app-child',
  templateUrl: './child.html',
  styleUrls: ['./child.css'],
  // provide services
  providers: [{provide: FlowerService, useValue: {emoji: '🌻'}}],
  viewProviders: [{provide: AnimalService, useValue: {emoji: '🐶'}}],
})
export class Child {
  // inject services
  flower = inject(FlowerService);
  animal = inject(AnimalService);
}
```

أضف عمليات ربط إلى قالبي `Child` و`App`.
في قالب `Child`، أضف الربط التالي:

```html
<p>Emoji from AnimalService: {{animal.emoji}}</p>
```

وأضف الشيء نفسه إلى قالب `App`:

```html
<p>Emoji from AnimalService: {{animal.emoji}}</p>
```

الآن يُفترض أن ترى القيمتين في المتصفح:

```text {hideCopy}
App
Emoji from AnimalService: 🐳

Child Component
Emoji from AnimalService: 🐶
```

الشجرة المنطقية لمثال `viewProviders` هذا هي كما يلي:

```html
<app-root @ApplicationConfig
          @Inject(AnimalService) animal=>"🐳">
  <#VIEW>
  <app-child>
    <#VIEW @Provide(AnimalService="🐶")
    @Inject(AnimalService=>"🐶")>

    <!-- ^^using viewProviders means AnimalService is available in <#VIEW>-->
    <p>Emoji from AnimalService: {{animal.emoji}} (🐶)</p>
  </
  #VIEW>
  </app-child>
</#VIEW>
</app-root>
```

وكما في مثال `FlowerService`، وُفِّرت `AnimalService` في المزخرِف `@Component()` الخاص بـ`<app-child>`.
وهذا يعني أنه لما كان الحاقن يبحث أولًا في `ElementInjector` الخاص بالمكوّن، فإنه يجد قيمة `AnimalService` وهي الكلب <code>🐶</code>.
ولا يحتاج إلى مواصلة البحث في شجرة `ElementInjector`، ولا إلى البحث في `ModuleInjector`.

### `providers` مقابل `viewProviders` {#providers-vs-viewproviders}

يشبه الحقل `viewProviders` من الناحية المفاهيمية `providers`، لكن هناك فرقًا ملحوظًا واحدًا.
فالمزوّدات في `viewProviders` لا تكون مرئية إلا داخل عرض المكوّن نفسه، ولا يستطيع المحتوى المُسقَط في المكوّن عبر `<ng-content>` رؤيتها.

لرؤية الفرق بين استخدام `providers` و`viewProviders`، أضف مكوّنًا آخر إلى المثال وسمِّه `Inspector`.
سيكون `Inspector` ابنًا لـ`Child`.
في `inspector.ts`، احقن `FlowerService` و`AnimalService` أثناء تهيئة الخصائص:

```typescript
export class Inspector {
  flower = inject(FlowerService);
  animal = inject(AnimalService);
}
```

لا تحتاج إلى مصفوفة `providers` أو `viewProviders`.
بعد ذلك، أضف في `inspector.html` الترميز نفسه المستخدم في المكوّنات السابقة:

```html
<p>Emoji from FlowerService: {{flower.emoji}}</p>
<p>Emoji from AnimalService: {{animal.emoji}}</p>
```

تذكّر إضافة `Inspector` إلى مصفوفة `imports` في `Child`.

```ts
@Component({
  ...
  imports: [Inspector]
})
```

بعد ذلك، أضف ما يلي إلى `child.html`:

```html
...

<div class="container">
  <h3>Content projection</h3>
  <ng-content />
</div>
<h3>Inside the view</h3>

<app-inspector />
```

يتيح لك `<ng-content>` إسقاط المحتوى (content projection)، ووضع `<app-inspector>` داخل قالب `Child` يجعل `Inspector` مكوّنًا ابنًا لـ`Child`.

بعد ذلك، أضف ما يلي إلى `app.html` للاستفادة من إسقاط المحتوى.

```html
<app-child>
  <app-inspector />
</app-child>
```

يعرض المتصفح الآن ما يلي، مع حذف الأمثلة السابقة للاختصار:

```text {hideCopy}
...
Content projection

Emoji from FlowerService: 🌻
Emoji from AnimalService: 🐳

Emoji from FlowerService: 🌻
Emoji from AnimalService: 🐶
```

توضح هذه عمليات الربط الأربعة الفرق بين `providers` و`viewProviders`.
تذكّر أن رمز الكلب التعبيري <code>🐶</code> معلَن داخل `<#VIEW>` الخاص بـ`Child` وغير مرئي للمحتوى المُسقَط.
وبدلًا من ذلك، يرى المحتوى المُسقَط الحوت <code>🐳</code>.

قد تتساءل لماذا لا يزال `<app-inspector>` المُسقَط قادرًا على رؤية <code>🐳</code>، وهي `AnimalService` الموفَّرة في الجذر.
والسبب أن حقن التبعيات في Angular يتتبع **مكان إعلان المكوّن**، لا المكان الذي ينتهي فيه عرضه.
فـ`<app-inspector>` يعيش في قالب `App`، داخل `<#VIEW>` الخاص بـ`App`، ولذلك لا يمر بحثه أبدًا عبر `<#VIEW>` الخاص بـ`Child`.
وإسقاطه داخل `Child` يقطع وصوله إلى `viewProviders` الخاصة بـ`Child` (<code>🐶</code>)، لكن `AnimalService` الجذر (<code>🐳</code>) يظل الوصول إليها ممكنًا بالصعود في الشجرة.

أما في القسم التالي من الناتج، فإن `Inspector` مكوّن ابن فعلي لـ`Child`، وهو داخل `<#VIEW>`، ولذلك عندما يطلب `AnimalService` يرى الكلب <code>🐶</code>.

ستبدو `AnimalService` في الشجرة المنطقية هكذا:

```html
<app-root @ApplicationConfig
          @Inject(AnimalService) animal=>"🐳">
  <#VIEW>
  <app-child>
    <#VIEW @Provide(AnimalService="🐶")
    @Inject(AnimalService=>"🐶")>

    <!-- ^^using viewProviders means AnimalService is available in <#VIEW>-->
    <p>Emoji from AnimalService: {{animal.emoji}} (🐶)</p>

    <div class="container">
      <h3>Content projection</h3>
      <app-inspector @Inject(AnimalService) animal=>"🐳">
        <p>Emoji from AnimalService: {{animal.emoji}} (🐳)</p>
      </app-inspector>
    </div>

    <app-inspector>
      <#VIEW @Inject(AnimalService) animal=>"🐶">
      <p>Emoji from AnimalService: {{animal.emoji}} (🐶)</p>
    </
    #VIEW>
    </app-inspector>
  </
  #VIEW>
  </app-child>

</#VIEW>
</app-root>
```

يحصل `<app-inspector>` المُسقَط على <code>🐳</code> لأن <code>🐶</code> تنتمي إلى عرض `Child` ولا يستطيع المحتوى المُسقَط الوصول إليها.
وتكون <code>🐳</code> متاحة لأن `<app-inspector>` أُعلن في قالب `App`، ولذلك لا يزال بإمكانه الصعود إلى `AnimalService` الجذر.

أما `<app-inspector>` الموجود مباشرة داخل قالب `Child` (غير المُسقَط) فيحصل على <code>🐶</code>، لأنه داخل `<#VIEW>`، فلا يوجد حد يعبره.

### منح المحتوى المُسقَط الوصول إلى حاقن العرض {#giving-projected-content-access-to-a-view-injector}

لا يستطيع المحتوى المُسقَط باستخدام `<ng-content>` رؤية `viewProviders` الخاصة بالمكوّن، لأن Angular يحلل الحقن استنادًا إلى الحاقن الذي أُعلن فيه المحتوى، لا الموضع الذي يُعرض فيه.

وعندما تريد تحديدًا أن يصل المحتوى المُسقَط إلى خدمة على مستوى العرض، أو إلى نسخة المكوّن المُسقِط نفسه، فاقبل المحتوى على هيئة قالب بدلًا من `<ng-content>` واعرضه بحاقن صريح.

حدّث `Child` ليوفّر `AnimalService` في `viewProviders`، ويستعلم عن القالب المُسقَط، ويعرضه عبر [`NgTemplateOutlet`](/api/common/NgTemplateOutlet) مع ضبط `ngTemplateOutletInjector` على حاقن يستطيع رؤية تلك الخدمة:

```ts
@Component({
  selector: 'app-child',
  viewProviders: [AnimalService],
  imports: [NgTemplateOutlet],
  template: `
    <ng-container [ngTemplateOutlet]="content()" [ngTemplateOutletInjector]="injector" />
  `,
})
export class Child {
  readonly content = contentChild.required(TemplateRef);
  readonly injector = inject(Injector);
}
```

ويغلّف المستهلك الترميز المُسقَط في `<ng-template>`:

```html
<app-child>
  <ng-template>
    <app-inspector />
  </ng-template>
</app-child>
```

ينشئ `Child` الآن `<app-inspector>` عند المنفذ (outlet) باستخدام حاقنه الخاص، فتُحلَّل `AnimalService` إلى الكلب <code>🐶</code> مع أن الترميز مكتوب في قالب `App`. والثمن هو قليل من الترميز الإضافي على الجانبين مقارنةً بـ`<ng-content>`.

### رؤية الرموز الموفَّرة {#visibility-of-provided-tokens}

تؤثر مزخرِفات الرؤية في موضع بداية البحث عن رمز الحقن وموضع نهايته في الشجرة المنطقية.
ولتحقيق ذلك، ضع إعداد الرؤية في موضع الحقن، أي عند استدعاء `inject()`، لا في موضع الإعلان.

لتغيير الموضع الذي يبدأ منه الحاقن البحث عن `FlowerService`، أضف `skipSelf` إلى استدعاء `inject()` في `<app-child>` حيث تُحقن `FlowerService`.
وهذا الاستدعاء هو مهيِّئ خاصية في `<app-child>` كما يظهر في `child.ts`:

```typescript
flower = inject(FlowerService, {skipSelf: true});
```

مع `skipSelf`، لا يبحث حاقن `<app-child>` في نفسه عن `FlowerService`.
بل يبدأ الحاقن البحث عن `FlowerService` في `ElementInjector` الخاص بـ`<app-root>`، حيث لا يجد شيئًا.
ثم يعود إلى `ModuleInjector` الخاص بـ`<app-child>` فيجد قيمة الخطمي الأحمر <code>🌺</code>، وهي متاحة لأن `<app-child>` و`<app-root>` يتشاركان `ModuleInjector` نفسه.
وتعرض واجهة المستخدم ما يلي:

```text {hideCopy}
Emoji from FlowerService: 🌺
```

وفي الشجرة المنطقية، قد تبدو الفكرة نفسها هكذا:

```html
<app-root @ApplicationConfig
          @Inject(FlowerService) flower=>"🌺">
  <#VIEW>
  <app-child @Provide(FlowerService="🌻" )>
    <#VIEW @Inject(FlowerService, SkipSelf)=>"🌺">

    <!-- With SkipSelf, the injector looks to the next injector up the tree (app-root) -->

  </
  #VIEW>
  </app-child>
</#VIEW>
</app-root>
```

مع أن `<app-child>` يوفّر عباد الشمس <code>🌻</code>، يعرض التطبيق الخطمي الأحمر <code>🌺</code> لأن `skipSelf` يجعل الحاقن الحالي (`app-child`) يتخطى نفسه وينظر إلى أبيه.

إذا أضفت الآن `host` (إضافةً إلى `skipSelf`)، فستكون النتيجة `null`.
وذلك لأن `host` يحصر الحد الأعلى للبحث في `<#VIEW>` الخاص بـ`app-child`.
وإليك الفكرة في الشجرة المنطقية:

```html
<app-root @ApplicationConfig
          @Inject(FlowerService) flower=>"🌺">
  <#VIEW> <!-- end search here with null-->
  <app-child @Provide(FlowerService="🌻" )> <!-- start search here -->
    <#VIEW inject(FlowerService, {skipSelf: true, host: true, optional:true})=>null>
  </
  #VIEW>
  </app-parent>
</#VIEW>
</app-root>
```

هنا الخدمات وقيمها هي نفسها، لكن `host` يمنع الحاقن من البحث أبعد من `<#VIEW>` عن `FlowerService`، فلا يجدها ويُرجع `null`.

### `skipSelf` و`viewProviders` {#skipself-and-viewproviders}

تذكّر أن `<app-child>` يوفّر `AnimalService` في مصفوفة `viewProviders` بقيمة الكلب <code>🐶</code>.
وبما أن الحاقن لا يحتاج إلا إلى النظر في `ElementInjector` الخاص بـ`<app-child>` للعثور على `AnimalService`، فإنه لا يرى الحوت <code>🐳</code> أبدًا.

وكما في مثال `FlowerService`، إذا أضفت `skipSelf` إلى `inject()` الخاص بـ`AnimalService`، فلن يبحث الحاقن في `ElementInjector` الخاص بـ`<app-child>` الحالي عن `AnimalService`.
بل سيبدأ الحاقن من `ElementInjector` الخاص بـ`<app-root>`.

```typescript
@Component({
  selector: 'app-child',
  …
  viewProviders: [
    { provide: AnimalService, useValue: { emoji: '🐶' } },
  ],
})
```

تبدو الشجرة المنطقية هكذا مع `skipSelf` في `<app-child>`:

```html
<app-root @ApplicationConfig
          @Inject(AnimalService=>"🐳")>
  <#VIEW><!-- search begins here -->
  <app-child>
    <#VIEW @Provide(AnimalService="🐶")
    @Inject(AnimalService, SkipSelf=>"🐳")>

    <!--Add skipSelf -->

  </
  #VIEW>
  </app-child>
</#VIEW>
</app-root>
```

مع `skipSelf` في `<app-child>`، يبدأ الحاقن بحثه عن `AnimalService` في `ElementInjector` الخاص بـ`<app-root>` فيجد الحوت 🐳.

### `host` و`viewProviders` {#host-and-viewproviders}

إذا استخدمت `host` وحده لحقن `AnimalService`، تكون النتيجة الكلب <code>🐶</code> لأن الحاقن يجد `AnimalService` في `<#VIEW>` الخاص بـ`<app-child>` نفسه.
ويضبط `Child` قيمة `viewProviders` بحيث يُوفَّر رمز الكلب التعبيري قيمةً لـ`AnimalService`.
ويمكنك أيضًا رؤية `host` في `inject()`:

```typescript
@Component({
  selector: 'app-child',
  …
  viewProviders: [
    { provide: AnimalService, useValue: { emoji: '🐶' } },
  ]
})
export class Child {
  animal = inject(AnimalService, { host: true })
}
```

يجعل `host: true` الحاقن يبحث حتى يصل إلى حافة `<#VIEW>`.

```html
<app-root @ApplicationConfig
          @Inject(AnimalService=>"🐳")>
  <#VIEW>
  <app-child>
    <#VIEW @Provide(AnimalService="🐶")
    inject(AnimalService, {host: true}=>"🐶")> <!-- host stops search here -->
  </
  #VIEW>
  </app-child>
</#VIEW>
</app-root>
```

أضف مصفوفة `viewProviders` فيها حيوان ثالث، وهو القنفذ <code>🦔</code>، إلى البيانات الوصفية لـ`@Component()` في `app.ts`:

```typescript
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: [ './app.css' ],
  viewProviders: [
    { provide: AnimalService, useValue: { emoji: '🦔' } },
  ],
})
```

بعد ذلك، أضف `skipSelf` مع `host` إلى `inject()` الخاص بحقن `AnimalService` في `child.ts`.
وإليك `host` و`skipSelf` في تهيئة الخاصية `animal`:

```typescript
export class Child {
  animal = inject(AnimalService, {host: true, skipSelf: true});
}
```

<!-- TODO: This requires a rework. It seems not well explained what `viewProviders`/`injectors` is here
  and how `host` works.
 -->

عند تطبيق `host` و`skipSelf` على `FlowerService`، الموجودة في مصفوفة `providers`، كانت النتيجة `null` لأن `skipSelf` يبدأ البحث في حاقن `<app-child>`، لكن `host` يوقف البحث عند `<#VIEW>`، حيث لا توجد `FlowerService`
وفي الشجرة المنطقية، يمكنك أن ترى أن `FlowerService` مرئية في `<app-child>`، لا في `<#VIEW>` الخاص به.

أما `AnimalService`، الموفَّرة في مصفوفة `viewProviders` في `App`، فهي مرئية.

ويوضح تمثيل الشجرة المنطقية سبب ذلك:

```html
<app-root @ApplicationConfig
          @Inject(AnimalService=>"🐳")>
  <#VIEW @Provide(AnimalService="🦔")
  @Inject(AnimalService, @Optional)=>"🦔">

  <!-- ^^skipSelf starts here,  host stops here^^ -->
  <app-child>
    <#VIEW @Provide(AnimalService="🐶")
    inject(AnimalService, {skipSelf:true, host: true, optional: true})=>"🦔">
    <!-- Add skipSelf ^^-->
  </
  #VIEW>
  </app-child>
</#VIEW>
</app-root>
```

يجعل `skipSelf` الحاقن يبدأ بحثه عن `AnimalService` من `<app-root>`، لا من `<app-child>` الذي صدر منه الطلب، ويوقف `host` البحث عند `<#VIEW>` الخاص بـ`<app-root>`.
وبما أن `AnimalService` موفَّرة عبر مصفوفة `viewProviders`، يجد الحاقن القنفذ <code>🦔</code> في `<#VIEW>`.

## مثال: حالات استخدام `ElementInjector` {#example-elementinjector-use-cases}

تتيح القدرة على ضبط مزوّد أو أكثر في مستويات مختلفة إمكانات مفيدة.

### سيناريو: عزل الخدمة {#scenario-service-isolation}

قد تدفعك أسباب معمارية إلى تقييد الوصول إلى خدمة بمجال التطبيق الذي تنتمي إليه.
فمثلًا، لنفترض أننا نبني `VillainsList` لعرض قائمة من الأشرار.
وهي تحصل على أولئك الأشرار من `VillainsService`.

إذا وفّرت `VillainsService` في `AppModule` الجذر، فستصبح `VillainsService` مرئية في كل مكان من التطبيق.
وإذا عدّلت `VillainsService` لاحقًا، فقد تُعطّل شيئًا في مكوّنات أخرى بدأت تعتمد على هذه الخدمة عن طريق الخطأ.

بدلًا من ذلك، ينبغي أن توفّر `VillainsService` في البيانات الوصفية `providers` الخاصة بـ`VillainsList` هكذا:

```typescript
@Component({
  selector: 'app-villains-list',
  templateUrl: './villains-list.html',
  providers: [VillainsService],
})
export class VillainsList {}
```

بتوفير `VillainsService` في البيانات الوصفية لـ`VillainsList` دون أي مكان آخر، تصبح الخدمة متاحة فقط في `VillainsList` وشجرة مكوّناتها الفرعية.

`VillainsService` نسخة وحيدة (singleton) بالنسبة إلى `VillainsList` لأنها أُعلنت هناك.
وما دامت `VillainsList` لم تُدمَّر، ستبقى نسخة `VillainsService` نفسها، لكن إذا وُجدت عدة نسخ من `VillainsList`، فستحصل كل نسخة من `VillainsList` على نسختها الخاصة من `VillainsService`.

### سيناريو: جلسات تحرير متعددة {#scenario-multiple-edit-sessions}

تتيح تطبيقات كثيرة للمستخدمين العمل على عدة مهام مفتوحة في الوقت نفسه.
فمثلًا، في تطبيق لإعداد الضرائب، قد يعمل مُعِدّ الإقرارات على عدة إقرارات ضريبية، متنقلًا بينها طوال اليوم.

لتوضيح هذا السيناريو، تخيّل `HeroList` تعرض قائمة من الأبطال الخارقين.

لفتح الإقرار الضريبي لأحد الأبطال، ينقر مُعِدّ الإقرارات على اسم البطل، فيُفتح مكوّن لتحرير ذلك الإقرار.
ويُفتح الإقرار الضريبي لكل بطل محدد في مكوّنه الخاص، ويمكن فتح عدة إقرارات في الوقت نفسه.

يتمتع كل مكوّن إقرار ضريبي بالخصائص التالية:

- يمثل جلسة تحرير خاصة بإقراره الضريبي
- يمكنه تغيير إقرار ضريبي دون التأثير في إقرار في مكوّن آخر
- لديه القدرة على حفظ التغييرات على إقراره الضريبي أو إلغائها

لنفترض أن `HeroTaxReturnEditor` يحتوي على منطق لإدارة التغييرات واستعادتها.
ستكون تلك مهمة بسيطة في حالة إقرار ضريبي لبطل.
أما في العالم الحقيقي، مع نموذج بيانات غني للإقرار الضريبي، فستكون إدارة التغييرات معقدة.
ويمكنك تفويض تلك الإدارة إلى خدمة مساعدة، كما يفعل هذا المثال.

تخزّن `HeroTaxReturnService` مؤقتًا `HeroTaxReturn` واحدًا، وتتتبّع التغييرات عليه، ويمكنها حفظه أو استعادته.
كما تفوّض إلى `HeroService`، وهي نسخة وحيدة على مستوى التطبيق كله، تحصل عليها بالحقن.

```typescript
import {inject, Service} from '@angular/core';
import {HeroTaxReturn} from './hero';
import {HeroesService} from './heroes.service';

@Service({autoProvided: false})
export class HeroTaxReturnService {
  private currentTaxReturn!: HeroTaxReturn;
  private originalTaxReturn!: HeroTaxReturn;

  private heroService = inject(HeroesService);

  set taxReturn(htr: HeroTaxReturn) {
    this.originalTaxReturn = htr;
    this.currentTaxReturn = htr.clone();
  }

  get taxReturn(): HeroTaxReturn {
    return this.currentTaxReturn;
  }

  restoreTaxReturn() {
    this.taxReturn = this.originalTaxReturn;
  }

  saveTaxReturn() {
    this.taxReturn = this.currentTaxReturn;
    this.heroService.saveTaxReturn(this.currentTaxReturn).subscribe();
  }
}
```

وإليك `HeroTaxReturnEditor` الذي يستخدم `HeroTaxReturnService`.

```typescript
import {Component, effect, inject, input, output} from '@angular/core';
import {HeroTaxReturn} from './hero';
import {HeroTaxReturnService} from './hero-tax-return.service';

@Component({
  selector: 'app-hero-tax-return',
  templateUrl: './hero-tax-return.html',
  styleUrls: ['./hero-tax-return.css'],
  providers: [HeroTaxReturnService],
})
export class HeroTaxReturnEditor {
  message = '';

  close = output<void>();

  taxReturn = input.required<HeroTaxReturn>();

  private heroTaxReturnService = inject(HeroTaxReturnService);

  constructor() {
    effect(() => {
      this.heroTaxReturnService.taxReturn = this.taxReturn();
    });
  }

  onCanceled() {
    this.flashMessage('Canceled');
    this.heroTaxReturnService.restoreTaxReturn();
  }

  onClose() {
    this.close.emit();
  }

  onSaved() {
    this.flashMessage('Saved');
    this.heroTaxReturnService.saveTaxReturn();
  }

  flashMessage(msg: string) {
    this.message = msg;
    setTimeout(() => (this.message = ''), 500);
  }
}
```

يصل _الإقرار المطلوب تحريره_ عبر مُدخل الإشارة (signal input) `taxReturn`.
ويهيّئ `effect` نسخة `HeroTaxReturnService` الخاصة بالمكوّن بالإقرار الوارد كلما تغيّر المُدخل.
ويُرجع القارئ (getter) في الخدمة دائمًا ما تقول الخدمة إنه الحالة (state) الحالية للبطل.
كما يطلب المكوّن من الخدمة حفظ هذا الإقرار الضريبي واستعادته.

لن ينجح هذا إذا كانت الخدمة نسخة وحيدة على مستوى التطبيق كله.
إذ سيتشارك كل مكوّن نسخة الخدمة نفسها، وسيكتب كل مكوّن فوق الإقرار الضريبي الخاص ببطل آخر.

لمنع ذلك، اضبط الحاقن على مستوى المكوّن لـ`HeroTaxReturnEditor` ليوفّر الخدمة، باستخدام خاصية `providers` في البيانات الوصفية للمكوّن.

```typescript
providers: [HeroTaxReturnService];
```

لدى `HeroTaxReturnEditor` مزوّده الخاص لـ`HeroTaxReturnService`.
وتذكّر أن لكل _نسخة_ من المكوّن حاقنها الخاص.
ويضمن توفير الخدمة على مستوى المكوّن أن تحصل _كل_ نسخة من المكوّن على نسخة خاصة من الخدمة. وهذا يضمن ألا يُكتب فوق أي إقرار ضريبي.

HELPFUL: تعتمد بقية شيفرة السيناريو على ميزات وتقنيات أخرى في Angular يمكنك التعرف عليها في مواضع أخرى من التوثيق.

### سيناريو: مزوّدات متخصصة {#scenario-specialized-providers}

من الأسباب الأخرى لتوفير خدمة مرة أخرى في مستوى آخر أن تُحلّ محلها تنفيذًا _أكثر تخصصًا_ لتلك الخدمة، في مستوى أعمق من شجرة المكوّنات.

فمثلًا، تخيّل مكوّن `Car` يتضمن معلومات خدمة الإطارات ويعتمد على خدمات أخرى لتوفير مزيد من التفاصيل عن السيارة.

يستخدم الحاقن الجذر، المشار إليه بـ(A)، مزوّدات _عامة_ لتفاصيل `CarService` و`EngineService`.

1. مكوّن `Car` (A). يعرض المكوّن (A) بيانات خدمة الإطارات الخاصة بسيارة، ويحدد خدمات عامة لتوفير مزيد من المعلومات عنها.

2. المكوّن الابن (B). يعرّف المكوّن (B) مزوّدات خاصة به و_متخصصة_ لـ`CarService` و`EngineService` تملك قدرات خاصة تناسب ما يجري في المكوّن (B).

3. المكوّن الابن (C)، وهو ابن للمكوّن (B). يعرّف المكوّن (C) مزوّدًا خاصًا به و_أكثر تخصصًا_ لـ`CarService`.

```mermaid
graph TD;
subgraph COMPONENT_A[Component A]
subgraph COMPONENT_B[Component B]
COMPONENT_C[Component C]
end
end

style COMPONENT_A fill:#BDD7EE
style COMPONENT_B fill:#FFE699
style COMPONENT_C fill:#A9D18E,color:#000
classDef noShadow filter:none
class COMPONENT_A,COMPONENT_B,COMPONENT_C noShadow
```

خلف الكواليس، ينشئ كل مكوّن حاقنه الخاص بصفر أو واحد أو أكثر من المزوّدات المعرَّفة لذلك المكوّن نفسه.

عندما تحلل نسخة من `Car` في أعمق مكوّن (C)، ينتج حاقنه:

- نسخة من `Car` يحللها الحاقن (C)
- `Engine` يحلله الحاقن (B)
- و`Tires` الخاصة به يحللها الحاقن الجذر (A).

```mermaid
graph BT;

subgraph A[" "]
direction LR
RootInjector["(A) RootInjector"]
ServicesA["CarService, EngineService, TiresService"]
end

subgraph B[" "]
direction LR
ParentInjector["(B) ParentInjector"]
ServicesB["CarService2, EngineService2"]
end

subgraph C[" "]
direction LR
ChildInjector["(C) ChildInjector"]
ServicesC["CarService3"]
end

direction LR
car["(C) Car"]
engine["(B) Engine"]
tires["(A) Tires"]

direction BT
car-->ChildInjector
ChildInjector-->ParentInjector-->RootInjector

class car,engine,tires,RootInjector,ParentInjector,ChildInjector,ServicesA,ServicesB,ServicesC,A,B,C noShadow
style car fill:#A9D18E,color:#000
style ChildInjector fill:#A9D18E,color:#000
style engine fill:#FFE699,color:#000
style ParentInjector fill:#FFE699,color:#000
style tires fill:#BDD7EE,color:#000
style RootInjector fill:#BDD7EE,color:#000
```

## المزيد عن حقن التبعيات {#more-on-dependency-injection}

<docs-pill-row>
  <docs-pill href="/guide/di/defining-dependency-providers" title="مزوّدات حقن التبعيات"/>
</docs-pill-row>
