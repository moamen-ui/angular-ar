# تخطي الأشجار الفرعية للـ components

تستخدم JavaScript، افتراضيًا، بنى بيانات قابلة للتغيير يمكنك الرجوع إليها من عدة components مختلفة. ويشغّل Angular الـ change detection على شجرة (tree) الـ components بأكملها للتأكد من أن أحدث حالة (state) لبنى بياناتك منعكسة في الـ DOM.

الـ change detection سريع بما يكفي لمعظم التطبيقات. لكن عندما يحتوي التطبيق على شجرة components كبيرة بشكل خاص، قد يتسبب تشغيل الـ change detection على التطبيق بأكمله في مشكلات في الأداء. يمكنك معالجة ذلك بإعداد الـ change detection ليعمل على جزء فقط من شجرة الـ components.

## استخدام `OnPush` {#using-onpush}

OnPush هي استراتيجية الـ change detection الافتراضية في Angular (منذ الإصدار v22). وهي توجّه Angular إلى تشغيل الـ change detection على شجرة (tree) فرعية من الـ components **فقط** عندما:

- يستقبل الـ root component للشجرة الفرعية inputs جديدة نتيجة لـ binding في الـ template. يقارن Angular القيمة الحالية للـ input بقيمته السابقة باستخدام `Object.is`.
- يعالج Angular حدثًا (event) _(مثلًا باستخدام الـ event binding، أو الـ output binding، أو `@HostListener` )_ في الـ root component للشجرة الفرعية أو أي من الـ components الأبناء (child) له، سواء كانت تستخدم الـ change detection OnPush أم لا.
- يُعلَّم component في الشجرة الفرعية للفحص، مثلًا عبر `ChangeDetectorRef.markForCheck` أو بواسطة `AsyncPipe`.
- يتغير signal يُقرأ في الـ template الخاص بأحد الـ components في الشجرة الفرعية. عندئذٍ يحدّث Angular الـ components التي تقرأ الـ signal فقط.

## سيناريوهات شائعة للـ change detection {#common-change-detection-scenarios}

يستعرض هذا القسم عدة سيناريوهات شائعة للـ change detection لتوضيح سلوك Angular.

### معالجة حدث من قِبل component يستخدم الـ change detection `Eager` {#an-event-is-handled-by-a-component-with-eager-change-detection}

إذا عالج Angular حدثًا (event) داخل component يستخدم استراتيجية `Eager`، فإن إطار العمل (framework) ينفّذ الـ change detection على شجرة (tree) الـ components بأكملها. وسيتخطى Angular الأشجار الفرعية للـ components المتفرعة التي تستخدم جذورها `OnPush` ولم تستقبل inputs جديدة.

على سبيل المثال، إذا ضبطنا استراتيجية الـ change detection لـ `MainComponent` على `OnPush` وتفاعل المستخدم مع component خارج الشجرة الفرعية التي جذرها `MainComponent`، فسيفحص Angular جميع الـ components الوردية في المخطط أدناه (`AppComponent` و`HeaderComponent` و`SearchComponent` و`ButtonComponent`) ما لم يستقبل `MainComponent` inputs جديدة:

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

## معالجة حدث من قِبل component يستخدم OnPush {#an-event-is-handled-by-a-component-with-onpush}

إذا عالج Angular حدثًا (event) داخل component يستخدم استراتيجية OnPush، فإن إطار العمل (framework) سينفّذ الـ change detection داخل شجرة (tree) الـ components بأكملها. وسيتجاهل Angular الأشجار الفرعية للـ components التي تستخدم جذورها OnPush، ولم تستقبل inputs جديدة، وتقع خارج الـ component الذي عالج الحدث.

على سبيل المثال، إذا عالج Angular حدثًا داخل `MainComponent`، فإن إطار العمل سيشغّل الـ change detection على شجرة الـ components بأكملها. وسيتجاهل Angular الشجرة الفرعية التي جذرها `LoginComponent` لأنه يستخدم `OnPush` ولأن الحدث وقع خارج نطاقه.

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

## معالجة حدث من قِبل أحد الـ components المتفرعة من component يستخدم OnPush {#an-event-is-handled-by-a-descendant-of-a-component-with-onpush}

إذا عالج Angular حدثًا (event) في component يستخدم OnPush، فإن إطار العمل (framework) سينفّذ الـ change detection على شجرة (tree) الـ components بأكملها، بما في ذلك أسلاف الـ component.

على سبيل المثال، في المخطط أدناه، يعالج Angular حدثًا في `LoginComponent` الذي يستخدم OnPush. وسيستدعي Angular الـ change detection في الشجرة الفرعية للـ components بأكملها بما فيها `MainComponent`، وهو الـ component الأب (parent) لـ `LoginComponent`، رغم أن `MainComponent` يستخدم `OnPush` أيضًا. ويفحص Angular الـ component `MainComponent` كذلك لأن `LoginComponent` جزء من الـ view الخاص به.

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

## الـ inputs الجديدة لـ component يستخدم OnPush {#new-inputs-to-component-with-onpush}

سيشغّل Angular الـ change detection داخل الـ component الابن (child) الذي يستخدم `OnPush` عند تعيين خاصية (property) input نتيجة لـ binding في الـ template.

على سبيل المثال، في المخطط أدناه، يمرر `AppComponent` input جديدًا إلى `MainComponent` الذي يستخدم `OnPush`. سيشغّل Angular الـ change detection في `MainComponent` لكنه لن يشغّله في `LoginComponent`، الذي يستخدم `OnPush` أيضًا، ما لم يستقبل هو كذلك inputs جديدة.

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

- **تعديل خصائص (property) الـ inputs في شيفرة TypeScript**. عندما تستخدم أحد الـ APIs مثل `@ViewChild` أو `@ContentChild` للحصول على مرجع إلى component في TypeScript وتعدّل يدويًا خاصية `@Input`، لن يشغّل Angular الـ change detection تلقائيًا لـ components تستخدم OnPush. إذا كنت تحتاج إلى أن يشغّل Angular الـ change detection، فيمكنك حقن `ChangeDetectorRef` في الـ component واستدعاء `changeDetectorRef.markForCheck()` لتطلب من Angular جدولة change detection.
- **تعديل مراجع الكائنات (object)**. إذا استقبل input كائنًا قابلًا للتغيير كقيمة له وعدّلت الكائن مع الإبقاء على المرجع نفسه، فلن يستدعي Angular الـ change detection. هذا هو السلوك المتوقع لأن القيمة السابقة والقيمة الحالية للـ input تشيران إلى المرجع نفسه.
