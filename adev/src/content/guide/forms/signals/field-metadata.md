# البيانات الوصفية للحقل

البيانات الوصفية (metadata) للحقل هي بيانات تفاعلية يمكنك إرفاقها بحقل بعينه. وتستخدم مدقِّقات القيود المدمجة في Angular مثل `required()` و`min()` هذا النظام داخليًا. بعبارة أخرى، في كل مرة تستدعي فيها مدقِّقًا، فإنك تسهم بقيمة في مفتاح بيانات وصفية خاص بذلك الحقل.

يتناول هذا الدليل نظام البيانات الوصفية بعمق: كيف تجمع دوال الاختزال (reducers) الإسهامات من قواعد متعددة في المخطط (schema)، وكيف تكتب دوال اختزال مخصصة، وكيف تتركّب القراءة مع `hasMetadata()`، وكيف تربط البيانات الوصفية المُدارة الكائنات الواعية بدورة الحياة بحقول فردية.

## أنت تستخدم البيانات الوصفية بالفعل {#you-have-already-been-using-metadata}

عندما تستدعي `required()` في مخطط ثم تقرأ `.required()` من الحقل الناتج في قالب (template)، فأنت تستخدم نظام البيانات الوصفية. ليست `state.required` خاصية تُعامَل معاملة استثنائية، بل هي دالة جلب (getter) للتسهيل تُرجع القيمة الحالية لمفتاح البيانات الوصفية المدمج `REQUIRED`.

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

يؤدي استدعاء `required(path.username)` إلى الإسهام بقيمة في مفتاح البيانات الوصفية `REQUIRED` في ذلك الحقل. وتؤدي قراءة `registrationForm.username().required()` إلى إرجاع القيمة المتراكمة. ومفتاح البيانات الوصفية هو الجسر الذي يصل بينهما.

تتبع هذا النمط عدة مدقِّقات قيود مدمجة:

| المدقِّق      | مفتاح البيانات الوصفية     | النوع                 | دالة الجلب في `FieldState` |
| ------------- | -------------------------- | --------------------- | -------------------------- |
| `required()`  | `REQUIRED`                 | `boolean`             | `required`                 |
| `min()`       | `MIN` يختار `MIN_NUMBER`   | `number \| undefined` | `min`                      |
| `max()`       | `MAX` يختار `MAX_NUMBER`   | `number \| undefined` | `max`                      |
| `minDate()`   | `MIN` يختار `MIN_DATE`     | `Date \| undefined`   | `min`                      |
| `maxDate()`   | `MAX` يختار `MAX_DATE`     | `Date \| undefined`   | `max`                      |
| `minLength()` | `MIN_LENGTH`               | `number \| undefined` | `minLength`                |
| `maxLength()` | `MAX_LENGTH`               | `number \| undefined` | `maxLength`                |
| `pattern()`   | `PATTERN`                  | `RegExp[]`            | `pattern`                  |

أما المدقِّقات التي لا تمثّل قيودًا مثل `email()` و`validate()` فلا تسهم في البيانات الوصفية. فهي تنفّذ فحصها وتُظهر خطأ تحقق، لكنها لا تنشر قيمة تفاعلية تقرأها القوالب.

## متى تستخدم البيانات الوصفية المخصصة {#when-to-use-custom-metadata}

عندما تحتاج إلى بيانات تفاعلية مرفقة بحقل محدد لا تغطيها إشارات (signals) الحالة المدمجة مثل `valid()` و`disabled()` و`touched()`، استخدم **البيانات الوصفية المخصصة**.

من الأمثلة على ذلك:

- **إعدادات مرفقة بمخططات حقول قابلة لإعادة الاستخدام.** مثل رمز العملة في حقل السعر، ليتمكن أي قالب أو عنصر تحكم (control) مخصص يعرض الحقل من إظهاره. أو `MIN_DATE` و`MAX_DATE` في حقل تاريخ، يقرأهما منتقي نطاقات قابل لإعادة الاستخدام.
- **قيم محلَّلة تتشاركها القواعد في حقل واحد.** مثل رقم هاتف يُحلَّل مرة واحدة إلى صيغة E.164، فيقرأ كل من مدقِّق الصيغة وفحص التفرّد الصيغة القياسية نفسها دون إعادة التحليل.
- **تلميحات للعرض مستخلصة من حالة الحقل.** مثل مستوى خطورة (`'info' | 'warning' | 'error'`) تحوّله واجهة المستخدم إلى شارات وأيقونات، أو رسالة مساعدة تراعي السياق وتتغير بحسب ما كتبه المستخدم والحقول الأخرى المملوءة.

إن وجدت نفسك تحتفظ بكائن `Map<fieldKey, value>` موازٍ لنموذجك لتتبّع شيء ما لكل حقل، فهذه علامة على أن البيانات الوصفية هي الأداة المناسبة. فالبيانات الوصفية تبقى بجوار المخطط، وتبقى تفاعلية، وتشارك في دورة حياة الحقل.

## إنشاء مفتاح بيانات وصفية {#creating-a-metadata-key}

عندما تريد إنشاء مفتاح مخصص، استدعِ `createMetadataKey<TWrite>()`. ويصف معامل النوع القيمة التي ستسهم بها قواعد المخطط.

```ts
import {createMetadataKey} from '@angular/forms/signals';

export const USERNAME_HELP = createMetadataKey<string>();
```

يُنشئ كل استدعاء لـ `createMetadataKey()` مفتاحًا فريدًا جديدًا. فالاستدعاءان اللذان يحملان معاملَي نوع متطابقين ينشئان مع ذلك مفتاحين مختلفين، لذا عرّف كل مفتاح مرة واحدة في نطاق الوحدة واستورده حيثما احتجت إليه.

NOTE: يستخدم المفتاح المُنشأ دون دالة اختزال دلالة «التجاوز» افتراضيًا: إذا عيّنت قواعد متعددة المفتاح، فالغلبة لآخر إسهام.

## تعيين القيم من المخطط {#setting-values-from-a-schema}

عندما تحتاج إلى تسجيل قيمة للمفتاح في حقل محدد، استخدم `metadata(path, key, logic)` داخل دالة المخطط.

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

تتلقى دالة المنطق سياق الحقل، وهو يوفر `value` بوصفها إشارة للقيمة الحالية للحقل، و`state` بوصفها `FieldState` الخاصة بالحقل، ودوالَّ مثل `valueOf(path)` و`stateOf(path)` لقراءة حقول أخرى في النموذج نفسه. وكل إشارة تقرأها الدالة تصبح تبعية تفاعلية: فعندما تتغير `value()`، يُعاد حساب البيانات الوصفية، ويتحدث أي قالب يقرأ المفتاح.

## قراءة البيانات الوصفية من الحقل {#reading-metadata-from-a-field}

تُرجع `hasMetadata(key)` القيمة `true` إذا سجّلت أي قاعدة في المخطط المفتاح في هذا الحقل. وتُرجع `state.metadata(key)` القيمة `undefined` إن لم تسجّل أي قاعدة المفتاح، وإلا فتُرجع إشارة للقيمة المختزلة الحالية.

```ts
registrationForm.username().hasMetadata(USERNAME_HELP); // true if any metadata() rule registered this key
```

يعتمد شكل تلك القيمة الداخلية (هل يمكن أن تكون هي نفسها `undefined`، وما النوع الذي تحمله) على دالة اختزال المفتاح. ويتناول القسم التالي دوال الاختزال.

عندما يُحتمل ألا يكون المفتاح مسجَّلًا، اجعل القراءة مشروطة بـ `hasMetadata()`:

```angular-html
@if (registrationForm.username().hasMetadata(USERNAME_HELP)) {
  <p class="help">{{ registrationForm.username().metadata(USERNAME_HELP)!() }}</p>
}
```

عندما تعلم أن قاعدة ما تسجّل المفتاح دائمًا (لأن المخطط في الملف نفسه يفعل ذلك)، يمكنك تخطي الفحص بـ `hasMetadata()` واستخدام التسلسل الاختياري (optional chaining) بديلًا موجزًا:

```ts
const message = registrationForm.username().metadata(USERNAME_HELP)?.();
// message: string | undefined
```

أو عندما يكون تسجيل القاعدة مضمونًا، احذف التسلسل الاختياري وأكّد وجود القيمة:

```ts
const message = registrationForm.username().metadata(USERNAME_HELP)!();
// message: string | undefined (still, because the inner value may be undefined)
```

يستخدم مثال المكوّن (component) أعلاه التسلسل الاختياري داخل `computed()` ليرتبط القالب بقيمة `string` عادية، مع قيمة احتياطية فارغة للإطار الأول.

هذه هي الواجهة البرمجية بأكملها في حالة وجود مساهم واحد. يغطي القسم التالي ما يحدث عندما تسهم أكثر من قاعدة من قواعد المخطط في المفتاح نفسه، وكيف تجمع تلك الإسهامات بدوال الاختزال.

## جمع الإسهامات بدوال الاختزال {#combining-contributions-with-reducers}

تصلح دلالة التجاوز عندما تسهم قاعدة واحدة فقط في مفتاح على حقل معين. وبمجرد أن تسهم قاعدتان، تُهمَل القيمة الأولى دون تنبيه:

```ts
const HELP = createMetadataKey<string>();

form(model, (path) => {
  metadata(path.username, HELP, () => 'Choose something unique across the system.');
  metadata(path.username, HELP, () => 'Usernames are 3 to 20 characters.');
});
```

بعد تشغيل القاعدتين، تُرجع `state.metadata(HELP)!()` الرسالة الثانية فقط. وهذا نادرًا ما يكون ما تريده. فالإسهامات تأتي غالبًا من مصادر مختلفة: مخططان مركّبان بواسطة `apply()` يرفق كل منهما نص مساعدة، أو عدة قواعد تحقق يسهم كل منها بتلميح.

لجمع الإسهامات، مرّر دالة اختزال إلى `createMetadataKey()`. تصف دالة الاختزال كيفية طي القيم الفردية في نتيجة متراكمة:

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

لاحظ معاملَي النوع في `createMetadataKey<TWrite, TAcc>`: الأول هو النوع الذي تسهم به كل قاعدة، والثاني هو النوع الذي تنتجه دالة الاختزال. فمع `list()`، تسهم القواعد بقيمة `string` ويقرأ الحقل في المقابل `string[]`.

### دوال الاختزال المدمجة {#built-in-reducers}

يوفر Angular ست دوال اختزال مدمجة في فضاء الأسماء [`MetadataReducer`](api/forms/signals/MetadataReducer). وللدالة `override()` صيغتان تختلف دلالتهما قليلًا، وهما مدرجتان منفصلتين في الجدول:

| دالة الاختزال  | نوع المُراكِم         | وظيفتها                                                          | القيمة الابتدائية |
| -------------- | --------------------- | ---------------------------------------------------------------- | ----------------- |
| `list<T>()`    | `T[]`                 | تقبل إسهامات من نوع `T \| undefined`؛ وتُلحق القيم غير `undefined` | `[]`            |
| `or()`         | `boolean`             | `true` إذا كان أي إسهام `true`                                   | `false`           |
| `and()`        | `boolean`             | `true` فقط إذا كان كل إسهام `true`                               | `true`            |
| `min()`        | `number \| undefined` | تحتفظ بأصغر رقم أُسهم به                                         | `undefined`       |
| `max()`        | `number \| undefined` | تحتفظ بأكبر رقم أُسهم به                                         | `undefined`       |
| `override()`   | `T \| undefined`      | يحل آخر إسهام محل السابق (الافتراضي)                             | `undefined`       |
| `override(fn)` | `T`                   | مثلها، لكن مع قيمة ابتدائية تقدمها أنت                           | `fn()`            |

`list()` هي دالة الاختزال المدمجة الوحيدة التي يكون نوع عناصرها أوسع من نوع عناصر مُراكِمها. فيمكن للقاعدة أن تسهم بـ `undefined` وستُسقطها دالة الاختزال بصمت. وبهذه الطريقة يتعامل المفتاح المدمج `PATTERN` مع قواعد `pattern()` الديناميكية التي تُرجع دالة منطقها `undefined`: فيُتخطى الإسهام `undefined` بدلًا من إدراجه في قائمة التعابير النمطية النهائية.

### كيف تستخدم مفاتيح المدقِّقات المدمجة دوال الاختزال {#how-built-in-validator-keys-use-reducers}

مع أن `MetadataReducer.min()` و`MetadataReducer.max()` دالتا اختزال، قد يفاجئك أنهما ليستا مدقِّقين. تختار `MetadataReducer.min()` أصغر إسهام في المفتاح، بينما يفرض المدقِّق `min()` حدًا أدنى على قيمة الحقل. فهما يشتركان في الاسم لكنهما يحلان مشكلتين مختلفتين.

تختار مفاتيح القيود المدمجة دوال اختزالها بناءً على معنى «الأكثر صرامة» بالنسبة إلى القيد، وهو غالبًا عكس ما يوحي به اسم المفتاح:

| المفتاح      | دالة الاختزال    | التعليل                                                                                                                        |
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

هذا الاقتران على مبدأ «الأكثر صرامة يغلب» هو ما يجعل استدعاء `min(path.age, 18)` و`min(path.age, 21)` في مخططين مركّبين يعمل بشكل صحيح. فكل استدعاء يسجّل مدقِّقه الخاص الذي يفرض حده المحدد (فالقيمة الأدنى من أي من الحدين تُخفق في التحقق). وبصورة منفصلة، يسهم كل استدعاء في المفتاح `MIN_NUMBER`، وتعطي `state.min!()` القيمة المجمَّعة (`21`) ليتمكن كل من واجهة المستخدم وعناصر التحكم المخصصة من قراءة الحد الأدنى الفعلي.

### كتابة دالة اختزال مخصصة {#writing-a-custom-reducer}

عندما تريد كتابة دالة اختزال خاصة بك، نفّذ كائنًا يطابق الواجهة `MetadataReducer<TAcc, TItem>`:

```ts
interface MetadataReducer<TAcc, TItem> {
  reduce: (acc: TAcc, item: TItem) => TAcc;
  getInitial: () => TAcc;
}
```

يمكنك تعريف دالة اختزال مخصصة عندما لا تطابق أي من الدوال المدمجة الدلالة التي تحتاج إليها. مثلًا، مفتاح `SEVERITY` يحتفظ بأشد مستوى خطورة أسهمت به أي قاعدة:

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

تعمل دالة الاختزال كلما تغيرت إشارات أي إسهام، فتبقى `state.metadata(SEVERITY)!()` متزامنة مع أسوأ حالة حالية عبر جميع القواعد.

TIP: أبقِ دوال الاختزال نقية: ينبغي أن تعتمد `reduce()` على وسيطَيها فقط، وأن تُرجع `getInitial()` القيمة نفسها في كل مرة تُستدعى فيها. تعمل دوال الاختزال داخل حساب تفاعلي يُعاد تنفيذه عندما تتغير إشارات أي إسهام، لذا تنتج الدوال غير النقية بيانات وصفية غير متسقة.

## إرفاق كائنات واعية بدورة الحياة باستخدام البيانات الوصفية المُدارة {#attaching-lifecycle-aware-objects-with-managed-metadata}

تخزّن البيانات الوصفية المُدارة (managed metadata) في الحقل كائنًا واعيًا بدورة الحياة بدلًا من قيمة تفاعلية. استخدمها للكائنات الخاصة بكل حقل، مثل `resource()` تجلب بيانات خارجية، أو `effect()` يزامن مع نظام خارجي، أو مقبض خدمة (service) محصور في حقل واحد.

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

تستقبل دالة `create` كائن `FieldState` الخاص بالحقل و`Signal<TAcc>` للبيانات التي أسهمت بها قواعد `metadata()` لهذا المفتاح، وتُرجع أي كائن ينبغي أن يرتبط بالحقل. وتُخزَّن القيمة المُرجَعة كما هي: فخلافًا للمفاتيح غير المُدارة، لا يغلّفها إطار العمل في `computed()`.

تعمل `create` مرة واحدة عند إنشاء الحقل، داخل سياق الحقن الخاص بالحقل. ويتيح لك ذلك استدعاء `inject()` و`resource()` و`effect()` داخل `create`، ويربط التنظيف بدورة حياة الحقل: فعند تدمير الحقل، يدمّر Angular سياق الحقن، وتُنظَّف تلقائيًا أي `resource()` أو `effect()` أو دالة رد نداء (callback) من `DestroyRef` سجّلتها هناك.

ولأن `create` نفسها ليست تفاعلية، فإن أي سلوك يحتاج إلى الاستجابة لتغيّرات الإشارات يجب أن يوجد داخل `effect()` أو `resource()` أو `httpResource()` تُعدَّ خلال ذلك الاستدعاء الأول. يوضح `URL_PREVIEW` هذا النمط: تقرأ `httpResource()` إشارة الرابط داخل دالة الطلب (request)، فيُعاد تنفيذ الطلب كلما تغيرت الإشارة. تقرر قاعدة المخطط (`metadata(path.url, URL_PREVIEW, ({value}) => value())`) ما البيانات التي تُمرَّر، ويقرر المفتاح المُدار ما يفعله بها.

### استخدام مفتاح مُدار في نموذج {#using-a-managed-key-in-a-form}

عندما تحتاج إلى استخدام مفتاح مُدار في نموذج، سجّل قاعدة `metadata()` للمفتاح، ثم اقرأ الكائن المُرجَع من حالة الحقل.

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

يحصل كل عنصر في المصفوفة على مورد `URL_PREVIEW` خاص به لأن `applyEach` تسجّل قواعد المخطط لكل عنصر على حدة. فعندما يضيف المستخدم رابطًا، تعمل `create` لحقل العنصر الجديد. وعندما يُزال رابط (لم يُعرض ذلك هنا، لكنه نمط شائع)، يفكك إطار العمل حاقن ذلك الحقل مع المورد.

## الخطوات التالية {#next-steps}

تذكّر أن البيانات الوصفية وُجدت لكي تنتقل البيانات التفاعلية مع الحقل عبر تركيب المخططات، وتتراكم عبر القواعد، وتُفكَّك مع دورة حياة الحقل. وهي تستفيد من النظام نفسه الذي تستخدمه مدقِّقات Angular المدمجة، ويمكن تكييفها مع حالات استخدامك.

للاطلاع على توثيق مفصل للواجهات البرمجية، راجع:

- [`createMetadataKey()`](api/forms/signals/createMetadataKey) - تعريف مفتاح بيانات وصفية مع دالة اختزال اختيارية
- [`createManagedMetadataKey()`](api/forms/signals/createManagedMetadataKey) - تعريف مفتاح بيانات وصفية واعٍ بدورة الحياة
- [`metadata()`](api/forms/signals/metadata) - الإسهام بقيمة في مفتاح بيانات وصفية داخل مخطط
- [`MetadataReducer`](api/forms/signals/MetadataReducer) - دوال الاختزال المدمجة لجمع الإسهامات

وللمزيد من الأدلة ذات الصلة حول نماذج الإشارات، اطّلع على:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/form-logic" title="إضافة منطق النموذج" />
  <docs-pill href="guide/forms/signals/validation" title="التحقق" />
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقول" />
  <docs-pill href="guide/forms/signals/async-operations" title="العمليات غير المتزامنة" />
</docs-pill-row>
