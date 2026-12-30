# تأخير تحديثات الـ signals باستخدام `debounced`

IMPORTANT: `debounced` [تجريبية](reference/releases#experimental). وهي جاهزة لتجربتها، لكنها قد تتغير قبل أن تصبح مستقرة.

استخدم `debounced` لتأخير التفاعل مع قيمة الـ signal إلى أن يتوقف عن التغير. وهي تُرجع `Resource` تعكس قيمته قيمة الـ signal المصدر بعد الـ debounce.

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

تأخذ `debounced` الـ signal المصدر ومدة انتظار بالمللي ثانية. تحتوي `value()` الخاصة بالـ resource المُرجَع على آخر قيمة استقرت، وتخبرك `status()` ما إذا كانت هناك قيمة جديدة ما تزال معلّقة.

## الحالة أثناء الـ debounce {#status-during-debounce}

بينما يعدّ مؤقت الـ debounce تنازليًا بعد قيمة مُنجزة، تكون `status()` هي `'loading'` وتُرجع `value()` القيمة المُنجزة السابقة. وعندما ينتهي المؤقت، يستقر الـ resource في الحالة `'resolved'`.

إذا رمى الـ signal المصدر خطأً، يدخل الـ resource في الحالة `'error'` فورًا، وترمي `value()` خطأً، ولا يعمل أي مؤقت. وبعد أن يتوقف الـ signal المصدر عن رمي الأخطاء، يبقى الـ resource في الحالة `'error'` إلى أن يستقر الانتظار الجديد، ثم يصبح `'resolved'`.

راجع [حالة الـ resource](/guide/signals/resource#resource-status) للاطلاع على القائمة الكاملة بالحالات وسلوك `value()` في كل منها.

## دالة انتظار مخصصة {#custom-wait-function}

بدلًا من مدة بالمللي ثانية، يمكنك تمرير دالة (function) تُرجع `Promise<void>`. يُنجَز الـ resource عندما يُنجَز الـ promise. وإذا تغيّر الـ signal المصدر قبل أن يُحسم الـ promise، يتجاهل Angular الـ promise السابق ويبدأ promise جديدًا.

```ts
debouncedQuery = debounced(query, (value, lastSnapshot) => {
  // Retry immediately after an error rather than making the user wait again.
  if (lastSnapshot.status === 'error') return;
  // Short queries get a longer delay—the user is likely still typing.
  const ms = value.length < 3 ? 500 : 200;
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
});
```

راجع النوع `DebounceTimer` في مرجع الـ API لمعرفة التفاصيل.

## المساواة {#equality}

تستخدم `debounced` افتراضيًا `Object.is` لمقارنة القيم.

وفّر دالة (function) مساواة مخصصة عبر الخيار `equal` عندما يكون التحقق الافتراضي من الهوية صارمًا أكثر من اللازم:

```ts
debouncedFilter = debounced(filter, 200, {
  equal: (a, b) => a.category === b.category && a.minPrice === b.minPrice,
});
```

## الـ injection context {#injection-context}

يجب استدعاء `debounced` داخل [injection context](guide/di/dependency-injection-context). ويدمّر Angular الـ resource الناتج تلقائيًا ويلغي أي مؤقت معلّق عند تدمير الـ injector.

لاستخدام `debounced` خارج الـ injection context، مرّر `Injector` صريحًا عبر الخيارات:

```ts
@Service()
export class SearchService {
  private injector = inject(Injector);

  createDebouncedQuery(query: Signal<string>): Resource<string> {
    return debounced(query, 300, {injector: this.injector});
  }
}
```
