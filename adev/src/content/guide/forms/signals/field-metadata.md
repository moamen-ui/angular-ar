# الـ metadata للحقل

الـ metadata للحقل هو بيانات تفاعلية (reactive) يمكنك إرفاقها بحقل بعينه. وتستخدم الـ validators المدمجة للقيود في Angular مثل `required()` و`min()` هذا النظام داخليًا. بعبارة أخرى، في كل مرة تستدعي فيها validator، فإنك تسهم بقيمة في مفتاح metadata خاص بذلك الحقل.

يتناول هذا الدليل نظام الـ metadata بعمق: كيف تجمع الـ reducers الإسهامات من قواعد متعددة في الـ schema، وكيف تكتب reducers مخصصة، وكيف تتركّب القراءة مع `hasMetadata()`، وكيف يربط الـ metadata المُدار الكائنات (object) الواعية بدورة الحياة (lifecycle) بحقول فردية.

## أنت تستخدم الـ metadata بالفعل {#you-have-already-been-using-metadata}

عندما تستدعي `required()` في الـ schema ثم تقرأ `.required()` من الحقل الناتج في الـ template، فأنت تستخدم نظام الـ metadata. ليست `state.required` خاصية (property) تُعامَل معاملة استثنائية، بل هو getter للتسهيل يُرجع القيمة الحالية لمفتاح الـ metadata المدمج `REQUIRED`.

```angular-ts
import {Component, signal} from '@angular/core';
import {form, required, FormField} from '@angular/forms/signals';

@Component({
  selector: 'app-registration',
  imports: [FormField],
  template: `
    <form>
      <label>
        Username
        @if (registrationForm.username().required()) {
          <span class="required-marker" aria-hidden="true">*</span>
        }
        <input [formField]="registrationForm.username" />
      </label>
    </form>
  `,
})
export class Registration {
  registrationModel = signal({username: ''});

  registrationForm = form(this.registrationModel, (path) => {
    required(path.username);
  });
}
```

يؤدي استدعاء `required(path.username)` إلى الإسهام بقيمة في مفتاح الـ metadata `REQUIRED` في ذلك الحقل. وتؤدي قراءة `registrationForm.username().required()` إلى إرجاع القيمة المتراكمة. ومفتاح الـ metadata هو الجسر الذي يصل بينهما.

تتبع هذا النمط عدة validators مدمجة للقيود:

| الـ validator | مفتاح الـ metadata         | النوع                 | الـ getter في `FieldState` |
| ------------- | -------------------------- | --------------------- | -------------------------- |
| `required()`  | `REQUIRED`                 | `boolean`             | `required`                 |
| `min()`       | `MIN` يختار `MIN_NUMBER`   | `number \| undefined` | `min`                      |
| `max()`       | `MAX` يختار `MAX_NUMBER`   | `number \| undefined` | `max`                      |
| `minDate()`   | `MIN` يختار `MIN_DATE`     | `Date \| undefined`   | `min`                      |
| `maxDate()`   | `MAX` يختار `MAX_DATE`     | `Date \| undefined`   | `max`                      |
| `minLength()` | `MIN_LENGTH`               | `number \| undefined` | `minLength`                |
| `maxLength()` | `MAX_LENGTH`               | `number \| undefined` | `maxLength`                |
| `pattern()`   | `PATTERN`                  | `RegExp[]`            | `pattern`                  |

أما الـ validators التي لا تمثّل قيودًا مثل `email()` و`validate()` فلا تسهم في الـ metadata. فهي تنفّذ فحصها وتُظهر خطأ تحقق (validation)، لكنها لا تنشر قيمة تفاعلية تقرأها الـ templates.

## متى تستخدم الـ metadata المخصص {#when-to-use-custom-metadata}

عندما تحتاج إلى بيانات تفاعلية (reactive) مرفقة بحقل محدد لا تغطيها الـ signals المدمجة للحالة (state) مثل `valid()` و`disabled()` و`touched()`، استخدم **الـ metadata المخصص**.

من الأمثلة على ذلك:

- **إعدادات مرفقة بالـ schemas الخاصة بحقول قابلة لإعادة الاستخدام.** مثل رمز العملة في حقل السعر، ليتمكن أي template أو control مخصص يعرض الحقل من إظهاره. أو `MIN_DATE` و`MAX_DATE` في حقل تاريخ، يقرأهما منتقي نطاقات قابل لإعادة الاستخدام.
- **قيم محلَّلة تتشاركها القواعد في حقل واحد.** مثل رقم هاتف يُحلَّل مرة واحدة إلى صيغة E.164، فيقرأ كل من validator الصيغة وفحص التفرّد الصيغة القياسية نفسها دون إعادة التحليل.
- **تلميحات للعرض مستخلصة من حالة الحقل.** مثل مستوى خطورة (`'info' | 'warning' | 'error'`) تحوّله واجهة المستخدم إلى شارات وأيقونات، أو رسالة مساعدة تراعي السياق وتتغير بحسب ما كتبه المستخدم والحقول الأخرى المملوءة.

إن وجدت نفسك تحتفظ بكائن `Map<fieldKey, value>` موازٍ لنموذجك لتتبّع شيء ما لكل حقل، فهذه علامة على أن الـ metadata هو الأداة المناسبة. فالـ metadata يبقى بجوار الـ schema، ويبقى تفاعليًا، ويشارك في دورة حياة (lifecycle) الحقل.

## إنشاء مفتاح metadata {#creating-a-metadata-key}

عندما تريد إنشاء مفتاح مخصص، استدعِ `createMetadataKey<TWrite>()`. ويصف معامل النوع (type parameter) القيمة التي ستسهم بها قواعد الـ schema.

```ts
import {createMetadataKey} from '@angular/forms/signals';

export const USERNAME_HELP = createMetadataKey<string>();
```

يُنشئ كل استدعاء لـ `createMetadataKey()` مفتاحًا فريدًا جديدًا. فالاستدعاءان اللذان يحملان معاملَي نوع متطابقين ينشئان مع ذلك مفتاحين مختلفين، لذا عرّف كل مفتاح مرة واحدة في نطاق الـ module واستورده حيثما احتجت إليه.

NOTE: يستخدم المفتاح المُنشأ دون reducer دلالة «التجاوز» افتراضيًا: إذا عيّنت قواعد متعددة المفتاح، فالغلبة لآخر إسهام.

## تعيين القيم من الـ schema {#setting-values-from-a-schema}

عندما تحتاج إلى تسجيل قيمة للمفتاح في حقل محدد، استخدم `metadata(path, key, logic)` داخل دالة (function) الـ schema.

```angular-ts
import {Component, computed, signal} from '@angular/core';
import {form, metadata, FormField} from '@angular/forms/signals';
import {USERNAME_HELP} from './metadata-keys';

@Component({
  selector: 'app-registration',
  imports: [FormField],
  template: `
    <form>
      <label>
        Username
        <input [formField]="registrationForm.username" />
      </label>
      <p class="help">{{ usernameHelp() }}</p>
    </form>
  `,
})
export class Registration {
  registrationModel = signal({username: ''});

  registrationForm = form(this.registrationModel, (path) => {
    metadata(path.username, USERNAME_HELP, ({value}) => {
      const username = value();
      if (username.length === 0) {
        return 'Choose a unique username between 3 and 20 characters.';
      }
      if (username.length < 3) {
        return 'Keep typing, usernames are at least 3 characters.';
      }
      if (username.length > 20) {
        return 'Usernames are at most 20 characters.';
      }
      return 'Looks good.';
    });
  });

  usernameHelp = computed(() => this.registrationForm.username().metadata(USERNAME_HELP)?.() ?? '');
}
```

تتلقى دالة المنطق سياق الحقل، وهو يوفر `value` بوصفه signal للقيمة الحالية للحقل، و`state` بوصفها `FieldState` الخاصة بالحقل، ودوالَّ مثل `valueOf(path)` و`stateOf(path)` لقراءة حقول أخرى في النموذج نفسه. وكل signal تقرأه الدالة يصبح dependency تفاعليًا (reactive): فعندما تتغير `value()`، يُعاد حساب الـ metadata، ويتحدث أي template يقرأ المفتاح.

## قراءة الـ metadata من الحقل {#reading-metadata-from-a-field}

تُرجع `hasMetadata(key)` القيمة `true` إذا سجّلت أي قاعدة في الـ schema المفتاح في هذا الحقل. وتُرجع `state.metadata(key)` القيمة `undefined` إن لم تسجّل أي قاعدة المفتاح، وإلا فتُرجع signal للقيمة المختزلة الحالية.

```ts
registrationForm.username().hasMetadata(USERNAME_HELP); // true if any metadata() rule registered this key
```

يعتمد شكل تلك القيمة الداخلية (هل يمكن أن تكون هي نفسها `undefined`، وما النوع الذي تحمله) على الـ reducer الخاص بالمفتاح. ويتناول القسم التالي الـ reducers.

عندما يُحتمل ألا يكون المفتاح مسجَّلًا، اجعل القراءة مشروطة بـ `hasMetadata()`:

```angular-html
@if (registrationForm.username().hasMetadata(USERNAME_HELP)) {
  <p class="help">{{ registrationForm.username().metadata(USERNAME_HELP)!() }}</p>
}
```

عندما تعلم أن قاعدة ما تسجّل المفتاح دائمًا (لأن الـ schema في الملف نفسه يفعل ذلك)، يمكنك تخطي الفحص بـ `hasMetadata()` واستخدام التسلسل الاختياري (optional chaining) بديلًا موجزًا:

```ts
const message = registrationForm.username().metadata(USERNAME_HELP)?.();
// message: string | undefined
```

أو عندما يكون تسجيل القاعدة مضمونًا، احذف التسلسل الاختياري وأكّد وجود القيمة:

```ts
const message = registrationForm.username().metadata(USERNAME_HELP)!();
// message: string | undefined (still, because the inner value may be undefined)
```

يستخدم مثال الـ component أعلاه التسلسل الاختياري داخل `computed()` ليرتبط الـ template بقيمة `string` عادية، مع قيمة احتياطية فارغة للإطار الأول.

هذا هو الـ API بأكمله في حالة وجود مساهم واحد. يغطي القسم التالي ما يحدث عندما تسهم أكثر من قاعدة من قواعد الـ schema في المفتاح نفسه، وكيف تجمع تلك الإسهامات بالـ reducers.

## جمع الإسهامات بالـ reducers {#combining-contributions-with-reducers}

تصلح دلالة التجاوز عندما تسهم قاعدة واحدة فقط في مفتاح على حقل معين. وبمجرد أن تسهم قاعدتان، تُهمَل القيمة الأولى دون تنبيه:

```ts
const HELP = createMetadataKey<string>();

form(model, (path) => {
  metadata(path.username, HELP, () => 'Choose something unique across the system.');
  metadata(path.username, HELP, () => 'Usernames are 3 to 20 characters.');
});
```

بعد تشغيل القاعدتين، تُرجع `state.metadata(HELP)!()` الرسالة الثانية فقط. وهذا نادرًا ما يكون ما تريده. فالإسهامات تأتي غالبًا من مصادر مختلفة: اثنان من الـ schemas المركّبة بواسطة `apply()` يرفق كل منهما نص مساعدة، أو عدة قواعد تحقق (validation) يسهم كل منها بتلميح.

لجمع الإسهامات، مرّر reducer إلى `createMetadataKey()`. يصف الـ reducer كيفية طي القيم الفردية في نتيجة متراكمة:

```ts
import {createMetadataKey, MetadataReducer, form, metadata} from '@angular/forms/signals';
import {model} from '@angular/core';

const HELP = createMetadataKey<string, string[]>(MetadataReducer.list());

form(model, (path) => {
  metadata(path.username, HELP, () => 'Choose something unique across the system.');
  metadata(path.username, HELP, () => 'Usernames are 3 to 20 characters.');
});

// state.metadata(HELP)!() === [
//   'Choose something unique across the system.',
//   'Usernames are 3 to 20 characters.',
// ]
```

لاحظ معاملَي النوع (type parameter) في `createMetadataKey<TWrite, TAcc>`: الأول هو النوع الذي تسهم به كل قاعدة، والثاني هو النوع الذي ينتجه الـ reducer. فمع `list()`، تسهم القواعد بقيمة `string` ويقرأ الحقل في المقابل `string[]`.

### الـ reducers المدمجة {#built-in-reducers}

يوفّر Angular ستة reducers مدمجة في فضاء الأسماء [`MetadataReducer`](api/forms/signals/MetadataReducer). وللدالة `override()` صيغتان تختلف دلالتهما قليلًا، وهما مدرجتان منفصلتين في الجدول:

| الـ reducer    | نوع المُراكِم         | وظيفتها                                                          | القيمة الأولية |
| -------------- | --------------------- | ---------------------------------------------------------------- | ----------------- |
| `list<T>()`    | `T[]`                 | تقبل إسهامات من نوع `T \| undefined`؛ وتُلحق القيم غير `undefined` | `[]`            |
| `or()`         | `boolean`             | `true` إذا كان أي إسهام `true`                                   | `false`           |
| `and()`        | `boolean`             | `true` فقط إذا كان كل إسهام `true`                               | `true`            |
| `min()`        | `number \| undefined` | تحتفظ بأصغر رقم أُسهم به                                         | `undefined`       |
| `max()`        | `number \| undefined` | تحتفظ بأكبر رقم أُسهم به                                         | `undefined`       |
| `override()`   | `T \| undefined`      | يحل آخر إسهام محل السابق (الافتراضي)                             | `undefined`       |
| `override(fn)` | `T`                   | مثلها، لكن مع قيمة أولية تقدمها أنت                           | `fn()`            |

`list()` هو الـ reducer المدمج الوحيد الذي يكون نوع عناصره أوسع من نوع عناصر (element) مُراكِمه. فيمكن للقاعدة أن تسهم بـ `undefined` وسيُسقطه الـ reducer بصمت. وبهذه الطريقة يتعامل المفتاح المدمج `PATTERN` مع قواعد `pattern()` الديناميكية التي تُرجع دالة (function) منطقها `undefined`: فيُتخطى الإسهام `undefined` بدلًا من إدراجه في قائمة التعابير النمطية النهائية.

### كيف تستخدم مفاتيح الـ validators المدمجة الـ reducers {#how-built-in-validator-keys-use-reducers}

مع أن `MetadataReducer.min()` و`MetadataReducer.max()` من الـ reducers، قد يفاجئك أنهما ليستا validators. تختار `MetadataReducer.min()` أصغر إسهام في المفتاح، بينما يفرض الـ validator `min()` حدًا أدنى على قيمة الحقل. فهما يشتركان في الاسم لكنهما يحلان مشكلتين مختلفتين.

تختار مفاتيح القيود المدمجة الـ reducers الخاصة بها بناءً على معنى «الأكثر صرامة» بالنسبة إلى القيد، وهو غالبًا عكس ما يوحي به اسم المفتاح:

| المفتاح      | الـ reducer      | التعليل                                                                                                                        |
| ------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `REQUIRED`   | `or()`           | إذا كانت نتيجة أي قاعدة `required()` هي `true`، فالحقل مطلوب.                                                                  |
| `MIN_NUMBER` | `max()`          | قيد الحد الأدنى للرقم يكون أكثر صرامة كلما كبر. إذا اشترطت قاعدة `>= 5` وأخرى `>= 10`، فالحد الأدنى الفعلي هو `10`.                 |
| `MIN_DATE`   | `max()`          | المنطق نفسه في `MIN_NUMBER`: الغلبة لأحدث تاريخ مطلوب.                                                                         |
| `MAX_NUMBER` | `min()`          | قيد الحد الأقصى للرقم يكون أكثر صرامة كلما صغر. إذا حددت قاعدة سقفًا عند `100` وأخرى عند `50`، فالحد الأقصى الفعلي هو `50`.          |
| `MAX_DATE`   | `min()`          | المنطق نفسه في `MAX_NUMBER`: الغلبة لأبكر تاريخ مسموح.                                                                          |
| `MIN_LENGTH` | `max()`          | المنطق نفسه في `MIN_NUMBER`: الغلبة لأكبر طول مطلوب.                                                                            |
| `MAX_LENGTH` | `min()`          | المنطق نفسه في `MAX_NUMBER`: الغلبة لأصغر طول مسموح.                                                                            |
| `PATTERN`    | `list<RegExp>()` | يسهم كل استدعاء لـ `pattern()` بتعبير نمطي؛ ويجب أن تطابق القيمة جميعها.                                                        |

`MIN` و`MAX` مفتاحا اختيار. فهما يشيران إلى المفتاح الفعلي المطابق لنوع قيمة الحقل، مثل `MIN_NUMBER` لـ `min()` و`MIN_DATE` لـ `minDate()`. ولهذا يعمل `field().min()` و`field().max()` مع حقول الأرقام وحقول التاريخ على السواء.

هذا الاقتران على مبدأ «الأكثر صرامة يغلب» هو ما يجعل استدعاء `min(path.age, 18)` و`min(path.age, 21)` في اثنين من الـ schemas المركّبة يعمل بشكل صحيح. فكل استدعاء يسجّل الـ validator الخاص به الذي يفرض حده المحدد (فالقيمة الأدنى من أي من الحدين تُخفق في التحقق). وبصورة منفصلة، يسهم كل استدعاء في المفتاح `MIN_NUMBER`، وتعطي `state.min!()` القيمة المجمَّعة (`21`) ليتمكن كل من واجهة المستخدم والـ controls المخصصة من قراءة الحد الأدنى الفعلي.

### كتابة reducer مخصص {#writing-a-custom-reducer}

عندما تريد كتابة reducer خاص بك، نفّذ كائنًا (object) يطابق الواجهة `MetadataReducer<TAcc, TItem>`:

```ts
interface MetadataReducer<TAcc, TItem> {
  reduce: (acc: TAcc, item: TItem) => TAcc;
  getInitial: () => TAcc;
}
```

يمكنك تعريف reducer مخصص عندما لا يطابق أي من الـ reducers المدمجة الدلالة التي تحتاج إليها. مثلًا، مفتاح `SEVERITY` يحتفظ بأشد مستوى خطورة أسهمت به أي قاعدة:

```ts
import {createMetadataKey, type MetadataReducer} from '@angular/forms/signals';

type Severity = 'info' | 'warning' | 'error';

const SEVERITY_RANK: Record<Severity, number> = {info: 0, warning: 1, error: 2};

const maxSeverity: MetadataReducer<Severity | undefined, Severity> = {
  reduce(acc, item) {
    if (acc === undefined) return item;
    return SEVERITY_RANK[item] > SEVERITY_RANK[acc] ? item : acc;
  },
  getInitial: () => undefined,
};

export const SEVERITY = createMetadataKey<Severity, Severity | undefined>(maxSeverity);
```

يمكن الآن لأي عدد من القواعد أن يسهم بمستوى خطورة، ويعطي الحقل أعلاها:

```ts
form(model, (path) => {
  metadata(path.password, SEVERITY, () => 'info');
  metadata(path.password, SEVERITY, ({value}) => (value().length < 12 ? 'warning' : 'info'));
  metadata(path.password, SEVERITY, ({value}) =>
    /password|1234/i.test(value()) ? 'error' : 'info',
  );
});
```

يعمل الـ reducer كلما تغيرت الـ signals الخاصة بأي إسهام، فتبقى `state.metadata(SEVERITY)!()` متزامنة مع أسوأ حالة حالية عبر جميع القواعد.

TIP: أبقِ الـ reducers نقية: ينبغي أن تعتمد `reduce()` على وسيطَيها (argument) فقط، وأن تُرجع `getInitial()` القيمة نفسها في كل مرة تُستدعى فيها. تعمل الـ reducers داخل حساب تفاعلي (reactive) يُعاد تنفيذه عندما تتغير الـ signals الخاصة بأي إسهام، لذا تنتج الـ reducers غير النقية metadata غير متسق.

## إرفاق كائنات واعية بدورة الحياة باستخدام الـ metadata المُدار {#attaching-lifecycle-aware-objects-with-managed-metadata}

يخزّن الـ metadata المُدار في الحقل كائنًا (object) واعيًا بدورة الحياة (lifecycle) بدلًا من قيمة تفاعلية. استخدمه للكائنات الخاصة بكل حقل، مثل `resource()` تجلب بيانات خارجية، أو `effect()` يزامن مع نظام خارجي، أو مقبض service محصور في حقل واحد.

### إنشاء مفتاح مُدار {#creating-a-managed-key}

عندما تريد تعريف مفتاح مُدار، استدعِ `createManagedMetadataKey<TRead, TWrite>(create)`. تُنتج دالة `create` التي تمررها القيمةَ التي يحملها المفتاح.

```ts
import {Signal} from '@angular/core';
import {httpResource} from '@angular/common/http';
import {createManagedMetadataKey} from '@angular/forms/signals';

export interface UrlPreview {
  title: string;
  description?: string;
  image?: string;
}

export const URL_PREVIEW = createManagedMetadataKey((_state, url: Signal<string | undefined>) => {
  return httpResource<UrlPreview>(() => {
    const currentUrl = url();
    return currentUrl ? {url: '/api/url-preview', params: {url: currentUrl}} : undefined;
  });
});
```

تستقبل دالة `create` كائن `FieldState` الخاص بالحقل و`Signal<TAcc>` للبيانات التي أسهمت بها قواعد `metadata()` لهذا المفتاح، وتُرجع أي كائن (object) ينبغي أن يرتبط بالحقل. وتُخزَّن القيمة المُرجَعة كما هي: فخلافًا للمفاتيح غير المُدارة، لا يغلّفها إطار العمل (framework) في `computed()`.

تعمل `create` مرة واحدة عند إنشاء الحقل، داخل الـ injection context الخاص بالحقل. ويتيح لك ذلك استدعاء `inject()` و`resource()` و`effect()` داخل `create`، ويربط التنظيف بدورة حياة (lifecycle) الحقل: فعند تدمير الحقل، يدمّر Angular الـ injection context، وتُنظَّف تلقائيًا أي `resource()` أو `effect()` أو callback من `DestroyRef` سجّلتها هناك.

ولأن `create` نفسها ليست تفاعلية، فإن أي سلوك يحتاج إلى الاستجابة لتغيّرات الـ signals يجب أن يوجد داخل `effect()` أو `resource()` أو `httpResource()` تُعدَّ خلال ذلك الاستدعاء الأول. يوضح `URL_PREVIEW` هذا النمط: تقرأ `httpResource()` الـ signal الخاص بالرابط داخل دالة الطلب (request)، فيُعاد تنفيذ الطلب كلما تغير الـ signal. تقرر قاعدة الـ schema (`metadata(path.url, URL_PREVIEW, ({value}) => value())`) ما البيانات التي تُمرَّر، ويقرر المفتاح المُدار ما يفعله بها.

### استخدام مفتاح مُدار في نموذج {#using-a-managed-key-in-a-form}

عندما تحتاج إلى استخدام مفتاح مُدار في نموذج، سجّل قاعدة `metadata()` للمفتاح، ثم اقرأ الكائن (object) المُرجَع من حالة الحقل (field state).

```angular-ts
import {Component, computed, signal} from '@angular/core';
import {applyEach, form, metadata, FormField} from '@angular/forms/signals';
import {URL_PREVIEW} from './url-preview';

@Component({
  selector: 'app-link-editor',
  imports: [FormField],
  template: `
    <form>
      @for (link of linksForm.links; track link) {
        <fieldset>
          <label>
            URL
            <input [formField]="link.url" />
          </label>
          <!-- Read the URL_PREVIEW key for this link's url field; the result is the resource its create function produced -->
          @let preview = link.url().metadata(URL_PREVIEW);
          @if (preview?.isLoading()) {
            <p>Loading preview...</p>
          } @else if (preview?.hasValue() && preview.value(); as data) {
            <article class="preview">
              <h3>{{ data.title }}</h3>
              @if (data.description) {
                <p>{{ data.description }}</p>
              }
            </article>
          } @else if (preview?.error()) {
            <p class="error">Could not load preview.</p>
          }
        </fieldset>
      }
      <button type="button" (click)="addLink()">Add link</button>
    </form>
  `,
})
export class LinkEditor {
  URL_PREVIEW = URL_PREVIEW;

  linksModel = signal({links: [{url: ''}]});

  linksForm = form(this.linksModel, (path) => {
    // Register the URL_PREVIEW key on each link's url field.
    // applyEach runs the schema per item, so create() runs once per link
    // and each link gets its own resource.
    applyEach(path.links, (itemPath) => {
      metadata(itemPath.url, URL_PREVIEW, ({value}) => value());
    });
  });

  addLink() {
    this.linksForm.links().value.update((links) => [...links, {url: ''}]);
  }
}
```

يحصل كل عنصر في المصفوفة (array) على resource `URL_PREVIEW` خاص به لأن `applyEach` تسجّل قواعد الـ schema لكل عنصر على حدة. فعندما يضيف المستخدم رابطًا، تعمل `create` لحقل العنصر الجديد. وعندما يُزال رابط (لم يُعرض ذلك هنا، لكنه نمط شائع)، يفكك إطار العمل (framework) الـ injector الخاص بذلك الحقل مع الـ resource.

## الخطوات التالية {#next-steps}

تذكّر أن الـ metadata وُجد لكي تنتقل البيانات التفاعلية مع الحقل عبر تركيب الـ schemas، وتتراكم عبر القواعد، وتُفكَّك مع دورة حياة (lifecycle) الحقل. وهو يستفيد من النظام نفسه الذي تستخدمه الـ validators المدمجة في Angular، ويمكن تكييفه مع حالات استخدامك.

للاطلاع على توثيق مفصل للـ APIs، راجع:

- [`createMetadataKey()`](api/forms/signals/createMetadataKey) - تعريف مفتاح metadata مع reducer اختياري
- [`createManagedMetadataKey()`](api/forms/signals/createManagedMetadataKey) - تعريف مفتاح metadata واعٍ بدورة الحياة
- [`metadata()`](api/forms/signals/metadata) - الإسهام بقيمة في مفتاح metadata داخل schema
- [`MetadataReducer`](api/forms/signals/MetadataReducer) - الـ reducers المدمجة لجمع الإسهامات

وللمزيد من الأدلة ذات الصلة حول الـ signal forms، اطّلع على:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/form-logic" title="إضافة منطق النموذج" />
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقول" />
  <docs-pill href="guide/forms/signals/async-operations" title="العمليات غير المتزامنة" />
</docs-pill-row>
