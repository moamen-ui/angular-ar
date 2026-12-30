# الـ migration إلى صياغة الـ control flow

[صياغة (syntax) الـ control flow](guide/templates/control-flow) متاحة بدءًا من Angular v17. والصياغة الجديدة مدمجة في الـ template نفسه، لذا لم تعد بحاجة إلى استيراد `CommonModule`.

يطبّق هذا الـ schematic الـ migration على كل الشيفرة الموجودة في تطبيقك لتستخدم صياغة الـ control flow الجديدة.

شغّل الـ schematic بالأمر التالي:

```shell
ng generate @angular/core:control-flow
```

## خيارات الإعداد {#configuration-options}

يدعم الـ migration بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--path`

افتراضيًا، يحدّث الـ migration الـ workspace الخاص بـ Angular CLI بأكمله.
ويمكنك باستخدام هذا الخيار حصر الـ migration في مجلد فرعي محدد.

### `--format`

افتراضيًا، يعيد الـ migration تنسيق الـ templates التي يعدّلها.
عطّل هذا الخيار للإبقاء على التنسيق الحالي للـ templates.

## التغييرات الكاسرة {#breaking-changes}

### إعادة استخدام الـ view في `@for` {#for-view-reuse}

إذا تغيّرت خاصية (property) مستخدمة في تعبير `track` الخاص بكتلة `@for` مع بقاء مرجع الكائن (object) كما هو (تعديل في المكان)، فإن Angular يحدّث الـ bindings في الـ view، بما فيها الـ component inputs، بدلًا من تدمير العنصر (element) وإعادة إنشائه.

ويختلف هذا عن `*ngFor`، الذي كان سيعيد تركيب العنصر (تدميره وإعادة إنشائه) في حالة مماثلة إذا أرجعت الدالة `trackBy` قيمة مختلفة.
