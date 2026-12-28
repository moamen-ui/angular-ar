# نظرة عامة على النماذج

النماذج (forms) جزء كبير من كثير من التطبيقات، لأنها تمكّن تطبيقك من استقبال ما يُدخله المستخدم. لنتعرّف على كيفية التعامل مع النماذج في Angular.

في Angular نوعان من النماذج: المعتمدة على القالب (template-driven) والتفاعلية (reactive). ستتعرّف على كليهما خلال الأنشطة القليلة القادمة.

NOTE: تعرّف على المزيد حول [النماذج في Angular في الدليل المفصّل](/guide/forms).

في هذا النشاط، ستتعلم كيف تُعدّ نموذجًا باستخدام الأسلوب المعتمد على القالب.

<hr>

<docs-workflow>

<docs-step title="أنشئ حقل إدخال {#create-an-input-field}">

في `user.ts`، حدّث القالب بإضافة حقل إدخال نصي، مع ضبط `id` على `framework`، والنوع على `text`.

```angular-html
<label for="framework">
  Favorite Framework:
  <input id="framework" type="text" />
</label>
```

</docs-step>

<docs-step title="استورد `FormsModule` {#import-formsmodule}">

لكي يستخدم هذا النموذج ميزات Angular التي تتيح ربط البيانات بالنماذج، عليك استيراد `FormsModule`.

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

<docs-step title="أضف ربطًا بقيمة حقل الإدخال {#add-binding-to-the-value-of-the-input}">

تحتوي `FormsModule` على موجّه (directive) اسمه `ngModel` يربط قيمة حقل الإدخال بخاصية في الصنف (class) الخاص بك.

حدّث حقل الإدخال ليستخدم الموجّه `ngModel`، وتحديدًا بالصياغة التالية `[(ngModel)]="favoriteFramework"` لربطه بالخاصية `favoriteFramework`.

```html {highlight:[3]}
<label for="framework">
  Favorite Framework:
  <input id="framework" type="text" [(ngModel)]="favoriteFramework" />
</label>
```

بعد إجراء التغييرات، جرّب إدخال قيمة في حقل الإدخال. لاحظ كيف تتحدّث على الشاشة (نعم، أمر رائع جدًا).

NOTE: تُعرف الصياغة `[()]` باسم "banana in a box" (موزة في صندوق)، لكنها تمثّل الربط ثنائي الاتجاه: ربط الخصائص وربط الأحداث. تعرّف على المزيد في [توثيق Angular حول ربط البيانات ثنائي الاتجاه](guide/templates/two-way-binding).

</docs-step>

</docs-workflow>

لقد خطوت الآن خطوة أولى مهمة نحو بناء النماذج مع Angular.

عمل رائع. لنحافظ على هذا الزخم!
