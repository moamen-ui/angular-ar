# تخطي الأشجار الفرعية للمكوّنات

تستخدم JavaScript، افتراضيًا، بنى بيانات قابلة للتغيير يمكنك الإشارة إليها من عدة مكوّنات (components) مختلفة. ويشغّل Angular كشف التغييرات (change detection) على شجرة مكوّناتك بأكملها للتأكد من أن أحدث حالة لبنى بياناتك منعكسة في DOM.

كشف التغييرات سريع بما يكفي لمعظم التطبيقات. لكن عندما يحتوي التطبيق على شجرة مكوّنات كبيرة بشكل خاص، قد يتسبب تشغيل كشف التغييرات على التطبيق بأكمله في مشكلات في الأداء. يمكنك معالجة ذلك بإعداد كشف التغييرات ليعمل على جزء فقط من شجرة المكوّنات.

## استخدام `OnPush` {#using-onpush}

OnPush هي استراتيجية كشف التغييرات الافتراضية في Angular (منذ الإصدار v22). وهي توجّه Angular إلى تشغيل كشف التغييرات على شجرة فرعية من المكوّنات **فقط** عندما:

- يستقبل المكوّن الجذر للشجرة الفرعية مُدخلات (inputs) جديدة نتيجة لربط في القالب (template). يقارن Angular القيمة الحالية للمُدخل بقيمته السابقة باستخدام `Object.is`.
- يعالج Angular حدثًا (event) _(مثلًا باستخدام ربط الأحداث، أو ربط المُخرجات، أو `@HostListener` )_ في المكوّن الجذر للشجرة الفرعية أو أي من أبنائه، سواء كانوا يستخدمون كشف التغييرات OnPush أم لا.
- يُعلَّم مكوّن في الشجرة الفرعية للفحص، مثلًا عبر `ChangeDetectorRef.markForCheck` أو بواسطة `AsyncPipe`.
- تتغير إشارة (signal) تُقرأ في قالب أحد مكوّنات الشجرة الفرعية. عندئذٍ يحدّث Angular المكوّنات التي تقرأ الإشارة فقط.

## سيناريوهات شائعة لكشف التغييرات {#common-change-detection-scenarios}

يستعرض هذا القسم عدة سيناريوهات شائعة لكشف التغييرات لتوضيح سلوك Angular.

### معالجة حدث من قِبل مكوّن يستخدم كشف التغييرات `Eager` {#an-event-is-handled-by-a-component-with-eager-change-detection}

إذا عالج Angular حدثًا داخل مكوّن يستخدم استراتيجية `Eager`، فإن إطار العمل ينفّذ كشف التغييرات على شجرة المكوّنات بأكملها. وسيتخطى Angular الأشجار الفرعية للمكوّنات المتفرعة التي تستخدم جذورها `OnPush` ولم تستقبل مُدخلات جديدة.

على سبيل المثال، إذا ضبطنا استراتيجية كشف التغييرات لـ `MainComponent` على `OnPush` وتفاعل المستخدم مع مكوّن خارج الشجرة الفرعية التي جذرها `MainComponent`، فسيفحص Angular جميع المكوّنات الوردية في المخطط أدناه (`AppComponent` و`HeaderComponent` و`SearchComponent` و`ButtonComponent`) ما لم يستقبل `MainComponent` مُدخلات جديدة:

```mermaid
graph TD;
    app[AppComponent] --- header[HeaderComponent];
    app --- main["MainComponent (OnPush)"];
    header --- search[SearchComponent];
    header --- button[ButtonComponent];
    main --- login["LoginComponent (OnPush)"];
    main --- details[DetailsComponent];
    event>Event] --- search

class app checkedNode
class header checkedNode
class button checkedNode
class search checkedNode
class event eventNode
```

## معالجة حدث من قِبل مكوّن يستخدم OnPush {#an-event-is-handled-by-a-component-with-onpush}

إذا عالج Angular حدثًا داخل مكوّن يستخدم استراتيجية OnPush، فإن إطار العمل سينفّذ كشف التغييرات داخل شجرة المكوّنات بأكملها. وسيتجاهل Angular الأشجار الفرعية للمكوّنات التي تستخدم جذورها OnPush، ولم تستقبل مُدخلات جديدة، وتقع خارج المكوّن الذي عالج الحدث.

على سبيل المثال، إذا عالج Angular حدثًا داخل `MainComponent`، فإن إطار العمل سيشغّل كشف التغييرات على شجرة المكوّنات بأكملها. وسيتجاهل Angular الشجرة الفرعية التي جذرها `LoginComponent` لأنه يستخدم `OnPush` ولأن الحدث وقع خارج نطاقه.

```mermaid
graph TD;
    app[AppComponent] --- header[HeaderComponent];
    app --- main["MainComponent (OnPush)"];
    header --- search[SearchComponent];
    header --- button[ButtonComponent];
    main --- login["LoginComponent (OnPush)"];
    main --- details[DetailsComponent];
    event>Event] --- main

class app checkedNode
class header checkedNode
class button checkedNode
class search checkedNode
class main checkedNode
class details checkedNode
class event eventNode
```

## معالجة حدث من قِبل أحد المكوّنات المتفرعة من مكوّن يستخدم OnPush {#an-event-is-handled-by-a-descendant-of-a-component-with-onpush}

إذا عالج Angular حدثًا في مكوّن يستخدم OnPush، فإن إطار العمل سينفّذ كشف التغييرات على شجرة المكوّنات بأكملها، بما في ذلك أسلاف المكوّن.

على سبيل المثال، في المخطط أدناه، يعالج Angular حدثًا في `LoginComponent` الذي يستخدم OnPush. وسيستدعي Angular كشف التغييرات في الشجرة الفرعية للمكوّنات بأكملها بما فيها `MainComponent` (المكوّن الأب لـ `LoginComponent`)، رغم أن `MainComponent` يستخدم `OnPush` أيضًا. ويفحص Angular المكوّن `MainComponent` كذلك لأن `LoginComponent` جزء من عرضه (view).

```mermaid
graph TD;
    app[AppComponent] --- header[HeaderComponent];
    app --- main["MainComponent (OnPush)"];
    header --- search[SearchComponent];
    header --- button[ButtonComponent];
    main --- login["LoginComponent (OnPush)"];
    main --- details[DetailsComponent];
    event>Event] --- login

class app checkedNode
class header checkedNode
class button checkedNode
class search checkedNode
class login checkedNode
class main checkedNode
class details checkedNode
class event eventNode
```

## مُدخلات جديدة لمكوّن يستخدم OnPush {#new-inputs-to-component-with-onpush}

سيشغّل Angular كشف التغييرات داخل مكوّن ابن يستخدم `OnPush` عند تعيين خاصية مُدخل نتيجة لربط في القالب.

على سبيل المثال، في المخطط أدناه، يمرر `AppComponent` مُدخلًا جديدًا إلى `MainComponent` الذي يستخدم `OnPush`. سيشغّل Angular كشف التغييرات في `MainComponent` لكنه لن يشغّله في `LoginComponent`، الذي يستخدم `OnPush` أيضًا، ما لم يستقبل هو كذلك مُدخلات جديدة.

```mermaid
graph TD;
    app[AppComponent] --- header[HeaderComponent];
    app --- main["MainComponent (OnPush)"];
    header --- search[SearchComponent];
    header --- button[ButtonComponent];
    main --- login["LoginComponent (OnPush)"];
    main --- details[DetailsComponent];
    event>Parent passes new input to MainComponent]

class app checkedNode
class header checkedNode
class button checkedNode
class search checkedNode
class main checkedNode
class details checkedNode
class event eventNode
```

## الحالات الحدية {#edge-cases}

- **تعديل خصائص المُدخلات في شيفرة TypeScript**. عندما تستخدم واجهة برمجية مثل `@ViewChild` أو `@ContentChild` للحصول على مرجع إلى مكوّن في TypeScript وتعدّل يدويًا خاصية `@Input`، لن يشغّل Angular كشف التغييرات تلقائيًا لمكوّنات OnPush. إذا كنت تحتاج إلى أن يشغّل Angular كشف التغييرات، فيمكنك حقن `ChangeDetectorRef` في مكوّنك واستدعاء `changeDetectorRef.markForCheck()` لتطلب من Angular جدولة كشف للتغييرات.
- **تعديل مراجع الكائنات**. إذا استقبل مُدخل كائنًا قابلًا للتغيير كقيمة له وعدّلت الكائن مع الإبقاء على المرجع نفسه، فلن يستدعي Angular كشف التغييرات. هذا هو السلوك المتوقع لأن القيمة السابقة والقيمة الحالية للمُدخل تشيران إلى المرجع نفسه.
