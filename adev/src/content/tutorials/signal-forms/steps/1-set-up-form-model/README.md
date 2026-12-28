# إعداد نموذج البيانات

يبدأ كل نموذج إشارات بنموذج بيانات (form data model)، وهو إشارة (signal) تحدد شكل بياناتك وتخزّن بيانات النموذج.

في هذا الدرس، ستتعلم كيف:

- تعرّف واجهة (interface) في TypeScript لبيانات النموذج
- تنشئ إشارة تحمل قيم النموذج
- تستخدم الدالة `form()` لإنشاء نموذج إشارات

لنبنِ الأساس لنموذج تسجيل الدخول!

<hr />

<docs-workflow>

<docs-step title="عرّف واجهة LoginData {#define-the-logindata-interface}">
أنشئ واجهة TypeScript تحدد بنية بيانات نموذج تسجيل الدخول. سيحتوي النموذج على:

- حقل `email` (سلسلة نصية)
- حقل `password` (سلسلة نصية)
- حقل `rememberMe` (قيمة منطقية)

```ts
interface LoginData {
  email: string;
  password: string;
  rememberMe: boolean;
}
```

أضف هذه الواجهة فوق المزخرِف (decorator) `@Component`.
</docs-step>

<docs-step title="استورد signal وform {#import-signal-and-form}">
استورد الدالة `signal` من `@angular/core` والدالة `form` من `@angular/forms/signals`:

```ts
import {Component, signal} from '@angular/core';
import {form} from '@angular/forms/signals';
```

</docs-step>

<docs-step title="أنشئ إشارة نموذج البيانات {#create-the-form-model-signal}">
في صنف المكوّن (component)، أنشئ إشارة `loginModel` بقيم ابتدائية. استخدم الواجهة `LoginData` معاملًا للنوع:

```ts
loginModel = signal<LoginData>({
  email: '',
  password: '',
  rememberMe: false,
});
```

تبدأ القيم الابتدائية بسلاسل نصية فارغة للحقول النصية وبالقيمة `false` لخانة الاختيار.
</docs-step>

<docs-step title="أنشئ النموذج {#create-the-form}">
أنشئ الآن النموذج بتمرير إشارة نموذج البيانات إلى الدالة `form()`:

```ts
loginForm = form(this.loginModel);
```

تنشئ الدالة `form()` نموذجًا من نموذج بياناتك، مما يتيح لك الوصول إلى حالة الحقول والتحقق (validation).
</docs-step>

</docs-workflow>

ممتاز! لقد أعددت نموذج البيانات. تحمل الإشارة `loginModel` بيانات النموذج، ويتيح `loginForm` الوصول إلى كل حقل مع أمان الأنواع.

بعد ذلك، ستتعلم [كيفية ربط النموذج بقالبك](/tutorials/signal-forms/2-connect-form-template)!
