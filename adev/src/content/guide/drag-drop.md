# السحب والإفلات

## نظرة عامة {#overview}

تصف هذه الصفحة موجّهات (directives) السحب والإفلات التي تتيح لك بسرعة إنشاء واجهات سحب وإفلات تتضمن ما يلي:

- السحب الحر
- إنشاء قائمة من عناصر قابلة للسحب يمكن إعادة ترتيبها
- نقل العناصر القابلة للسحب بين القوائم
- الرسوم المتحركة للسحب
- تقييد العناصر القابلة للسحب على محور أو داخل عنصر
- إضافة مقابض سحب مخصصة
- إضافة معاينات أثناء السحب
- إضافة عنصر نائب مخصص للسحب

للاطلاع على المرجع الكامل لواجهة البرمجة، راجع [صفحة مرجع واجهة السحب والإفلات في Angular CDK](api#angular_cdk_drag-drop).

## قبل أن تبدأ {#before-you-start}

### تثبيت CDK {#cdk-installation}

[Component Dev Kit (CDK)](https://material.angular.dev/cdk/categories) مجموعة من السلوكيات الأولية لبناء المكوّنات (components). لاستخدام موجّهات السحب والإفلات، ثبّت أولًا `@angular/cdk` من npm. يمكنك فعل ذلك من الطرفية باستخدام Angular CLI:

```shell
ng add @angular/cdk
```

### استيراد السحب والإفلات {#importing-drag-and-drop}

لاستخدام السحب والإفلات، استورد ما تحتاج إليه من الموجّهات في مكوّنك.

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

يمكنك جعل أي عنصر قابلًا للسحب بإضافة الموجّه `cdkDrag`. وتدعم جميع العناصر القابلة للسحب السحب الحر افتراضيًا.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/overview/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/overview/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/overview/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/overview/app/app.css"/>
</docs-code-multifile>

## إنشاء قائمة من عناصر قابلة للسحب يمكن إعادة ترتيبها {#create-a-list-of-reorderable-draggable-elements}

أضف الموجّه `cdkDropList` إلى عنصر أب لتجميع العناصر القابلة للسحب في مجموعة يمكن إعادة ترتيبها. يحدد هذا المكان الذي يمكن إفلات العناصر القابلة للسحب فيه. وتعيد العناصر في مجموعة قائمة الإفلات ترتيب نفسها تلقائيًا عند تحرك أحدها.

لا تحدّث موجّهات السحب والإفلات نموذج بياناتك. لتحديثه، استمع إلى الحدث (event) `cdkDropListDropped` (عند انتهاء المستخدم من السحب) وحدّث نموذج البيانات يدويًا.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/sorting/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/sorting/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/sorting/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/sorting/app/app.css"/>
</docs-code-multifile>

يمكنك استخدام رمز الحقن (injection token) `CDK_DROP_LIST` للإشارة إلى نسخ (instances) من `cdkDropList`. لمزيد من المعلومات، راجع [دليل حقن التبعيات (dependency injection)](/guide/di) و[واجهة رمز حقن قائمة الإفلات](api/cdk/drag-drop/CDK_DROP_LIST).

## نقل العناصر القابلة للسحب بين القوائم {#transfer-draggable-elements-between-lists}

يدعم الموجّه `cdkDropList` نقل العناصر القابلة للسحب بين قوائم الإفلات المتصلة. توجد طريقتان لربط نسخة أو أكثر من `cdkDropList` معًا:

- اضبط الخاصية (property) `cdkDropListConnectedTo` على قائمة إفلات أخرى.
- غلّف العناصر بعنصر يحمل السمة (attribute) `cdkDropListGroup`.

يعمل الموجّه `cdkDropListConnectedTo` إما بمرجع مباشر إلى `cdkDropList` أخرى، أو بالإشارة إلى معرّف id لحاوية إفلات أخرى.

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

استخدم الموجّه `cdkDropListGroup` إذا كان لديك عدد غير معروف من قوائم الإفلات المتصلة، لإعداد الاتصال تلقائيًا. فأي `cdkDropList` جديدة تُضاف ضمن المجموعة تتصل تلقائيًا بجميع القوائم الأخرى.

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

يمكنك استخدام رمز الحقن `CDK_DROP_LIST_GROUP` للإشارة إلى نسخ من `cdkDropListGroup`. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di) و[واجهة رمز حقن مجموعة قوائم الإفلات](api/cdk/drag-drop/CDK_DROP_LIST_GROUP).

### السحب الانتقائي {#selective-dragging}

يستطيع المستخدم افتراضيًا نقل عناصر `cdkDrag` من حاوية إلى حاوية أخرى متصلة بها. للتحكم بدقة أكبر في العناصر التي يمكن إفلاتها في حاوية، استخدم `cdkDropListEnterPredicate`. يستدعي Angular دالة الشرط هذه كلما دخل عنصر قابل للسحب إلى حاوية جديدة. وبحسب ما إذا أعادت الدالة true أو false، قد يُسمح للعنصر بدخول الحاوية الجديدة أو لا يُسمح.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/enter-predicate/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/enter-predicate/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/enter-predicate/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/enter-predicate/app/app.css"/>
</docs-code-multifile>

## إرفاق البيانات {#attach-data}

يمكنك ربط أي بيانات تشاء بكل من `cdkDrag` و`cdkDropList` بضبط `cdkDragData` أو `cdkDropListData` على الترتيب. ويمكنك الربط بالأحداث التي يطلقها الموجّهان والتي تتضمن هذه البيانات، مما يتيح لك تحديد مصدر عملية السحب أو الإفلات بسهولة.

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

يستطيع المستخدم افتراضيًا سحب عنصر `cdkDrag` كاملًا لتحريكه. ولقصر ذلك على استخدام عنصر مقبض فقط، أضف الموجّه `cdkDragHandle` إلى عنصر داخل `cdkDrag`. يمكنك إضافة أي عدد تريده من عناصر `cdkDragHandle`.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/custom-handle/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/custom-handle/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/custom-handle/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/custom-handle/app/app.css"/>
</docs-code-multifile>

يمكنك استخدام رمز الحقن `CDK_DRAG_HANDLE` للإشارة إلى نسخ من `cdkDragHandle`. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di) و[واجهة رمز حقن مقبض السحب](api/cdk/drag-drop/CDK_DRAG_HANDLE).

### تخصيص معاينة السحب {#customize-drag-preview}

يظهر عنصر معاينة أثناء سحب عنصر `cdkDrag`. والمعاينة افتراضيًا نسخة مطابقة للعنصر الأصلي توضع بجوار مؤشر المستخدم.

لتخصيص المعاينة، قدّم قالبًا (template) مخصصًا عبر `*cdkDragPreview`. لن تطابق المعاينة المخصصة حجم العنصر الأصلي المسحوب، لأنه لا يُفترض شيء عن محتوى العنصر. ولمطابقة حجم العنصر في معاينة السحب، مرّر القيمة true إلى المُدخل (input) `matchSize`.

تُزال السمة id من العنصر المستنسخ لتجنب وجود عدة عناصر تحمل المعرّف نفسه في الصفحة. وسيؤدي هذا إلى عدم تطبيق أي CSS يستهدف ذلك المعرّف.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/custom-preview/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/custom-preview/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/custom-preview/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/custom-preview/app/app.css"/>
</docs-code-multifile>

يمكنك استخدام رمز الحقن `CDK_DRAG_PREVIEW` للإشارة إلى نسخ من `cdkDragPreview`. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di) و[واجهة رمز حقن معاينة السحب](api/cdk/drag-drop/CDK_DRAG_PREVIEW).

### تخصيص موضع إدراج السحب {#customize-drag-insertion-point}

يُدرج Angular افتراضيًا معاينة `cdkDrag` في `<body>` الصفحة لتجنب مشكلات تحديد الموضع وتجاوز المحتوى. وقد لا يكون هذا مرغوبًا في بعض الحالات، لأن الأنماط الموروثة لن تُطبَّق على المعاينة.

يمكنك تغيير المكان الذي يُدرج فيه Angular المعاينة باستخدام المُدخل `cdkDragPreviewContainer` على `cdkDrag`. القيم الممكنة هي:

| القيمة                        | الوصف                                                                                  | المزايا                                                                                                                     | العيوب                                                                                                                                                                    |
| :---------------------------- | :------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `global`                      | القيمة الافتراضية. يُدرج Angular المعاينة في <body> أو في أقرب shadow root.            | لن تتأثر المعاينة بـ `z-index` أو `overflow: hidden`. كما أنها لن تؤثر في محددات `:nth-child` وتخطيطات flex.                | لا تحتفظ بالأنماط الموروثة.                                                                                                                                               |
| `parent`                      | يُدرج Angular المعاينة داخل العنصر الأب للعنصر المسحوب.                                | ترث المعاينة أنماط العنصر المسحوب نفسها.                                                                                    | قد يقتطع `overflow: hidden` المعاينة أو توضع تحت عناصر أخرى بسبب `z-index`. علاوة على ذلك، قد تؤثر في محددات `:nth-child` وبعض تخطيطات flex.                              |
| `ElementRef` أو `HTMLElement` | يُدرج Angular المعاينة في العنصر المحدد.                                               | ترث المعاينة الأنماط من عنصر الحاوية المحدد.                                                                                | قد يقتطع `overflow: hidden` المعاينة أو توضع تحت عناصر أخرى بسبب `z-index`. علاوة على ذلك، قد تؤثر في محددات `:nth-child` وبعض تخطيطات flex.                              |

بدلًا من ذلك، يمكنك تعديل رمز الحقن `CDK_DRAG_CONFIG` لتحديث `previewContainer` ضمن الإعدادات إذا كانت القيمة `global` أو `parent`. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di)، و[واجهة رمز حقن إعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[واجهة إعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### تخصيص العنصر النائب للسحب {#customize-drag-placeholder}

أثناء سحب عنصر `cdkDrag`، ينشئ الموجّه عنصرًا نائبًا يبيّن المكان الذي سيوضع فيه العنصر عند إفلاته. والعنصر النائب افتراضيًا نسخة مطابقة للعنصر المسحوب. يمكنك استبداله بعنصر مخصص باستخدام الموجّه `*cdkDragPlaceholder`:

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/custom-placeholder/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/custom-placeholder/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/custom-placeholder/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/custom-placeholder/app/app.css"/>
</docs-code-multifile>

يمكنك استخدام رمز الحقن `CDK_DRAG_PLACEHOLDER` للإشارة إلى نسخ من `cdkDragPlaceholder`. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di) و[واجهة رمز حقن العنصر النائب للسحب](api/cdk/drag-drop/CDK_DRAG_PLACEHOLDER).

### تخصيص العنصر الجذر للسحب {#customize-drag-root-element}

اضبط السمة `cdkDragRootElement` إذا كان هناك عنصر تريد جعله قابلًا للسحب لكن لا يمكنك الوصول إليه مباشرة.

تقبل السمة محدِّدًا (selector) وتبحث صعودًا في DOM حتى تجد عنصرًا يطابقه. وإذا وُجد عنصر، صار قابلًا للسحب. وهذا مفيد في حالات مثل جعل مربع حوار قابلًا للسحب.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/root-element/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/root-element/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/root-element/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/root-element/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل رمز الحقن `CDK_DRAG_CONFIG` لتحديث `rootElementSelector` ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di)، و[واجهة رمز حقن إعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[واجهة إعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### ضبط موضع عنصر قابل للسحب في DOM {#set-dom-position-of-a-draggable-element}

لا تتحرك عناصر `cdkDrag` غير الموجودة في `cdkDropList` افتراضيًا من موضعها المعتاد في DOM إلا عندما يحرّك المستخدم العنصر يدويًا. استخدم المُدخل `cdkDragFreeDragPosition` لضبط موضع العنصر صراحةً. ومن حالات الاستخدام الشائعة لذلك استعادة موضع عنصر قابل للسحب بعد أن ينتقل المستخدم إلى مكان آخر ثم يعود.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/free-drag-position/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/free-drag-position/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/free-drag-position/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/free-drag-position/app/app.css"/>
</docs-code-multifile>

### تقييد الحركة داخل عنصر {#restrict-movement-within-an-element}

لمنع المستخدم من سحب عنصر `cdkDrag` إلى خارج عنصر آخر، مرّر محدِّد CSS إلى السمة `cdkDragBoundary`. تقبل هذه السمة محدِّدًا وتبحث صعودًا في DOM حتى تجد عنصرًا يطابقه. وإذا وُجد تطابق، صار العنصر هو الحد الذي لا يمكن سحب العنصر القابل للسحب خارجه. ويمكن أيضًا استخدام `cdkDragBoundary` عندما يكون `cdkDrag` موضوعًا داخل `cdkDropList`.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/boundary/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/boundary/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/boundary/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/boundary/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل رمز الحقن `CDK_DRAG_CONFIG` لتحديث boundaryElement ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di)، و[واجهة رمز حقن إعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[واجهة إعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### تقييد الحركة على محور {#restrict-movement-along-an-axis}

يسمح `cdkDrag` افتراضيًا بالحركة الحرة في جميع الاتجاهات. ولتقييد السحب على محور معين، اضبط `cdkDragLockAxis` على "x" أو "y" في `cdkDrag`. ولتقييد سحب عدة عناصر قابلة للسحب داخل `cdkDropList`، اضبط بدلًا من ذلك `cdkDropListLockAxis` على `cdkDropList`.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/axis-lock/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/axis-lock/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/axis-lock/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/axis-lock/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل رمز الحقن `CDK_DRAG_CONFIG` لتحديث `lockAxis` ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di)، و[واجهة رمز حقن إعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[واجهة إعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### تأخير السحب {#delay-dragging}

تبدأ عملية السحب افتراضيًا عندما يضغط المستخدم بالمؤشر على `cdkDrag`. وقد لا يكون هذا السلوك مرغوبًا في حالات مثل العناصر القابلة للسحب التي تملأ الشاشة في الأجهزة اللمسية، حيث قد يُطلق المستخدم حدث سحب دون قصد أثناء تمرير الصفحة.

يمكنك تأخير بدء السحب باستخدام المُدخل `cdkDragStartDelay`. فهو ينتظر أن يُبقي المستخدم مؤشره مضغوطًا للمدة المحددة بالميلي ثانية قبل سحب العنصر.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/delay-drag/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/delay-drag/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/delay-drag/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/delay-drag/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل رمز الحقن `CDK_DRAG_CONFIG` لتحديث dragStartDelay ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di)، و[واجهة رمز حقن إعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[واجهة إعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### تعطيل السحب {#disable-dragging}

إذا أردت تعطيل السحب لعنصر سحب معين، فاضبط المُدخل `cdkDragDisabled` في عنصر `cdkDrag` على true أو false. ويمكنك تعطيل قائمة كاملة باستخدام المُدخل `cdkDropListDisabled` في `cdkDropList`. ومن الممكن أيضًا تعطيل مقبض محدد عبر `cdkDragHandleDisabled` في `cdkDragHandle`.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/disable-drag/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/disable-drag/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/disable-drag/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/disable-drag/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل رمز الحقن `CDK_DRAG_CONFIG` لتحديث `draggingDisabled` ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di)، و[واجهة رمز حقن إعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[واجهة إعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

## تخصيص الترتيب {#sorting-customizations}

### اتجاه القائمة {#list-orientation}

يفترض الموجّه `cdkDropList` افتراضيًا أن القوائم رأسية. ويمكن تغيير ذلك بضبط الخاصية `cdkDropListOrientation` على horizontal.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/horizontal-sorting/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/horizontal-sorting/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/horizontal-sorting/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/horizontal-sorting/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل رمز الحقن `CDK_DRAG_CONFIG` لتحديث `listOrientation` ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di)، و[واجهة رمز حقن إعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[واجهة إعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### التفاف القائمة {#list-wrapping}

ترتّب `cdkDropList` افتراضيًا العناصر القابلة للسحب بتحريكها باستخدام خاصية transform في CSS. وهذا يسمح بتحريك عملية الترتيب بصريًا، مما يوفر تجربة مستخدم أفضل. غير أن لهذا عيبًا، وهو أن قائمة الإفلات تعمل في اتجاه واحد فقط: رأسيًا أو أفقيًا.

إذا كانت لديك قائمة قابلة للترتيب تحتاج إلى الالتفاف إلى أسطر جديدة، فيمكنك ضبط السمة `cdkDropListOrientation` على `mixed`. يجعل هذا القائمة تستخدم استراتيجية مختلفة لترتيب العناصر تقوم على نقلها في DOM. لكن القائمة لن تستطيع بعد ذلك تحريك عملية الترتيب بصريًا.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/mixed-sorting/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/mixed-sorting/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/mixed-sorting/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/mixed-sorting/app/app.css"/>
</docs-code-multifile>

### الترتيب الانتقائي {#selective-sorting}

تُرتَّب عناصر `cdkDrag` افتراضيًا في أي موضع داخل `cdkDropList`. ولتغيير هذا السلوك، اضبط السمة `cdkDropListSortPredicate` التي تقبل دالة. تُستدعى دالة الشرط هذه كلما أوشك عنصر قابل للسحب على الانتقال إلى فهرس جديد داخل قائمة الإفلات. فإذا أعادت true، نُقل العنصر إلى الفهرس الجديد، وإلا احتفظ بموضعه الحالي.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/sort-predicate/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/sort-predicate/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/sort-predicate/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/sort-predicate/app/app.css"/>
</docs-code-multifile>

### تعطيل الترتيب {#disable-sorting}

توجد حالات يمكن فيها سحب العناصر من `cdkDropList` إلى أخرى، لكن لا ينبغي للمستخدم أن يتمكن من إعادة ترتيبها داخل قائمة المصدر. في هذه الحالات، أضف السمة `cdkDropListSortingDisabled` لمنع ترتيب العناصر القابلة للسحب في `cdkDropList`. ويحافظ هذا على الموضع الأولي للعنصر المسحوب في قائمة المصدر إذا لم يُسحب إلى موضع جديد صالح.

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/disable-sorting/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/disable-sorting/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/disable-sorting/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/disable-sorting/app/app.css"/>
</docs-code-multifile>

بدلًا من ذلك، يمكنك تعديل رمز الحقن `CDK_DRAG_CONFIG` لتحديث sortingDisabled ضمن الإعدادات. لمزيد من المعلومات، راجع [دليل حقن التبعيات](/guide/di)، و[واجهة رمز حقن إعدادات السحب](api/cdk/drag-drop/CDK_DRAG_CONFIG)، و[واجهة إعدادات السحب والإفلات](api/cdk/drag-drop/DragDropConfig).

### نسخ العناصر بين القوائم {#copying-items-between-lists}

عندما يُسحب عنصر من قائمة إلى أخرى، يُنقل افتراضيًا من قائمته الأصلية. لكن يمكنك إعداد الموجّهات لنسخ العنصر وترك العنصر الأصلي في قائمة المصدر.

لتفعيل النسخ، يمكنك ضبط المُدخل `cdkDropListHasAnchor`. يطلب هذا من `cdkDropList` إنشاء عنصر "مرساة" يبقى في الحاوية الأصلية ولا يتحرك مع العنصر. وإذا أعاد المستخدم العنصر إلى الحاوية الأصلية، أُزيلت المرساة تلقائيًا. ويمكن تنسيق عنصر المرساة باستهداف صنف CSS المسمى `.cdk-drag-anchor`.

يتيح الجمع بين `cdkDropListHasAnchor` و`cdkDropListSortingDisabled` إنشاء قائمة يستطيع المستخدم نسخ العناصر منها دون أن يتمكن من إعادة ترتيب قائمة المصدر (مثل قائمة منتجات وعربة تسوق).

<docs-code-multifile preview path="adev/src/content/examples/drag-drop/src/copy-list/app/app.ts">
  <docs-code header="app.html" path="adev/src/content/examples/drag-drop/src/copy-list/app/app.html"/>
  <docs-code header="app.ts" path="adev/src/content/examples/drag-drop/src/copy-list/app/app.ts"/>
  <docs-code header="app.css" path="adev/src/content/examples/drag-drop/src/copy-list/app/app.css"/>
</docs-code-multifile>

## تخصيص الرسوم المتحركة {#customize-animations}

يدعم السحب والإفلات الرسوم المتحركة في كل من:

- ترتيب عنصر قابل للسحب داخل قائمة
- انتقال العنصر القابل للسحب من الموضع الذي أفلته فيه المستخدم إلى موضعه النهائي داخل القائمة

لإعداد الرسوم المتحركة، عرّف انتقال CSS يستهدف خاصية transform. يمكن استخدام الأصناف التالية للرسوم المتحركة:

| اسم صنف CSS         | نتيجة إضافة الانتقال                                                                                                                                                                                      |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .cdk-drag           | تحريك العناصر القابلة للسحب أثناء ترتيبها.                                                                                                                                                                |
| .cdk-drag-animating | تحريك العنصر القابل للسحب من موضع إفلاته إلى موضعه النهائي داخل `cdkDropList`.<br><br>لا يُطبَّق صنف CSS هذا على عنصر `cdkDrag` إلا عندما تتوقف عملية السحب.                                              |

## التنسيق {#styling}

لا يطبّق الموجّهان `cdkDrag` و`cdkDropList` إلا الأنماط الأساسية اللازمة لعملهما. ويمكن للتطبيقات تخصيص أنماطها باستهداف أصناف CSS المحددة التالية.

| اسم صنف CSS              | الوصف                                                                                                                                                                                                                                                                                                   |
| :----------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| .cdk-drop-list           | محدِّد عناصر حاوية `cdkDropList`.                                                                                                                                                                                                                                                                       |
| .cdk-drag                | محدِّد عناصر `cdkDrag`.                                                                                                                                                                                                                                                                                 |
| .cdk-drag-disabled       | محدِّد عناصر `cdkDrag` المعطلة.                                                                                                                                                                                                                                                                         |
| .cdk-drag-handle         | محدِّد العنصر المضيف (host element) لـ `cdkDragHandle`.                                                                                                                                                                                                                                                 |
| .cdk-drag-preview        | محدِّد عنصر معاينة السحب. وهو العنصر الذي يظهر بجوار المؤشر أثناء سحب المستخدم لعنصر في قائمة قابلة للترتيب.<br><br>يبدو العنصر مطابقًا تمامًا للعنصر المسحوب ما لم يُخصَّص بقالب مخصص عبر `*cdkDragPreview`.                                                                                          |
| .cdk-drag-placeholder    | محدِّد العنصر النائب للسحب. وهو العنصر الظاهر في المكان الذي سيُسحب إليه العنصر القابل للسحب عند انتهاء عملية السحب.<br><br>يبدو هذا العنصر مطابقًا تمامًا للعنصر الذي يجري ترتيبه ما لم يُخصَّص بالموجّه cdkDragPlaceholder.                                                                          |
| .cdk-drop-list-dragging  | محدِّد عنصر حاوية `cdkDropList` الذي يجري حاليًا سحب عنصر قابل للسحب منه.                                                                                                                                                                                                                                |
| .cdk-drop-list-disabled  | محدِّد عناصر حاوية `cdkDropList` المعطلة.                                                                                                                                                                                                                                                               |
| .cdk-drop-list-receiving | محدِّد عنصر حاوية `cdkDropList` الذي يمكنه استقبال عنصر قابل للسحب يجري سحبه حاليًا من قائمة إفلات متصلة.                                                                                                                                                                                                |
| .cdk-drag-anchor         | محدِّد عنصر المرساة الذي يُنشأ عند تفعيل `cdkDropListHasAnchor`. يبيّن هذا العنصر الموضع الذي بدأ منه العنصر المسحوب.                                                                                                                                                                                   |

## السحب داخل حاوية قابلة للتمرير {#dragging-in-a-scrollable-container}

إذا كانت عناصرك القابلة للسحب داخل حاوية قابلة للتمرير (مثل `div` ذي `overflow: auto`)، فلن يعمل التمرير التلقائي ما لم تحمل الحاوية القابلة للتمرير الموجّه `cdkScrollable`. فبدونه لا تستطيع CDK اكتشاف سلوك تمرير الحاوية أو التحكم فيه أثناء عمليات السحب.

## التكامل مع مكوّنات أخرى {#integrations-with-other-components}

يمكن دمج وظيفة السحب والإفلات في CDK مع مكوّنات مختلفة. ومن حالات الاستخدام الشائعة مكوّنات `MatTable` القابلة للترتيب ومكوّنات `MatTabGroup` القابلة للترتيب.
