# إضافة التحقق إلى النموذج

إضافة التحقق (validation) إلى النموذج أمر بالغ الأهمية لضمان إدخال المستخدمين بيانات صالحة. تستخدم نماذج الإشارات (Signal Forms) مدقِّقات (validators) ضمن دالة مخطط (schema) تمررها إلى الدالة `form()`.

في هذا النشاط، ستتعلم كيف:

- تستورد المدقِّقات المدمجة
- تعرّف دالة مخطط للنموذج
- تطبّق المدقِّقات على حقول محددة مع رسائل خطأ مخصصة

لنُضِف التحقق!

<hr />

<docs-workflow>

<docs-step title="استورد المدقِّقات {#import-the-validators}">
استورد المدقِّقين `required` و `email` من `@angular/forms/signals`:

```ts
import {form, FormField, required, email} from '@angular/forms/signals';
```

</docs-step>

<docs-step title="أضف دالة مخطط إلى النموذج {#add-a-schema-function-to-your-form}">
حدّث استدعاء `form()` ليتضمن دالة مخطط بوصفها المعامل الثاني. تستقبل دالة المخطط معاملًا اسمه `fieldPath` يتيح لك الوصول إلى كل حقل:

```ts
loginForm = form(this.loginModel, (fieldPath) => {
  // Validators will go here
});
```

</docs-step>

<docs-step title="أضف التحقق إلى حقل البريد الإلكتروني {#add-validation-to-the-email-field}">
داخل دالة المخطط، أضف التحقق لحقل البريد الإلكتروني. استخدم المدقِّقين `required()` و `email()` معًا:

```ts
loginForm = form(this.loginModel, (fieldPath) => {
  required(fieldPath.email, {message: 'Email is required'});
  email(fieldPath.email, {message: 'Enter a valid email address'});
});
```

يوفر الخيار `message` رسائل خطأ مخصصة للمستخدمين.
</docs-step>

<docs-step title="أضف التحقق إلى حقل كلمة المرور {#add-validation-to-the-password-field}">
أضف التحقق لحقل كلمة المرور باستخدام المدقِّق `required()`:

```ts
loginForm = form(this.loginModel, (fieldPath) => {
  required(fieldPath.email, {message: 'Email is required'});
  email(fieldPath.email, {message: 'Enter a valid email address'});
  required(fieldPath.password, {message: 'Password is required'});
});
```

</docs-step>

</docs-workflow>

ممتاز! لقد أضفت التحقق إلى النموذج. تعمل المدقِّقات تلقائيًا أثناء تفاعل المستخدمين مع النموذج. وعند فشل التحقق، تعكس حالة الحقل الأخطاء.

بعد ذلك، ستتعلم [كيفية عرض أخطاء التحقق في القالب](/tutorials/signal-forms/4-display-errors)!
