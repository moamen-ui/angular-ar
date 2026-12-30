# السحب والإفلات

## نظرة عامة {#overview}

تصف هذه الصفحة الـ directives الخاصة بالسحب والإفلات التي تتيح لك بسرعة إنشاء واجهات سحب وإفلات (interface) تتضمن ما يلي:

- السحب الحر
- إنشاء قائمة من عناصر (element) قابلة للسحب يمكن إعادة ترتيبها
- نقل العناصر القابلة للسحب بين القوائم
- الرسوم المتحركة للسحب
- تقييد العناصر القابلة للسحب على محور أو داخل عنصر
- إضافة مقابض سحب مخصصة
- إضافة معاينات أثناء السحب
- إضافة placeholder مخصص للسحب

للاطلاع على مرجع الـ API الكامل، راجع [صفحة مرجع الـ API الخاص بالسحب والإفلات في Angular CDK](api#angular_cdk_drag-drop).

## قبل أن تبدأ {#before-you-start}

### تثبيت CDK {#cdk-installation}

[Component Dev Kit (CDK)](https://material.angular.dev/cdk/categories) مجموعة من السلوكيات الأولية لبناء الـ components. لاستخدام الـ directives الخاصة بالسحب والإفلات، ثبّت أولًا `@angular/cdk` من npm. يمكنك فعل ذلك من الطرفية باستخدام Angular CLI:

```shell
ng add @angular/cdk
```

### استيراد السحب والإفلات {#importing-drag-and-drop}

لاستخدام السحب والإفلات، استورد ما تحتاج إليه من الـ directives في الـ component.

```ts
import {Component} from '@angular/core';
import {CdkDrag} from '@angular/cdk/drag-drop';

@Component({
  selector: 'drag-drop-example',
  templateUrl: 'drag-drop-example.html',
  imports: [CdkDrag],
})
export class DragDropExample {}
```

## إنشاء عناصر قابلة للسحب {#create-draggable-elements}

يمكنك جعل أي عنصر (element) قابلًا للسحب بإضافة الـ directive `cdkDrag`. وتدعم جميع العناصر القابلة للسحب السحب الحر افتراضيًا.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/overview/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/overview/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/overview/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/overview/app/app.css"/>
</docs-code-multifile>

## إنشاء قائمة من عناصر قابلة للسحب يمكن إعادة ترتيبها {#create-a-list-of-reorderable-draggable-elements}

أضف الـ directive `cdkDropList` إلى عنصر (element) أب (parent) لتجميع العناصر القابلة للسحب في مجموعة (collection) يمكن إعادة ترتيبها. يحدد هذا المكان الذي يمكن إفلات العناصر القابلة للسحب فيه. وتعيد العناصر في مجموعة قائمة الإفلات ترتيب نفسها تلقائيًا عند تحرك أحدها.

لا تحدّث الـ directives الخاصة بالسحب والإفلات نموذج بياناتك. لتحديثه، استمع إلى الحدث (event) `cdkDropListDropped` (عند انتهاء المستخدم من السحب) وحدّث نموذج البيانات يدويًا.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/sorting/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/sorting/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/sorting/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/sorting/app/app.css"/>
</docs-code-multifile>

يمكنك استخدام الـ injection token `CDK_DROP_LIST` للإشارة إلى نسخ من `cdkDropList`. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di) و[الـ API الخاص بالـ injection token لقائمة الإفلات](api/cdk/drag-drop/CDK_DROP_LIST).

## نقل العناصر القابلة للسحب بين القوائم {#transfer-draggable-elements-between-lists}

يدعم الـ directive `cdkDropList` نقل العناصر (element) القابلة للسحب بين قوائم الإفلات المتصلة. توجد طريقتان لربط نسخة أو أكثر من `cdkDropList` معًا:

- اضبط الخاصية (property) `cdkDropListConnectedTo` على قائمة إفلات أخرى.
- غلّف العناصر بعنصر يحمل السمة (attribute) `cdkDropListGroup`.

يعمل الـ directive `cdkDropListConnectedTo` إما بمرجع مباشر إلى `cdkDropList` أخرى، أو بالإشارة إلى معرّف id لحاوية إفلات أخرى.

```html
<!-- This is valid -->
<div cdkDropList #listOne="cdkDropList" [cdkDropListConnectedTo]="[listTwo]"></div>
<div cdkDropList #listTwo="cdkDropList" [cdkDropListConnectedTo]="[listOne]"></div>

<!-- This is valid as well -->
<div cdkDropList id="list-one" [cdkDropListConnectedTo]="['list-two']"></div>
<div cdkDropList id="list-two" [cdkDropListConnectedTo]="['list-one']"></div>
```

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/connected-sorting/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/connected-sorting/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/connected-sorting/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/connected-sorting/app/app.css"/>
</docs-code-multifile>

استخدم الـ directive `cdkDropListGroup` إذا كان لديك عدد غير معروف من قوائم الإفلات المتصلة، لإعداد الاتصال تلقائيًا. فأي `cdkDropList` جديدة تُضاف ضمن المجموعة تتصل تلقائيًا بجميع القوائم الأخرى.

```angular-html
<div cdkDropListGroup>
  <!-- All lists in here will be connected. -->
  @for (list of lists; track list) {
    <div cdkDropList></div>
  }
</div>
```

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/connected-sorting-group/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/connected-sorting-group/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/connected-sorting-group/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/connected-sorting-group/app/app.css"/>
</docs-code-multifile>

يمكنك استخدام الـ injection token `CDK_DROP_LIST_GROUP` للإشارة إلى نسخ من `cdkDropListGroup`. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di) و[الـ API الخاص بالـ injection token لمجموعة قوائم الإفلات](api/cdk/drag-drop/CDK_DROP_LIST_GROUP).

### السحب الانتقائي {#selective-dragging}

يستطيع المستخدم افتراضيًا نقل عناصر `cdkDrag` من حاوية إلى حاوية أخرى متصلة بها. للتحكم بدقة أكبر في العناصر (element) التي يمكن إفلاتها في حاوية، استخدم `cdkDropListEnterPredicate`. يستدعي Angular دالة الشرط هذه كلما دخل عنصر قابل للسحب إلى حاوية جديدة. وبحسب ما إذا أعادت الدالة true أو false، قد يُسمح للعنصر بدخول الحاوية الجديدة أو لا يُسمح.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/enter-predicate/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/enter-predicate/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/enter-predicate/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/enter-predicate/app/app.css"/>
</docs-code-multifile>

## إرفاق البيانات {#attach-data}

يمكنك ربط أي بيانات تشاء بكل من `cdkDrag` و`cdkDropList` بضبط `cdkDragData` أو `cdkDropListData` على الترتيب. ويمكنك الربط بالأحداث (event) التي يطلقها كلا الـ directives والتي تتضمن هذه البيانات، مما يتيح لك تحديد مصدر عملية السحب أو الإفلات بسهولة.

```angular-html
@for (list of lists; track list) {
  <div cdkDropList [cdkDropListData]="list" (cdkDropListDropped)="drop($event)">
    @for (item of list; track item) {
      <div cdkDrag [cdkDragData]="item"></div>
    }
  </div>
}
```

## تخصيص السحب {#dragging-customizations}

### تخصيص مقبض السحب {#customize-drag-handle}

يستطيع المستخدم افتراضيًا سحب عنصر `cdkDrag` كاملًا لتحريكه. ولقصر ذلك على استخدام عنصر (element) مقبض فقط، أضف الـ directive `cdkDragHandle` إلى عنصر داخل `cdkDrag`. يمكنك إضافة أي عدد تريده من عناصر `cdkDragHandle`.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/custom-handle/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/custom-handle/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/custom-handle/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/custom-handle/app/app.css"/>
</docs-code-multifile>

يمكنك استخدام الـ injection token `CDK_DRAG_HANDLE` للإشارة إلى نسخ من `cdkDragHandle`. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di) و[الـ API الخاص بالـ injection token لمقبض السحب](api/cdk/drag-drop/CDK_DRAG_HANDLE).

### تخصيص معاينة السحب {#customize-drag-preview}

يظهر عنصر (element) معاينة أثناء سحب عنصر `cdkDrag`. والمعاينة افتراضيًا نسخة مطابقة للعنصر الأصلي توضع بجوار مؤشر المستخدم.

لتخصيص المعاينة، قدّم template مخصصًا عبر `*cdkDragPreview`. لن تطابق المعاينة المخصصة حجم العنصر الأصلي المسحوب، لأنه لا يُفترض شيء عن محتوى العنصر. ولمطابقة حجم العنصر في معاينة السحب، مرّر القيمة true إلى الـ input `matchSize`.

تُزال السمة (attribute) id من العنصر المستنسخ لتجنب وجود عدة عناصر تحمل المعرّف نفسه في الصفحة. وسيؤدي هذا إلى عدم تطبيق أي CSS يستهدف ذلك المعرّف.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/custom-preview/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/custom-preview/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/custom-preview/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/custom-preview/app/app.css"/>
</docs-code-multifile>

يمكنك استخدام الـ injection token `CDK_DRAG_PREVIEW` للإشارة إلى نسخ من `cdkDragPreview`. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di) و[الـ API الخاص بالـ injection token لمعاينة السحب](api/cdk/drag-drop/CDK_DRAG_PREVIEW).

### تخصيص موضع إدراج السحب {#customize-drag-insertion-point}

يُدرج Angular افتراضيًا معاينة `cdkDrag` في `<body>` الصفحة لتجنب مشكلات تحديد الموضع وتجاوز المحتوى. وقد لا يكون هذا مرغوبًا في بعض الحالات، لأن الأنماط الموروثة لن تُطبَّق على المعاينة.

يمكنك تغيير المكان الذي يُدرج فيه Angular المعاينة باستخدام الـ input `cdkDragPreviewContainer` على `cdkDrag`. القيم الممكنة هي:

| القيمة                        | الوصف                                                                                  | المزايا                                                                                                                     | العيوب                                                                                                                                                                    |
| :---------------------------- | :------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `global`                      | القيمة الافتراضية. يُدرج Angular المعاينة في <body> أو في أقرب shadow root.            | لن تتأثر المعاينة بـ `z-index` أو `overflow: hidden`. كما أنها لن تؤثر في الـ selectors `:nth-child` وتخطيطات flex.          | لا تحتفظ بالأنماط الموروثة.                                                                                                                                               |
| `parent`                      | يُدرج Angular المعاينة داخل العنصر الأب للعنصر المسحوب.                                | ترث المعاينة أنماط العنصر المسحوب نفسها.                                                                                    | قد يقتطع `overflow: hidden` المعاينة أو توضع تحت عناصر أخرى بسبب `z-index`. علاوة على ذلك، قد تؤثر في الـ selectors `:nth-child` وبعض تخطيطات flex.                      |
| `ElementRef` أو `HTMLElement` | يُدرج Angular المعاينة في العنصر المحدد.                                               | ترث المعاينة الأنماط من عنصر الحاوية المحدد.                                                                                | قد يقتطع `overflow: hidden` المعاينة أو توضع تحت عناصر أخرى بسبب `z-index`. علاوة على ذلك، قد تؤثر في الـ selectors `:nth-child` وبعض تخطيطات flex.                      |

بدلًا من ذلك، يمكنك تعديل الـ injection token `CDK_DRAG_CONFIG` لتحديث `previewContainer` ضمن الإعدادات إذا كانت القيمة `global` أو `parent`. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di)، و[الـ API الخاص بالـ injection token لإعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[الـ API الخاص بإعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### تخصيص الـ placeholder للسحب {#customize-drag-placeholder}

أثناء سحب عنصر `cdkDrag`، ينشئ الـ directive عنصر placeholder يبيّن المكان الذي سيوضع فيه العنصر (element) عند إفلاته. والـ placeholder افتراضيًا نسخة مطابقة للعنصر المسحوب. يمكنك استبداله بـ placeholder مخصص باستخدام الـ directive `*cdkDragPlaceholder`:

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/custom-placeholder/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/custom-placeholder/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/custom-placeholder/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/custom-placeholder/app/app.css"/>
</docs-code-multifile>

يمكنك استخدام الـ injection token `CDK_DRAG_PLACEHOLDER` للإشارة إلى نسخ من `cdkDragPlaceholder`. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di) و[الـ API الخاص بالـ injection token للـ placeholder الخاص بالسحب](api/cdk/drag-drop/CDK_DRAG_PLACEHOLDER).

### تخصيص العنصر الجذر للسحب {#customize-drag-root-element}

اضبط السمة `cdkDragRootElement` إذا كان هناك عنصر (element) تريد جعله قابلًا للسحب لكن لا يمكنك الوصول إليه مباشرة.

تقبل السمة (attribute) قيمة selector وتبحث صعودًا في الـ DOM حتى تجد عنصرًا يطابقه. وإذا وُجد عنصر، صار قابلًا للسحب. وهذا مفيد في حالات مثل جعل dialog قابلًا للسحب.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/root-element/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/root-element/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/root-element/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/root-element/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل الـ injection token `CDK_DRAG_CONFIG` لتحديث `rootElementSelector` ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di)، و[الـ API الخاص بالـ injection token لإعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[الـ API الخاص بإعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### ضبط موضع عنصر قابل للسحب في الـ DOM {#set-dom-position-of-a-draggable-element}

لا تتحرك عناصر `cdkDrag` غير الموجودة في `cdkDropList` افتراضيًا من موضعها المعتاد في الـ DOM إلا عندما يحرّك المستخدم العنصر (element) يدويًا. استخدم الـ input `cdkDragFreeDragPosition` لضبط موضع العنصر صراحةً. ومن حالات الاستخدام الشائعة لذلك استعادة موضع عنصر قابل للسحب بعد أن ينتقل المستخدم إلى مكان آخر ثم يعود.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/free-drag-position/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/free-drag-position/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/free-drag-position/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/free-drag-position/app/app.css"/>
</docs-code-multifile>

### تقييد الحركة داخل عنصر {#restrict-movement-within-an-element}

لمنع المستخدم من سحب عنصر `cdkDrag` إلى خارج عنصر (element) آخر، مرّر CSS selector إلى السمة `cdkDragBoundary`. تقبل هذه السمة (attribute) قيمة selector وتبحث صعودًا في الـ DOM حتى تجد عنصرًا يطابقه. وإذا وُجد تطابق، صار العنصر هو الحد الذي لا يمكن سحب العنصر القابل للسحب خارجه. ويمكن أيضًا استخدام `cdkDragBoundary` عندما يكون `cdkDrag` موضوعًا داخل `cdkDropList`.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/boundary/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/boundary/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/boundary/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/boundary/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل الـ injection token `CDK_DRAG_CONFIG` لتحديث boundaryElement ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di)، و[الـ API الخاص بالـ injection token لإعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[الـ API الخاص بإعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### تقييد الحركة على محور {#restrict-movement-along-an-axis}

يسمح `cdkDrag` افتراضيًا بالحركة الحرة في جميع الاتجاهات. ولتقييد السحب على محور معين، اضبط `cdkDragLockAxis` على "x" أو "y" في `cdkDrag`. ولتقييد سحب عدة عناصر (element) قابلة للسحب داخل `cdkDropList`، اضبط بدلًا من ذلك `cdkDropListLockAxis` على `cdkDropList`.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/axis-lock/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/axis-lock/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/axis-lock/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/axis-lock/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل الـ injection token `CDK_DRAG_CONFIG` لتحديث `lockAxis` ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di)، و[الـ API الخاص بالـ injection token لإعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[الـ API الخاص بإعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### تأخير السحب {#delay-dragging}

تبدأ عملية السحب افتراضيًا عندما يضغط المستخدم بالمؤشر على `cdkDrag`. وقد لا يكون هذا السلوك مرغوبًا في حالات مثل العناصر (element) القابلة للسحب التي تملأ الشاشة في الأجهزة اللمسية، حيث قد يُطلق المستخدم حدث (event) سحب دون قصد أثناء تمرير الصفحة.

يمكنك تأخير بدء السحب باستخدام الـ input `cdkDragStartDelay`. فهو ينتظر أن يُبقي المستخدم مؤشره مضغوطًا للمدة المحددة بالميلي ثانية قبل سحب العنصر.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/delay-drag/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/delay-drag/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/delay-drag/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/delay-drag/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل الـ injection token `CDK_DRAG_CONFIG` لتحديث dragStartDelay ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di)، و[الـ API الخاص بالـ injection token لإعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[الـ API الخاص بإعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### تعطيل السحب {#disable-dragging}

إذا أردت تعطيل السحب لعنصر سحب معين، فاضبط الـ input `cdkDragDisabled` في عنصر `cdkDrag` على true أو false. ويمكنك تعطيل قائمة كاملة باستخدام الـ input `cdkDropListDisabled` في `cdkDropList`. ومن الممكن أيضًا تعطيل مقبض محدد عبر `cdkDragHandleDisabled` في `cdkDragHandle`.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/disable-drag/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/disable-drag/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/disable-drag/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/disable-drag/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل الـ injection token `CDK_DRAG_CONFIG` لتحديث `draggingDisabled` ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di)، و[الـ API الخاص بالـ injection token لإعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[الـ API الخاص بإعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

## تخصيص الترتيب {#sorting-customizations}

### اتجاه القائمة {#list-orientation}

يفترض الـ directive `cdkDropList` افتراضيًا أن القوائم رأسية. ويمكن تغيير ذلك بضبط الخاصية `cdkDropListOrientation` على horizontal.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/horizontal-sorting/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/horizontal-sorting/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/horizontal-sorting/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/horizontal-sorting/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل الـ injection token `CDK_DRAG_CONFIG` لتحديث `listOrientation` ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di)، و[الـ API الخاص بالـ injection token لإعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[الـ API الخاص بإعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### التفاف القائمة {#list-wrapping}

ترتّب `cdkDropList` افتراضيًا العناصر (element) القابلة للسحب بتحريكها باستخدام خاصية transform في CSS. وهذا يسمح بتحريك عملية الترتيب بصريًا، مما يوفر تجربة مستخدم أفضل. غير أن لهذا عيبًا، وهو أن قائمة الإفلات تعمل في اتجاه واحد فقط: رأسيًا أو أفقيًا.

إذا كانت لديك قائمة قابلة للترتيب تحتاج إلى الالتفاف إلى أسطر جديدة، فيمكنك ضبط السمة `cdkDropListOrientation` على `mixed`. يجعل هذا القائمة تستخدم استراتيجية مختلفة لترتيب العناصر تقوم على نقلها في الـ DOM. لكن القائمة لن تستطيع بعد ذلك تحريك عملية الترتيب بصريًا.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/mixed-sorting/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/mixed-sorting/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/mixed-sorting/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/mixed-sorting/app/app.css"/>
</docs-code-multifile>

### الترتيب الانتقائي {#selective-sorting}

تُرتَّب عناصر `cdkDrag` افتراضيًا في أي موضع داخل `cdkDropList`. ولتغيير هذا السلوك، اضبط السمة `cdkDropListSortPredicate` التي تقبل دالة (function). تُستدعى دالة الشرط هذه كلما أوشك عنصر (element) قابل للسحب على الانتقال إلى فهرس جديد داخل قائمة الإفلات. فإذا أعادت true، نُقل العنصر إلى الفهرس الجديد، وإلا احتفظ بموضعه الحالي.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/sort-predicate/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/sort-predicate/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/sort-predicate/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/sort-predicate/app/app.css"/>
</docs-code-multifile>

### تعطيل الترتيب {#disable-sorting}

توجد حالات يمكن فيها سحب العناصر (element) من `cdkDropList` إلى أخرى، لكن لا ينبغي للمستخدم أن يتمكن من إعادة ترتيبها داخل قائمة المصدر. في هذه الحالات، أضف السمة `cdkDropListSortingDisabled` لمنع ترتيب العناصر القابلة للسحب في `cdkDropList`. ويحافظ هذا على الموضع الأولي للعنصر المسحوب في قائمة المصدر إذا لم يُسحب إلى موضع جديد صالح.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/disable-sorting/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/disable-sorting/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/disable-sorting/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/disable-sorting/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل الـ injection token `CDK_DRAG_CONFIG` لتحديث sortingDisabled ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل الـ dependency injection](/guide/di)، و[الـ API الخاص بالـ injection token لإعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[الـ API الخاص بإعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### نسخ العناصر بين القوائم {#copying-items-between-lists}

عندما يُسحب عنصر من قائمة إلى أخرى، يُنقل افتراضيًا من قائمته الأصلية. لكن يمكنك إعداد الـ directives لنسخ العنصر وترك العنصر الأصلي في قائمة المصدر.

لتفعيل النسخ، يمكنك ضبط الـ input `cdkDropListHasAnchor`. يطلب هذا من `cdkDropList` إنشاء عنصر (element) "مرساة" يبقى في الحاوية الأصلية ولا يتحرك مع العنصر. وإذا أعاد المستخدم العنصر إلى الحاوية الأصلية، أُزيلت المرساة تلقائيًا. ويمكن تنسيق عنصر المرساة باستهداف صنف CSS (CSS class) المسمى `.cdk-drag-anchor`.

يتيح الجمع بين `cdkDropListHasAnchor` و`cdkDropListSortingDisabled` إنشاء قائمة يستطيع المستخدم نسخ العناصر منها دون أن يتمكن من إعادة ترتيب قائمة المصدر (مثل قائمة منتجات وعربة تسوق).

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/copy-list/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/copy-list/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/copy-list/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/copy-list/app/app.css"/>
</docs-code-multifile>

## تخصيص الرسوم المتحركة {#customize-animations}

يدعم السحب والإفلات الرسوم المتحركة في كل من:

- ترتيب عنصر (element) قابل للسحب داخل قائمة
- انتقال العنصر القابل للسحب من الموضع الذي أفلته فيه المستخدم إلى موضعه النهائي داخل القائمة

لإعداد الرسوم المتحركة، عرّف انتقال CSS يستهدف خاصية (property) transform. يمكن استخدام الأصناف (class) التالية للرسوم المتحركة:

| اسم صنف CSS         | نتيجة إضافة الانتقال                                                                                                                                                                                      |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .cdk-drag           | تحريك العناصر القابلة للسحب أثناء ترتيبها.                                                                                                                                                                |
| .cdk-drag-animating | تحريك العنصر القابل للسحب من موضع إفلاته إلى موضعه النهائي داخل `cdkDropList`.<br><br>لا يُطبَّق صنف CSS هذا على عنصر `cdkDrag` إلا عندما تتوقف عملية السحب.                                              |

## التنسيق {#styling}

لا تطبّق الـ directives `cdkDrag` و`cdkDropList` إلا الأنماط الأساسية اللازمة لعملها. ويمكن للتطبيقات تخصيص أنماطها باستهداف أصناف CSS (CSS class) المحددة التالية.

| اسم صنف CSS              | الوصف                                                                                                                                                                                                                                                                                                   |
| :----------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| .cdk-drop-list           | الـ selector لعناصر حاوية `cdkDropList`.                                                                                                                                                                                                                                                                |
| .cdk-drag                | الـ selector لعناصر `cdkDrag`.                                                                                                                                                                                                                                                                          |
| .cdk-drag-disabled       | الـ selector لعناصر `cdkDrag` المعطلة.                                                                                                                                                                                                                                                                  |
| .cdk-drag-handle         | الـ selector للـ host element الخاص بـ `cdkDragHandle`.                                                                                                                                                                                                                                                 |
| .cdk-drag-preview        | الـ selector لعنصر معاينة السحب. وهو العنصر الذي يظهر بجوار المؤشر أثناء سحب المستخدم لعنصر في قائمة قابلة للترتيب.<br><br>يبدو العنصر مطابقًا تمامًا للعنصر المسحوب ما لم يُخصَّص بـ template مخصص عبر `*cdkDragPreview`.                                                                              |
| .cdk-drag-placeholder    | الـ selector للـ placeholder الخاص بالسحب. وهو العنصر الظاهر في المكان الذي سيُسحب إليه العنصر القابل للسحب عند انتهاء عملية السحب.<br><br>يبدو هذا العنصر مطابقًا تمامًا للعنصر الذي يجري ترتيبه ما لم يُخصَّص بالـ directive cdkDragPlaceholder.                                                      |
| .cdk-drop-list-dragging  | الـ selector لعنصر حاوية `cdkDropList` الذي يجري حاليًا سحب عنصر قابل للسحب منه.                                                                                                                                                                                                                        |
| .cdk-drop-list-disabled  | الـ selector لعناصر حاوية `cdkDropList` المعطلة.                                                                                                                                                                                                                                                        |
| .cdk-drop-list-receiving | الـ selector لعنصر حاوية `cdkDropList` الذي يمكنه استقبال عنصر قابل للسحب يجري سحبه حاليًا من قائمة إفلات متصلة.                                                                                                                                                                                         |
| .cdk-drag-anchor         | الـ selector لعنصر المرساة الذي يُنشأ عند تفعيل `cdkDropListHasAnchor`. يبيّن هذا العنصر الموضع الذي بدأ منه العنصر المسحوب.                                                                                                                                                                             |

## السحب داخل حاوية قابلة للتمرير {#dragging-in-a-scrollable-container}

إذا كانت عناصرك القابلة للسحب داخل حاوية قابلة للتمرير (مثل `div` ذي `overflow: auto`)، فلن يعمل التمرير التلقائي ما لم تحمل الحاوية القابلة للتمرير الـ directive `cdkScrollable`. فبدونه لا تستطيع CDK اكتشاف سلوك تمرير الحاوية أو التحكم فيه أثناء عمليات السحب.

## التكامل مع الـ components الأخرى {#integrations-with-other-components}

يمكن دمج وظيفة السحب والإفلات في CDK مع components مختلفة. ومن حالات الاستخدام الشائعة الـ components `MatTable` القابلة للترتيب والـ components `MatTabGroup` القابلة للترتيب.
