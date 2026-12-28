# تأخير تحديثات الإشارات باستخدام `debounced`

IMPORTANT: `debounced` [تجريبية](reference/releases#experimental). وهي جاهزة لتجربتها، لكنها قد تتغير قبل أن تصبح مستقرة.

استخدم `debounced` لتأخير التفاعل مع قيمة إشارة (signal) إلى أن تتوقف عن التغير. وهي تُرجع `Resource` تعكس قيمته القيمة المؤخَّرة (debounced) لإشارة المصدر.

```angular-ts
import {Component, debounced, resource, signal} from '@angular/core';

@Component({
  template: `
    <input (input)="query.set($event.target.value)" />

    @if (results.isLoading()) {
      <p>Searching…</p>
    }
    @for (item of results.value(); track item.id) {
      <li>{{ item.name }}</li>
    }
  `,
})
export class Search {
  query = signal('');

  debouncedQuery = debounced(this.query, 300);

  results = resource({
    params: () => this.debouncedQuery.value(),
    loader: ({params}) => fetchResults(params),
  });
}
```

تأخذ `debounced` إشارة المصدر ومدة انتظار بالمللي ثانية. تحتوي `value()` الخاصة بالمورد (resource) المُرجَع على آخر قيمة استقرت، وتخبرك `status()` ما إذا كانت هناك قيمة جديدة ما تزال معلّقة.

## الحالة أثناء التأخير {#status-during-debounce}

بينما يعدّ مؤقت التأخير تنازليًا بعد قيمة مُنجزة، تكون `status()` هي `'loading'` وتُرجع `value()` القيمة المُنجزة السابقة. وعندما ينتهي المؤقت، يستقر المورد في الحالة `'resolved'`.

إذا أطلقت إشارة المصدر خطأً، يدخل المورد في الحالة `'error'` فورًا، وتُطلق `value()` خطأً، ولا يعمل أي مؤقت. وبعد أن تتوقف إشارة المصدر عن إطلاق الأخطاء، يبقى المورد في الحالة `'error'` إلى أن يستقر الانتظار الجديد، ثم يصبح `'resolved'`.

راجع [حالة المورد](/guide/signals/resource#resource-status) للاطلاع على القائمة الكاملة بالحالات وسلوك `value()` في كل منها.

## دالة انتظار مخصصة {#custom-wait-function}

بدلًا من مدة بالمللي ثانية، يمكنك تمرير دالة تُرجع `Promise<void>`. يُنجَز المورد عندما يُنجَز الوعد (promise). وإذا تغيرت إشارة المصدر قبل أن يُحسم الوعد، يتجاهل Angular الوعد السابق ويبدأ وعدًا جديدًا.

```ts
debouncedQuery = debounced(query, (value, lastSnapshot) => {
  // Retry immediately after an error rather than making the user wait again.
  if (lastSnapshot.status === 'error') return;
  // Short queries get a longer delay—the user is likely still typing.
  const ms = value.length < 3 ? 500 : 200;
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
});
```

راجع النوع `DebounceTimer` في مرجع الواجهة البرمجية لمعرفة التفاصيل.

## المساواة {#equality}

تستخدم `debounced` افتراضيًا `Object.is` لمقارنة القيم.

وفّر دالة مساواة مخصصة عبر الخيار `equal` عندما يكون التحقق الافتراضي من الهوية صارمًا أكثر من اللازم:

```ts
debouncedFilter = debounced(filter, 200, {
  equal: (a, b) => a.category === b.category && a.minPrice === b.minPrice,
});
```

## سياق الحقن {#injection-context}

يجب استدعاء `debounced` داخل [سياق حقن](guide/di/dependency-injection-context). ويدمّر Angular المورد المؤخَّر تلقائيًا ويلغي أي مؤقت معلّق عند تدمير الحاقن (injector).

لاستخدام `debounced` خارج سياق الحقن، مرّر `Injector` صريحًا عبر الخيارات:

```ts
@Service()
export class SearchService {
  private injector = inject(Injector);

  createDebouncedQuery(query: Signal<string>): Resource<string> {
    return debounced(query, 300, {injector: this.injector});
  }
}
```
