# الحصول على قيمة الـ form control

الآن وقد أعددت نماذجك مع Angular، فإن الخطوة التالية هي الوصول إلى القيم من الـ form controls.

NOTE: تعرّف على المزيد حول [إضافة form control أساسي في الدليل المفصّل](/guide/forms/reactive-forms#adding-a-basic-form-control).

في هذا النشاط، ستتعلم كيف تحصل على القيمة من حقل الإدخال في نموذجك.

<hr>

<docs-workflow>

<docs-step title="اعرض قيمة حقل الإدخال في الـ template {#show-the-value-of-the-input-field-in-the-template}">

لعرض قيمة حقل الإدخال في الـ template، يمكنك استخدام صياغة (syntax) الـ interpolation `{{}}` تمامًا كما تفعل مع أي خاصية أخرى من خصائص (property) صنف (class) الـ component:

```angular-ts {highlight:[5]}
@Component({
  selector: 'app-user',
  template: `
    ...
    <p>Framework: {{ favoriteFramework }}</p>
    <label for="framework">
      Favorite Framework:
      <input id="framework" type="text" [(ngModel)]="favoriteFramework" />
    </label>
  `,
})
export class User {
  favoriteFramework = '';
}
```

</docs-step>

<docs-step title="استرجع قيمة حقل إدخال {#retrieve-the-value-of-an-input-field}">

عندما تحتاج إلى الرجوع إلى قيمة حقل الإدخال في صنف الـ component، يمكنك فعل ذلك بالوصول إلى خاصية الصنف باستخدام صياغة `this`.

```angular-ts {highlight:[15]}
...
@Component({
  selector: 'app-user',
  template: `
    ...
    <button (click)="showFramework()">Show Framework</button>
  `,
  ...
})
export class User {
  favoriteFramework = '';
  ...

  showFramework() {
    alert(this.favoriteFramework);
  }
}
```

</docs-step>

</docs-workflow>

أحسنت في تعلّم كيفية عرض قيم الإدخال في الـ template والوصول إليها برمجيًا.

حان وقت الانتقال إلى الطريقة التالية لإدارة النماذج مع Angular: الـ reactive forms. إذا أردت معرفة المزيد عن الـ template-driven forms، فارجع إلى [توثيق نماذج Angular](guide/forms/template-driven-forms).
