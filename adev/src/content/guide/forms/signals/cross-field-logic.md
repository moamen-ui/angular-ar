# المنطق عبر الحقول

يصبح **المنطق عبر الحقول (cross-field logic)** ضروريًا عندما تعتمد أي قاعدة أو عملية تحقق أو سلوك لحقل ما على قيمة حقل آخر أو حالته.

توفر نماذج الإشارات (signal forms) **سياق الحقل (field context)** لكل دالة قاعدة. ويتيح سياق الحقل الوصول إلى قيمة الحقل الحالي وحالته، ويسمح لك بقراءة الحقول الأخرى في النموذج باستخدام `valueOf()` و`stateOf()` و`fieldTreeOf()`.

يتناول هذا الدليل الواجهة البرمجية الخاصة بسياق الحقل بعمق، ويعرض الأنماط الشائعة عبر الحقول. للتحقق من حقل واحد، راجع [دليل التحقق](/guide/forms/signals/validation).

## فهم سياق الحقل {#understanding-the-field-context}

تستقبل كل دالة قاعدة في نماذج الإشارات معاملًا هو **سياق الحقل**، وهو كائن يصف الحقل الحالي ويوفر الوصول إلى بقية النموذج.

هناك ثلاث خصائص يمكنك الوصول إليها للحقل الحالي:

| الخاصية     | النوع                | الوصف                                                        |
| ----------- | -------------------- | ------------------------------------------------------------ |
| `value`     | `Signal<TValue>`     | قيمة الحقل الحالي على شكل إشارة (signal)                     |
| `state`     | `FieldState<TValue>` | حالة الحقل الحالي (مثل الصلاحية والأخطاء وtouched وdirty)    |
| `fieldTree` | `FieldTree<TValue>`  | شجرة الحقل الحالي، للوصول البرمجي إلى الحقول الفرعية         |

في المنطق عبر الحقول، تتيح لك الخصائص الثلاث التالية الوصول إلى أجزاء أخرى من النموذج:

| الخاصية         | النوع                          | الوصف                                                                                                                             |
| --------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `valueOf()`     | `(path) => PValue`             | الأكثر شيوعًا. استخدمها عندما تحتاج إلى القيمة الخام لحقل آخر من أجل المقارنات أو الحسابات.                                        |
| `stateOf()`     | `(path) => FieldState<PValue>` | استخدمها عندما يعتمد منطقك على حالة حقل آخر، مثل كونه صالحًا أو ملموسًا (touched) أو معدّلًا (dirty).                             |
| `fieldTreeOf()` | `(path) => FieldTree<PModel>`  | استخدمها عندما تحتاج إلى وصول برمجي إلى شجرة حقل آخر، مثل إضافة أخطاء إلى حقل فرعي محدد باستخدام validateTree. |

إليك مثالًا على استخدام `value` و`valueOf()` للتحقق من أن الحقل الحالي (تاريخ النهاية) يأتي بعد تاريخ البداية في النموذج:

```ts
import {Component, signal} from '@angular/core';
import {form, validate} from '@angular/forms/signals';

@Component({/* ... */})
export class EventForm {
  eventModel = signal({
    startDate: new Date('2026-06-01'),
    endDate: new Date('2026-06-05'),
  });

  eventForm = form(this.eventModel, (schemaPath) => {
    validate(schemaPath.endDate, ({value, valueOf}) => {
      if (value() <= valueOf(schemaPath.startDate)) {
        return {
          kind: 'invalidDateRange',
          message: 'End date must be after start date',
        };
      }

      return null;
    });
  });
}
```

NOTE: يُفكَّك المعامل `fieldContext` (destructuring) عادةً لاستخراج ما تحتاجه القاعدة فقط. وتستخدم بقية الأمثلة في هذا الدليل هذا النمط.

## أنماط التحقق عبر الحقول {#cross-field-validation-patterns}

في مثال نطاق التواريخ بالقسم السابق، يُتحقق من تاريخ النهاية بمقارنته بتاريخ البداية. ولأن القاعدة تقرأ `valueOf(schemaPath.startDate)`، فإنها تعيد التقييم تلقائيًا كلما تغير أي من التاريخين. بعبارة أخرى، يكفي مدقِّق (validator) واحد لإبقاء حالة الخطأ صحيحة.

غير أن هذا المدقِّق الوحيد لا يضع الخطأ إلا على حقل تاريخ النهاية. إذا أردت أن يعرض كلا الحقلين خطأً عندما يكون النطاق غير صالح، فأضف قاعدة تحقق مقابلة إلى كل حقل:

```ts
import {Component, signal} from '@angular/core';
import {form, validate} from '@angular/forms/signals';

@Component({/* ... */})
export class EventForm {
  eventModel = signal({
    startDate: new Date('2026-06-01'),
    endDate: new Date('2026-06-05'),
  });

  eventForm = form(this.eventModel, (schemaPath) => {
    validate(schemaPath.startDate, ({value, valueOf}) => {
      if (value() >= valueOf(schemaPath.endDate)) {
        return {
          kind: 'invalidDateRange',
          message: 'Start date must be before end date',
        };
      }
      return null;
    });

    validate(schemaPath.endDate, ({value, valueOf}) => {
      if (value() <= valueOf(schemaPath.startDate)) {
        return {
          kind: 'invalidDateRange',
          message: 'End date must be after start date',
        };
      }
      return null;
    });
  });
}
```

تستخدم القاعدتان كلتاهما `valueOf()` لقراءة الحقل الآخر. ولأن كل قاعدة تفاعلية، فإن تغيير أي من التاريخين يعيد تقييم عمليتي التحقق كلتيهما تلقائيًا.

NOTE: عندما تشمل القاعدة عدة حقول، عليك أن تقرر أين ينبغي أن يظهر الخطأ: على حقل محدد، أم على عدة حقول، أم على الحقل الأب. وبوجه عام، ضع الخطأ حيث يُرجَّح أن يتجه المستخدم لإصلاح المشكلة.

### المتطلبات المشروطة {#conditional-requirements}

في بعض النماذج، لا تكون حقول معينة مطلوبة إلا في ظل شروط معينة. على سبيل المثال، قد يتطلب نموذج التسجيل اسم الشركة فقط عندما يختار المستخدم نوع حساب تجاري:

```ts
import {Component, signal} from '@angular/core';
import {form, required} from '@angular/forms/signals';

@Component({/* ... */})
export class RegistrationForm {
  registrationModel = signal({
    accountType: 'personal' as 'personal' | 'business',
    companyName: '',
  });

  registrationForm = form(this.registrationModel, (schemaPath) => {
    required(schemaPath.companyName, {
      when: ({valueOf}) => valueOf(schemaPath.accountType) === 'business',
      message: 'Company name is required for business accounts',
    });
  });
}
```

يستقبل الخيار `when` سياق الحقل نفسه الذي تستقبله أي دالة قاعدة أخرى، ولذلك تعمل `valueOf` بالطريقة نفسها. وعندما يعود المستخدم إلى `'personal'`، يُعاد تقييم الشرط ويزول المتطلب تلقائيًا، ومعه الخطأ الخاص به.

كما أن استخدام `required()` مع `when` بدلًا من فحص `validate()` يدوي يضيف إلى الحقل البيانات الوصفية الصحيحة الخاصة بكونه مطلوبًا، مما يفعّل ميزات إمكانية الوصول مثل تعليم الحقل بأنه مطلوب لقارئات الشاشة.

### التحقق بناءً على حالة حقل آخر {#validating-based-on-another-fields-state}

تستخدم الأمثلة حتى الآن `valueOf()` لقراءة قيمة حقل آخر. لكن منطقك يعتمد أحيانًا على _حالة_ حقل آخر بدلًا من ذلك، أي كونه صالحًا أو ملموسًا أو معدّلًا. استخدم `stateOf()` لهذا الغرض.

على سبيل المثال، ينبغي ألا يتحقق حقل تأكيد كلمة المرور من التطابق إلا بعد أن يتفاعل المستخدم مع حقل كلمة المرور. فإذا لم يكن المستخدم قد لمس كلمة المرور بعد، فإن الإشارة إلى عدم تطابق على حقل التأكيد سابقة لأوانها:

```ts
import {Component, signal} from '@angular/core';
import {form, validate} from '@angular/forms/signals';

@Component({/* ... */})
export class PasswordForm {
  passwordModel = signal({
    password: '',
    confirmPassword: '',
  });

  passwordForm = form(this.passwordModel, (schemaPath) => {
    validate(schemaPath.confirmPassword, ({value, valueOf, stateOf}) => {
      if (!stateOf(schemaPath.password).touched()) {
        return null;
      }
      if (value() !== valueOf(schemaPath.password)) {
        return {
          kind: 'passwordMismatch',
          message: 'Passwords do not match',
        };
      }
      return null;
    });
  });
}
```

يُرجع استدعاء `stateOf()` [حالة الحقل](api/forms/signals/FieldState) للحقل الآخر، فتتمكن من الوصول إلى إشارات مثل `invalid()` و`touched()` و`dirty()`. ولأنها إشارات، تعيد القاعدة التقييم كلما تغيرت صلاحية حقل كلمة المرور.

CRITICAL: احرص على ألا تقرأ حالة تعتمد على التحقق من حقلك، لأن ذلك ينشئ حلقة دائرية. على سبيل المثال، المدقِّق الذي يفحص ما إذا كان الحقل الأب صالحًا سينشئ حلقة لا نهائية، لأن صلاحية الأب تعتمد على صلاحية أبنائه (ومنها مدقِّقك).

## استخدام validateTree {#using-validatetree}

تستخدم الأمثلة حتى الآن `validate()` لفحص الحقول منفردة. وتحتاج أحيانًا إلى التحقق من مجموعة حقول يتعلق منطقها بطبيعته بعدة حقول في المجموعة، وإلى توجيه الأخطاء إلى أبناء محددين داخلها. والدالة `validateTree` مثالية لمثل هذه الحالات.

على سبيل المثال، في لغز سودوكو (Sudoku)، يجب أن يحتوي كل صف على أرقام غير مكررة. هذه قاعدة على مستوى المجموعة: تفحص الصف كله، ثم تعلّم الخلايا المحددة التي تخالفها. ولا يمكن التعبير عن هذا النوع من التحقق بوضوح باستخدام `validate` على الحقول المنفردة، لأن كل خلية ستحتاج إلى معرفة كل الخلايا الأخرى.

```ts
import {Component, signal} from '@angular/core';
import {form, validateTree} from '@angular/forms/signals';

@Component({/* ... */})
export class SudokuRow {
  rowModel = signal({
    cell1: 1,
    cell2: 3,
    cell3: 1,
    cell4: 4,
  });

  rowForm = form(this.rowModel, (schemaPath) => {
    validateTree(schemaPath, ({value, fieldTreeOf}) => {
      const row = value();
      const entries = [
        {val: row.cell1, fieldTree: fieldTreeOf(schemaPath.cell1)},
        {val: row.cell2, fieldTree: fieldTreeOf(schemaPath.cell2)},
        {val: row.cell3, fieldTree: fieldTreeOf(schemaPath.cell3)},
        {val: row.cell4, fieldTree: fieldTreeOf(schemaPath.cell4)},
      ];

      const counts = new Map<number, number>();
      for (const {val} of entries) {
        if (val !== 0) {
          counts.set(val, (counts.get(val) ?? 0) + 1);
        }
      }

      const errors = entries
        .filter(({val}) => val !== 0 && (counts.get(val) ?? 0) > 1)
        .map(({val, fieldTree}) => ({
          kind: 'duplicateInRow',
          message: `${val} already appears in this row`,
          fieldTree,
        }));

      return errors.length > 0 ? errors : null;
    });
  });
}
```

يعمل المدقِّق على الحقل الأب (الصف)، ويقرأ قيم كل الخلايا، ويعدّ التكرارات، ويُرجع خطأً لكل خلية تحتوي على رقم مكرر. وتُعلِم الخاصية `fieldTree` في كل خطأ Angular بالخلية التي ينبغي أن تعرض الخطأ بالضبط. ومن دون `fieldTree`، تنطبق الأخطاء على الصف نفسه، لا حيث يحتاج المستخدم إلى رؤيتها.

ولأن `validateTree` يمكنها أن تُرجع مصفوفة من الأخطاء، يستطيع مدقِّق واحد تعليم عدة خلايا دفعةً واحدة. يتضمن كل خطأ `fieldTree` يشير إلى هدفه، فيوجّه Angular الأخطاء إلى الحقول الصحيحة.

### متى تستخدم validateTree بدلًا من validate {#when-to-use-validatetree-vs-validate}

فضّل `validate()` مع `valueOf()` عندما يكون موضع الخطأ هو الحقل الذي يُتحقق منه، حتى لو كانت القاعدة تقرأ من حقول أخرى. والجأ إلى `validateTree` عندما:

- يكون منطق التحقق متعلقًا بطبيعته بمجموعة حقول، لا بأي حقل منفرد
- يحتاج المدقِّق إلى إرجاع أخطاء تستهدف حقولًا فرعية مختلفة

TIP: للاطلاع على مقدمة عن `validateTree` ونوع القيمة التي تُرجعها، راجع [دليل التحقق](/guide/forms/signals/validation).

## الخطوات التالية {#next-steps}

تناول هذا الدليل الواجهة البرمجية الخاصة بسياق الحقل والأنماط الشائعة عبر الحقول. لمعرفة المزيد، اطّلع على أدلة نماذج الإشارات ذات الصلة:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقل" />
  <docs-pill href="guide/forms/signals/custom-controls" title="عناصر التحكم المخصصة" />
</docs-pill-row>
