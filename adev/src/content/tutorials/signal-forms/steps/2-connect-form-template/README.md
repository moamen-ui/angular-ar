# ربط النموذج بالقالب

الآن، عليك ربط النموذج بالقالب (template) باستخدام الموجّه (directive) `[formField]`. ينشئ هذا ربطًا ثنائي الاتجاه للبيانات بين نموذج البيانات وعناصر الإدخال.

في هذا الدرس، ستتعلم كيف:

- تستورد الموجّه `FormField`
- تستخدم الموجّه `[formField]` لربط حقول النموذج بعناصر الإدخال
- تربط حقول النص وخانات الاختيار بالنموذج
- تعرض قيم حقول النموذج في القالب

لنربط القالب!

<hr />

<docs-workflow>

<docs-step title="استورد الموجّه FormField {#import-the-formfield-directive}">
استورد الموجّه `FormField` من `@angular/forms/signals` وأضفه إلى مصفوفة imports في مكوّنك (component):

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
في القالب، أضف الموجّه `[formField]` إلى حقل إدخال البريد الإلكتروني:

```html
<input type="email" [formField]="loginForm.email" />
```

يصل التعبير `loginForm.email` إلى حقل البريد الإلكتروني في النموذج.
</docs-step>

<docs-step title="اربط حقل كلمة المرور {#bind-the-password-field}">
أضف الموجّه `[formField]` إلى حقل إدخال كلمة المرور:

```html
<input type="password" [formField]="loginForm.password" />
```

</docs-step>

<docs-step title="اربط خانة الاختيار {#bind-the-checkbox-field}">
أضف الموجّه `[formField]` إلى خانة الاختيار:

```html
<input type="checkbox" [formField]="loginForm.rememberMe" />
```

</docs-step>

<docs-step title="اعرض قيم النموذج {#display-the-form-values}">
يوجد أسفل النموذج قسم لتصحيح الأخطاء (debug) يعرض القيم الحالية للنموذج. اعرض قيمة كل حقل باستخدام `.value()`:

```angular-html
<p>Email: {{ loginForm.email().value() }}</p>
<p>Password: {{ loginForm.password().value() ? '••••••••' : '(empty)' }}</p>
<p>Remember me: {{ loginForm.rememberMe().value() ? 'Yes' : 'No' }}</p>
```

قيم حقول النموذج إشارات، لذا تتحدّث القيم المعروضة تلقائيًا أثناء الكتابة.
</docs-step>

</docs-workflow>

عمل رائع! لقد ربطت النموذج بالقالب وعرضت قيم النموذج. يتولى الموجّه `[formField]` الربط ثنائي الاتجاه تلقائيًا، فأثناء الكتابة تتحدّث الإشارة `loginModel`، وتتحدّث القيم المعروضة فورًا.

بعد ذلك، ستتعلم [كيفية إضافة التحقق إلى النموذج](/tutorials/signal-forms/3-add-validation)!
