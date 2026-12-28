# أخطاء البيانات الوصفية في AOT

فيما يلي أخطاء البيانات الوصفية (metadata) التي قد تواجهها، مع شرحها والتصحيحات المقترحة.

## صياغة التعبير غير مدعومة {#expression-form-not-supported}

HELPFUL: صادف المصرِّف تعبيرًا لم يفهمه أثناء تقييم البيانات الوصفية لـ Angular.

قد تُنتج ميزات اللغة الخارجة عن [صياغة التعبيرات المقيَّدة](tools/cli/aot-compiler) الخاصة بالمصرِّف
هذا الخطأ، كما يظهر في المثال التالي:

```ts
// ERROR
export class Fooish { … }
…
const prop = typeof Fooish; // typeof is not valid in metadata
  …
  // bracket notation is not valid in metadata
  { provide: 'token', useValue: { [prop]: 'value' } };
  …
```

يمكنك استخدام `typeof` وصياغة الأقواس المربعة في شيفرة التطبيق العادية.
لكن لا يمكنك استخدام هاتين الميزتين داخل التعبيرات التي تعرّف البيانات الوصفية لـ Angular.

تجنّب هذا الخطأ بالالتزام [بصياغة التعبيرات المقيَّدة](tools/cli/aot-compiler) الخاصة بالمصرِّف
عند كتابة البيانات الوصفية لـ Angular،
واحذر من ميزات TypeScript الجديدة أو غير المعتادة.

## الإشارة إلى رمز محلي (غير مُصدَّر) {#reference-to-a-local-non-exported-symbol}

HELPFUL: إشارة إلى رمز محلي \(غير مُصدَّر\) 'symbol name'. فكّر في تصدير الرمز.

صادف المصرِّف إشارة إلى رمز معرَّف محليًا إما أنه لم يُصدَّر أو لم يُهيَّأ.

إليك مثالًا على المشكلة يتعلق بـ `provider`.

```ts

// ERROR
let foo: number; // neither exported nor initialized

@Component({
  selector: 'my-component',
  template: … ,
  providers: [
    { provide: Foo, useValue: foo }
  ]
})
export class MyComponent {}

```

يولّد المصرِّف مصنع المكوّن (component factory)، الذي يتضمن شيفرة مزوّد `useValue`، في وحدة منفصلة. ولا تستطيع وحدة المصنع _تلك_ الرجوع إلى وحدة المصدر _هذه_ للوصول إلى المتغير المحلي \(غير المُصدَّر\) `foo`.

يمكنك إصلاح المشكلة بتهيئة `foo`.

```ts
let foo = 42; // initialized
```

[سيطوي](tools/cli/aot-compiler#code-folding) المصرِّف التعبير داخل المزوّد كما لو أنك كتبت ما يلي.

```ts
providers: [{provide: Foo, useValue: 42}];
```

وبدلًا من ذلك، يمكنك إصلاحها بتصدير `foo` على أساس أن قيمة ستُسند إلى `foo` وقت التشغيل عندما تعرف قيمتها فعليًا.

```ts
// CORRECTED
export let foo: number; // exported

@Component({
  selector: 'my-component',
  template: … ,
  providers: [
    { provide: Foo, useValue: foo }
  ]
})
export class MyComponent {}
```

غالبًا ما تنجح إضافة `export` مع المتغيرات المشار إليها في البيانات الوصفية مثل `providers` و`animations`، لأن المصرِّف يستطيع توليد _مراجع_ إلى المتغيرات المُصدَّرة في هذه التعبيرات. فهو لا يحتاج إلى _قيم_ تلك المتغيرات.

ولا تنفع إضافة `export` عندما يحتاج المصرِّف إلى _القيمة الفعلية_
لكي يولّد الشيفرة.
فهي مثلًا لا تنفع مع الخاصية `template`.

```ts
// ERROR
export let someTemplate: string; // exported but not initialized

@Component({
  selector: 'my-component',
  template: someTemplate,
})
export class MyComponent {}
```

يحتاج المصرِّف إلى قيمة الخاصية `template` _في الحال_ ليولّد مصنع المكوّن.
فالإشارة إلى المتغير وحدها غير كافية.
وإضافة البادئة `export` إلى التصريح لا تُنتج إلا خطأ جديدًا، هو "[`Only initialized variables and constants can be referenced`](#only-initialized-variables-and-constants)".

## المتغيرات والثوابت المهيَّأة فقط {#only-initialized-variables-and-constants}

HELPFUL: _لا يمكن الإشارة إلا إلى المتغيرات والثوابت المهيَّأة، لأن مصرِّف القوالب يحتاج إلى قيمة هذا المتغير._

عثر المصرِّف على إشارة إلى متغير مُصدَّر أو حقل ثابت لم يُهيَّأ.
وهو يحتاج إلى قيمة ذلك المتغير لتوليد الشيفرة.

يحاول المثال التالي ضبط خاصية `template` للمكوّن على قيمة المتغير المُصدَّر `someTemplate` المصرَّح به لكن _لم تُسند إليه قيمة_.

```ts
// ERROR
export let someTemplate: string;

@Component({
  selector: 'my-component',
  template: someTemplate,
})
export class MyComponent {}
```

ستحصل أيضًا على هذا الخطأ إذا استوردت `someTemplate` من وحدة أخرى وأهملت تهيئته هناك.

```ts
import {Component} from '@angular/core';
// ERROR - not initialized there either
import {someTemplate} from './config';

@Component({
  selector: 'my-component',
  template: someTemplate,
})
export class MyComponent {}
```

لا يستطيع المصرِّف الانتظار حتى وقت التشغيل للحصول على معلومات القالب.
بل يجب أن يستنتج قيمة المتغير `someTemplate` استنتاجًا ثابتًا من الشيفرة المصدرية، حتى يتمكن من توليد مصنع المكوّن، الذي يتضمن تعليمات بناء العنصر بناءً على القالب.

لتصحيح هذا الخطأ، وفّر القيمة الابتدائية للمتغير في جملة تهيئة _على السطر نفسه_.

```ts
// CORRECTED
export let someTemplate = '<h1>Greetings from Angular</h1>';

@Component({
  selector: 'my-component',
  template: someTemplate,
})
export class MyComponent {}
```

## الإشارة إلى صنف غير مُصدَّر {#reference-to-a-non-exported-class}

HELPFUL: _إشارة إلى صنف غير مُصدَّر `<class name>`._
_فكّر في تصدير الصنف._

أشارت البيانات الوصفية إلى صنف لم يُصدَّر.

مثلًا، ربما عرّفت صنفًا واستخدمته رمز حقن (injection token) في مصفوفة providers، لكنك أهملت تصدير ذلك الصنف.

```ts
// ERROR
abstract class MyStrategy { }

  …
  providers: [
    { provide: MyStrategy, useValue: … }
  ]
  …
```

يولّد Angular مصنع صنف في وحدة منفصلة، وذلك المصنع [لا يستطيع الوصول إلا إلى الأصناف المُصدَّرة](tools/cli/aot-compiler#public-or-protected-symbols).
لتصحيح هذا الخطأ، صدّر الصنف المشار إليه.

```ts
// CORRECTED
export abstract class MyStrategy { }

  …
  providers: [
    { provide: MyStrategy, useValue: … }
  ]
  …
```

## المتغير أو الثابت المفكَّك غير مدعوم {#destructured-variable-or-constant-not-supported}

HELPFUL: _لا يدعم مصرِّف القوالب الإشارة إلى متغير أو ثابت مُصدَّر ناتج عن التفكيك (destructuring). فكّر في تبسيط ذلك لتجنّب التفكيك._

لا يدعم المصرِّف الإشارات إلى المتغيرات المُسندة عبر [التفكيك](https://www.typescriptlang.org/docs/handbook/variable-declarations.html#destructuring).

مثلًا، لا يمكنك كتابة شيء كهذا:

```ts
// ERROR
import { configuration } from './configuration';

// destructured assignment to foo and bar
const {foo, bar} = configuration;
  …
  providers: [
    {provide: Foo, useValue: foo},
    {provide: Bar, useValue: bar},
  ]
  …
```

لتصحيح هذا الخطأ، أشِر إلى القيم دون تفكيك.

```ts
// CORRECTED
import { configuration } from './configuration';
  …
  providers: [
    {provide: Foo, useValue: configuration.foo},
    {provide: Bar, useValue: configuration.bar},
  ]
  …
```

## تعذّر تحديد النوع {#could-not-resolve-type}

HELPFUL: _صادف المصرِّف نوعًا ولا يستطيع تحديد الوحدة التي تصدّر ذلك النوع._

قد يحدث هذا إذا أشرت إلى نوع محيطي (ambient type).
مثلًا، النوع `Window` نوع محيطي مصرَّح به في ملف `.d.ts` العام.

ستحصل على خطأ إذا أشرت إليه في دالة إنشاء المكوّن، التي يجب على المصرِّف تحليلها تحليلًا ثابتًا.

```ts
// ERROR
@Component({ })
export class MyComponent {
  constructor (private win: Window) { … }
}
```

يفهم TypeScript الأنواع المحيطية، ولذلك لا تستوردها.
أما مصرِّف Angular فلا يفهم نوعًا تُهمل تصديره أو استيراده.

وفي هذه الحالة، لا يفهم المصرِّف كيف يحقن شيئًا باستخدام رمز `Window`.

لا تُشِر إلى الأنواع المحيطية في تعبيرات البيانات الوصفية.

وإذا كان لا بد من حقن نسخة (instance) من نوع محيطي،
فيمكنك الالتفاف على المشكلة في أربع خطوات:

1. أنشئ رمز حقن لنسخة من النوع المحيطي.
1. أنشئ دالة مصنع تُرجع تلك النسخة.
1. أضف مزوّد `useFactory` بدالة المصنع تلك.
1. استخدم `@Inject` لحقن النسخة.

إليك مثالًا توضيحيًا.

```ts
// CORRECTED
import {Inject, InjectionToken, Component} from '@angular/core';

export const WINDOW = new InjectionToken('Window');
export function _window() { return window; }

@Component({
  …
  providers: [
    { provide: WINDOW, useFactory: _window }
  ]
})
export class MyComponent {
  constructor (@Inject(WINDOW) private win: Window) { … }
}
```

لم يعد النوع `Window` في دالة الإنشاء مشكلة للمصرِّف، لأنه
يستخدم `@Inject(WINDOW)` لتوليد شيفرة الحقن.

يفعل Angular شيئًا مشابهًا مع الرمز `DOCUMENT`، لتتمكن من حقن كائن `document` الخاص بالمتصفح \(أو تجريد له، بحسب المنصة التي يعمل عليها التطبيق\).

```ts
import {Inject, Component} from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({ … })
export class MyComponent {
  constructor (@Inject(DOCUMENT) private doc: Document) { … }
}
```

## كان من المتوقع وجود اسم {#name-expected}

HELPFUL: _توقّع المصرِّف وجود اسم في تعبير كان يقيّمه._

قد يحدث هذا إذا استخدمت عددًا اسمًا لخاصية كما في المثال التالي.

```ts
// ERROR
provider: [{provide: Foo, useValue: {0: 'test'}}];
```

غيّر اسم الخاصية إلى شيء غير رقمي.

```ts
// CORRECTED
provider: [{provide: Foo, useValue: {'0': 'test'}}];
```

## اسم عضو التعداد غير مدعوم {#unsupported-enum-member-name}

HELPFUL: _تعذّر على Angular تحديد قيمة [عضو التعداد (enum member)](https://www.typescriptlang.org/docs/handbook/enums.html) الذي أشرت إليه في البيانات الوصفية._

يستطيع المصرِّف فهم قيم التعداد البسيطة، لا القيم المعقدة مثل المشتقة من الخصائص المحسوبة.

```ts
// ERROR
enum Colors {
  Red = 1,
  White,
  Blue = "Blue".length // computed
}

  …
  providers: [
    { provide: BaseColor,   useValue: Colors.White } // ok
    { provide: DangerColor, useValue: Colors.Red }   // ok
    { provide: StrongColor, useValue: Colors.Blue }  // bad
  ]
  …
```

تجنّب الإشارة إلى تعدادات ذات قيم تهيئة معقدة أو خصائص محسوبة.

## تعبيرات القوالب الموسومة غير مدعومة {#tagged-template-expressions-are-not-supported}

HELPFUL: _تعبيرات القوالب الموسومة (tagged template expressions) غير مدعومة في البيانات الوصفية._

صادف المصرِّف [تعبير قالب موسوم](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals#Tagged_template_literals) من JavaScript ES2015 مثل التالي.

```ts

// ERROR
const expression = 'funky';
const raw = String.raw`A tagged template ${expression} string`;
 …
 template: '<div>' + raw + '</div>'
 …

```

[`String.raw()`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/raw) هي _دالة وسم_ أصيلة في JavaScript ES2015.

لا يدعم مصرِّف AOT تعبيرات القوالب الموسومة؛ فتجنّبها في تعبيرات البيانات الوصفية.

## كان من المتوقع وجود إشارة إلى رمز {#symbol-reference-expected}

HELPFUL: _توقّع المصرِّف وجود إشارة إلى رمز في الموضع المحدد في رسالة الخطأ._

قد يحدث هذا الخطأ إذا استخدمت تعبيرًا في جملة `extends` الخاصة بصنف.

<!--todo: Chuck: After reviewing your PR comment I'm still at a loss. See [comment there](https://github.com/angular/angular/pull/17712#discussion_r132025495). -->
