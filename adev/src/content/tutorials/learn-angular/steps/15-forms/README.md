# نظرة عامة على النماذج

النماذج جزء كبير من كثير من التطبيقات، لأنها تمكّن تطبيقك من استقبال ما يُدخله المستخدم. لنتعرّف على كيفية التعامل مع النماذج في Angular.

في Angular نوعان من النماذج: الـ template-driven forms والـ reactive forms. ستتعرّف على كليهما خلال الأنشطة القليلة القادمة.

NOTE: تعرّف على المزيد حول [النماذج في Angular في الدليل المفصّل](/guide/forms).

في هذا النشاط، ستتعلم كيف تُعدّ نموذجًا باستخدام الأسلوب المعتمد على الـ template.

<hr>

<docs-workflow>

<docs-step title="أنشئ حقل إدخال {#create-an-input-field}">

في `user.ts`، حدّث الـ template بإضافة حقل إدخال نصي، مع ضبط `id` على `framework`، والنوع على `text`.

```angular-html
<label for="framework">
  Favorite Framework:
  <input id="framework" type="text" />
</label>
```

</docs-step>

<docs-step title="استورد `FormsModule` {#import-formsmodule}">

لكي يستخدم هذا النموذج ميزات Angular التي تتيح الـ data binding للنماذج، عليك استيراد `FormsModule`.

استورد `FormsModule` من `@angular/forms` وأضفه إلى المصفوفة `imports` في `User`.

```ts {highlight:[[2],[6]]}
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
...
imports: [FormsModule],
})
export class User {}
```

</docs-step>

<docs-step title="أضف binding لقيمة حقل الإدخال {#add-binding-to-the-value-of-the-input}">

تحتوي `FormsModule` على directive اسمه `ngModel` يربط قيمة حقل الإدخال بخاصية (property) في الصنف (class) الخاص بك.

حدّث حقل الإدخال ليستخدم الـ directive `ngModel`، وتحديدًا بالصياغة (syntax) التالية `[(ngModel)]="favoriteFramework"` لربطه بالخاصية `favoriteFramework`.

```html {highlight:[3]}
<label for="framework">
  Favorite Framework:
  <input id="framework" type="text" [(ngModel)]="favoriteFramework" />
</label>
```

بعد إجراء التغييرات، جرّب إدخال قيمة في حقل الإدخال. لاحظ كيف تتحدّث على الشاشة (نعم، أمر رائع جدًا).

NOTE: تُعرف الصياغة `[()]` باسم "banana in a box" (موزة في صندوق)، لكنها تمثّل الـ two-way binding: الـ property binding والـ event binding. تعرّف على المزيد في [توثيق Angular حول الـ two-way data binding](guide/templates/two-way-binding).

</docs-step>

</docs-workflow>

لقد خطوت الآن خطوة أولى مهمة نحو بناء النماذج مع Angular.

عمل رائع. لنحافظ على هذا الزخم!
