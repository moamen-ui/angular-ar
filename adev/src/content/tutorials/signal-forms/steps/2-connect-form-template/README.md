# ربط النموذج بالـ template

الآن، عليك ربط النموذج بالـ template باستخدام الـ directive `[formField]`. ينشئ هذا الـ two-way binding للبيانات بين الـ form model وعناصر (element) الإدخال.

في هذا الدرس، ستتعلم كيف:

- تستورد الـ directive `FormField`
- تستخدم الـ directive `[formField]` لربط حقول النموذج بعناصر الإدخال
- تربط حقول النص وخانات الاختيار بالنموذج
- تعرض قيم حقول النموذج في الـ template

لنربط الـ template!

<hr />

<docs-workflow>

<docs-step title="استورد الـ directive FormField {#import-the-formfield-directive}">
استورد الـ directive `FormField` من `@angular/forms/signals` وأضفه إلى مصفوفة (array) imports في الـ component:

```ts
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [FormField],
})
```

</docs-step>

<docs-step title="اربط حقل البريد الإلكتروني {#bind-the-email-field}">
في الـ template، أضف الـ directive `[formField]` إلى حقل إدخال البريد الإلكتروني:

```html
<input type="email" [formField]="loginForm.email" />
```

يصل التعبير `loginForm.email` إلى حقل البريد الإلكتروني في النموذج.
</docs-step>

<docs-step title="اربط حقل كلمة المرور {#bind-the-password-field}">
أضف الـ directive `[formField]` إلى حقل إدخال كلمة المرور:

```html
<input type="password" [formField]="loginForm.password" />
```

</docs-step>

<docs-step title="اربط خانة الاختيار {#bind-the-checkbox-field}">
أضف الـ directive `[formField]` إلى خانة الاختيار:

```html
<input type="checkbox" [formField]="loginForm.rememberMe" />
```

</docs-step>

<docs-step title="اعرض قيم النموذج {#display-the-form-values}">
يوجد أسفل النموذج قسم لتصحيح الأخطاء يعرض القيم الحالية للنموذج. اعرض قيمة كل حقل باستخدام `.value()`:

```angular-html
<p>Email: {{ loginForm.email().value() }}</p>
<p>Password: {{ loginForm.password().value() ? '••••••••' : '(empty)' }}</p>
<p>Remember me: {{ loginForm.rememberMe().value() ? 'Yes' : 'No' }}</p>
```

قيم حقول النموذج هي signals، لذا تتحدّث القيم المعروضة تلقائيًا أثناء الكتابة.
</docs-step>

</docs-workflow>

عمل رائع! لقد ربطت النموذج بالـ template وعرضت قيم النموذج. يعالج الـ directive `[formField]` الـ two-way binding تلقائيًا، فأثناء الكتابة يتحدّث الـ signal `loginModel`، وتتحدّث القيم المعروضة فورًا.

بعد ذلك، ستتعلم [كيفية إضافة التحقق (validation) إلى النموذج](/tutorials/signal-forms/3-add-validation)!
