# إضافة منطق النموذج

يتيح لك Signal Forms إضافة منطق إلى نموذجك باستخدام الـ schemas. منطق التحقق (validation) مشروح في [دليل التحقق](guide/forms/signals/validation)، أما هذا الدليل فيتناول القواعد الأخرى المتاحة في الـ schemas. يمكنك تعطيل الحقول بشروط، وإخفاؤها بناءً على قيم أخرى، وجعلها للقراءة فقط، وعمل debounce لإدخال المستخدم، وإرفاق الـ metadata للـ controls المخصصة.

يوضح لك هذا الدليل كيفية استخدام قواعد مثل `disabled()` و`hidden()` و`readonly()` و`debounce()` و`metadata()` للتحكم في سلوك الحقول.

## متى تضيف منطق النموذج {#when-to-add-form-logic}

استخدم القواعد عندما يعتمد سلوك الحقل على قيم حقول أخرى أو يحتاج إلى أن يتحدّث تفاعليًا (reactive). على سبيل المثال:

- حقل رمز قسيمة يكون معطّلًا عندما يكون إجمالي الطلب منخفضًا جدًا
- حقل عنوان يكون مخفيًا ما لم يكن الشحن مطلوبًا
- حقل بحث يعمل debounce لتقليل استدعاءات الـ API

## كيف تعمل القواعد {#how-rules-work}

تربط القواعد منطقًا تفاعليًا (reactive) بحقول محددة في نموذجك. تقبل معظم القواعد الشرطية كائن (object) خيارات يحتوي على دالة `when`. تعيد الدالة `when` الحساب تلقائيًا كلما تغيرت الـ signals التي تشير إليها، تمامًا مثل `computed`.

```ts
const orderForm = form(this.orderModel, (schemaPath) => {
  disabled(schemaPath.couponCode, {when: ({valueOf}) => (valueOf(schemaPath.total) ?? 0) < 50});
  //~~~~~~ ~~~~~~~~~~~~~~~~~~~~~  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
  //rule     path                   reactive logic function
});
```

تستقبل دوال (function) المنطق التفاعلي كائن `FieldContext` يوفر الوصول إلى قيم الحقول وحالتها عبر دوال مساعدة مثل `valueOf()` و`stateOf()`. وكثيرًا ما يُفكَّك هذا الكائن (destructuring) للوصول إلى هذه الدوال المساعدة مباشرةً.

NOTE: معامل (parameter) الـ callback الخاص بالـ schema (`schemaPath` في هذه الأمثلة) هو كائن `SchemaPathTree` يوفر مسارات إلى جميع الحقول في نموذجك. يمكنك تسمية هذا المعامل بأي اسم تريده.

للاطلاع على التفاصيل الكاملة حول خصائص `FieldContext` ودواله، راجع [دليل التحقق](guide/forms/signals/validation).

## منع تحديث الحقول باستخدام `disabled()` {#prevent-field-updates-with-disabled}

تضبط القاعدة `disabled()` حالة (state) تعطيل الحقل.

وهي تعمل مع الـ directive `[formField]` لربط السمة `disabled` تلقائيًا بناءً على حالة الحقل، فلا تحتاج إلى إضافة `[disabled]="yourForm.fieldName().disabled()"` يدويًا إلى الـ template.

NOTE: تتخطى الحقول المعطّلة التحقق (validation)، فهي لا تشارك في فحوصات التحقق من النموذج. تُحفظ قيمة الحقل لكن لا يُتحقق منها. للاطلاع على تفاصيل سلوك التحقق، راجع [دليل التحقق](guide/forms/signals/validation).

### معطّل دائمًا {#always-disabled}

لتعطيل حقل بشكل دائم، استدعِ `disabled()` مع مسار الحقل فقط:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, disabled} from '@angular/forms/signals';

@Component({
  selector: 'app-settings',
  imports: [FormField],
  template: `
    <label>
      System ID (cannot be changed)
      <input [formField]="settingsForm.systemId" />
    </label>
  `,
})
export class Settings {
  settingsModel = signal({
    systemId: 'SYS-12345',
    userName: '',
  });

  settingsForm = form(this.settingsModel, (schemaPath) => {
    disabled(schemaPath.systemId);
  });
}
```

### التعطيل المشروط {#conditional-disabling}

لتعطيل حقل بناءً على شروط، وفّر دالة `when` تُرجع `true` (معطّل) أو `false` (مفعّل):

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, disabled} from '@angular/forms/signals';

@Component({
  selector: 'app-order',
  imports: [FormField],
  template: `
    <label>
      Order Total
      <input type="number" [formField]="orderForm.total" />
    </label>

    <label>
      Coupon Code
      <input [formField]="orderForm.couponCode" />
    </label>
  `,
})
export class Order {
  orderModel = signal<{total: number | null; couponCode: string}>({
    total: 25,
    couponCode: '',
  });

  orderForm = form(this.orderModel, (schemaPath) => {
    disabled(schemaPath.couponCode, {when: ({valueOf}) => (valueOf(schemaPath.total) ?? 0) < 50});
  });
}
```

في هذا المثال، عندما يكون إجمالي الطلب أقل من 50 دولارًا، يكون حقل رمز القسيمة معطّلًا.

### أسباب التعطيل {#disabled-reasons}

عند تعطيل حقل، قدّم للمستخدم توضيحًا بإرجاع سلسلة نصية (string) بدلًا من `true`:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, disabled} from '@angular/forms/signals';

@Component({
  selector: 'app-order',
  imports: [FormField],
  template: `
    <label>
      Order Total
      <input type="number" [formField]="orderForm.total" />
    </label>

    <label>
      Coupon Code
      <input [formField]="orderForm.couponCode" />
    </label>

    @if (orderForm.couponCode().disabled()) {
      <div class="info">
        @for (reason of orderForm.couponCode().disabledReasons(); track reason) {
          <p>{{ reason.message }}</p>
        }
      </div>
    }
  `,
})
export class Order {
  orderModel = signal<{total: number | null; couponCode: string}>({
    total: 25,
    couponCode: '',
  });

  orderForm = form(this.orderModel, (schemaPath) => {
    disabled(schemaPath.couponCode, {
      when: ({valueOf}) =>
        (valueOf(schemaPath.total) ?? 0) < 50 ? 'Order must be $50 or more to use a coupon' : false,
    });
  });
}
```

تُرجع الدالة `when` ما يلي:

- **سلسلة نصية** لتعطيل الحقل مع ذكر السبب
- `false` لتفعيل الحقل (وليس أي قيمة خاطئة (falsy)، بل استخدم `false` صراحةً)

يمكنك الوصول إلى الأسباب عبر الـ signal `disabledReasons()` في حالة (state) الحقل. ولكل سبب خاصية `message` تحتوي على السلسلة النصية التي أرجعتها.

#### أسباب تعطيل متعددة {#multiple-disabled-reasons}

يمكنك أيضًا استدعاء `disabled()` عدة مرات على الحقل نفسه، وتتراكم كل الأسباب المُرجَعة:

```angular-ts
orderForm = form(this.orderModel, (schemaPath) => {
  disabled(schemaPath.promoCode, {
    when: ({valueOf}) =>
      !valueOf(schemaPath.hasAccount) ? 'You must have an account to use promo codes' : false,
  });
  disabled(schemaPath.promoCode, {
    when: ({valueOf}) =>
      (valueOf(schemaPath.total) ?? 0) < 25 ? 'Order must be at least $25' : false,
  });
});
```

إذا تحقق الشرطان معًا، يعرض الحقل سببي التعطيل كليهما. هذا النمط مفيد لقواعد الإتاحة المعقدة التي تريد إبقاءها منفصلة.

## ضبط حالة `hidden()` على الحقول {#configuring-hidden-state-on-fields}

تضبط القاعدة `hidden()` حالة (state) إخفاء الحقل. لكن هذا لا يضبط سوى حالة برمجية. **أنت من يتحكم في ظهور الحقل في واجهة المستخدم**.

IMPORTANT: على عكس `disabled` و`readonly`، لا توجد خاصية (property) DOM أصلية لحالة `hidden`. لا يطبّق الـ directive `[formField]` سمة `hidden` على العناصر (element). يجب عليك استخدام `@if` أو CSS في الـ template لعرض الحقول بشروط بناءً على حالة `hidden()`.

NOTE: مثل الحقول المعطّلة، تتخطى الحقول المخفية التحقق (validation) أيضًا. راجع [دليل التحقق](guide/forms/signals/validation) للتفاصيل.

### الإخفاء الأساسي للحقول {#basic-field-hiding}

استخدم `hidden()` مع دالة `when` تُرجع `true` (مخفي) أو `false` (ظاهر):

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, hidden} from '@angular/forms/signals';

@Component({
  selector: 'app-profile',
  imports: [FormField],
  template: `
    <label>
      <input type="checkbox" [formField]="profileForm.isPublic" />
      Make profile public
    </label>

    @if (!profileForm.publicUrl().hidden()) {
      <label>
        Public URL
        <input [formField]="profileForm.publicUrl" />
      </label>
    }
  `,
})
export class Profile {
  profileModel = signal({
    isPublic: false,
    publicUrl: '',
  });

  profileForm = form(this.profileModel, (schemaPath) => {
    hidden(schemaPath.publicUrl, {when: ({valueOf}) => !valueOf(schemaPath.isPublic)});
  });
}
```

### مخفي دائمًا {#always-hidden}

لإخفاء حقل بشكل دائم، استدعِ `hidden()` مع مسار الحقل فقط:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, hidden} from '@angular/forms/signals';

@Component({
  selector: 'app-profile',
  imports: [FormField],
  template: `
    <label>
      <input type="checkbox" [formField]="profileForm.isPublic" />
      Make profile public
    </label>

    <!-- The publicUrl is permanently hidden, so this block never renders -->
    @if (!profileForm.publicUrl().hidden()) {
      <label>
        Public URL
        <input [formField]="profileForm.publicUrl" />
      </label>
    }
  `,
})
export class Profile {
  profileModel = signal({
    isPublic: false,
    publicUrl: '',
  });

  profileForm = form(this.profileModel, (schemaPath) => {
    // This field is now permanently hidden and excluded from active validation
    hidden(schemaPath.publicUrl);
  });
}
```

## عرض الحقول غير القابلة للتعديل باستخدام `readonly()` {#display-uneditable-fields-with-readonly}

تمنع القاعدة `readonly()` المستخدمين من تحديث الحقل. يربط الـ directive `FormField` هذه الحالة (state) تلقائيًا بسمة (attribute) HTML `readonly`، التي تمنع التعديل مع استمرار السماح للمستخدمين بالتركيز على الحقل وتحديد النص.

NOTE: تتخطى حقول القراءة فقط [التحقق](guide/forms/signals/validation).

### للقراءة فقط دائمًا {#always-readonly}

لجعل حقل للقراءة فقط بشكل دائم، استدعِ `readonly()` مع مسار الحقل فقط:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, readonly} from '@angular/forms/signals';

@Component({
  selector: 'app-account',
  imports: [FormField],
  template: `
    <label>
      Username (cannot be changed)
      <input [formField]="accountForm.username" />
    </label>

    <label>
      Email
      <input [formField]="accountForm.email" />
    </label>
  `,
})
export class Account {
  accountModel = signal({
    username: 'johndoe',
    email: 'john@example.com',
  });

  accountForm = form(this.accountModel, (schemaPath) => {
    readonly(schemaPath.username);
  });
}
```

يربط الـ directive `FormField` السمة `readonly` تلقائيًا بناءً على حالة (state) الحقل.

### القراءة فقط المشروطة {#conditional-readonly}

لجعل حقل للقراءة فقط بناءً على شروط، وفّر دالة `when`:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, readonly} from '@angular/forms/signals';

@Component({
  selector: 'app-document',
  imports: [FormField],
  template: `
    <label>
      <input type="checkbox" [formField]="documentForm.isLocked" />
      Lock document
    </label>

    <label>
      Document Title
      <input [formField]="documentForm.title" />
    </label>
  `,
})
export class Document {
  documentModel = signal({
    isLocked: false,
    title: 'Untitled',
  });

  documentForm = form(this.documentModel, (schemaPath) => {
    readonly(schemaPath.title, {when: ({valueOf}) => valueOf(schemaPath.isLocked)});
  });
}
```

عندما تكون قيمة `isLocked` هي true، يصبح حقل العنوان للقراءة فقط.

## الاختيار بين الإخفاء والتعطيل والقراءة فقط {#choose-between-hidden-disabled-and-readonly}

تتحكم دوال (function) الضبط الثلاث هذه في إتاحة الحقل بطرق مختلفة:

اختر `hidden()` للحقل الذي:

- يجب ألا يظهر في واجهة المستخدم إطلاقًا
- لا صلة له بالحالة (state) الحالية للنموذج
- مثال: حقول عنوان الشحن عند تحديد «مطابق لعنوان الفوترة»

اختر `disabled()` للحقل الذي:

- يجب أن يكون ظاهرًا لكن غير قابل للتعديل
- يحتاج إلى بيان سبب عدم إتاحته (باستخدام أسباب التعطيل)
- يجب استثناؤه من إرسال نموذج HTML
- مثال: زر إرسال معطّل حتى يصبح النموذج صالحًا، وحقول موافقة معطّلة للمستخدمين من غير المشرفين

اختر `readonly()` للحقل الذي:

- يجب أن يكون ظاهرًا لكن غير قابل للتعديل
- يحتوي على بيانات يحتاج المستخدمون إلى رؤيتها أو تحديدها أو نسخها
- يجب تضمينه في إرسال نموذج HTML
- مثال: رقم تأكيد الطلب، ورموز مرجعية يولّدها النظام

تتخطى الثلاثة جميعها التحقق (validation) وتمنع المستخدم من التعديل ما دامت فعّالة. أما الفروق الرئيسية فهي:

| الميزة                           | `hidden()` | `disabled()` | `readonly()` |
| -------------------------------- | ---------- | ------------ | ------------ |
| ظاهر في واجهة المستخدم           | لا         | نعم          | نعم          |
| يمكن للمستخدمين التركيز/التحديد  | لا         | لا           | نعم          |
| مضمّن في إرسال نموذج HTML        | لا         | لا           | نعم          |

## تأخير عمليات الإدخال باستخدام `debounce()` {#delay-input-operations-with-debounce}

تؤخّر القاعدة `debounce()` تحديث الـ form model. وهذا مفيد لتحسين الأداء وتقليل العمليات غير الضرورية أثناء الإدخال السريع.

### ماذا يفعل الـ debouncing {#what-debouncing-does}

من دون الـ debouncing، تحدّث كل ضغطة مفتاح الـ form model فورًا. وقد يؤدي ذلك إلى:

- computed signals مكلفة تعيد الحساب عند كل تغيير
- فحوصات تحقق (validation) بعد كل حرف
- استدعاءات الـ API أو الـ side effects الأخرى المرتبطة بقيمة الـ form model

يؤجّل الـ debouncing هذه التحديثات ويقلل العمل غير الضروري.

### الـ debouncing الأساسي {#basic-debouncing}

يمكنك عمل debounce لحقل بتحديد مدة التأخير بالميلي ثانية:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, debounce} from '@angular/forms/signals';

@Component({
  selector: 'app-search',
  imports: [FormField],
  template: `
    <label>
      Search
      <input [formField]="searchForm.query" />
    </label>

    <p>Searching for: {{ searchForm.query().value() }}</p>
  `,
})
export class Search {
  searchModel = signal({
    query: '',
  });

  searchForm = form(this.searchModel, (schemaPath) => {
    debounce(schemaPath.query, 300);
  });
}
```

مع debounce مدته 300ms:

- يكتب المستخدم في حقل الإدخال
- لا يتحدّث الـ form model إلا بعد مرور 300ms دون كتابة
- إذا واصل المستخدم الكتابة، يُعاد ضبط المؤقّت مع كل ضغطة مفتاح
- ما إن يتوقف المستخدم لمدة 300ms حتى يتحدّث الـ form model بالقيمة النهائية

### ضمانات التوقيت {#timing-guarantees}

تضمن الدالة `debounce()` ألا يفقد المستخدمون بياناتهم عبر الآليات التالية:

- **عند تعليم الحقل بأنه ملموس (touched):** تتزامن القيمة فورًا، ويُلغى أي تأخير debounce معلّق. يحدث هذا عندما يفقد الحقل التركيز (blur) أو عند تعليمه صراحةً بأنه ملموس.
- **عند إرسال النموذج:** تُعلَّم كل الحقول بأنها ملموسة قبل التحقق (validation)، مما يضمن مزامنة كل القيم الخاضعة لـ debounce فورًا.

وهذا يعني أن بإمكان المستخدمين الكتابة بسرعة أو الانتقال بمفتاح Tab أو إرسال النموذج دون انتظار انتهاء مدد الـ debounce.

### منطق debounce مخصص {#custom-debounce-logic}

للتحكم المتقدم، وفّر دالة debouncer (function) تتحكم في توقيت مزامنة القيمة. تُستدعى هذه الدالة في كل مرة تتحدّث فيها قيمة الـ control، ويمكنها أن تُرجع إما `undefined` للمزامنة فورًا، أو Promise يمنع المزامنة حتى يُنجَز:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, debounce} from '@angular/forms/signals';

@Component({
  selector: 'app-search',
  imports: [FormField],
  template: `
    <label>
      Search
      <input [formField]="searchForm.query" />
    </label>
  `,
})
export class Search {
  searchModel = signal({
    query: '',
  });

  searchForm = form(this.searchModel, (schemaPath) => {
    debounce(schemaPath.query, (context, abortSignal) => {
      // Return a promise that resolves after 500ms, or right away when the debounce is aborted
      return new Promise<void>((resolve) => {
        const timeoutId = setTimeout(resolve, 500);
        abortSignal.addEventListener(
          'abort',
          () => {
            clearTimeout(timeoutId);
            resolve();
          },
          {once: true},
        );
      });
    });
  });
}
```

يمكن لدالة debouncer أن تُرجع:

- `undefined` لمزامنة القيمة فورًا
- `Promise<void>` يمنع المزامنة حتى يُحَلّ

حالات استخدام منطق debounce المخصص:

- تنفيذ منطق توقيت مخصص يتجاوز التأخير البسيط
- تنسيق المزامنة مع أحداث (event) خارجية
- الـ debouncing المشروط بناءً على حالة (state) التطبيق

### متى تستخدم الـ debouncing {#when-to-use-debouncing}

يكون الـ debouncing أكثر فائدة عندما:

- تكون لديك computed signals مكلفة تعتمد على قيمة الحقل
- يؤدي الحقل إلى استدعاءات الـ API أو الـ side effects الأخرى
- تريد تقليل عبء التحقق (validation) أثناء الكتابة السريعة
- يُظهر تحليل الأداء أن تحديثات الـ form model تسبب بطئًا

لا تستخدم الـ debouncing إذا:

- كان الحقل يحتاج إلى تحديثات فورية لتجربة مستخدم جيدة (مثل حقول إدخال الآلة الحاسبة)
- كانت فائدة الأداء ضئيلة لا تُذكر
- كان المستخدمون يتوقعون استجابة لحظية

## ربط بيانات بحقل باستخدام `metadata()` {#associate-data-with-a-field-using-metadata}

يرفق الـ metadata بيانات تفاعلية بحقل. تستخدم قواعد التحقق (validation) هذا النظام داخليًا، ويمكنك نشر مفاتيحك الخاصة لمعلومات تخص تطبيقك مثل نصوص المساعدة أو الإعدادات أو قيم العرض المحسوبة.

يوفّر Signal Forms مفاتيح الـ metadata المعرّفة مسبقًا تملؤها الـ validators المدمجة تلقائيًا:

| المفتاح      | يملؤه                | يُقرأ عبر             |
| ------------ | -------------------- | --------------------- |
| `REQUIRED`   | `required()`         | `field().required()`  |
| `MIN`        | `min()`, `minDate()` | `field().min()`       |
| `MAX`        | `max()`, `maxDate()` | `field().max()`       |
| `MIN_LENGTH` | `minLength()`        | `field().minLength()` |
| `MAX_LENGTH` | `maxLength()`        | `field().maxLength()` |
| `PATTERN`    | `pattern()`          | `field().pattern()`   |

يربط الـ directive `[formField]` تلقائيًا خمسة من هذه المفاتيح (`REQUIRED` و`MIN` و`MAX` و`MIN_LENGTH` و`MAX_LENGTH`) بسمة (attribute) HTML المقابلة في الـ control الأصلي في النموذج. والاستثناء هو `PATTERN`، لأن Signal Forms يدعم عدة أنماط لكل حقل، بينما لا تقبل سمة HTML `pattern` سوى تعبير نمطي (regular expression) واحد.

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, required, min, max} from '@angular/forms/signals';

@Component({
  selector: 'app-age',
  imports: [FormField],
  template: `
    <label>
      Age (between {{ ageForm.age().min?.() }} and {{ ageForm.age().max?.() }})
      <input type="number" [formField]="ageForm.age" />
    </label>

    @if (ageForm.age().required()) {
      <span class="required-indicator">*</span>
    }
  `,
})
export class Age {
  ageModel = signal<{age: number | null}>({age: 0});

  ageForm = form(this.ageModel, (schemaPath) => {
    required(schemaPath.age);
    min(schemaPath.age, 18);
    max(schemaPath.age, 120);
  });
}
```

### الـ metadata التفاعلي {#reactive-metadata}

يمكن لقواعد التحقق (validation) أن تستمد قيودها من حقول أخرى، مما يجعل الـ metadata المنشور تفاعليًا:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, max} from '@angular/forms/signals';

@Component({
  selector: 'app-inventory',
  imports: [FormField],
  template: `
    <label>
      Item
      <select [formField]="inventoryForm.item">
        <option value="widget">Widget</option>
        <option value="gadget">Gadget</option>
      </select>
    </label>

    <label>
      Quantity (max: {{ inventoryForm.quantity().max?.() }})
      <input type="number" [formField]="inventoryForm.quantity" />
    </label>
  `,
})
export class Inventory {
  inventoryModel = signal<{item: string; quantity: number | null}>({
    item: 'widget',
    quantity: 0,
  });

  inventoryForm = form(this.inventoryModel, (schemaPath) => {
    max(schemaPath.quantity, ({valueOf}) => {
      const item = valueOf(schemaPath.item);
      return item === 'widget' ? 100 : 50;
    });
  });
}
```

تضبط قاعدة التحقق `max()` الـ metadata `MAX` تفاعليًا (reactive) بناءً على العنصر المحدد، لذا يتحدّث أي template أو control يقرأ `field().max()` كلما تغير العنصر.

لتغطية أعمق، تشمل كيفية تعريف مفاتيح مخصصة، ودمج المساهمات باستخدام الـ reducers، واستخدام الـ metadata المُدار للكائنات (object) المدركة لدورة الحياة (lifecycle)، راجع [دليل الـ metadata للحقول](guide/forms/signals/field-metadata).

## دمج القواعد {#combining-rules}

يمكنك تطبيق عدة قواعد على الحقل نفسه، ويمكنك استخدام المنطق الشرطي لتطبيق مجموعات كاملة من القواعد بناءً على حالة (state) النموذج.

### عدة قواعد على حقل واحد {#multiple-rules-on-one-field}

طبّق عدة قواعد لضبط جميع جوانب سلوك الحقل:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, disabled, hidden, debounce, metadata} from '@angular/forms/signals';
import {PLACEHOLDER} from './metadata-keys';

@Component({
  selector: 'app-promo',
  imports: [FormField],
  template: `
    @if (!promoForm.promoCode().hidden()) {
      <label>
        Promo Code
        <input [formField]="promoForm.promoCode" />
      </label>
    }
  `,
})
export class Promo {
  promoModel = signal({
    hasAccount: false,
    subscriptionType: 'free' as 'free' | 'premium',
    promoCode: '',
  });

  promoForm = form(this.promoModel, (schemaPath) => {
    disabled(schemaPath.promoCode, {
      when: ({valueOf}) => (!valueOf(schemaPath.hasAccount) ? 'You must have an account' : false),
    });
    hidden(schemaPath.promoCode, {
      when: ({valueOf}) => valueOf(schemaPath.subscriptionType) === 'free',
    });
    debounce(schemaPath.promoCode, 300);
    metadata(schemaPath.promoCode, PLACEHOLDER, () => 'Enter promo code');
  });
}
```

تعمل هذه القواعد معًا:

- للإخفاء الأولوية: إذا كان الحقل مخفيًا، فلا أهمية لحالة (state) التعطيل
- يمنع التعطيل التعديل بصرف النظر عن حالة القراءة فقط
- يؤثر الـ debouncing في تحديثات الـ form model بصرف النظر عن الحالات الأخرى
- الـ metadata مستقل ومتاح دائمًا

### المنطق الشرطي باستخدام applyWhen {#conditional-logic-with-applywhen}

استخدم `applyWhen()` لتطبيق مجموعات كاملة من القواعد بشروط:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, FormField, applyWhen, required, pattern} from '@angular/forms/signals';

@Component({
  selector: 'app-address',
  imports: [FormField],
  template: `
    <label>
      Country
      <select [formField]="addressForm.country">
        <option value="US">United States</option>
        <option value="CA">Canada</option>
      </select>
    </label>

    <label>
      Zip/Postal Code
      <input [formField]="addressForm.zipCode" />
    </label>
  `,
})
export class Address {
  addressModel = signal({
    country: 'US',
    zipCode: '',
  });

  addressForm = form(this.addressModel, (schemaPath) => {
    applyWhen(
      schemaPath,
      ({valueOf}) => valueOf(schemaPath.country) === 'US',
      (schemaPath) => {
        // Only applied when country is US
        required(schemaPath.zipCode);
        pattern(schemaPath.zipCode, /^\d{5}(-\d{4})?$/);
      },
    );
  });
}
```

تستقبل الدالة `applyWhen()`:

1. مسارًا يُطبَّق عليه المنطق (غالبًا مسار النموذج الجذري)
2. دالة (function) منطق تفاعلي (reactive) تُرجع `true` (طبّق) أو `false` (لا تطبّق)
3. دالة schema تعرّف القواعد الشرطية

لا تعمل القواعد الشرطية إلا عندما يكون الشرط صحيحًا. وهذا مفيد للنماذج المعقدة التي تتغير فيها قواعد التحقق (validation) أو السلوك بناءً على اختيارات المستخدم.

### دوال schema قابلة لإعادة الاستخدام {#reusable-schema-functions}

استخرج إعدادات القواعد الشائعة في دوال (function) قابلة لإعادة الاستخدام:

```ts
import {SchemaPath, debounce, metadata, maxLength, form} from '@angular/forms/signals';
import {PLACEHOLDER} from './metadata-keys';

function emailFieldConfig(path: SchemaPath<string>) {
  debounce(path, 300);
  metadata(path, PLACEHOLDER, () => 'user@example.com');
  maxLength(path, 255);
}

// Use in multiple forms
const contactForm = form(contactModel, (schemaPath) => {
  emailFieldConfig(schemaPath.email);
  emailFieldConfig(schemaPath.alternateEmail);
});

const registrationForm = form(registrationModel, (schemaPath) => {
  emailFieldConfig(schemaPath.email);
});
```

يكون هذا النمط مفيدًا عندما تكون لديك إعدادات حقول قياسية تستخدمها في عدة نماذج في تطبيقك.

## الخطوات التالية {#next-steps}

لمعرفة المزيد عن Signal Forms، اطّلع على هذه الأدلة ذات الصلة:

- [إدارة حالة الحقل](guide/forms/signals/field-state-management) - تعلّم كيف تستخدم الـ state signals التي تنشئها هذه الدوال (function) في الـ templates ومنطق الـ components
- [التحقق](guide/forms/signals/validation) - تعرّف على قواعد التحقق ومعالجة الأخطاء
- [الـ controls المخصصة](guide/forms/signals/custom-controls) - تعرّف على كيفية قراءة الـ controls المخصصة الـ metadata والحالة لضبط نفسها تلقائيًا
