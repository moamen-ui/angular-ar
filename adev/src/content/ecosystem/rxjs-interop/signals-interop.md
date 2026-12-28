# التكامل بين RxJS وإشارات Angular

توفر الحزمة `@angular/core/rxjs-interop` واجهات برمجية تساعدك على دمج RxJS مع إشارات Angular (signals).

## إنشاء إشارة من RxJS Observable باستخدام `toSignal` {#create-a-signal-from-an-rxjs-observable-with-tosignal}

استخدم الدالة `toSignal` لإنشاء إشارة تتتبع قيمة كائن قابل للمراقبة (Observable). وهي تسلك سلوكًا مشابهًا للأنبوب (pipe) `async` في القوالب (templates)، لكنها أكثر مرونة ويمكن استخدامها في أي مكان من التطبيق.

```angular-ts
import {Component} from '@angular/core';
import {AsyncPipe} from '@angular/common';
import {interval} from 'rxjs';
import {toSignal} from '@angular/core/rxjs-interop';

@Component({
  template: `{{ counter() }}`,
})
export class Ticker {
  counterObservable = interval(1000);

  // Get a `Signal` representing the `counterObservable`'s value.
  counter = toSignal(this.counterObservable, {initialValue: 0});
}
```

مثل الأنبوب `async`، تشترك `toSignal` في الكائن القابل للمراقبة فورًا، مما قد يؤدي إلى آثار جانبية. ويُلغى الاشتراك الذي تنشئه `toSignal` من الكائن القابل للمراقبة المعطى تلقائيًا عند تدمير المكوّن (component) أو الخدمة (service) التي استدعت `toSignal`.

IMPORTANT: تنشئ `toSignal` اشتراكًا. تجنّب استدعاءها مرارًا للكائن القابل للمراقبة نفسه، وأعد استخدام الإشارة التي تُرجعها بدلًا من ذلك.

### سياق الحقن {#injection-context}

تحتاج `toSignal` افتراضيًا إلى العمل في [سياق حقن (injection context)](guide/di/dependency-injection-context)، مثلًا أثناء إنشاء مكوّن أو خدمة. إذا لم يكن سياق الحقن متاحًا، فيمكنك تحديد `Injector` المراد استخدامه يدويًا بدلًا من ذلك.

### القيم الأولية {#initial-values}

قد لا تنتج الكائنات القابلة للمراقبة قيمة بشكل متزامن عند الاشتراك، لكن الإشارات تتطلب دائمًا قيمة حالية. وهناك عدة طرق للتعامل مع هذه القيمة "الأولية" لإشارات `toSignal`.

#### الخيار `initialValue` {#the-initialvalue-option}

كما في المثال أعلاه، يمكنك تحديد خيار `initialValue` بالقيمة التي ينبغي أن تُرجعها الإشارة قبل أن يطلق الكائن القابل للمراقبة قيمة لأول مرة.

#### القيم الأولية `undefined` {#undefined-initial-values}

إذا لم تقدّم `initialValue`، فستُرجع الإشارة الناتجة `undefined` إلى أن يطلق الكائن القابل للمراقبة قيمة. وهذا مشابه لسلوك الأنبوب `async` في إرجاع `null`.

#### الخيار `requireSync` {#the-requiresync-option}

بعض الكائنات القابلة للمراقبة، مثل `BehaviorSubject`، من المضمون أن تطلق قيمها بشكل متزامن. في هذه الحالات يمكنك تحديد الخيار `requireSync: true`.

عندما يكون `requireSync` هو `true`، تفرض `toSignal` أن يطلق الكائن القابل للمراقبة قيمة بشكل متزامن عند الاشتراك. ويضمن ذلك أن للإشارة قيمة دائمًا، ولا يلزم نوع `undefined` ولا قيمة أولية.

### `manualCleanup`

افتراضيًا، تلغي `toSignal` الاشتراك من الكائن القابل للمراقبة تلقائيًا عند تدمير المكوّن أو الخدمة التي أنشأتها.

لتجاوز هذا السلوك، يمكنك تمرير الخيار `manualCleanup`. ويمكنك استخدام هذا الإعداد مع الكائنات القابلة للمراقبة التي تكتمل من تلقاء نفسها.

#### مقارنة مساواة مخصصة {#custom-equality-comparison}

قد تطلق بعض الكائنات القابلة للمراقبة قيمًا **متساوية** رغم اختلافها في المرجع أو في تفاصيل طفيفة. يتيح لك الخيار `equal` تعريف **دالة مساواة مخصصة** لتحديد متى ينبغي اعتبار قيمتين متتاليتين متطابقتين.

عندما تُعدّ قيمتان أطلقهما الكائن متساويتين، فإن الإشارة الناتجة **لا تتحدث**. ويمنع ذلك الحسابات المكررة أو تحديثات DOM أو إعادة تشغيل التأثيرات دون داعٍ.

```ts
import {Component} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {interval, map} from 'rxjs';

@Component(/* ... */)
export class EqualExample {
  temperature$ = interval(1000).pipe(
    map(() => ({temperature: Math.floor(Math.random() * 3) + 20})), // 20, 21, or 22 randomly
  );

  // Only update if the temperature changes
  temperature = toSignal(this.temperature$, {
    initialValue: {temperature: 20},
    equal: (prev, curr) => prev.temperature === curr.temperature,
  });
}
```

### الأخطاء والاكتمال {#error-and-completion}

إذا أنتج كائن قابل للمراقبة مستخدم في `toSignal` خطأ، فسيُرمى ذلك الخطأ عند قراءة الإشارة.

إذا اكتمل كائن قابل للمراقبة مستخدم في `toSignal`، فستستمر الإشارة في إرجاع آخر قيمة أُطلقت قبل الاكتمال.

## إنشاء RxJS Observable من إشارة باستخدام `toObservable` {#create-an-rxjs-observable-from-a-signal-with-toobservable}

استخدم الأداة المساعدة `toObservable` لإنشاء `Observable` يتتبع قيمة إشارة. تُراقَب قيمة الإشارة بتأثير (effect) يرسل القيمة إلى الكائن القابل للمراقبة عندما تتغير.

```ts
import {Component, signal, Signal, inject} from '@angular/core';
import {toObservable} from '@angular/core/rxjs-interop';
import {switchMap} from 'rxjs';

@Component(/* ... */)
export class SearchResults {
  query: Signal<string> = inject(QueryService).query;
  query$ = toObservable(this.query);

  results$ = this.query$.pipe(switchMap((query) => this.http.get('/search?q=' + query)));
}
```

مع تغيّر الإشارة `query`، يطلق الكائن القابل للمراقبة `query$` أحدث استعلام ويبدأ طلب HTTP جديدًا.

### سياق الحقن {#injection-context-to-observable}

تحتاج `toObservable` افتراضيًا إلى العمل في [سياق حقن](guide/di/dependency-injection-context)، مثلًا أثناء إنشاء مكوّن أو خدمة. إذا لم يكن سياق الحقن متاحًا، فيمكنك تحديد `Injector` المراد استخدامه يدويًا بدلًا من ذلك.

### توقيت `toObservable` {#timing-of-toobservable}

تستخدم `toObservable` تأثيرًا لتتبع قيمة الإشارة في `ReplaySubject`. عند الاشتراك، قد تُطلق القيمة الأولى (إن توفرت) بشكل متزامن، وتكون جميع القيم اللاحقة غير متزامنة.

بخلاف الكائنات القابلة للمراقبة، لا توفر الإشارات أبدًا إشعارًا متزامنًا بالتغييرات. حتى لو حدّثت قيمة إشارة عدة مرات، فلن تطلق `toObservable` القيمة إلا بعد أن تستقر الإشارة.

```ts
const obs$ = toObservable(mySignal);
obs$.subscribe((value) => console.log(value));

mySignal.set(1);
mySignal.set(2);
mySignal.set(3);
```

هنا، لن تُسجَّل إلا القيمة الأخيرة (3).

## استخدام `rxResource` للبيانات غير المتزامنة {#using-rxresource-for-async-data}

تمنحك [دالة `resource`](/guide/signals/resource) في Angular طريقة لدمج البيانات غير المتزامنة (async) في شيفرة تطبيقك القائمة على الإشارات. وبناءً على هذا النمط، تتيح لك `rxResource` تعريف مورد يكون مصدر بياناته معرَّفًا بدلالة `Observable` من RxJS. وبدلًا من قبول دالة `loader`، تقبل `rxResource` دالة `stream` تُرجع `Observable` من RxJS.

```typescript
import {Component, inject, input} from '@angular/core';
import {rxResource} from '@angular/core/rxjs-interop';

@Component(/* ... */)
export class UserProfile {
  // This component relies on a service that exposes data through an RxJS Observable.
  private userData = inject(MyUserDataClient);

  protected userId = input<string>();

  private userResource = rxResource({
    params: () => ({userId: this.userId()}),

    // The `stream` property expects a factory function that returns
    // a data stream as an RxJS Observable.
    stream: ({params}) => this.userData.load(params.userId),
  });
}
```

تقبل الخاصية `stream` دالة مصنع (factory function) لـ `Observable` من RxJS. تُمرَّر إلى دالة المصنع هذه قيمة `params` الخاصة بالمورد، وتُرجع `Observable`. ويستدعي المورد دالة المصنع هذه في كل مرة ينتج فيها حساب `params` قيمة جديدة. راجع [محمّلات الموارد](/guide/signals/resource#resource-loaders) لمزيد من التفاصيل عن المعاملات الممررة إلى دالة المصنع.

وفي جميع النواحي الأخرى، تسلك `rxResource` سلوك `resource` وتوفر الواجهات البرمجية نفسها لتحديد المعاملات وقراءة القيم والتحقق من حالة التحميل وفحص الأخطاء.

يجب أن يطلق `Observable` المُرجَع من `stream` دائمًا قيمة أو خطأ قبل أن يكتمل؛ راجع [`NG0991`](/errors/NG0991) لمعرفة ما يحدث خلاف ذلك وكيفية تجنبه.
