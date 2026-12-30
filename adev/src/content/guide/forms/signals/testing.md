# اختبار Signal Forms

كثيرًا ما تكون النماذج جزءًا حاسمًا في التطبيقات، ويمنحك الاختبار الثقة بأنها تتصرف بشكل صحيح مع تغيّر قاعدة الشيفرة. يحتفظ Signal Forms بمعظم منطقه في الـ schema لا في الـ template، ما يعني أنه يمكنك اختبار معظم سلوك النموذج دون عرض أي component.

يشرح هذا الدليل كيفية إعداد تلك الاختبارات، بدءًا باختبارات المنطق المعزولة، ثم الاختبارات المرتبطة بالـ components للحالات التي يكون فيها التفاعل مع الـ DOM مهمًا.

## اختبار منطق النموذج بمعزل عن غيره {#testing-form-logic-in-isolation}

عندما لا تحتاج إلا إلى التحقق (validation) من قواعد التحقق أو حالة التعطيل (disabled state) أو حالة الإلزام أو مخرجات الأخطاء، اختبر النموذج مباشرةً بدلًا من عرض component. تُبقي الاختبارات المعزولة الإعداد صغيرًا وتتيح للاختبار التركيز على سلوك النموذج.

المتطلب الأساسي هو الـ injector. يحتاج Signal Forms إلى injection context أثناء إنشاء النموذج. إذا استدعى اختبار `form()` من دونه، فإن الاستدعاء يرمي خطأً قبل أن يتمكن الاختبار من التأكد من أي شيء بشأن النموذج.

أبسط طريقة لتلبية هذا المتطلب هي تمرير injector صراحةً. ينشئ الاختبار التالي نموذجًا بقاعدة `required` ويتحقق من أن الحقل يصبح صالحًا بعد استقباله قيمة:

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

يصلح هذا النمط لمعظم الاختبارات المعزولة لأن متطلب الـ injector يبقى ظاهرًا في موضع الاستدعاء. كما أنه يحاكي طريقة إنشاء النماذج في اختبارات الوحدة (unit test) الخاصة بـ Signal Forms في الشيفرة المصدرية لـ Angular.

عندما تستدعي الشيفرة قيد الاختبار `form()` داخليًا، قد لا تتمكن من تمرير الـ injector مباشرةً. في هذه الحالة، غلّف الاستدعاء بـ injection context محيط:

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

ينتج النمطان النوع نفسه من النماذج. وغالبًا ما يكون تمرير `{injector}` الخيار الأوضح عندما ينشئ الاختبار النموذج مباشرةً. أما `TestBed.runInInjectionContext()` فمفيدة عندما تستدعي الشيفرة قيد الاختبار `form()` داخليًا وتحتاج إلى توفير الـ injection context المحيط.

بعد إنشاء النموذج، اختبره عبر الـ signals الخاصة بحالة الحقل. تشمل التأكيدات (assertions) الشائعة `valid()` و`invalid()` و`disabled()` و`required()` و`errors()`. وفي معظم منطق النماذج، يكفي ذلك للتحقق من السلوك دون إشراك الـ DOM.

## اختبار نموذج بقواعد متعددة {#testing-a-form-with-multiple-rules}

بعد تجهيز إعداد الـ injector، تكون الخطوة التالية الجيدة اختبارًا كاملًا يجرّب عدة أجزاء من منطق النموذج معًا. يظل هذا النوع من الاختبارات معزولًا، لكنه أقرب كثيرًا إلى نموذج تطبيق حقيقي.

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

يوضح هذا المثال نمط اختبار مهمًا: حدّث حقلًا واحدًا، ثم تأكد من حالة (state) حقل آخر. ولأن قواعد Signal Forms تفاعلية (reactive)، يمكن أن يعتمد التحقق (validation) من حقل على قيم الحقول الشقيقة أو قيم الحقل الأب (parent) أو شروط مشتقة أخرى. وينبغي للاختبارات أن تتحقق من هذه العلاقات مباشرةً، لا أن تكتفي بفحص الحقل الذي تغيّر.

في الاختبارات التي تركّز على التحقق، تكون `errors()` عادةً أكثر التأكيدات فائدة. تخبرك `valid()` و`invalid()` ما إذا كان الحقل يجتاز التحقق حاليًا، أما `errors()` فتبيّن القاعدة التي تسببت في الإخفاق. ويصبح ذلك مفيدًا بشكل خاص عندما يكون للحقل عدة validators أو قواعد شرطية.

يصلح الهيكل نفسه لمعظم اختبارات النماذج اليومية:

1. أنشئ signal للـ form model بأصغر بنية تعيد إنتاج السلوك.
1. ابنِ النموذج بـ injector صريح.
1. تأكد من الحالة الابتدائية للحقل.
1. غيّر حقلًا باستخدام `.value.set(...)`، بما في ذلك الحقول الشقيقة عند اختبار القواعد عبر الحقول.
1. تأكد من الـ signals المحدّثة الخاصة بالحالة، وهي عادةً `errors()` أو `valid()` أو `invalid()`.

عندما يتعلق الاختبار بسلوك الـ schema لا بالعرض، اعتمد هذا الأسلوب المعزول افتراضيًا. فهو أسرع من اختبار الـ component، ويسهّل معرفة القاعدة المسؤولة عند تغيّر السلوك.

## اختبار النماذج المرتبطة بالـ components {#testing-forms-bound-to-components}

عندما تحتاج إلى التحقق من سلوك يعتمد على الـ template bindings، أو تفاعل المستخدم عبر `dispatchEvent`، أو الـ form controls المخصصة التي تدير عرضها بنفسها، لا تكفي الاختبارات المعزولة. تحتاج إلى اختبارات مرتبطة بالـ components تعرض الـ template حتى تتمكن من التفاعل مع عناصر (element) DOM الفعلية.

### إعداد اختبار component {#setting-up-a-component-test}

تعرض الاختبارات المرتبطة بالـ components الـ component حتى تتمكن من التفاعل مع عناصر (element) DOM الفعلية. أنشئ الـ component باستخدام `TestBed.createComponent()` وانتظر اكتمال العرض قبل إجراء التأكيدات:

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

لاحظ أن الـ component يستخدم `form()` من دون injector صريح، لأن الـ injection context الخاص بالـ component يوفره تلقائيًا. بعد كل تغيير، ينتظر `await fixture.whenStable()` اكتمال العرض والـ effects قبل إجراء التأكيدات.

يصلح النمط نفسه للعمليات غير المتزامنة (asynchronous) مثل الـ validators غير المتزامنة أو استدعاءات الخادم (server). استدعِ `await fixture.whenStable()` بعد اكتمال العمل غير المتزامن.

## متى تستخدم كل أسلوب {#when-to-use-each-approach}

| ما تحتاج إلى التحقق منه                              | الأسلوب        |
| ---------------------------------------------------- | -------------- |
| قواعد التحقق، و`errors()` و`valid()` و`invalid()`    | معزول          |
| حالة التعطيل أو الإلزام أو القراءة فقط               | معزول          |
| الـ dependencies التفاعلية عبر الحقول                | معزول          |
| الـ schemas الشرطية (`applyWhen` و`applyWhenValue`)     | معزول          |
| عرض قيم الإدخال في الـ DOM                           | مرتبط بالـ component |
| تحديث نموذج البيانات عند كتابة المستخدم              | مرتبط بالـ component |
| الـ form controls المخصصة ذات الـ templates الخاصة بها | مرتبط بالـ component |
| إدارة التركيز أو سمات إمكانية الوصول                 | مرتبط بالـ component |

لا تحتاج معظم النماذج إلا إلى اختبارات معزولة. فمنطق النموذج، مثل التحقق (validation) وحالة التعطيل (disabled state) والقواعد عبر الحقول، موجود في الـ schema، والـ schemas لا تحتاج إلى template لتعمل. وتضيف الاختبارات المرتبطة بالـ components قيمة عندما يتجاوز السلوك الذي يهمك الحدَّ الفاصل بين النموذج والـ DOM.

## الخطوات التالية {#next-steps}

تناول هذا الدليل اختبار Signal Forms بمعزل عن غيره ومع الـ templates الخاصة بالـ components. إليك أدلة ذات صلة تستكشف جوانب أخرى من Signal Forms:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقل" />
  <docs-pill href="guide/forms/signals/form-submission" title="إرسال النموذج" />
</docs-pill-row>
