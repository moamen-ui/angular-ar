# إعداد الـ form model

يبدأ كل signal form بـ form model للبيانات، وهو signal يحدد شكل بياناتك ويخزّن بيانات النموذج.

في هذا الدرس، ستتعلم كيف:

- تعرّف واجهة (interface) في TypeScript لبيانات النموذج
- تنشئ signal يحمل قيم النموذج
- تستخدم الدالة `form()` لإنشاء signal form

لنبنِ الأساس لنموذج تسجيل الدخول!

<hr />

<docs-workflow>

<docs-step title="عرّف واجهة LoginData {#define-the-logindata-interface}">
أنشئ واجهة TypeScript تحدد بنية بيانات نموذج تسجيل الدخول. سيحتوي النموذج على:

- حقل `email` من نوع سلسلة نصية (string)
- حقل `password` من نوع سلسلة نصية
- حقل `rememberMe` من نوع قيمة منطقية (boolean)

```ts
interface LoginData {
  email: string;
  password: string;
  rememberMe: boolean;
}
```

أضف هذه الواجهة فوق الـ decorator `@Component`.
</docs-step>

<docs-step title="استورد signal وform {#import-signal-and-form}">
استورد الدالة `signal` من `@angular/core` والدالة `form` من `@angular/forms/signals`:

```ts
import {Component, signal} from '@angular/core';
import {form} from '@angular/forms/signals';
```

</docs-step>

<docs-step title="أنشئ الـ signal للـ form model {#create-the-form-model-signal}">
في صنف (class) الـ component، أنشئ الـ signal `loginModel` بقيم أولية. استخدم الواجهة `LoginData` معاملًا (parameter) للنوع:

```ts
loginModel = signal<LoginData>({
  email: '',
  password: '',
  rememberMe: false,
});
```

تبدأ القيم الأولية بسلاسل نصية فارغة للحقول النصية وبالقيمة `false` لخانة الاختيار.
</docs-step>

<docs-step title="أنشئ النموذج {#create-the-form}">
أنشئ الآن النموذج بتمرير الـ signal الخاص بالـ form model إلى الدالة `form()`:

```ts
loginForm = form(this.loginModel);
```

تنشئ الدالة `form()` نموذجًا من الـ form model، مما يتيح لك الوصول إلى حالة الحقول (field state) والتحقق (validation).
</docs-step>

</docs-workflow>

ممتاز! لقد أعددت الـ form model. يحمل الـ signal `loginModel` بيانات النموذج، ويتيح `loginForm` الوصول إلى كل حقل مع أمان الأنواع (type safety).

بعد ذلك، ستتعلم [كيفية ربط النموذج بالـ template](/tutorials/signal-forms/2-connect-form-template)!
