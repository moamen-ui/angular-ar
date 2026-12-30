<docs-decorative-header title="الـ signals" imgSrc="adev/src/assets/images/signals.svg"> <!-- markdownlint-disable-line -->
أنشئ البيانات الديناميكية وأدِرها.
</docs-decorative-header>

في Angular، تستخدم _الـ signals_ لإنشاء الحالة (state) وإدارتها. الـ signal هو wrapper خفيف حول قيمة.

استخدم الدالة `signal` لإنشاء signal يحمل حالة محلية:

```typescript
import {signal} from '@angular/core';

// Create a signal with the `signal` function.
const firstName = signal('Morgan');

// Read a signal value by calling it— signals are functions.
console.log(firstName());

// Change the value of this signal by calling its `set` method with a new value.
firstName.set('Jaime');

// You can also use the `update` method to change the value
// based on the previous value.
firstName.update((name) => name.toUpperCase());
```

يتتبع Angular أماكن قراءة الـ signals ووقت تحديثها. ويستخدم إطار العمل (framework) هذه المعلومات لتنفيذ أعمال إضافية، مثل تحديث الـ DOM بالحالة الجديدة. وتُعرف هذه القدرة على الاستجابة لتغيّر قيم الـ signals مع مرور الوقت باسم _التفاعلية_ (reactivity).

## تعبيرات computed {#computed-expressions}

الـ signal `computed`، أي الـ computed signal، هو signal ينتج قيمته اعتمادًا على signals أخرى.

```typescript
import {signal, computed} from '@angular/core';

const firstName = signal('Morgan');
const firstNameCapitalized = computed(() => firstName().toUpperCase());

console.log(firstNameCapitalized()); // MORGAN
```

الـ signal `computed` للقراءة فقط؛ فليس له دالة `set` ولا دالة `update`. بل تتغير قيمة الـ signal `computed` تلقائيًا عندما تتغير أي من الـ signals التي تقرؤها:

```typescript
import {signal, computed} from '@angular/core';

const firstName = signal('Morgan');
const firstNameCapitalized = computed(() => firstName().toUpperCase());
console.log(firstNameCapitalized()); // MORGAN

firstName.set('Jaime');
console.log(firstNameCapitalized()); // JAIME
```

## استخدام الـ signals في الـ components {#using-signals-in-components}

استخدم `signal` و `computed` داخل الـ components لإنشاء الحالة (state) وإدارتها:

```ts
@Component({
  /* ... */
})
export class UserProfile {
  isTrial = signal(false);
  isTrialExpired = signal(false);
  showTrialDuration = computed(() => this.isTrial() && !this.isTrialExpired());

  activateTrial() {
    this.isTrial.set(true);
  }
}
```

TIP: هل تريد معرفة المزيد عن الـ signals في Angular؟ راجع [الدليل المتعمق للـ signals](guide/signals) للاطلاع على التفاصيل الكاملة.

## الخطوة التالية {#next-step}

الآن وقد تعلّمت كيفية التصريح عن البيانات الديناميكية وإدارتها، حان وقت تعلّم كيفية استخدام هذه البيانات داخل الـ templates.

<docs-pill-row>
  <docs-pill title="واجهات ديناميكية باستخدام الـ templates" href="essentials/templates" />
  <docs-pill title="الدليل المتعمق للـ signals" href="guide/signals" />
</docs-pill-row>
