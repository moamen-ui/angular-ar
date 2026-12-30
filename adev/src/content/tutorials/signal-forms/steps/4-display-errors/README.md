# عرض أخطاء التحقق

الآن وقد أصبح بإمكانك التحقق (validation) من النموذج، من المهم عرض أخطاء التحقق للمستخدمين.

في هذا النشاط، ستتعلم كيف:

- تصل إلى حالة الحقل (field state) باستخدام الـ signals الخاصة بالتحقق
- تستخدم `@if` لعرض الأخطاء بشكل شرطي
- تمر على الأخطاء باستخدام `@for`
- تعرض الأخطاء بعد تفاعل المستخدم فقط

لنعرض ملاحظات التحقق!

<hr />

<docs-workflow>

<docs-step title="أضف عرض الأخطاء لحقل البريد الإلكتروني {#add-error-display-for-email-field}">
أسفل حقل إدخال البريد الإلكتروني، أضف عرضًا شرطيًا للأخطاء. لن تظهر الأخطاء إلا عندما يكون الحقل غير صالح وملموسًا (touched) معًا:

```angular-html
<label>
  Email
  <input type="email" [formField]="loginForm.email" />
</label>
@if (loginForm.email().invalid() && loginForm.email().touched()) {
  <div class="error">
    @for (error of loginForm.email().errors(); track error.kind) {
      <span>{{ error.message }}</span>
    }
  </div>
}
```

يصل الاستدعاء `loginForm.email()` إلى الـ signal الخاص بحالة الحقل. تُرجع الدالة `invalid()` القيمة `true` عند فشل التحقق، وتُرجع `touched()` القيمة `true` بعد أن يتفاعل المستخدم مع الحقل، وتوفر `errors()` مصفوفة (array) بأخطاء التحقق مع رسائلها المخصصة.
</docs-step>

<docs-step title="أضف عرض الأخطاء لحقل كلمة المرور {#add-error-display-for-password-field}">
أسفل حقل إدخال كلمة المرور، أضف النمط نفسه لأخطاء كلمة المرور:

```angular-html
<label>
  Password
  <input type="password" [formField]="loginForm.password" />
</label>
@if (loginForm.password().invalid() && loginForm.password().touched()) {
  <div class="error">
    @for (error of loginForm.password().errors(); track error.kind) {
      <span>{{ error.message }}</span>
    }
  </div>
}
```

</docs-step>

</docs-workflow>

ممتاز! لقد أضفت عرض الأخطاء إلى النموذج. لا تظهر الأخطاء إلا بعد تفاعل المستخدمين مع الحقل، فتقدم ملاحظات مفيدة دون أن تكون مزعجة.

بعد ذلك، ستتعلم [كيفية معالجة إرسال النموذج](/tutorials/signal-forms/5-add-submission)!
