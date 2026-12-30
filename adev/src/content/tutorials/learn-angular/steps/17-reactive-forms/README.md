# الـ reactive forms

عندما تريد إدارة نماذجك برمجيًا بدلًا من الاعتماد على الـ template وحده، فالـ reactive forms هي الحل.

NOTE: تعرّف على المزيد حول [الـ reactive forms في الدليل المفصّل](/guide/forms/reactive-forms).

في هذا النشاط، ستتعلم كيف تُعدّ الـ reactive forms.

<hr>

<docs-workflow>

<docs-step title="استورد الـ module `ReactiveForms` {#import-reactiveforms-module}">

في `app.ts`، استورد `ReactiveFormsModule` من `@angular/forms` وأضفه إلى المصفوفة `imports` في الـ component.

```angular-ts
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  template: `
    <form>
      <label>Name
        <input type="text" />
      </label>
      <label>Email
        <input type="email" />
      </label>
      <button type="submit">Submit</button>
    </form>
  `,
  imports: [ReactiveFormsModule],
})
```

</docs-step>

<docs-step title="أنشئ كائن `FormGroup` مع FormControls {#create-the-formgroup-object-with-formcontrols}">

تستخدم الـ reactive forms الصنف `FormControl` لتمثيل الـ form controls (مثل حقول الإدخال). ويوفّر Angular الصنف `FormGroup` ليجمع الـ form controls في كائن (object) مفيد يجعل التعامل مع النماذج الكبيرة أيسر على المطورين.

أضف `FormControl` و`FormGroup` إلى الاستيراد من `@angular/forms` لتتمكن من إنشاء FormGroup لكل نموذج، مع الخاصيتين `name` و`email` بوصفهما FormControls.

```ts
import {ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
...
export class App {
  profileForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
  });
}
```

</docs-step>

<docs-step title="اربط FormGroup وFormControls بالنموذج {#link-the-formgroup-and-formcontrols-to-the-form}">

ينبغي ربط كل `FormGroup` بنموذج باستخدام الـ directive `[formGroup]`.

إضافةً إلى ذلك، يمكن ربط كل `FormControl` بالـ directive `formControlName` وإسناده إلى الخاصية (property) المقابلة. حدّث الـ template بشيفرة النموذج التالية:

```angular-html
<form [formGroup]="profileForm">
  <label>
    Name
    <input type="text" formControlName="name" />
  </label>
  <label>
    Email
    <input type="email" formControlName="email" />
  </label>
  <button type="submit">Submit</button>
</form>
```

</docs-step>

<docs-step title="تعامل مع تحديثات النموذج {#handle-update-to-the-form}">

عندما تريد الوصول إلى البيانات من `FormGroup`، يمكنك ذلك بالوصول إلى قيمة `FormGroup`. حدّث `template` لعرض قيم النموذج:

```angular-html
...
<h2>Profile Form</h2>
<p>Name: {{ profileForm.value.name }}</p>
<p>Email: {{ profileForm.value.email }}</p>
```

</docs-step>

<docs-step title="الوصول إلى قيم FormGroup {#access-formgroup-values}">
أضف دالة جديدة إلى صنف (class) الـ component باسم `handleSubmit` ستستخدمها لاحقًا للتعامل مع إرسال النموذج.
ستعرض هذه الدالة القيم من النموذج، ويمكنك الوصول إلى القيم من FormGroup.

في صنف الـ component، أضف الدالة `handleSubmit()` للتعامل مع إرسال النموذج.

```ts
handleSubmit() {
  alert(
    this.profileForm.value.name + ' | ' + this.profileForm.value.email
  );
}
```

</docs-step>

<docs-step title="أضف `ngSubmit` إلى النموذج {#add-ngsubmit-to-the-form}">
أصبح بإمكانك الوصول إلى قيم النموذج، وحان الآن وقت التعامل مع حدث (event) الإرسال واستخدام الدالة `handleSubmit`.
لدى Angular معالج أحداث (event handler) لهذا الغرض تحديدًا اسمه `ngSubmit`. حدّث عنصر (element) النموذج ليستدعي الدالة `handleSubmit` عند إرسال النموذج.

```angular-html {highlight:[1]}
<form [formGroup]="profileForm" (ngSubmit)="handleSubmit()"></form>
```

</docs-step>

</docs-workflow>

وبهذه البساطة، صرت تعرف كيف تعمل مع الـ reactive forms في Angular.

عمل رائع في هذا النشاط. واصل لتتعرّف على التحقق (validation) من صحة النماذج.
