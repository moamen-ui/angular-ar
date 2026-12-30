# الـ injectors الهرمية

يتناول هذا الدليل بالتفصيل نظام الـ dependency injection الهرمي في Angular، بما في ذلك قواعد تحليل الـ dependencies، والمعدِّلات، والأنماط المتقدمة.

NOTE: للتعرف على المفاهيم الأساسية لتسلسل الـ injectors الهرمي ونطاق الـ providers، راجع [دليل تعريف الـ dependency providers](guide/di/defining-dependency-providers#injector-hierarchy-in-angular).

## أنواع تسلسلات الـ injectors الهرمية {#types-of-injector-hierarchies}

يوجد في Angular تسلسلان هرميان للـ injectors:

| تسلسلات الـ injectors الهرمية    | التفاصيل                                                                                                                                                                  |
| :------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| تسلسل `EnvironmentInjector`      | اضبط `EnvironmentInjector` في هذا التسلسل باستخدام `@Service()` أو مصفوفة `providers` في `ApplicationConfig`.                                                             |
| تسلسل `ElementInjector`          | يُنشأ ضمنيًا عند كل عنصر DOM. يكون `ElementInjector` فارغًا افتراضيًا ما لم تضبطه في خاصية `providers` في `@Directive()` أو `@Component()`.                                |

<docs-callout title="التطبيقات المعتمدة على NgModule">
في التطبيقات المعتمدة على `NgModule`، يمكنك توفير الـ dependencies عبر تسلسل `ModuleInjector` باستخدام التوصيف `@NgModule()` أو `@Injectable()`.
</docs-callout>

### `EnvironmentInjector`

يمكن ضبط `EnvironmentInjector` بإحدى طريقتين باستخدام:

- `@Service()`
- مصفوفة `providers` في `ApplicationConfig`

<docs-callout title="عملية tree shaking و@Service()">

استخدام الـ decorator `@Service()` أفضل من استخدام مصفوفة `providers` في `ApplicationConfig`. فمع `@Service`، يمكن لأدوات التحسين إجراء tree shaking، الذي يزيل الـ services التي لا يستخدمها تطبيقك. ويؤدي ذلك إلى أحجام أصغر للـ bundles.

وتفيد عملية tree shaking المكتبات بوجه خاص، لأن التطبيق الذي يستخدم المكتبة قد لا يحتاج إلى حقنها.

</docs-callout>

يُضبط `EnvironmentInjector` من خلال `ApplicationConfig.providers`.

وفّر الـ services باستخدام `@Service()` على النحو التالي:

```ts {highlight:[4]}
import {Service} from '@angular/core';

@Service() // <--provides this service in the root EnvironmentInjector
export class ItemService {
  name = 'telephone';
}
```

تحدد الـ decorators `@Service()` أو `@Injectable()` صنف (class) الـ service.

### ModuleInjector

في التطبيقات المعتمدة على `NgModule`، يمكن ضبط ModuleInjector بإحدى طريقتين باستخدام:

- الـ decorator `@Service()`،
- خاصية `providedIn` في `@Injectable()` للإشارة إلى `root` أو `platform`
- مصفوفة `providers` في `@NgModule()`

يُضبط `ModuleInjector` من خلال `@NgModule.providers` وخاصية `NgModule.imports`. و`ModuleInjector` هو دمج مسطَّح لكل مصفوفات (array) الـ providers التي يمكن الوصول إليها باتباع `NgModule.imports` بشكل تعاودي.

تُنشأ تسلسلات `ModuleInjector` الأبناء (child) عند الـ lazy loading لـ`@NgModules` أخرى.

### الـ platform injector {#platform-injector}

يوجد اثنان آخران من الـ injectors فوق `root`، هما `EnvironmentInjector` إضافي و`NullInjector()`.

لننظر كيف يعمل Angular bootstrap للتطبيق بالشيفرة التالية في `main.ts`:

```ts
bootstrapApplication(App, appConfig);
```

تنشئ الدالة `bootstrapApplication()` injector ابنًا (child) للـ platform injector، ويُضبط هذا الـ injector من خلال نسخة `ApplicationConfig`.
وهذا هو `EnvironmentInjector` المسمى `root`.

تنشئ الدالة `bootstrapApplication()` أيضًا الـ platform injector (أو تعيد استخدامه)، وهو يحتوي على dependencies خاصة بالمنصة.
ويتيح ذلك لعدة تطبيقات مشاركة إعدادات المنصة.
فعلى سبيل المثال، لا يملك المتصفح سوى شريط عنوان واحد، مهما كان عدد التطبيقات التي تشغّلها.
ويمكنك ضبط providers إضافية خاصة بالمنصة على مستوى المنصة بتمرير `extraProviders` باستخدام الدالة `platformBrowser()`.

الـ injector الأب (parent) التالي في التسلسل هو `NullInjector()`، وهو قمة الشجرة (tree).
إذا صعدت في الشجرة حتى صرت تبحث عن service في `NullInjector()`، فستحصل على خطأ ما لم تكن قد استخدمت `@Optional()`، لأن كل الطلبات (request) تنتهي آخر الأمر عند `NullInjector()` فيُرجع خطأ، أو يُرجع `null` في حالة `@Optional()`.
لمزيد من المعلومات عن `@Optional()`، راجع [قسم `@Optional()`](#optional) في هذا الدليل.

يمثل المخطط التالي العلاقة بين `ModuleInjector` المسمى `root` والـ injectors الآباء له كما تصفها الفقرات السابقة.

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
ولديك خيار إنشاء تسلسلات `EnvironmentInjector` كلما أُنشئ component محمَّل ديناميكيًا، كما يحدث مع الـ router الذي ينشئ تسلسلات `EnvironmentInjector` الأبناء.

تُمرَّر كل الطلبات صعودًا إلى الـ root injector، سواء أضبطته بنسخة `ApplicationConfig` الممررة إلى الدالة `bootstrapApplication()`، أم سجّلت كل الـ providers مع `root` في الـ services الخاصة بها.

<docs-callout title="@Injectable() مقابل ApplicationConfig">

إذا ضبطت provider على مستوى التطبيق كله في `ApplicationConfig` الخاص بـ`bootstrapApplication`، فإنه يتجاوز الـ provider المضبوط لـ`root` في الـ metadata لـ`@Injectable()`.
ويمكنك فعل ذلك لضبط provider غير افتراضي لـ service يتشاركه عدة تطبيقات.

إليك مثالًا على حالة يتضمن فيها إعداد الـ router [استراتيجية مواقع](guide/routing/common-router-tasks#locationstrategy-and-browser-url-styles) غير افتراضية بإدراج الـ provider الخاص بها في قائمة `providers` الخاصة بـ`ApplicationConfig`.

```ts
providers: [{provide: LocationStrategy, useClass: HashLocationStrategy}];
```

في التطبيقات المعتمدة على `NgModule`، اضبط الـ providers على مستوى التطبيق كله في `providers` الخاصة بـ`AppModule`.

</docs-callout>

### `ElementInjector`

ينشئ Angular تسلسلات `ElementInjector` ضمنيًا لكل عنصر (element) DOM.

يؤدي توفير service في الـ decorator `@Component()` باستخدام خاصيته `providers` أو `viewProviders` إلى ضبط `ElementInjector`.
فعلى سبيل المثال، يضبط الـ component `TestComponent` التالي `ElementInjector` بتوفير الـ service على النحو التالي:

```ts {highlight:[3]}
@Component({
  /* … */
  providers: [{ provide: ItemService, useValue: { name: 'lamp' } }]
})
export class TestComponent
```

HELPFUL: راجع قسم [قواعد التحليل](#resolution-rules) لفهم العلاقة بين شجرة `EnvironmentInjector` و`ModuleInjector` وشجرة `ElementInjector`.

عندما توفّر service في component، يصبح ذلك الـ service متاحًا عبر `ElementInjector` في نسخة ذلك الـ component.
وقد يكون مرئيًا أيضًا للـ components والـ directives الأبناء (child) وفقًا لقواعد الرؤية الموضحة في قسم [قواعد التحليل](#resolution-rules).

وعند تدمير نسخة الـ component، تُدمَّر نسخة الـ service معها.

#### `@Directive()` و`@Component()` {#directive-and-component}

الـ component نوع (type) خاص من الـ directives، وهذا يعني أنه كما يملك `@Directive()` خاصية `providers`، يملكها `@Component()` أيضًا.
ويعني ذلك أنه يمكن للـ directives وكذلك الـ components ضبط الـ providers باستخدام خاصية `providers`.
وعندما تضبط provider لـ component أو directive باستخدام خاصية `providers`، ينتمي ذلك الـ provider إلى `ElementInjector` الخاص بذلك الـ component أو الـ directive.
وتتشارك الـ components والـ directives الموجودة على العنصر (element) نفسه injector واحدًا.

## قواعد التحليل {#resolution-rules}

عند تحليل token لـ component أو directive، يحلله Angular على مرحلتين:

1. بالبحث في آبائه (parent) ضمن تسلسل `ElementInjector`.
2. بالبحث في آبائه ضمن تسلسل `EnvironmentInjector`.

عندما يصرّح component عن dependency، يحاول Angular تلبيته باستخدام `ElementInjector` الخاص به.
وإذا لم يكن الـ provider موجودًا في الـ injector الخاص بالـ component، فإنه يمرر الطلب (request) صعودًا إلى `ElementInjector` الخاص بالـ component الأب.

وتستمر الطلبات في الصعود حتى يجد Angular injector قادرًا على معالجة الطلب، أو تنفد تسلسلات `ElementInjector` العليا.

إذا لم يجد Angular الـ provider في أي من تسلسلات `ElementInjector`، يعود إلى العنصر (element) الذي صدر منه الطلب ويبحث في تسلسل `EnvironmentInjector`.
وإذا لم يجد Angular الـ provider بعد ذلك، يرمي خطأ.

إذا سجّلت provider للـ DI token نفسه في مستويات مختلفة، فإن أول provider يصادفه Angular هو الذي يستخدمه لتحليل الـ dependency.
فمثلًا، إذا كان الـ provider مسجَّلًا محليًا في الـ component الذي يحتاج إلى service،
فلن يبحث Angular عن provider آخر للـ service نفسه.

HELPFUL: في التطبيقات المعتمدة على `NgModule`، يبحث Angular في تسلسل `ModuleInjector` إذا لم يجد provider في تسلسلات `ElementInjector`.

## معدِّلات التحليل {#resolution-modifiers}

يمكن تعديل سلوك التحليل في Angular باستخدام `optional` و`self` و`skipSelf` و`host`.
مرّر أيًّا منها خيارًا إلى [`inject`](/api/core/inject) عند حقن الـ service، مثل `inject(FlowerService, {self: true})`.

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

يتيح `optional` لـ Angular اعتبار الـ service الذي تحقنه اختياريًا.
وبهذه الطريقة، إذا تعذّر تحليله وقت التشغيل (runtime)، يحلل Angular الـ service على أنه `null` بدلًا من رمي خطأ.
في المثال التالي، لم يُوفَّر الـ service `OptionalService` في الـ service ولا في `ApplicationConfig` ولا في `@NgModule()` ولا في صنف (class) الـ component، ولذلك فهو غير متاح في أي مكان من التطبيق.

```ts {header:"src/app/optional/optional.ts"}
export class Optional {
  public optional? = inject(OptionalService, {optional: true});
}
```

### `self`

استخدم `self` لكي ينظر Angular في `ElementInjector` الخاص بالـ component أو الـ directive الحالي فقط.

ومن حالات استخدام `self` المناسبة حقن service بشرط أن يكون متاحًا على الـ host element الحالي فقط.
ولتجنب الأخطاء في هذه الحالة، اجمع بين `self` و`optional`.

فعلى سبيل المثال، في `SelfNoData` التالي، لاحظ حقن `LeafService` بوصفه خاصية (property).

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

في هذا المثال، يوجد provider في الأب (parent)، وحقن الـ service سيُرجع القيمة، لكن حقنه مع `self` و`optional` سيُرجع `null` لأن `self` يطلب من الـ injector التوقف عن البحث عند الـ host element الحالي.

ويعرض مثال آخر صنف (class) الـ component مع provider لـ`FlowerService`.
في هذه الحالة، لا يبحث الـ injector أبعد من `ElementInjector` الحالي لأنه يجد `FlowerService` فيُرجع زهرة التوليب 🌷.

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
فمع `skipSelf`، يبدأ Angular البحث عن الـ service في `ElementInjector` الأب (parent) بدلًا من الحالي.
فلو كان `ElementInjector` الأب يستخدم قيمة السرخس <code>🌿</code> لـ`emoji`، وكانت لديك ورقة القيقب <code>🍁</code> في مصفوفة `providers` الخاصة بالـ component، فسيتجاهل Angular ورقة القيقب <code>🍁</code> ويستخدم السرخس <code>🌿</code>.

لرؤية ذلك في الشيفرة، افترض أن القيمة التالية لـ`emoji` هي التي يستخدمها الـ component الأب، كما في هذا الـ service:

```ts {header: 'leaf.service.ts'}
export class LeafService {
  emoji = '🌿';
}
```

تخيّل أن لديك في الـ component الابن (child) قيمة مختلفة، وهي ورقة القيقب 🍁، لكنك تريد استخدام قيمة الأب بدلًا منها.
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

في المثال التالي، يُحقن الـ service `Person` أثناء تهيئة الخاصية (property).
يطلب `skipSelf` من Angular تخطي الـ injector الحالي، ويمنع `optional` حدوث خطأ إذا كان الـ service `Person` يساوي `null`.

```ts
class Person {
  parent = inject(Person, {optional: true, skipSelf: true});
}
```

### `host`

<!-- TODO: Remove ambiguity between host and self. -->

يتيح لك `host` تعيين component ليكون المحطة الأخيرة في شجرة (tree) الـ injectors عند البحث عن الـ providers.

وحتى لو وُجدت نسخة من الـ service أعلى في الشجرة، فلن يواصل Angular البحث.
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

بما أن `Host` يستخدم الخيار `host`، فمهما كانت قيمة `flower.emoji` في الأب (parent) الخاص بـ`Host`، سيستخدم `Host` زهرة التوليب <code>🌷</code>.

### المعدِّلات مع الحقن عبر الـ constructor {#modifiers-with-constructor-injection}

كما عرضنا سابقًا، يمكن تعديل سلوك الحقن عبر الـ constructor باستخدام `@Optional()` و`@Self()` و`@SkipSelf()` و`@Host()`.

استورد أيًّا منها من `@angular/core` واستخدمه في الـ constructor الخاص بصنف (class) الـ component عند حقن الـ service.

```ts {header:"self-no-data.ts" highlight:[2]}
export class SelfNoData {
  constructor(@Self() @Optional() public leaf?: LeafService) {}
}
```

## البنية المنطقية للـ template {#logical-structure-of-the-template}

عندما توفّر الـ services في صنف (class) الـ component، تكون مرئية داخل شجرة `ElementInjector` بحسب مكان توفيرها وطريقته.

ويمنحك فهم البنية المنطقية الكامنة لـ template في Angular أساسًا لضبط الـ services، ومن ثَمّ التحكم في رؤيتها.

تُستخدم الـ components في الـ templates، كما في المثال التالي:

```html
<app-root> <app-child />; </app-root>
```

HELPFUL: عادةً ما تصرّح بالـ components والـ templates الخاصة بها في ملفات منفصلة.
ولفهم طريقة عمل نظام الحقن، يفيد النظر إليها من منظور شجرة (tree) منطقية مدمجة.
ويميّزها المصطلح _منطقية_ عن شجرة الـ view، وهي شجرة DOM الخاصة بتطبيقك.
ولتحديد مواضع الـ templates الخاصة بالـ components، يستخدم هذا الدليل العنصر الزائف `<#VIEW>`، وهو غير موجود فعليًا في شجرة الـ view، وإنما وُضع لأغراض النموذج الذهني فقط.

يوضح المثال التالي كيف تُدمج شجرتا الـ view الخاصتان بـ`<app-root>` و`<app-child>` في شجرة منطقية واحدة:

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

إن فهم فكرة الحد الفاصل `<#VIEW>` مهم بوجه خاص عند ضبط الـ services في صنف الـ component.

## مثال: توفير الـ services في `@Component()` {#example-providing-services-in-component}

تحدد طريقة توفيرك للـ services باستخدام الـ decorator `@Component()` (أو `@Directive()`) مدى رؤيتها.
توضح الأقسام التالية `providers` و`viewProviders` إضافةً إلى طرق تعديل رؤية الـ service باستخدام `skipSelf` و`host`.

يمكن لصنف (class) الـ component توفير الـ services بطريقتين:

| المصفوفات                     | التفاصيل                                       |
| :--------------------------- | :--------------------------------------------- |
| بمصفوفة `providers`          | `@Component({ providers: [SomeService] })`     |
| بمصفوفة `viewProviders`      | `@Component({ viewProviders: [SomeService] })` |

في الأمثلة أدناه، سترى الشجرة (tree) المنطقية لتطبيق Angular.
ولتوضيح كيف يعمل الـ injector في سياق الـ templates، تمثل الشجرة المنطقية بنية HTML الخاصة بالتطبيق.
فمثلًا، تُظهر الشجرة المنطقية أن `<child-component>` ابن (child) مباشر لـ`<parent-component>`.

في الشجرة المنطقية، سترى سمات (attribute) خاصة: `@Provide` و`@Inject` و`@ApplicationConfig`.
وهذه ليست سمات حقيقية، بل وُضعت لتوضيح ما يجري خلف الكواليس.

| سمة الـ service في Angular | التفاصيل                                                                                 |
| :------------------------ | :--------------------------------------------------------------------------------------- |
| `@Inject(Token)=>Value`   | إذا حُقن `Token` في هذا الموضع من الشجرة المنطقية، فستكون قيمته `Value`.                   |
| `@Provide(Token=Value)`   | تشير إلى أن `Token` موفَّر بالقيمة `Value` في هذا الموضع من الشجرة المنطقية.               |
| `@ApplicationConfig`      | توضح أنه ينبغي استخدام `EnvironmentInjector` احتياطي في هذا الموضع.                       |

### بنية التطبيق المثال {#example-app-structure}

يحتوي التطبيق المثال على `FlowerService` موفَّر في `root` بقيمة `emoji` هي زهرة الخطمي الحمراء <code>🌺</code>.

```ts {header:"flower.service.ts"}
@Service()
export class FlowerService {
  emoji = '🌺';
}
```

لنفترض تطبيقًا لا يحتوي إلا على `App` و`Child`.
سيبدو أبسط view ناتج كعناصر (element) HTML متداخلة (nested) كما يلي:

```html
<app-root>
  <!-- App selector -->
  <app-child> <!-- Child selector --> </app-child>
</app-root>
```

لكن خلف الكواليس، يستخدم Angular تمثيلًا منطقيًا للـ view على النحو التالي عند تحليل طلبات (request) الحقن:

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

يمثل `<#VIEW>` هنا نسخة من template.
ولاحظ أن لكل component `<#VIEW>` خاصًا به.

ويمكن أن تساعدك معرفة هذه البنية في تحديد طريقة توفير الـ services وحقنها، وتمنحك تحكمًا كاملًا في رؤية الـ services.

الآن، لنفترض أن `<app-root>` يحقن `FlowerService`:

```typescript
export class App {
  flower = inject(FlowerService);
}
```

أضف binding إلى الـ template `<app-root>` لعرض النتيجة:

```html
<p>Emoji from FlowerService: {{flower.emoji}}</p>
```

سيكون الناتج في الـ view:

```text {hideCopy}
Emoji from FlowerService: 🌺
```

وفي الشجرة (tree) المنطقية، يُمثَّل ذلك على النحو التالي:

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

عندما يطلب `<app-root>` الـ service `FlowerService`، تكون مهمة الـ injector تحليل الـ token `FlowerService`.
ويجري تحليل الـ token على مرحلتين:

1. يحدد الـ injector موضع بداية البحث في الشجرة المنطقية وموضع نهايته.
   يبدأ الـ injector من موضع البداية ويبحث عن الـ token في كل مستوى للـ view في الشجرة المنطقية.
   وإذا عُثر على الـ token، يُعاد.

1. إذا لم يُعثر على الـ token، يبحث الـ injector عن أقرب `EnvironmentInjector` أب (parent) ليفوّض الطلب إليه.

في المثال، تكون القيود كما يلي:

1. ابدأ من `<#VIEW>` التابع لـ`<app-root>` وانتهِ عند `<app-root>`.
   - عادةً تكون نقطة بداية البحث هي موضع الحقن.
     لكن في هذه الحالة `<app-root>` هو component. وللـ components التي تستخدم `@Component` وضع خاص لأنها تشمل أيضًا `viewProviders` الخاصة بها، ولهذا يبدأ البحث من `<#VIEW>` التابع لـ`<app-root>`.
     ولن يكون الأمر كذلك لـ directive مطابق في الموضع نفسه.
   - ويتصادف أن موضع النهاية هو الـ component نفسه، لأنه أعلى component في هذا التطبيق.

1. يعمل `EnvironmentInjector` الذي يوفّره `ApplicationConfig` كـ injector احتياطي عندما يتعذر العثور على الـ injection token في تسلسلات `ElementInjector`.

### استخدام مصفوفة `providers` {#using-the-providers-array}

الآن، أضف في صنف `Child` provider لـ`FlowerService` لتوضيح قواعد تحليل أكثر تعقيدًا في الأقسام القادمة:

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

وبما أن `FlowerService` صار موفَّرًا الآن في الـ decorator `@Component()`، فعندما يطلب `<app-child>` الـ service، لا يحتاج الـ injector إلى البحث أبعد من `ElementInjector` في `<app-child>`.
ولن يضطر إلى مواصلة البحث أبعد من ذلك في شجرة (tree) الـ injectors.

الخطوة التالية هي إضافة binding إلى الـ template `Child`.

```html
<p>Emoji from FlowerService: {{flower.emoji}}</p>
```

لعرض القيم الجديدة، أضف `<app-child>` إلى أسفل الـ template `App` حتى تظهر في الـ view أيضًا زهرة عباد الشمس:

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

عندما يطلب `<app-child>` الـ service `FlowerService`، يبدأ الـ injector بحثه من `<#VIEW>` التابع لـ`<app-child>` \(يُشمل `<#VIEW>` لأن الحقن يجري من `@Component()`\) وينتهي عند `<app-child>`.
في هذه الحالة، يُحلَّل `FlowerService` في مصفوفة `providers` الخاصة بـ`<app-child>` بقيمة عباد الشمس <code>🌻</code>.
ولا يحتاج الـ injector إلى البحث أبعد من ذلك في شجرة الـ injectors.
فهو يتوقف حالما يجد `FlowerService` ولا يرى زهرة الخطمي الحمراء <code>🌺</code> أبدًا.

### استخدام مصفوفة `viewProviders` {#using-the-viewproviders-array}

استخدم مصفوفة `viewProviders` طريقةً أخرى لتوفير الـ services في الـ decorator `@Component()`.
يؤدي استخدام `viewProviders` إلى جعل الـ services مرئية في `<#VIEW>`.

HELPFUL: الخطوات هي نفسها كما في استخدام مصفوفة `providers`، باستثناء استخدام مصفوفة `viewProviders` بدلًا منها.

للحصول على تعليمات خطوة بخطوة، تابع هذا القسم.
وإذا كان بإمكانك إعداده بنفسك، فانتقل مباشرة إلى [تعديل إتاحة الـ service](#visibility-of-provided-tokens).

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

أضف bindings إلى الـ templates `Child` و`App`.
في الـ template `Child`، أضف الـ binding التالي:

```html
<p>Emoji from AnimalService: {{animal.emoji}}</p>
```

وأضف الشيء نفسه إلى الـ template `App`:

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

الشجرة (tree) المنطقية لمثال `viewProviders` هذا هي كما يلي:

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

وكما في مثال `FlowerService`، وُفِّر `AnimalService` في الـ decorator `@Component()` الخاص بـ`<app-child>`.
وهذا يعني أنه لما كان الـ injector يبحث أولًا في `ElementInjector` الخاص بالـ component، فإنه يجد قيمة `AnimalService` وهي الكلب <code>🐶</code>.
ولا يحتاج إلى مواصلة البحث في شجرة `ElementInjector`، ولا إلى البحث في `ModuleInjector`.

### `providers` مقابل `viewProviders` {#providers-vs-viewproviders}

يشبه الحقل `viewProviders` من الناحية المفاهيمية `providers`، لكن هناك فرقًا ملحوظًا واحدًا.
فالـ providers في `viewProviders` لا تكون مرئية إلا داخل الـ view الخاص بالـ component نفسه، ولا يستطيع المحتوى المُسقَط في الـ component عبر `<ng-content>` رؤيتها.

لرؤية الفرق بين استخدام `providers` و`viewProviders`، أضف component آخر إلى المثال وسمِّه `Inspector`.
سيكون `Inspector` ابنًا (child) لـ`Child`.
في `inspector.ts`، احقن `FlowerService` و`AnimalService` أثناء تهيئة الخصائص (property):

```typescript
export class Inspector {
  flower = inject(FlowerService);
  animal = inject(AnimalService);
}
```

لا تحتاج إلى مصفوفة `providers` أو `viewProviders`.
بعد ذلك، أضف في `inspector.html` الترميز نفسه المستخدم في الـ components السابقة:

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

يتيح لك `<ng-content>` تنفيذ الـ content projection، ووضع `<app-inspector>` داخل الـ template `Child` يجعل `Inspector` component ابنًا لـ`Child`.

بعد ذلك، أضف ما يلي إلى `app.html` للاستفادة من الـ content projection.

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

توضح هذه الـ bindings الأربعة الفرق بين `providers` و`viewProviders`.
تذكّر أن رمز الكلب التعبيري <code>🐶</code> مصرَّح عنه داخل `<#VIEW>` الخاص بـ`Child` وغير مرئي للمحتوى المُسقَط.
وبدلًا من ذلك، يرى المحتوى المُسقَط الحوت <code>🐳</code>.

قد تتساءل لماذا لا يزال `<app-inspector>` المُسقَط قادرًا على رؤية <code>🐳</code>، وهو `AnimalService` الموفَّر في الـ root.
والسبب أن الـ dependency injection في Angular يتتبع **المكان الذي صُرِّح فيه عن الـ component**، لا المكان الذي ينتهي فيه عرضه.
فـ`<app-inspector>` يعيش في الـ template `App`، داخل `<#VIEW>` الخاص بـ`App`، ولذلك لا يمر بحثه أبدًا عبر `<#VIEW>` الخاص بـ`Child`.
وإسقاطه داخل `Child` يقطع وصوله إلى `viewProviders` الخاصة بـ`Child` (<code>🐶</code>)، لكن `AnimalService` الموفَّر في الـ root (<code>🐳</code>) يظل الوصول إليه ممكنًا بالصعود في الشجرة (tree).

أما في القسم التالي من الناتج، فإن `Inspector` component ابن فعلي لـ`Child`، وهو داخل `<#VIEW>`، ولذلك عندما يطلب `AnimalService` يرى الكلب <code>🐶</code>.

سيبدو `AnimalService` في الشجرة المنطقية هكذا:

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

يحصل `<app-inspector>` المُسقَط على <code>🐳</code> لأن <code>🐶</code> تنتمي إلى الـ view الخاص بـ`Child` ولا يستطيع المحتوى المُسقَط الوصول إليها.
وتكون <code>🐳</code> متاحة لأن `<app-inspector>` صُرِّح عنه في الـ template `App`، ولذلك لا يزال بإمكانه الصعود إلى `AnimalService` الموفَّر في الـ root.

أما `<app-inspector>` الموجود مباشرة داخل الـ template `Child` (غير المُسقَط) فيحصل على <code>🐶</code>، لأنه داخل `<#VIEW>`، فلا يوجد حد يعبره.

### منح المحتوى المُسقَط الوصول إلى الـ view injector {#giving-projected-content-access-to-a-view-injector}

لا يستطيع المحتوى المُسقَط باستخدام `<ng-content>` رؤية `viewProviders` الخاصة بالـ component، لأن Angular يحلل الحقن استنادًا إلى الـ injector الذي صُرِّح فيه عن المحتوى، لا الموضع الذي يُعرض فيه.

وعندما تريد تحديدًا أن يصل المحتوى المُسقَط إلى service على مستوى الـ view، أو إلى نسخة الـ component المُسقِط نفسه، فاقبل المحتوى على هيئة template بدلًا من `<ng-content>` واعرضه بـ injector صريح.

حدّث `Child` ليوفّر `AnimalService` في `viewProviders`، ويستعلم عن الـ template المُسقَط، ويعرضه عبر [`NgTemplateOutlet`](/api/common/NgTemplateOutlet) مع ضبط `ngTemplateOutletInjector` على injector يستطيع رؤية ذلك الـ service:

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

ينشئ `Child` الآن `<app-inspector>` عند الـ outlet باستخدام الـ injector الخاص به، فيُحلَّل `AnimalService` إلى الكلب <code>🐶</code> مع أن الترميز مكتوب في الـ template `App`. والثمن هو قليل من الترميز الإضافي على الجانبين مقارنةً بـ`<ng-content>`.

### رؤية الـ tokens الموفَّرة {#visibility-of-provided-tokens}

تؤثر الـ decorators الخاصة بالرؤية في موضع بداية البحث عن الـ injection token وموضع نهايته في الشجرة (tree) المنطقية.
ولتحقيق ذلك، ضع إعداد الرؤية في موضع الحقن، أي عند استدعاء `inject()`، لا في موضع التصريح.

لتغيير الموضع الذي يبدأ منه الـ injector البحث عن `FlowerService`، أضف `skipSelf` إلى استدعاء `inject()` في `<app-child>` حيث يُحقن `FlowerService`.
وهذا الاستدعاء هو مهيِّئ خاصية (property) في `<app-child>` كما يظهر في `child.ts`:

```typescript
flower = inject(FlowerService, {skipSelf: true});
```

مع `skipSelf`، لا يبحث الـ injector الخاص بـ`<app-child>` في نفسه عن `FlowerService`.
بل يبدأ الـ injector البحث عن `FlowerService` في `ElementInjector` الخاص بـ`<app-root>`، حيث لا يجد شيئًا.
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

مع أن `<app-child>` يوفّر عباد الشمس <code>🌻</code>، يعرض التطبيق الخطمي الأحمر <code>🌺</code> لأن `skipSelf` يجعل الـ injector الحالي (`app-child`) يتخطى نفسه وينظر إلى أبيه (parent).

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

هنا الـ services وقيمها هي نفسها، لكن `host` يمنع الـ injector من البحث أبعد من `<#VIEW>` عن `FlowerService`، فلا يجده ويُرجع `null`.

### `skipSelf` و`viewProviders` {#skipself-and-viewproviders}

تذكّر أن `<app-child>` يوفّر `AnimalService` في مصفوفة `viewProviders` بقيمة الكلب <code>🐶</code>.
وبما أن الـ injector لا يحتاج إلا إلى النظر في `ElementInjector` الخاص بـ`<app-child>` للعثور على `AnimalService`، فإنه لا يرى الحوت <code>🐳</code> أبدًا.

وكما في مثال `FlowerService`، إذا أضفت `skipSelf` إلى `inject()` الخاص بـ`AnimalService`، فلن يبحث الـ injector في `ElementInjector` الخاص بـ`<app-child>` الحالي عن `AnimalService`.
بل سيبدأ الـ injector من `ElementInjector` الخاص بـ`<app-root>`.

```typescript
@Component({
  selector: 'app-child',
  …
  viewProviders: [
    { provide: AnimalService, useValue: { emoji: '🐶' } },
  ],
})
```

تبدو الشجرة (tree) المنطقية هكذا مع `skipSelf` في `<app-child>`:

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

مع `skipSelf` في `<app-child>`، يبدأ الـ injector بحثه عن `AnimalService` في `ElementInjector` الخاص بـ`<app-root>` فيجد الحوت 🐳.

### `host` و`viewProviders` {#host-and-viewproviders}

إذا استخدمت `host` وحده لحقن `AnimalService`، تكون النتيجة الكلب <code>🐶</code> لأن الـ injector يجد `AnimalService` في `<#VIEW>` الخاص بـ`<app-child>` نفسه.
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

يجعل `host: true` الـ injector يبحث حتى يصل إلى حافة `<#VIEW>`.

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

أضف مصفوفة `viewProviders` فيها حيوان ثالث، وهو القنفذ <code>🦔</code>، إلى الـ metadata لـ`@Component()` في `app.ts`:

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

عند تطبيق `host` و`skipSelf` على `FlowerService`، الموجود في مصفوفة `providers`، كانت النتيجة `null` لأن `skipSelf` يبدأ البحث في الـ injector الخاص بـ`<app-child>`، لكن `host` يوقف البحث عند `<#VIEW>`، حيث لا يوجد `FlowerService`
وفي الشجرة (tree) المنطقية، يمكنك أن ترى أن `FlowerService` مرئي في `<app-child>`، لا في `<#VIEW>` الخاص به.

أما `AnimalService`، الموفَّر في مصفوفة `viewProviders` في `App`، فهو مرئي.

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

يجعل `skipSelf` الـ injector يبدأ بحثه عن `AnimalService` من `<app-root>`، لا من `<app-child>` الذي صدر منه الطلب (request)، ويوقف `host` البحث عند `<#VIEW>` الخاص بـ`<app-root>`.
وبما أن `AnimalService` موفَّر عبر مصفوفة `viewProviders`، يجد الـ injector القنفذ <code>🦔</code> في `<#VIEW>`.

## مثال: حالات استخدام `ElementInjector` {#example-elementinjector-use-cases}

تتيح القدرة على ضبط provider أو أكثر في مستويات مختلفة إمكانات مفيدة.

### سيناريو: عزل الـ service {#scenario-service-isolation}

قد تدفعك أسباب معمارية إلى تقييد الوصول إلى service بمجال التطبيق الذي ينتمي إليه.
فمثلًا، لنفترض أننا نبني `VillainsList` لعرض قائمة من الأشرار.
وهي تحصل على أولئك الأشرار من `VillainsService`.

إذا وفّرت `VillainsService` في الـ root `AppModule`، فسيصبح `VillainsService` مرئيًا في كل مكان من التطبيق.
وإذا عدّلت `VillainsService` لاحقًا، فقد تُعطّل شيئًا في components أخرى بدأت تعتمد على هذا الـ service عن طريق الخطأ.

بدلًا من ذلك، ينبغي أن توفّر `VillainsService` في `providers` ضمن الـ metadata الخاص بـ`VillainsList` هكذا:

```typescript
@Component({
  selector: 'app-villains-list',
  templateUrl: './villains-list.html',
  providers: [VillainsService],
})
export class VillainsList {}
```

بتوفير `VillainsService` في الـ metadata لـ`VillainsList` دون أي مكان آخر، يصبح الـ service متاحًا فقط في `VillainsList` وشجرة (tree) الـ components الفرعية الخاصة بها.

يُعد `VillainsService` نسخة وحيدة (singleton) بالنسبة إلى `VillainsList` لأنه صُرِّح عنه هناك.
وما دامت `VillainsList` لم تُدمَّر، ستبقى نسخة `VillainsService` نفسها، لكن إذا وُجدت عدة نسخ من `VillainsList`، فستحصل كل نسخة من `VillainsList` على نسختها الخاصة من `VillainsService`.

### سيناريو: جلسات تحرير متعددة {#scenario-multiple-edit-sessions}

تتيح تطبيقات كثيرة للمستخدمين العمل على عدة مهام مفتوحة في الوقت نفسه.
فمثلًا، في تطبيق لإعداد الضرائب، قد يعمل مُعِدّ الإقرارات على عدة إقرارات ضريبية، متنقلًا بينها طوال اليوم.

لتوضيح هذا السيناريو، تخيّل `HeroList` تعرض قائمة من الأبطال الخارقين.

لفتح الإقرار الضريبي لأحد الأبطال، ينقر مُعِدّ الإقرارات على اسم البطل، فيُفتح component لتحرير ذلك الإقرار.
ويُفتح الإقرار الضريبي لكل بطل محدد في الـ component الخاص به، ويمكن فتح عدة إقرارات في الوقت نفسه.

يتمتع كل component خاص بإقرار ضريبي بالخصائص (property) التالية:

- يمثل جلسة تحرير خاصة بإقراره الضريبي
- يمكنه تغيير إقرار ضريبي دون التأثير في إقرار في component آخر
- لديه القدرة على حفظ التغييرات على إقراره الضريبي أو إلغائها

لنفترض أن `HeroTaxReturnEditor` يحتوي على منطق لإدارة التغييرات واستعادتها.
ستكون تلك مهمة بسيطة في حالة إقرار ضريبي لبطل.
أما في العالم الحقيقي، مع نموذج بيانات غني للإقرار الضريبي، فستكون إدارة التغييرات معقدة.
ويمكنك تفويض تلك الإدارة إلى service مساعد، كما يفعل هذا المثال.

يحفظ `HeroTaxReturnService` إقرار `HeroTaxReturn` واحدًا في الـ cache، ويتتبّع التغييرات عليه، ويمكنه حفظه أو استعادته.
كما يفوّض إلى `HeroService`، وهو نسخة وحيدة على مستوى التطبيق كله، ويحصل عليه بالحقن.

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

يصل _الإقرار المطلوب تحريره_ عبر الـ signal input `taxReturn`.
ويهيّئ `effect` نسخة `HeroTaxReturnService` الخاصة بالـ component بالإقرار الوارد كلما تغيّر الـ input.
ويُرجع الـ getter في الـ service دائمًا ما يقول الـ service إنه الحالة (state) الحالية للبطل.
كما يطلب الـ component من الـ service حفظ هذا الإقرار الضريبي واستعادته.

لن ينجح هذا إذا كان الـ service نسخة وحيدة على مستوى التطبيق كله.
إذ سيتشارك كل component نسخة الـ service نفسها، وسيكتب كل component فوق الإقرار الضريبي الخاص ببطل آخر.

لمنع ذلك، اضبط الـ injector على مستوى الـ component لـ`HeroTaxReturnEditor` ليوفّر الـ service، باستخدام خاصية `providers` في الـ metadata الخاص بالـ component.

```typescript
providers: [HeroTaxReturnService];
```

لدى `HeroTaxReturnEditor` provider خاص به لـ`HeroTaxReturnService`.
وتذكّر أن لكل _نسخة_ من الـ component injector خاصًا بها.
ويضمن توفير الـ service على مستوى الـ component أن تحصل _كل_ نسخة من الـ component على نسخة خاصة من الـ service. وهذا يضمن ألا يُكتب فوق أي إقرار ضريبي.

HELPFUL: تعتمد بقية شيفرة السيناريو على ميزات وتقنيات أخرى في Angular يمكنك التعرف عليها في مواضع أخرى من التوثيق.

### سيناريو: الـ providers المتخصصة {#scenario-specialized-providers}

من الأسباب الأخرى لتوفير service مرة أخرى في مستوى آخر أن تُحلّ محله تنفيذًا _أكثر تخصصًا_ لذلك الـ service، في مستوى أعمق من شجرة (tree) الـ components.

فمثلًا، تخيّل component `Car` يتضمن معلومات service الإطارات ويعتمد على services أخرى لتوفير مزيد من التفاصيل عن السيارة.

يستخدم الـ root injector، المشار إليه بـ(A)، providers _عامة_ لتفاصيل `CarService` و`EngineService`.

1. الـ component `Car` (A). يعرض الـ component (A) بيانات service الإطارات الخاصة بسيارة، ويحدد services عامة لتوفير مزيد من المعلومات عنها.

2. الـ component الابن (child) (B). يعرّف الـ component (B) providers خاصة به و_متخصصة_ لـ`CarService` و`EngineService` تملك قدرات خاصة تناسب ما يجري في الـ component (B).

3. الـ component الابن (C)، وهو ابن للـ component (B). يعرّف الـ component (C) provider خاصًا به و_أكثر تخصصًا_ لـ`CarService`.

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

خلف الكواليس، ينشئ كل component الـ injector الخاص به بصفر أو واحد أو أكثر من الـ providers المعرَّفة لذلك الـ component نفسه.

عندما تحلل نسخة من `Car` في أعمق component (C)، ينتج الـ injector الخاص به:

- نسخة من `Car` يحللها الـ injector (C)
- `Engine` يحلله الـ injector (B)
- و`Tires` الخاصة به يحللها الـ root injector (A).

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

## المزيد عن الـ dependency injection {#more-on-dependency-injection}

<docs-pill-row>
  <docs-pill href="/guide/di/defining-dependency-providers" title="الـ DI providers"/>
</docs-pill-row>
