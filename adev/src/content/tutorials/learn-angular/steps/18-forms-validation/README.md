# التحقق من صحة النماذج

من السيناريوهات الشائعة الأخرى عند العمل مع النماذج الحاجة إلى التحقق (validation) من المدخلات لضمان إرسال البيانات الصحيحة.

NOTE: تعرّف على المزيد حول [التحقق من إدخال النموذج في الدليل المفصّل](/guide/forms/reactive-forms#validating-form-input).

في هذا النشاط، ستتعلم كيف تتحقق من صحة النماذج باستخدام الـ reactive forms.

<hr>

<docs-workflow>

<docs-step title="استورد Validators {#import-validators}">

يوفّر Angular مجموعة من أدوات التحقق. ولاستخدامها، حدّث أولًا الـ component ليستورد `Validators` من `@angular/forms`.

```ts {highlight:[1]}
import {ReactiveFormsModule, Validators} from '@angular/forms';

@Component({...})
export class App {}
```

</docs-step>

<docs-step title="أضف التحقق إلى النموذج {#add-validation-to-form}">

يمكن تمرير الـ validators التي تريد استخدامها من `Validators` للتحقق من قيم `FormControl` إلى كل `FormControl`. فمثلًا، إذا أردت جعل الحقل `name` في `profileForm` مطلوبًا، فاستخدم `Validators.required`.
أما الحقل `email` في نموذج Angular الخاص بنا، فنريد التأكد من أنه لم يُترك فارغًا وأنه يتّبع بنية عنوان بريد إلكتروني صحيحة. يمكننا تحقيق ذلك بالجمع بين الـ validators `Validators.required` و`Validators.email` في مصفوفة (array).
حدّث عنصرَي `FormControl` الخاصين بـ `name` و`email`:

```ts
profileForm = new FormGroup({
  name: new FormControl('', Validators.required),
  email: new FormControl('', [Validators.required, Validators.email]),
});
```

</docs-step>

<docs-step title="تحقق من صحة النموذج في الـ template {#check-form-validation-in-template}">

لتحديد ما إذا كان النموذج صحيحًا، يحتوي الصنف `FormGroup` على الخاصية `valid`.
يمكنك استخدام هذه الخاصية (property) لربط السمات (attribute) ديناميكيًا. حدّث زر الإرسال `button` ليكون مُفعّلًا بحسب صحة النموذج.

```angular-html
<button type="submit" [disabled]="!profileForm.valid">Submit</button>
```

</docs-step>

</docs-workflow>

أصبحت تعرف الآن أساسيات كيفية عمل التحقق مع الـ reactive forms.

أحسنت في تعلّم هذه المفاهيم الأساسية للعمل مع النماذج في Angular. إذا أردت معرفة المزيد، فلا تنسَ الرجوع إلى [توثيق نماذج Angular](guide/forms/form-validation).
