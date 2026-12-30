# معالجة الأحداث

تتيح معالجة الأحداث (event handling) الميزات التفاعلية في تطبيقات الويب. فهي تمنحك، بصفتك مطورًا، القدرة على الاستجابة لإجراءات المستخدم مثل ضغط الأزرار وإرسال النماذج وغير ذلك.

NOTE: تعرّف على المزيد حول [التعامل مع تفاعل المستخدم في دليل الأساسيات](/essentials/templates#handling-user-interaction).

في هذا النشاط، ستتعلم كيفية إضافة معالج حدث (event handler).

<hr />

في Angular، تربط بالأحداث باستخدام صياغة (syntax) القوسين `()`. على العنصر (element) المعني، ضع الحدث الذي تريد الربط به بين قوسين وعيّن معالج حدث. تأمّل مثال `button` التالي:

```angular-ts
@Component({
  ...
  template: `<button (click)="greet()">`
})
export class App {
  greet() {
    console.log('Hello, there 👋');
  }
}
```

في هذا المثال، ستعمل الدالة `greet()` في كل مرة يُنقر فيها على الزر. لاحظ أن الصياغة `greet()` تتضمن القوسين في النهاية.

حسنًا، حان دورك لتجرّب ذلك:

<docs-workflow>

<docs-step title="أضف معالج حدث {#add-an-event-handler}">
في الصنف `App`، املأ جسم الدالة (function) الموجودة `showSecretMessage()` بالشيفرة التالية:

```ts
this.message = 'Way to go 🚀';
```

</docs-step>

<docs-step title="اربط بحدث الـ template {#bind-to-the-template-event}">
حدّث شيفرة الـ template في `app.ts` للربط بالحدث `mouseover` للعنصر `section`.

<!-- prettier-ignore -->
```angular-html
<section (mouseover)="showSecretMessage()">
```

</docs-step>

</docs-workflow>

وببضع خطوات في الشيفرة أنشأت أول معالج حدث لك في Angular. يبدو أنك أصبحت متمكنًا جدًا من هذا، واصل العمل الجيد.
