# إضافة إرسال النموذج

أخيرًا، لنتعلم كيفية معالجة إرسال النموذج. ستتعلم كيف تستخدم الدالة `submit()` لتنفيذ عمليات غير متزامنة (asynchronous) عندما يكون النموذج صالحًا، وكيف تعطّل زر الإرسال عندما يحتوي النموذج على أخطاء.

في هذا النشاط، ستتعلم كيف:

- تستورد الدالة `submit()`
- تنشئ دالة (function) لمعالجة الإرسال
- تستخدم `submit()` لتشغيل المنطق فقط عندما يكون النموذج صالحًا
- تعطّل زر الإرسال بناءً على حالة (state) النموذج

لنُكمل النموذج!

<hr />

<docs-workflow>

<docs-step title="استورد الدالة submit {#import-the-submit-function}">
استورد الدالة `submit` من `@angular/forms/signals`:

```ts
import {form, FormField, required, email, submit} from '@angular/forms/signals';
```

</docs-step>

<docs-step title="أضف الدالة onSubmit {#add-the-onsubmit-method}">
في صنف (class) الـ component، أضف دالة `onSubmit()` تعالج إرسال النموذج:

```ts
onSubmit(event: Event) {
  event.preventDefault();
  submit(this.loginForm, async () => {
    const credentials = this.loginModel();
    console.log('Logging in with:', credentials);
    // Add your login logic here
  });
}
```

لا تشغّل الدالة `submit()` الـ callback غير المتزامن إلا إذا كان النموذج صالحًا. كما تتولى تلقائيًا حالة إرسال النموذج.
</docs-step>

<docs-step title="اربط معالج الإرسال بالنموذج {#bind-the-submit-handler-to-the-form}">
في الـ template، اربط الدالة `onSubmit()` بحدث الإرسال (event) في النموذج:

```html
<form (submit)="onSubmit($event)"></form>
```

</docs-step>

<docs-step title="عطّل الزر عندما يكون النموذج غير صالح {#disable-the-button-when-form-is-invalid}">
حدّث زر الإرسال ليكون معطّلًا عندما يكون النموذج غير صالح:

```html
<button type="submit" [disabled]="loginForm().invalid()">Log in</button>
```

يمنع هذا الإرسال عندما يحتوي النموذج على أخطاء التحقق (validation).
</docs-step>

</docs-workflow>

تهانينا! لقد بنيت نموذج تسجيل دخول كاملًا باستخدام Signal Forms.

هل أنت مستعد لمراجعة ما تعلّمته واستكشاف الموضوعات المتقدمة؟ تابع إلى [الخطوات التالية](/tutorials/signal-forms/6-next-steps)!
