# الإعداد المتقدم للـ components

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

## ChangeDetectionStrategy

يقبل الـ decorator `@Component` الخيار `changeDetection` الذي يتحكم في **وضع الـ change detection**
للـ component. يوجد خياران لوضع الـ change detection.

**`ChangeDetectionStrategy.Eager`** وضع اختياري. في هذا الوضع،
يتحقق Angular مما إذا كان DOM الخاص بالـ component بحاجة إلى تحديث كلما احتُمل حدوث أي نشاط
على مستوى التطبيق. تشمل الأنشطة التي تطلق هذا التحقق تفاعل المستخدم واستجابة (response) الشبكة
والمؤقتات وغيرها.

**`ChangeDetectionStrategy.OnPush`** هي الاستراتيجية الافتراضية (منذ الإصدار v22). يقلل هذا الوضع مقدار التحقق الذي يحتاج Angular
إلى إجرائه. في هذا الوضع، لا يتحقق إطار العمل (framework) مما إذا كان DOM الخاص بالـ component بحاجة إلى تحديث إلا عندما:

- يتغير أحد الـ inputs في الـ component نتيجة binding في الـ template، أو
- يُنفَّذ مستمع الحدث (event listener) في هذا الـ component
- يُعلَّم الـ component صراحةً للتحقق، عبر `ChangeDetectorRef.markForCheck` أو شيء يغلّفه، مثل `AsyncPipe`.
- يتغير signal مقروء في الـ template الخاص بالـ component.

في الحالات الثلاث الأولى، يتحقق Angular _أيضًا_ من جميع الـ components
الأسلاف لهذا الـ component، صاعدًا في شجرة (tree) التطبيق. أما عندما يتغير signal، فإن Angular لا
يحدّث إلا الـ components التي تقرؤها الـ templates الخاصة بها.

## PreserveWhitespaces

افتراضيًا، يزيل Angular المسافات البيضاء الزائدة في الـ templates ويدمجها، وهي تنتج غالبًا عن
الأسطر الجديدة والمسافات البادئة. يمكنك تغيير هذا الإعداد بضبط `preserveWhitespaces` صراحةً على
`true` في الـ metadata الخاص بالـ component.

## مخططات العناصر المخصصة {#custom-element-schemas}

افتراضيًا، يرمي Angular خطأً عندما يصادف عنصر (element) HTML غير معروف. يمكنك
تعطيل هذا السلوك لـ component ما بتضمين `CUSTOM_ELEMENTS_SCHEMA` في الخاصية `schemas`
ضمن الـ metadata الخاص بالـ component.

```angular-ts
import {Component, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';

@Component({
  ...,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: '<some-unknown-component />'
})
export class ComponentWithCustomElements { }
```

يوفر Angular أيضًا `NO_ERRORS_SCHEMA`، الذي يسمح بأي عنصر وأي خاصية (property).
