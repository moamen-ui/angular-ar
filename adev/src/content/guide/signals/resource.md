# التفاعلية غير المتزامنة باستخدام الـ resources

جميع الـ APIs الخاصة بالـ signals متزامنة (synchronous)، مثل `signal` و`computed` و`input` وغيرها. لكن التطبيقات كثيرًا ما تحتاج إلى التعامل مع بيانات تتوفر بشكل غير متزامن (asynchronous). يمنحك `Resource` طريقة لدمج البيانات غير المتزامنة في شيفرة تطبيقك القائمة على الـ signals، مع السماح لك بالوصول إلى بياناتها بشكل متزامن.

يمكنك استخدام `Resource` لتنفيذ أي نوع من العمليات غير المتزامنة، لكن حالة الاستخدام الأكثر شيوعًا لـ `Resource` هي جلب البيانات من خادم (server). ينشئ المثال التالي resource لجلب بعض بيانات المستخدم.

أسهل طريقة لإنشاء `Resource` هي الدالة `resource`.

```typescript
import {computed, resource, Signal} from '@angular/core';

const userId: Signal<string> = getUserId();

const userResource = resource({
  // Define a reactive computation.
  // The params value recomputes whenever any read signals change.
  params: () => ({id: userId()}),

  // Define an async loader that retrieves data.
  // The resource calls this function every time the `params` value changes.
  loader: ({params}) => fetchUser(params),
});

// Create a computed signal based on the result of the resource's loader function.
const firstName = computed(() => {
  if (userResource.hasValue()) {
    // `hasValue` serves 2 purposes:
    // - It acts as type guard to strip `undefined` from the type
    // - It protects against reading a throwing `value` when the resource is in error state
    return userResource.value().firstName;
  }

  // fallback in case the resource value is `undefined` or if the resource is in error state
  return undefined;
});
```

تقبل الدالة `resource` كائنًا (object) من النوع `ResourceOptions` له خاصيتان (property) رئيسيتان: `params` و`loader`.

تعرّف الخاصية `params` حسابًا تفاعليًا (reactive) يُنتج قيمة المعاملات (parameter). وكلما تغيرت الـ signals المقروءة في هذا الحساب، يُنتج الـ resource قيمة معاملات جديدة، على غرار `computed`.

وتعرّف الخاصية `loader` دالة `ResourceLoader`، وهي دالة (function) غير متزامنة تسترجع حالة (state) ما. يستدعي الـ resource دالة التحميل كلما أنتج حساب `params` قيمة جديدة، ممرّرًا تلك القيمة إليها. راجع [دوال تحميل الـ resources](#resource-loaders) أدناه لمزيد من التفاصيل.

يحتوي `Resource` على signal `value` يضم نتائج دالة التحميل.

## دوال تحميل الـ resources {#resource-loaders}

عند إنشاء resource، تحدد `ResourceLoader`. دالة التحميل هذه دالة (function) غير متزامنة (asynchronous) تقبل معاملًا (parameter) واحدًا، هو كائن (object) `ResourceLoaderParams`، وتُرجع قيمة.

يحتوي كائن `ResourceLoaderParams` على ثلاث خصائص (property): `params` و`previous` و`abortSignal`.

| الخاصية       | الوصف                                                                                                                                                    |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `params`      | قيمة حساب `params` الخاص بالـ resource.                                                                                                                        |
| `previous`    | كائن له خاصية `status` تحتوي على `ResourceStatus` السابقة.                                                                                               |
| `abortSignal` | كائن [`AbortSignal`](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal). راجع [إلغاء الطلبات](#aborting-requests) أدناه لمعرفة التفاصيل.     |

إذا أرجع حساب `params` القيمة `undefined`، فلن تعمل دالة التحميل وتصبح حالة الـ resource `'idle'`.

### الـ streaming resources {#streaming-resources}

تُنتج بعض مصادر البيانات غير المتزامنة (asynchronous) قيمًا متعددة بمرور الوقت بدلًا من إرجاع نتيجة واحدة. ومن أمثلتها WebSockets، والأحداث المرسلة من الخادم (Server-Sent Events أو SSE)، ومستمعو `onSnapshot` في Firestore.

استخدم `stream` لمصادر البيانات هذه التي تتحدث باستمرار. فخلافًا لـ `loader` التي تُنجز مرة واحدة لكل طلب (request)، تُرجع `stream` signal يمكن أن تستمر قيمته في التغيّر كلما توفرت بيانات جديدة.

استخدم `loader` للعمليات غير المتزامنة التي تحدث مرة واحدة، مثل جلب البيانات من نقطة نهاية HTTP.

في هذا المثال، تحاكي `userUpdates` مصدرًا خارجيًا مثل اتصال WebSocket أو SSE.

```typescript
const userUpdates = signal({value: 'Alice'});

const userResource = resource({
  stream: () => userUpdates,
});

// Simulate a new value arriving from the external data source:
userUpdates.set({value: 'Bob'});
```

### إلغاء الطلبات {#aborting-requests}

يلغي الـ resource عملية التحميل الجارية إذا تغير حساب `params` أثناء تحميل الـ resource.

يمكنك استخدام `abortSignal` في `ResourceLoaderParams` للاستجابة للطلبات (request) الملغاة. على سبيل المثال، تقبل الدالة الأصلية `fetch` كائن `AbortSignal`:

```typescript
const userId: Signal<string> = getUserId();

const userResource = resource({
  params: () => ({id: userId()}),
  loader: ({params, abortSignal}): Promise<User> => {
    // fetch cancels any outstanding HTTP requests when the given `AbortSignal`
    // indicates that the request has been aborted.
    return fetch(`users/${params.id}`, {signal: abortSignal}).then((res) => res.json());
  },
});
```

راجع [`AbortSignal` على MDN](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal) لمزيد من التفاصيل حول إلغاء الطلبات باستخدام `AbortSignal`.

### إعادة التحميل {#reloading}

يمكنك تشغيل `loader` الخاصة بـ resource برمجيًا باستدعاء الدالة `reload`.

```typescript
const userId: Signal<string> = getUserId();

const userResource = resource({
  params: () => ({id: userId()}),
  loader: ({params}) => fetchUser(params),
});

// ...

userResource.reload();
```

## حالة الـ resource {#resource-status}

للكائن (object) الخاص بالـ resource عدة خصائص (property) من نوع signal لقراءة حالة دالة التحميل غير المتزامنة.

| الخاصية     | الوصف                                                                                                                                                                  |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`     | أحدث قيمة للـ resource، أو القيمة الافتراضية (`undefined` ما لم تُعيَّن `defaultValue`) إذا لم تُستقبل أي قيمة. ترمي قراءة `value()` خطأً عندما تكون الحالة `'error'`. |
| `hasValue`  | ما إذا كان للـ resource قيمة.                                                                                                                                               |
| `error`     | أحدث خطأ حدث أثناء تشغيل دالة التحميل الخاصة بالـ resource، أو `undefined` إذا لم يحدث أي خطأ.                                                                             |
| `isLoading` | ما إذا كانت دالة تحميل الـ resource تعمل حاليًا.                                                                                                                             |
| `status`    | `ResourceStatus` المحددة للـ resource، كما هو موضح أدناه.                                                                                                                    |

يوفّر الـ signal `status` قيمة `ResourceStatus` محددة تصف حالة (state) الـ resource باستخدام ثابت نصي.

| الحالة        | `value()`             | الوصف                                                       |
| ------------- | :-------------------- | ----------------------------------------------------------- |
| `'idle'`      | `undefined`           | ليس للـ resource طلب صالح ولم تعمل دالة التحميل.                  |
| `'error'`     | ترمي خطأ              | واجهت دالة التحميل خطأ.                                     |
| `'loading'`   | `undefined`           | تعمل دالة التحميل نتيجة تغيّر قيمة `params`.                |
| `'reloading'` | القيمة السابقة        | تعمل دالة التحميل نتيجة استدعاء الدالة `reload` للـ resource.     |
| `'resolved'`  | القيمة المُنجزة       | اكتمل عمل دالة التحميل.                                     |
| `'local'`     | القيمة المعيَّنة محليًا | عُيّنت قيمة الـ resource محليًا عبر `.set()` أو `.update()`       |

يمكنك استخدام معلومات الحالة هذه لعرض عناصر (element) واجهة المستخدم بشكل مشروط، مثل مؤشرات التحميل ورسائل الخطأ.

## الـ caching لبيانات `resource` مع الـ SSR {#caching-resource-data-with-ssr}

عندما يُعرض التطبيق على الخادم (server)، تعمل دالة تحميل الـ resource مرة واحدة لإنتاج HTML الأولي. وأثناء الـ hydration، يشغّل المتصفح عادةً دالة التحميل نفسها مرة أخرى.

لإعادة استخدام نتيجة الخادم، وفّر `id` للـ resource. يخزّن Angular القيمة المُنجزة في `TransferState` على الخادم، ويستخدمها على العميل (client) لتهيئة الـ resource في الحالة `'resolved'`.

```ts
const userId: Signal<string> = getUserId();

const userResource = resource({
  params: () => ({id: userId()}),
  loader: ({params}) => fetchUser(params),
  id: 'user-unique-id',
});
```

يجب أن تكون قيمة `id` فريدة داخل تطبيقك ومتطابقة على الخادم والعميل، حتى يتمكن Angular من مطابقة العنصر المحفوظ في الـ cache مع الـ resource الذي طلبه.

IMPORTANT: نظرًا لأن القيمة المحفوظة في الـ cache تُسلسَل في HTML الصفحة، تجنّب تعيين `id` على الـ resources التي تحمّل بيانات خاصة بالمستخدم الذي أطلق الـ server-side rendering، خصوصًا إذا كان من الممكن حفظ HTML المعروض في الـ cache أو مشاركته بين المستخدمين.

## ربط الـ resources في سلسلة {#chaining-resources}

قد يعتمد resource أحيانًا على نتيجة resource آخر. يمكنك التعبير عن هذه الـ dependency باستخدام الدالة `chain` المتاحة في كائن (object) سياق `params`.

```typescript
import {resource} from '@angular/core';

const userResource = resource({
  params: () => ({id: getUserId()}),
  loader: ({params}) => fetchUser(params),
});

const companyResource = resource({
  params: ({chain}) => chain(userResource)?.companyId,
  loader: ({params: companyId}) => fetchCompany(companyId),
});
```

هنا يعتمد `companyResource` على `companyId` الخاص بالمستخدم، وهو لا يُعرف إلا بعد تحميل `userResource`. تقرأ `chain(userResource)` قيمة `userResource` وتنقل حالته تلقائيًا إلى `companyResource`:

- إذا كان `userResource` في حالة **idle**، يصبح `companyResource` أيضًا `idle`.
- إذا كان `userResource` في حالة **loading** أو **reloading**، يدخل `companyResource` في حالة (state) `loading` ولا تعمل دالة التحميل الخاصة به. لاحظ أنه أثناء `reloading` لا تُرجع `chain` القيمة المُنجزة السابقة.
- إذا كان `userResource` في حالة **error**، يدخل `companyResource` أيضًا في حالة `error`.
- إذا كان `userResource` في حالة **resolved** أو **local**، تُرجع `chain` قيمته الحالية، التي يستخدمها `companyResource` بعد ذلك بوصفها معاملاته.

عندما تنقل `chain` حالة من `userResource` (`idle` أو `loading` أو `reloading` أو `error`)، لا تستمر دالة (function) params في التنفيذ. وعندما يكون `userResource` في حالة `resolved` أو `local`، تُرجع `chain` قيمته، التي قد تكون هي نفسها `undefined`. يعالج المثال ذلك باستخدام `chain(userResource)?.companyId`، بحيث تؤدي القيمة `undefined` إلى معاملات `undefined` ويصبح `companyResource` في حالة `idle`.

NOTE: مرّر القيمة المنقولة عبر السلسلة مباشرةً بوصفها قيمة params بدلًا من تغليفها في كائن. فقيمة params مثل `{companyId: undefined}` ما تزال قيمة معرَّفة، ولذلك ستعمل دالة التحميل مع `companyId` تساوي `undefined` بدلًا من أن يصبح الـ resource `idle`.

### الربط في سلسلة مقابل قراءة قيم الـ resources مباشرة {#chaining-vs-reading-resource-values-directly}

قد تميل إلى قراءة قيمة resource مباشرةً داخل `params`:

```typescript {avoid, header: 'reads value() directly without status propagation'}
const companyResource = resource({
  params: () => {
    const user = userResource.value(); // may be undefined
    return user ? {companyId: user.companyId} : undefined;
  },
  loader: ({params}) => fetchCompany(params.companyId),
});
```

رغم أن هذا يعمل، فإن إرجاع `undefined` من `params` يجعل الـ resource `idle` بدلًا من أن يعكس الحالة (state) الفعلية للـ resource السابق في السلسلة. يُفضَّل استخدام `chain` لأنها تعكس حالتي `loading` و`error` بشكل صحيح.

لا تلجأ إلى `chain` إلا عندما ينفّذ الـ resource اللاحق عملًا غير متزامن (asynchronous) خاصًا به يعتمد على قيمة الـ resource السابق. وإذا كنت تحتاج فقط إلى اشتقاق قيمة من resource بشكل متزامن (synchronous)، فاستخدم `computed` بدلًا من ذلك.

## جلب البيانات التفاعلي باستخدام `httpResource` {#reactive-data-fetching-with-httpresource}

[`httpResource`](/guide/http/http-resource) wrapper حول `HttpClient` يمنحك حالة الطلب (request) والاستجابة (response) على هيئة signals. وهو يجري طلبات HTTP عبر طبقات HTTP في Angular (HTTP stack)، بما في ذلك الـ interceptors.

## تركيب الـ resources باستخدام اللقطات {#resource-composition-with-snapshots}

`ResourceSnapshot` تمثيل منظَّم للحالة (state) الحالية لـ resource ما. ولكل resource خاصية `snapshot` توفّر signal بحالته الحالية.

```ts
const userId: Signal<string> = getUserId();

const userResource = resource({
  params: () => ({id: userId()}),
  loader: ({params}) => fetchUser(params),
});

const userSnapshot = userResource.snapshot;
```

تحتوي كل لقطة (snapshot) على `status`، وعلى `value` أو `error`.

### تركيب الـ resources باستخدام اللقطات {#composing-resources-with-snapshots}

IMPORTANT: `resourceFromSnapshots` [تجريبية](reference/releases#experimental). وهي جاهزة لتجربتها، لكنها قد تتغير قبل أن تصبح مستقرة.

يمكنك إنشاء resources جديدة من اللقطات باستخدام `resourceFromSnapshots`. يتيح هذا التركيب مع الـ APIs الخاصة بالـ signals مثل `computed` و`linkedSignal` تحويل سلوك الـ resource.

```ts
import {
  Component,
  input,
  linkedSignal,
  resourceFromSnapshots,
  Resource,
  ResourceSnapshot,
} from '@angular/core';
import {httpResource} from '@angular/common/http';

function withPreviousValue<T>(input: Resource<T>): Resource<T> {
  const derived = linkedSignal<ResourceSnapshot<T>, ResourceSnapshot<T>>({
    source: input.snapshot,
    computation: (snap, previous) => {
      if (snap.status === 'loading' && previous && previous.value.status !== 'error') {
        // When the input resource enters loading state, we keep the value
        // from its previous state, if any.
        return {status: 'loading' as const, value: previous.value.value};
      }

      // Otherwise we simply forward the state of the input resource.
      return snap;
    },
  });

  return resourceFromSnapshots(derived);
}

@Component({/*... */})
export class AwesomeProfile {
  userId = input.required<number>();
  user = withPreviousValue(httpResource(() => `/user/${this.userId()}`));
  // When userId changes, user.value() keeps the old user data until the new one loads
}
```
