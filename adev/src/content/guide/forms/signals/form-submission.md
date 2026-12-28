# إرسال النموذج

عندما يرسل المستخدم نموذجًا، يحتاج تطبيقك عادةً إلى التعامل مع عدة أمور في آن واحد: إظهار أخطاء التحقق، ومنع الإرسال المكرر، وإرسال البيانات إلى الخادم، وغير ذلك الكثير. ومعالجة كل منها يدويًا قد تكون مملة ومعرّضة للخطأ.

توفر نماذج الإشارات (Signal Forms) دالة `submit()` تساعدك على إدارة دورة حياة إرسال النموذج. ويشرح هذا الدليل كيفية استخدامها.

## ماذا تفعل `submit()`؟ {#what-does-submit-do}

تمر الدالة `submit()` بتسلسل محدد:

1. **وسم الحقول التفاعلية بأنها ملموسة (touched)** — الحقول التي لا تعرض الأخطاء إلا بعد لمسها ستعرض الآن أخطاء التحقق الخاصة بها. وتُتخطى الحقول المخفية والمعطّلة وتلك المخصصة للقراءة فقط.
1. **فحص نتيجة التحقق** — إذا فشلت أي قاعدة تحقق، يتوقف الإرسال ولا تُنفَّذ الدالة `action`.
1. **تنفيذ الإجراء** — تُنفَّذ الدالة `action` بقيمة النموذج الحالية. وأثناء تنفيذها، تُرجع `submitting()` القيمة `true`.
1. **معالجة النتيجة** — إذا أرجع الإجراء أخطاء، تُوجَّه إلى الحقول المستهدفة. وإذا لم يُرجع شيئًا، يُعدّ الإرسال ناجحًا.

تُرجع الدالة `submit()` كائن `Promise<boolean>` يُنجَز بالقيمة `true` عندما يكتمل الإجراء دون أخطاء، وبالقيمة `false` عندما يفشل التحقق، أو يُرجع الإجراء أخطاء، أو يكون هناك إرسال جارٍ بالفعل. وإذا رمى الإجراء استثناءً، يُرفض الـ promise بذلك الخطأ.

## إعداد إرسال النموذج باستخدام `FormRoot` {#setting-up-form-submission-with-formroot}

الطريقة الأكثر شيوعًا لاستخدام الدالة `submit()` هي عبر الموجّه (directive) `FormRoot`.

يتولى الموجّه `FormRoot` ثلاثة أمور تلقائيًا عند ربطه بعنصر `<form>`:

1. **يضبط [`novalidate`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form#novalidate)** — يعطّل التحقق المدمج في المتصفح لتتولى نماذج الإشارات إدارة التحقق بدلًا منه
1. **يمنع السلوك الافتراضي** — يمنع المتصفح من الانتقال إلى صفحة أخرى عند إرسال النموذج
1. **يستدعي `submit()`** — يبدأ عملية الإرسال عندما يرسل المستخدم النموذج، إذا كان النموذج قد أُنشئ بخيار `submission`

NOTE: يضبط الموجّه `FormRoot` السمة `novalidate` على العنصر `form` تلقائيًا. ولا تحتاج إلى إضافتها يدويًا عند استخدام `FormRoot`.

يعالج `FormRoot` حدث الإرسال، لكنك لا تزال بحاجة إلى أن تخبره _بما ينبغي فعله_ ببيانات النموذج. ويتطلب ذلك ثلاثة أمور:

1. ربط نموذجك بالموجّه `FormRoot`
1. تمرير خيار `submission` إلى الدالة `form()`
1. تعريف دالة `action` ضمن خيار `submission` تتولى إدارة البيانات المرسلة

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, FormRoot, required} from '@angular/forms/signals';

@Component({
  selector: 'app-contact',
  imports: [FormField, FormRoot],
  template: `
    <form [formRoot]="contactForm">
      <label>
        Name
        <input [formField]="contactForm.name" />
      </label>

      <label>
        Email
        <input type="email" [formField]="contactForm.email" />
      </label>

      <button type="submit">Send</button>
    </form>
  `,
})
export class Contact {
  contactModel = signal({
    name: '',
    email: '',
  });

  contactForm = form(
    this.contactModel,
    (schemaPath) => {
      required(schemaPath.name);
      required(schemaPath.email);
    },
    {
      submission: {
        action: async (field) => {
          const result = await saveContact(field().value());
          if (result.ok) return;

          return {kind: 'serverError', message: 'Failed to submit form'};
        },
      },
    },
  );
}
```

لا تُنفَّذ الدالة `action` إلا عندما لا تفشل أي قاعدة تحقق. وافتراضيًا، لا تمنع المدقِّقات غير المتزامنة المعلّقة الإرسال (انظر [التحكم في اشتراط التحقق](#controlling-validation-gating-with-ignorevalidators) لمزيد من التفاصيل). يستقبل الإجراء شجرة الحقول (field tree) وكائن `detail` يحتوي على شجرتي الحقول `root` و`submitted`، وهذا مفيد عند إرسال نموذج فرعي.

بعد نجاح التحقق، قد يفشل الإجراء نفسه لأسباب مثل خطأ في الشبكة أو إدخال مكرر. وفي هذه الحالات، يمكنك إظهار الفشل بإرجاع الخطأ أو الأخطاء. أما للدلالة على النجاح، فيكفي أن تُرجع `null` أو `undefined`، أو أن تستدعي `return` فارغة.

## عرض حالة الإرسال باستخدام `submitting()` {#showing-submission-state-with-submitting}

عندما تحتاج إلى تتبع ما إذا كان النموذج قيد الإرسال، توفر نماذج الإشارات الإشارة (signal) `submitting()` التي تُرجع `true` أثناء تنفيذ الدالة `action`. استخدمها لعرض مؤشرات التحميل أو لتعطيل زر الإرسال لمنع الإرسال المكرر.

```angular-html
<button type="submit" [disabled]="contactForm().submitting()">
  @if (contactForm().submitting()) {
    Sending...
  } @else {
    Send
  }
</button>
```

بمجرد أن تنجح الدالة `action` أو تُرجع خطأ، تعود الإشارة `submitting()` تلقائيًا إلى `false`.

## إدارة أخطاء الإرسال {#managing-submission-errors}

### أخطاء الخادم {#server-errors}

عندما تتواصل الدالة `action` مع خادم، قد يُرجع الخادم أخطاء يلزم أن تظهر على حقول محددة. أرجِع هذه الأخطاء من `action` لتوجيهها إلى الحقول المستهدفة.

#### أخطاء على الحقل المُرسَل {#errors-on-the-submitted-field}

افتراضيًا، تُسنَد الأخطاء المُرجَعة من `action` إلى الحقل المُرسَل (شجرة الحقول التي مررتها إلى `submit()`):

```ts
action: async (field) => {
  const result = await saveContact(field().value());
  if (result.ok) return;

  return {kind: 'serverError', message: 'Failed to submit form'};
};
```

#### أخطاء على حقول محددة {#errors-on-specific-fields}

عندما تريد توجيه خطأ إلى حقل محدد، أضف خاصية `fieldTree` تشير إلى ذلك الحقل:

```ts
action: async (field) => {
  const result = await saveContact(field().value());
  if (result.ok) return;

  return {kind: 'taken', message: result.message, fieldTree: field.email};
};
```

#### أخطاء متعددة {#multiple-errors}

عندما تريد الإبلاغ عن أخطاء في عدة حقول، أرجِع مصفوفة:

```ts
action: async (field) => {
  const result = await registerUser(field().value());
  if (result.ok) return;

  return result.errors.map((err: {field: string; message: string}) => ({
    kind: 'serverError',
    message: err.message,
    fieldTree: field[err.field as keyof typeof field],
  }));
};
```

### المسح التلقائي لأخطاء الإرسال {#auto-clearing-submission-errors}

تُمسح أخطاء الإرسال تلقائيًا عندما يعدّل المستخدم الحقل. فإذا أرجعت `action` خطأ على حقل البريد الإلكتروني، يختفي ذلك الخطأ بمجرد أن يغيّر المستخدم قيمة البريد.

يختلف هذا عن أخطاء التحقق التي يُعاد حسابها بشكل تفاعلي. فقواعد التحقق تُنفَّذ من جديد مع كل تغيير وقد تُنتج الخطأ نفسه. أما أخطاء الإرسال فهي نتائج من الخادم تُعطى مرة واحدة، وبعد مسحها لا تظهر مجددًا ما لم يُرسَل النموذج مرة أخرى.

TIP: تظهر أخطاء الإرسال إلى جانب أخطاء التحقق في الإشارة `errors()` الخاصة بالحقل. وللحصول على إرشادات حول عرض الأخطاء في قالبك، راجع [دليل إدارة حالة الحقول](guide/forms/signals/field-state-management).

## التعامل مع الإرسال غير الصالح باستخدام `onInvalid` {#handling-invalid-submissions-with-oninvalid}

عندما يفشل التحقق، لا تُنفَّذ الدالة `action`. فإذا احتجت إلى الاستجابة لمحاولة إرسال فاشلة — مثل التمرير إلى أول خطأ، أو إظهار إشعار منبثق (toast)، أو نقل التركيز إلى حقل غير صالح — فاستخدم دالة رد النداء (callback) `onInvalid`.

```ts
contactForm = form(
  this.contactModel,
  (schemaPath) => {
    required(schemaPath.name);
    required(schemaPath.email);
  },
  {
    submission: {
      action: async (field) => {
        await saveContact(field().value());
      },
      onInvalid: (field) => {
        const firstError = field().errorSummary()[0];
        firstError?.fieldTree().focusBoundControl();
      },
    },
  },
);
```

تستقبل دالة رد النداء `onInvalid` المعاملين `(field, detail)` نفسيهما اللذين تستقبلهما `action`. وتُنفَّذ بعد وسم كل الحقول التفاعلية بأنها ملموسة، لذا تكون أخطاء التحقق ظاهرة بالفعل في واجهة المستخدم عند تنفيذها.

## التحكم في اشتراط التحقق باستخدام `ignoreValidators` {#controlling-validation-gating-with-ignorevalidators}

افتراضيًا، تتجاهل `submit()` المدقِّقات المعلّقة. فإذا لم يفشل أي مدقِّق، يُنفَّذ الإجراء حتى لو كانت بعض المدقِّقات غير المتزامنة لا تزال قيد التنفيذ. ويمنحك الخيار `ignoreValidators` التحكم في هذا السلوك.

| القيمة      | السلوك                                                                            |
| ----------- | --------------------------------------------------------------------------------- |
| `'pending'` | الإرسال إذا لم يفشل أي مدقِّق، حتى لو كان بعضها معلّقًا (الافتراضي)               |
| `'none'`    | الإرسال فقط إذا نجحت كل المدقِّقات — فالمدقِّقات المعلّقة تمنع الإرسال            |
| `'all'`     | الإرسال دائمًا بغض النظر عن حالة التحقق                                           |

```ts
contactForm = form(
  this.contactModel,
  (schemaPath) => {
    required(schemaPath.name);
    required(schemaPath.email);
  },
  {
    submission: {
      action: async (field) => {
        await saveContact(field().value());
      },
      ignoreValidators: 'none',
    },
  },
);
```

استخدم `'none'` عندما يحتوي نموذجك على مدقِّقات غير متزامنة (مثل فحص توفر اسم المستخدم) وتحتاج إلى اكتمال كل عمليات التحقق قبل الإرسال. واستخدم `'all'` في حالات حفظ المسودات التي تريد فيها الاحتفاظ بالبيانات بغض النظر عن حالة التحقق.

## الإرسال اليدوي باستخدام `submit()` {#manual-submission-with-submit}

الموجّه `FormRoot` هو الطريقة الأكثر شيوعًا لإطلاق الإرسال، لكن يمكنك أيضًا استدعاء `submit()` مباشرة. وهذا مفيد في المعالجات متعددة الخطوات (wizards)، أو الحفظ التلقائي، أو إطلاق الإرسال من خارج عنصر النموذج.

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, required, submit} from '@angular/forms/signals';

@Component({
  selector: 'app-contact',
  imports: [FormField],
  template: `
    <label>
      Name
      <input [formField]="contactForm.name" />
    </label>

    <label>
      Email
      <input type="email" [formField]="contactForm.email" />
    </label>

    <button (click)="onSave()">Save</button>
  `,
})
export class Contact {
  contactModel = signal({
    name: '',
    email: '',
  });

  contactForm = form(this.contactModel, (schemaPath) => {
    required(schemaPath.name);
    required(schemaPath.email);
  });

  async onSave() {
    // When calling `submit()` directly, you pass the action as the second argument
    // instead of configuring it in `FormOptions`.
    const success = await submit(this.contactForm, async (field) => {
      const result = await saveContact(field().value());
      if (result.ok) return;

      return {kind: 'serverError', message: 'Failed to save'};
    });

    if (success) {
      // Handle success — navigate, show confirmation, etc.
    }
  }
}
```

## التعامل مع الآثار الجانبية {#handling-side-effects}

تُرجع الدالة `submit()` كائن `Promise<boolean>` — تكون قيمته `true` عندما يكتمل الإجراء دون أخطاء، و`false` عندما يفشل التحقق، أو يُرجع الإجراء أخطاء، أو يكون هناك إرسال جارٍ بالفعل. وإذا رمى الإجراء استثناءً، يُرفض الـ promise. استخدم ذلك لإطلاق آثار جانبية مثل التنقل أو الإشعارات.

```ts
async onSave() {
  const success = await submit(this.contactForm, async (field) => {
    await saveContact(field().value());
  });

  if (success) {
    await this.router.navigate(['/confirmation']);
  }
}
```

عندما يُنتج الإجراء بيانات يحتاج إليها أثر جانبي، مثل معرّف يولّده الخادم، عالج الأثر الجانبي داخل الإجراء:

```ts
async onSave() {
  await submit(this.contactForm, async (field) => {
    const contact = await createContact(field().value());
    await this.router.navigate(['/confirmation', contact.id]);
  });
}
```

عند استخدام `FormRoot`، توضع الآثار الجانبية داخل `action` أيضًا لأن `FormRoot` يستدعي `submit()` داخليًا:

```ts
submission: {
  action: async (field) => {
    const result = await saveContact(field().value());
    if (result.ok) {
      await this.router.navigate(['/confirmation']);
      return;
    }

    return {kind: 'serverError', message: 'Failed to submit form'};
  },
}
```

## عمليات الإرسال في الوقت نفسه {#concurrent-submissions}

عندما يكون هناك إرسال جارٍ، تُرجع الاستدعاءات اللاحقة لـ `submit()` على النموذج نفسه أو على أي من فروعه القيمة `false` فورًا دون تنفيذ الإجراء. وهذا يمنع الإرسال المكرر والآثار الجانبية المكررة إذا أطلق المستخدم إجراء الإرسال عدة مرات بسرعة.

## الخطوات التالية {#next-steps}

تناول هذا الدليل إرسال النماذج ومعالجة أخطاء إرسالها. وتستكشف الأدلة ذات الصلة جوانب أخرى من نماذج الإشارات:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقول" />
  <docs-pill href="guide/forms/signals/form-logic" title="إضافة منطق النموذج" />
</docs-pill-row>
