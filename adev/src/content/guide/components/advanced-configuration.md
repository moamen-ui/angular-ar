# الإعداد المتقدم للمكوّنات

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

## ChangeDetectionStrategy

يقبل المزخرِف (decorator) `@Component` الخيار `changeDetection` الذي يتحكم في **وضع كشف التغييرات
(change detection)** للمكوّن (component). يوجد خياران لوضع كشف التغييرات.

**`ChangeDetectionStrategy.Eager`** وضع اختياري. في هذا الوضع،
يتحقق Angular مما إذا كان DOM المكوّن بحاجة إلى تحديث كلما احتُمل حدوث أي نشاط
على مستوى التطبيق. تشمل الأنشطة التي تطلق هذا التحقق تفاعل المستخدم واستجابة الشبكة
والمؤقتات وغيرها.

**`ChangeDetectionStrategy.OnPush`** هي الاستراتيجية الافتراضية (منذ الإصدار v22). يقلل هذا الوضع مقدار التحقق الذي يحتاج Angular
إلى إجرائه. في هذا الوضع، لا يتحقق إطار العمل مما إذا كان DOM المكوّن بحاجة إلى تحديث إلا عندما:

- يتغير أحد مُدخلات (inputs) المكوّن نتيجة ربط (binding) في قالب (template)، أو
- يُنفَّذ مستمع حدث (event listener) في هذا المكوّن
- يُعلَّم المكوّن صراحةً للتحقق، عبر `ChangeDetectorRef.markForCheck` أو شيء يغلّفه، مثل `AsyncPipe`.
- تتغير إشارة (signal) مقروءة في قالب المكوّن.

في الحالات الثلاث الأولى، يتحقق Angular _أيضًا_ من جميع المكوّنات
الأسلاف لهذا المكوّن، صاعدًا في شجرة التطبيق. أما عندما تتغير إشارة، فإن Angular لا
يحدّث إلا المكوّنات التي تقرؤها قوالبها.

## PreserveWhitespaces

افتراضيًا، يزيل Angular المسافات البيضاء الزائدة في القوالب ويدمجها، وهي تنتج غالبًا عن
الأسطر الجديدة والمسافات البادئة. يمكنك تغيير هذا الإعداد بضبط `preserveWhitespaces` صراحةً على
`true` في البيانات الوصفية (metadata) للمكوّن.

## مخططات العناصر المخصصة {#custom-element-schemas}

افتراضيًا، يرمي Angular خطأً عندما يصادف عنصر HTML غير معروف. يمكنك
تعطيل هذا السلوك لمكوّن ما بتضمين `CUSTOM_ELEMENTS_SCHEMA` في الخاصية `schemas`
ضمن البيانات الوصفية للمكوّن.

```angular-ts
import {Component, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';

@Component({
  ...,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: '<some-unknown-component />'
})
export class ComponentWithCustomElements { }
```

يوفر Angular أيضًا `NO_ERRORS_SCHEMA`، الذي يسمح بأي عنصر وأي خاصية.
