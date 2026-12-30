# الـ APIs المساعدة للاختبار

NOTE: بينما يجري تحديث هذا الدليل ليناسب Vitest، تُعرض حاليًا بعض الأوصاف والأمثلة الخاصة بالـ APIs المساعدة في سياق Karma/Jasmine. ونعمل بنشاط على توفير ما يقابلها في Vitest وإرشادات محدَّثة حيثما ينطبق ذلك.

تصف هذه الصفحة أكثر ميزات الاختبار فائدةً في Angular.

تشمل أدوات الاختبار المساعدة في Angular الصنف `TestBed` و`ComponentFixture` وعددًا قليلًا من الدوال (function) التي تتحكم في بيئة الاختبار.
ويُتناول الصنفان (class) [`TestBed`](#testbed-class-summary) و[`ComponentFixture`](#the-componentfixture) كلٌّ على حدة.

إليك ملخصًا للدوال المستقلة، مرتبةً حسب فائدتها المرجّحة:

| الدالة       | التفاصيل                                                                                                                                                                                                                                                       |
| :----------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`inject`]   | تحقن service أو أكثر من الـ injector الحالي لـ `TestBed` في دالة اختبار. ولا يمكنها حقن service يوفّره الـ component نفسه. راجع مناقشة [debugElement.injector](guide/testing/components-scenarios#get-injected-services). |
| `getTestBed` | تحصل على النسخة الحالية من `TestBed`. وهي غير ضرورية عادةً لأن دوال الصنف الثابتة في `TestBed` تكون كافية في العادة. وتكشف نسخة `TestBed` بضعة أعضاء نادرة الاستخدام غير متاحة كدوال ثابتة.         |

للتعامل مع السيناريوهات غير المتزامنة (asynchronous) المعقدة أو لاختبار التطبيقات القديمة المعتمدة على Zone.js، راجع دليل [أدوات اختبار Zone.js المساعدة](guide/testing/zone-js-testing-utilities).

## ملخص الصنف `TestBed` {#testbed-class-summary}

الصنف `TestBed` هو أحد أدوات الاختبار المساعدة الرئيسية في Angular.
والـ API الخاص به كبير جدًا وقد يبدو مربكًا إلى أن تستكشفه شيئًا فشيئًا.
اقرأ الجزء الأول من هذا الدليل أولًا لتتعرف على الأساسيات قبل محاولة استيعاب الـ API كاملًا.

تعريف الـ module المُمرَّر إلى `configureTestingModule` هو مجموعة جزئية من خصائص (property) الـ metadata لـ `@NgModule`.

```ts
type TestModuleMetadata = {
  providers?: any[];
  declarations?: any[];
  imports?: any[];
  schemas?: Array<SchemaMetadata | any[]>;
};
```

تأخذ كل دالة (function) تجاوز معاملًا (parameter) من النوع `MetadataOverride<T>` حيث `T` هو نوع الـ metadata المناسب للدالة، أي معامل `@NgModule` أو `@Component` أو `@Directive` أو `@Pipe`.

```ts
type MetadataOverride<T> = {
  add?: Partial<T>;
  remove?: Partial<T>;
  set?: Partial<T>;
};
```

يتألف الـ API الخاص بـ `TestBed` من دوال صنف (class) ثابتة تُحدِّث نسخة _عمومية_ (global) من `TestBed` أو تشير إليها.

وداخليًا، تغطي جميع الدوال الثابتة دوال نسخة `TestBed` الحالية في وقت التشغيل (runtime)، وهي النسخة نفسها التي تُرجعها الدالة `getTestBed()`.

استدعِ دوال `TestBed` _داخل_ `beforeEach()` لضمان بداية جديدة قبل كل اختبار على حدة.

إليك أهم الدوال الثابتة، مرتبةً حسب فائدتها المرجّحة.

| الدوال                   | التفاصيل                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| :----------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `configureTestingModule` | تُنشئ طبقات الإعداد الخاصة بالاختبار [بيئة الاختبار الأولية](guide/testing) والـ testing module الافتراضي. ويُهيَّأ الـ testing module الافتراضي بالعناصر التصريحية الأساسية وبعض بدائل الـ services في Angular التي يحتاجها كل مُختبِر. <br /> استدعِ `configureTestingModule` لضبط إعداد الـ testing module لمجموعة معينة من الاختبارات بإضافة الاستيرادات والتصريحات \(للـ components والـ directives والـ pipes\) والـ providers وإزالتها.                                                                                               |
| `compileComponents`      | تترجم الـ testing module بشكل غير متزامن (asynchronous) بعد أن تنتهي من إعداده. **يجب** أن تستدعي هذه الدالة إذا كان لدى _أي_ من الـ components في الـ testing module موارد تُحمَّل بشكل غير متزامن (مثل كتل @defer).                                                                                                                                                                                                                                                                                                                                       |
| `createComponent<T>`     | تنشئ نسخة من component من النوع `T` استنادًا إلى إعداد `TestBed` الحالي. وبعد استدعاء `createComponent`، يُجمَّد إعداد `TestBed` طوال مدة مواصفة الاختبار الحالية.                                                                                                                                                                                                                                                                                                                                                 |
| `overrideComponent`      | تستبدل الـ metadata لصنف الـ component المعطى، الذي قد يكون متداخلًا بعمق داخل module داخلي.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `overrideDirective`      | تستبدل الـ metadata لصنف الـ directive المعطى، الذي قد يكون متداخلًا بعمق داخل module داخلي.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `overridePipe`           | تستبدل الـ metadata لصنف الـ pipe المعطى، الذي قد يكون متداخلًا بعمق داخل module داخلي.                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `overrideModule`         | تستبدل الـ metadata لـ `NgModule` المعطى. تذكّر أن الـ modules يمكنها استيراد modules أخرى. ويمكن للدالة `overrideModule` أن تصل إلى أعماق الـ testing module الحالي لتعديل إحدى هذه الـ modules الداخلية.                                                                                                                                                                                                                                                                                                                                              |
| `inject`                 | تسترجع service من الـ injector الحالي لـ `TestBed`. وغالبًا ما تكون الدالة `inject` كافية لهذا الغرض. لكن `inject` ترمي خطأً إذا لم تتمكن من توفير الـ service. <br /> وماذا لو كان الـ service اختياريًا؟ <br /> تأخذ الدالة `TestBed.inject()` معاملًا ثانيًا اختياريًا، وهو الكائن المطلوب إرجاعه إذا لم يتمكن Angular من العثور على الـ provider \(`null` في هذا المثال\): `expect(TestBed.inject(NotProvided, null)).toBeNull();` وبعد استدعاء `TestBed.inject`، يُجمَّد إعداد `TestBed` طوال مدة مواصفة الاختبار الحالية. |
| `initTestEnvironment`    | تهيّئ بيئة الاختبار لتشغيل الاختبارات بأكمله. <br /> تستدعيها طبقات إعداد الاختبار نيابةً عنك، لذا نادرًا ما يكون هناك سبب لاستدعائها بنفسك. <br /> استدعِ هذه الدالة _مرة واحدة بالضبط_. ولتغيير هذا الإعداد الافتراضي في منتصف تشغيل الاختبارات، استدعِ `resetTestEnvironment` أولًا. <br /> حدد الـ testing module الافتراضي لـ Angular و`PlatformRef`. وتتوفر بدائل لمنصات غير المتصفح بالصيغة العامة `@angular/platform-<platform_name>/testing`.                                                                  |
| `resetTestEnvironment`   | تعيد ضبط بيئة الاختبار الأولية، بما فيها الـ testing module الافتراضي.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

لا تغطي دوال _الصنف_ الثابتة في `TestBed` بعضًا من دوال نسخة `TestBed`.
ونادرًا ما تحتاج إليها.

## `ComponentFixture` {#the-componentfixture}

تنشئ `TestBed.createComponent<T>` نسخة من الـ component `T` وتُرجع `ComponentFixture` محدد الأنواع (strongly typed) لذلك الـ component.

وتوفّر خصائص (property) ودوال (function) `ComponentFixture` إمكانية الوصول إلى الـ component وتمثيله في الـ DOM وجوانب من بيئة Angular الخاصة به.

### خصائص `ComponentFixture` {#componentfixture-properties}

إليك أهم الخصائص (property) للمُختبِرين، مرتبةً حسب فائدتها المرجّحة.

| الخصائص             | التفاصيل                                                                                                                                                                                                                                                                                    |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `componentInstance` | نسخة صنف الـ component التي أنشأتها `TestBed.createComponent`.                                                                                                                                                                                                                 |
| `debugElement`      | الكائن `DebugElement` المرتبط بالعنصر الجذر للـ component. <br /> يوفّر `debugElement` نظرة متعمقة إلى الـ component وعنصر DOM الخاص به أثناء الاختبار وتصحيح الأخطاء. وهو خاصية بالغة الأهمية للمُختبِرين. وتُتناول أهم أعضائه [أدناه](#debugelement). |
| `nativeElement`     | عنصر DOM الأصلي في جذر الـ component.                                                                                                                                                                                                                                      |
| `changeDetectorRef` | الكائن `ChangeDetectorRef` الخاص بالـ host view للـ component، لا الخاص بالـ component نفسه. راجع [استخدام Zoneless في `TestBed`](guide/zoneless#using-zoneless-in-testbed).                                                                                                                           |

### دوال `ComponentFixture` {#componentfixture-methods}

تجعل دوال الـ _fixture_ إطار Angular ينفّذ مهام معينة على شجرة الـ components.
استدعِ هذه الدوال لتشغيل سلوك Angular استجابةً لإجراء مستخدم مُحاكى.

إليك أكثر الدوال فائدةً للمُختبِرين.

| الدوال              | التفاصيل                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `detectChanges`     | تشغّل دورة change detection للـ component. <br /> استدعِها لتهيئة الـ component \(تستدعي `ngOnInit`\) وبعد أن تغيّر شيفرة الاختبار قيم خصائص الـ component المرتبطة بالبيانات. لا يستطيع Angular أن يرى أنك غيّرت `personComponent.name` ولن يحدّث الـ binding الخاص بـ `name` حتى تستدعي `detectChanges`. <br /> وتشغّل بعد ذلك `checkNoChanges` للتأكد من عدم وجود تحديثات دائرية، ما لم تُستدعَ بالصيغة `detectChanges(false)`؛                                                                                                           |
| `autoDetectChanges` | اضبطها على `true` عندما تريد أن يكشف الـ fixture التغييرات تلقائيًا. <br /> عندما يكون الكشف التلقائي `true`، يستدعي الـ test fixture الدالة `detectChanges` فور إنشاء الـ component. ثم يستمع لأحداث المنطقة (zone) ذات الصلة ويستدعي `detectChanges` تبعًا لذلك. وعندما تعدّل شيفرة الاختبار قيم خصائص الـ component مباشرةً، فالأرجح أنك ستظل بحاجة إلى استدعاء `fixture.detectChanges` لتشغيل تحديثات الـ data binding. <br /> القيمة الافتراضية `true` مع الـ zoneless change detection (وهو الافتراضي في `TestBed`) و`false` مع الـ change detection المعتمد على Zone. |
| `checkNoChanges`    | تُجري دورة change detection للتأكد من عدم وجود تغييرات معلَّقة. وترمي استثناءً إذا وُجدت.                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `isStable`          | إذا كان الـ fixture _مستقرًا_ حاليًا، تُرجع `true`. وإذا كانت هناك مهام غير متزامنة لم تكتمل، تُرجع `false`.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `whenStable`        | تُرجع promise يُحَلّ عندما يصبح الـ fixture مستقرًا. <br /> لاستئناف الاختبار بعد اكتمال نشاط غير متزامن أو change detection غير متزامن، اربط هذا الـ promise. راجع [whenStable](guide/testing/components-scenarios#whenstable).                                                                                                                                                                                                                                                                                                                          |
| `destroy`           | تؤدي إلى تدمير الـ component.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

#### `DebugElement`

يوفّر `DebugElement` رؤى بالغة الأهمية حول تمثيل الـ component في الـ DOM.

انطلاقًا من `DebugElement` الخاص بالـ component الجذر للاختبار، الذي يُرجعه `fixture.debugElement`، يمكنك التنقل \(والاستعلام\) في كامل أشجار العناصر (element) والـ components الفرعية للـ fixture.

إليك أكثر أعضاء `DebugElement` فائدةً للمُختبِرين، مرتبةً تقريبًا حسب الفائدة:

| الأعضاء               | التفاصيل                                                                                                                                                                                                                                                                                                                                          |
| :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `nativeElement`       | عنصر DOM المقابل في المتصفح                                                                                                                                                                                                                                                                                                    |
| `query`               | استدعاء `query(predicate: Predicate<DebugElement>)` يُرجع أول `DebugElement` يطابق المسند (predicate) على أي عمق في الشجرة الفرعية.                                                                                                                                                                                                    |
| `queryAll`            | استدعاء `queryAll(predicate: Predicate<DebugElement>)` يُرجع جميع `DebugElements` المطابقة للمسند على أي عمق في الشجرة الفرعية.                                                                                                                                                                                                          |
| `injector`            | الـ dependency injector المضيف. فمثلًا، الـ injector الخاص بنسخة الـ component للعنصر الجذر.                                                                                                                                                                                                                                                      |
| `componentInstance`   | نسخة الـ component الخاصة بالعنصر، إن وُجدت.                                                                                                                                                                                                                                                                                            |
| `context`             | كائن يوفّر سياق الأب لهذا العنصر. وغالبًا ما يكون نسخة component سلف تحكم هذا العنصر. <br /> عندما يتكرر عنصر داخل كتلة `@for`، يكون السياق كائن `RepeaterContext`، وخاصيته `$implicit` هي قيمة نسخة الصف. مثل `hero` في `@for(hero of heroes; ...)`. |
| `children`            | أبناء `DebugElement` المباشرون. تنقّل في الشجرة بالنزول عبر `children`. ويحتوي `DebugElement` أيضًا على `childNodes`، وهي قائمة من كائنات `DebugNode`. ويشتق `DebugElement` من كائنات `DebugNode`، وغالبًا ما يكون عدد العقد أكبر من عدد العناصر. ويمكن للمُختبِرين عادةً تجاهل العقد العادية.                                               |
| `parent`              | الأب من نوع `DebugElement`. ويكون Null إذا كان هذا هو العنصر الجذر.                                                                                                                                                                                                                                                                                    |
| `name`                | اسم وسم العنصر، إذا كان عنصرًا.                                                                                                                                                                                                                                                                                                      |
| `triggerEventHandler` | تطلق الحدث باسمه إذا كان هناك مستمع مقابل في مجموعة `listeners` الخاصة بالعنصر. والمعامل الثاني هو _كائن الحدث_ الذي يتوقعه المعالج. <br /> إذا لم يكن للحدث مستمع أو كانت هناك مشكلة أخرى، ففكّر في استدعاء `nativeElement.dispatchEvent(eventObject)`.                               |
| `listeners`           | الـ callbacks المرفقة بخصائص `@Output` للـ component و/أو بخصائص أحداث العنصر.                                                                                                                                                                                                                                           |
| `providerTokens`      | الـ tokens المستخدمة في البحث في الـ injector الخاص بهذا الـ component. وتشمل الـ component نفسه إضافةً إلى الـ tokens التي يدرجها الـ component في الـ metadata `providers` الخاصة به.                                                                                                                                                                                                    |
| `references`          | قاموس الكائنات المرتبطة بمتغيرات الـ template المحلية \(مثل `#foo`\)، مفهرسًا باسم المتغير المحلي.                                                                                                                                                                                                                       |

تأخذ الدالتان `DebugElement.query(predicate)` و`DebugElement.queryAll(predicate)` مسندًا يرشّح الشجرة الفرعية للعنصر المصدر بحثًا عن `DebugElement` المطابقة.

والمسند هو أي دالة تأخذ `DebugElement` وتُرجع قيمة _صادقة_ (truthy).
يعثر المثال التالي على جميع `DebugElements` التي لها مرجع إلى متغير (variable) template محلي اسمه "content":

```ts
// Filter for DebugElements with a #content reference
const contentRefs = el.queryAll((de) => de.references['content']);
```

يحتوي الصنف `By` في Angular على ثلاث دوال ثابتة للمسندات الشائعة:

| الدالة الثابتة            | التفاصيل                                                                   |
| :------------------------ | :------------------------------------------------------------------------- |
| `By.all`                  | تُرجع جميع العناصر                                                         |
| `By.css(selector)`        | تُرجع العناصر المطابقة للـ CSS selectors                                       |
| `By.directive(directive)` | تُرجع العناصر التي طابقها Angular مع نسخة من صنف الـ directive                  |

```ts
// Can find DebugElement either by css selector or by directive
const h2 = fixture.debugElement.query(By.css('h2'));
const directive = fixture.debugElement.query(By.directive(Highlight));
```
