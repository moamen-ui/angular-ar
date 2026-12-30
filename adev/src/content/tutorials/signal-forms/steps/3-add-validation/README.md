# إضافة التحقق إلى النموذج

إضافة التحقق (validation) إلى النموذج أمر بالغ الأهمية لضمان إدخال المستخدمين بيانات صالحة. يستخدم Signal Forms الـ validators ضمن دالة (function) الـ schema التي تمررها إلى الدالة `form()`.

في هذا النشاط، ستتعلم كيف:

- تستورد الـ validators المدمجة
- تعرّف دالة الـ schema للنموذج
- تطبّق الـ validators على حقول محددة مع رسائل خطأ مخصصة

لنُضِف التحقق!

<hr />

<docs-workflow>

<docs-step title="استورد الـ validators {#import-the-validators}">
استورد الـ validators `required` و `email` من `@angular/forms/signals`:

```ts
import {form, FormField, required, email} from '@angular/forms/signals';
```

</docs-step>

<docs-step title="أضف دالة الـ schema إلى النموذج {#add-a-schema-function-to-your-form}">
حدّث استدعاء `form()` ليتضمن دالة الـ schema بوصفها المعامل (parameter) الثاني. تستقبل دالة الـ schema معاملًا اسمه `fieldPath` يتيح لك الوصول إلى كل حقل:

```ts
loginForm = form(this.loginModel, (fieldPath) => {
  // Validators will go here
});
```

</docs-step>

<docs-step title="أضف التحقق إلى حقل البريد الإلكتروني {#add-validation-to-the-email-field}">
داخل دالة الـ schema، أضف التحقق لحقل البريد الإلكتروني. استخدم الـ validators `required()` و `email()` معًا:

```ts
loginForm = form(this.loginModel, (fieldPath) => {
  required(fieldPath.email, {message: 'Email is required'});
  email(fieldPath.email, {message: 'Enter a valid email address'});
});
```

يوفر الخيار `message` رسائل خطأ مخصصة للمستخدمين.
</docs-step>

<docs-step title="أضف التحقق إلى حقل كلمة المرور {#add-validation-to-the-password-field}">
أضف التحقق لحقل كلمة المرور باستخدام الـ validator `required()`:

```ts
loginForm = form(this.loginModel, (fieldPath) => {
  required(fieldPath.email, {message: 'Email is required'});
  email(fieldPath.email, {message: 'Enter a valid email address'});
  required(fieldPath.password, {message: 'Password is required'});
});
```

</docs-step>

</docs-workflow>

ممتاز! لقد أضفت التحقق إلى النموذج. تعمل الـ validators تلقائيًا أثناء تفاعل المستخدمين مع النموذج. وعند فشل التحقق، تعكس حالة الحقل (field state) الأخطاء.

بعد ذلك، ستتعلم [كيفية عرض أخطاء التحقق في الـ template](/tutorials/signal-forms/4-display-errors)!
