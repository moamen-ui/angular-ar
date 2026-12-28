# اختبار نماذج الإشارات

كثيرًا ما تكون النماذج جزءًا حاسمًا في التطبيقات، ويمنحك الاختبار الثقة بأنها تتصرف بشكل صحيح مع تغيّر قاعدة الشيفرة. تحتفظ نماذج الإشارات (Signal Forms) بمعظم منطقها في المخطط (schema) لا في القالب، ما يعني أنه يمكنك اختبار معظم سلوك النموذج دون عرض أي مكوّن.

يشرح هذا الدليل كيفية إعداد تلك الاختبارات، بدءًا باختبارات المنطق المعزولة، ثم الاختبارات المرتبطة بالمكوّنات للحالات التي يكون فيها التفاعل مع DOM مهمًا.

## اختبار منطق النموذج بمعزل عن غيره {#testing-form-logic-in-isolation}

عندما لا تحتاج إلا إلى التحقق من قواعد التحقق أو حالة التعطيل أو حالة الإلزام أو مخرجات الأخطاء، اختبر النموذج مباشرةً بدلًا من عرض مكوّن. تُبقي الاختبارات المعزولة الإعداد صغيرًا وتتيح للاختبار التركيز على سلوك النموذج.

المتطلب الأساسي هو الحاقن (injector). تحتاج نماذج الإشارات إلى سياق حقن أثناء إنشاء النموذج. إذا استدعى اختبار `form()` من دونه، فإن الاستدعاء يرمي خطأً قبل أن يتمكن الاختبار من التأكد من أي شيء بشأن النموذج.

أبسط طريقة لتلبية هذا المتطلب هي تمرير حاقن صراحةً. ينشئ الاختبار التالي نموذجًا بقاعدة `required` ويتحقق من أن الحقل يصبح صالحًا بعد استقباله قيمة:

```ts {header: 'profile-form.spec.ts'}
import {Injector, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {form, required} from '@angular/forms/signals';
import {describe, expect, it} from 'vitest';

describe('profile form', () => {
  it('marks required fields as invalid until they have a value', () => {
    const model = signal({name: ''});

    const profileForm = form(
      model,
      (path) => {
        required(path.name);
      },
      {injector: TestBed.inject(Injector)},
    );

    expect(profileForm.name().valid()).toBe(false);
    expect(profileForm.name().errors()).toEqual([expect.objectContaining({kind: 'required'})]);

    profileForm.name().value.set('Ada');

    expect(profileForm.name().valid()).toBe(true);
    expect(profileForm.name().errors()).toEqual([]);
  });
});
```

يصلح هذا النمط لمعظم الاختبارات المعزولة لأن متطلب الحاقن يبقى ظاهرًا في موضع الاستدعاء. كما أنه يحاكي طريقة إنشاء النماذج في اختبارات الوحدة الخاصة بنماذج الإشارات في الشيفرة المصدرية لـ Angular.

عندما تستدعي الشيفرة قيد الاختبار `form()` داخليًا، قد لا تتمكن من تمرير الحاقن مباشرةً. في هذه الحالة، غلّف الاستدعاء بسياق حقن محيط:

```ts {header: 'profile-form.spec.ts'}
import {signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {form, required} from '@angular/forms/signals';
import {describe, expect, it} from 'vitest';

describe('profile form', () => {
  it('can create a form inside an injection context', () => {
    const model = signal({name: ''});

    TestBed.runInInjectionContext(() => {
      const profileForm = form(model, (path) => {
        required(path.name);
      });

      expect(profileForm.name().valid()).toBe(false);
    });
  });
});
```

ينتج النمطان النوع نفسه من النماذج. وغالبًا ما يكون تمرير `{injector}` الخيار الأوضح عندما ينشئ الاختبار النموذج مباشرةً. أما `TestBed.runInInjectionContext()` فمفيدة عندما تستدعي الشيفرة قيد الاختبار `form()` داخليًا وتحتاج إلى توفير سياق الحقن المحيط.

بعد إنشاء النموذج، اختبره عبر إشارات حالة الحقل. تشمل التأكيدات (assertions) الشائعة `valid()` و`invalid()` و`disabled()` و`required()` و`errors()`. وفي معظم منطق النماذج، يكفي ذلك للتحقق من السلوك دون إشراك DOM.

## اختبار نموذج بقواعد متعددة {#testing-a-form-with-multiple-rules}

بعد تجهيز إعداد الحاقن، تكون الخطوة التالية الجيدة اختبارًا كاملًا يجرّب عدة أجزاء من منطق النموذج معًا. يظل هذا النوع من الاختبارات معزولًا، لكنه أقرب كثيرًا إلى نموذج تطبيق حقيقي.

على سبيل المثال، يتحقق هذا الاختبار من قاعدة إلزام أساسية وقاعدة إلزام مشروطة تعتمد على حقل آخر:

```ts {header: 'profile-form.spec.ts'}
import {Injector, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {form, required} from '@angular/forms/signals';
import {describe, expect, it} from 'vitest';

describe('profile form', () => {
  it('updates validation state when related fields change', () => {
    const model = signal({
      name: '',
      age: 5,
    });

    const profileForm = form(
      model,
      (path) => {
        required(path.name);
        required(path.name, {
          error: (ctx) => ({kind: `required-${ctx.valueOf(path.age)}`}),
          when: ({valueOf}) => valueOf(path.age) > 10,
        });
      },
      {injector: TestBed.inject(Injector)},
    );

    expect(profileForm.name().invalid()).toBe(true);
    expect(profileForm.name().errors()).toEqual([expect.objectContaining({kind: 'required'})]);

    profileForm.age().value.set(15);

    expect(profileForm.name().errors()).toEqual([
      expect.objectContaining({kind: 'required'}),
      expect.objectContaining({kind: 'required-15'}),
    ]);

    profileForm.name().value.set('Ada');

    expect(profileForm.name().valid()).toBe(true);
    expect(profileForm.name().errors()).toEqual([]);
  });
});
```

يوضح هذا المثال نمط اختبار مهمًا: حدّث حقلًا واحدًا، ثم تأكد من حالة حقل آخر. ولأن قواعد نماذج الإشارات تفاعلية، يمكن أن يعتمد التحقق من حقل على قيم الحقول الشقيقة أو قيم الحقل الأب أو شروط مشتقة أخرى. وينبغي للاختبارات أن تتحقق من هذه العلاقات مباشرةً، لا أن تكتفي بفحص الحقل الذي تغيّر.

في الاختبارات التي تركّز على التحقق، تكون `errors()` عادةً أكثر التأكيدات فائدة. تخبرك `valid()` و`invalid()` ما إذا كان الحقل يجتاز التحقق حاليًا، أما `errors()` فتبيّن القاعدة التي تسببت في الإخفاق. ويصبح ذلك مفيدًا بشكل خاص عندما يكون للحقل عدة مدقِّقات أو قواعد شرطية.

يصلح الهيكل نفسه لمعظم اختبارات النماذج اليومية:

1. أنشئ إشارة نموذج بيانات (form model) بأصغر بنية تعيد إنتاج السلوك.
1. ابنِ النموذج بحاقن صريح.
1. تأكد من الحالة الأولية للحقل.
1. غيّر حقلًا باستخدام `.value.set(...)`، بما في ذلك الحقول الشقيقة عند اختبار القواعد عبر الحقول.
1. تأكد من إشارات الحالة المحدّثة، وهي عادةً `errors()` أو `valid()` أو `invalid()`.

عندما يتعلق الاختبار بسلوك المخطط لا بالعرض، اعتمد هذا الأسلوب المعزول افتراضيًا. فهو أسرع من اختبار المكوّن، ويسهّل معرفة القاعدة المسؤولة عند تغيّر السلوك.

## اختبار النماذج المرتبطة بالمكوّنات {#testing-forms-bound-to-components}

عندما تحتاج إلى التحقق من سلوك يعتمد على ربط القالب، أو تفاعل المستخدم عبر `dispatchEvent`، أو عناصر تحكم مخصصة في النماذج تدير عرضها بنفسها، لا تكفي الاختبارات المعزولة. تحتاج إلى اختبارات مرتبطة بالمكوّنات تعرض القالب حتى تتمكن من التفاعل مع عناصر DOM الفعلية.

### إعداد اختبار مكوّن {#setting-up-a-component-test}

تعرض الاختبارات المرتبطة بالمكوّنات المكوّنَ حتى تتمكن من التفاعل مع عناصر DOM الفعلية. أنشئ المكوّن باستخدام `TestBed.createComponent()` وانتظر اكتمال العرض قبل إجراء التأكيدات:

```angular-ts {header: 'profile-form.ts'}
import {Component, signal} from '@angular/core';
import {form, FormField, required} from '@angular/forms/signals';

@Component({
  selector: 'app-profile-form',
  imports: [FormField],
  template: `<input [formField]="profileForm.name" />`,
})
export class ProfileForm {
  readonly model = signal({name: 'Ada'});
  readonly profileForm = form(this.model, (path) => {
    required(path.name);
  });
}
```

```ts {header: 'profile-form.spec.ts'}
import {TestBed} from '@angular/core/testing';
import {describe, expect, it} from 'vitest';
import {ProfileForm} from './profile-form';

describe('ProfileForm', () => {
  it('reflects model values in the DOM and updates the model on user input', async () => {
    const fixture = TestBed.createComponent(ProfileForm);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    // Model → View: the input reflects the model's initial value
    expect(input.value).toBe('Ada');

    // View → Model: simulate the user clearing the field
    input.value = '';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(fixture.componentInstance.profileForm.name().value()).toBe('');
    expect(fixture.componentInstance.profileForm.name().valid()).toBe(false);
  });
});
```

لاحظ أن المكوّن يستخدم `form()` من دون حاقن صريح، لأن سياق الحقن الخاص بالمكوّن يوفره تلقائيًا. بعد كل تغيير، ينتظر `await fixture.whenStable()` اكتمال العرض والتأثيرات (effects) قبل إجراء التأكيدات.

يصلح النمط نفسه للعمليات غير المتزامنة مثل المدقِّقات غير المتزامنة أو استدعاءات الخادم. استدعِ `await fixture.whenStable()` بعد اكتمال العمل غير المتزامن.

## متى تستخدم كل أسلوب {#when-to-use-each-approach}

| ما تحتاج إلى التحقق منه                              | الأسلوب        |
| ---------------------------------------------------- | -------------- |
| قواعد التحقق، و`errors()` و`valid()` و`invalid()`    | معزول          |
| حالة التعطيل أو الإلزام أو القراءة فقط               | معزول          |
| التبعيات التفاعلية عبر الحقول                        | معزول          |
| المخططات الشرطية (`applyWhen` و`applyWhenValue`)     | معزول          |
| عرض قيم الإدخال في DOM                               | مرتبط بالمكوّن |
| تحديث نموذج البيانات عند كتابة المستخدم              | مرتبط بالمكوّن |
| عناصر تحكم مخصصة في النماذج لها قوالبها الخاصة       | مرتبط بالمكوّن |
| إدارة التركيز أو سمات إمكانية الوصول                 | مرتبط بالمكوّن |

لا تحتاج معظم النماذج إلا إلى اختبارات معزولة. فمنطق النموذج (مثل التحقق وحالة التعطيل والقواعد عبر الحقول) موجود في المخطط، والمخططات لا تحتاج إلى قالب لتعمل. وتضيف الاختبارات المرتبطة بالمكوّنات قيمة عندما يتجاوز السلوك الذي يهمك الحدَّ الفاصل بين النموذج وDOM.

## الخطوات التالية {#next-steps}

تناول هذا الدليل اختبار نماذج الإشارات بمعزل عن غيرها ومع قوالب المكوّنات. إليك أدلة ذات صلة تستكشف جوانب أخرى من نماذج الإشارات:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقل" />
  <docs-pill href="guide/forms/signals/form-submission" title="إرسال النموذج" />
</docs-pill-row>
