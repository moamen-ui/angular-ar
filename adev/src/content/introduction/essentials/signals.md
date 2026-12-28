<docs-decorative-header title="الإشارات" imgSrc="adev/src/assets/images/signals.svg"> <!-- markdownlint-disable-line -->
أنشئ البيانات الديناميكية وأدِرها.
</docs-decorative-header>

في Angular، تستخدم _الإشارات_ (signals) لإنشاء الحالة (state) وإدارتها. الإشارة غلاف خفيف حول قيمة.

استخدم الدالة `signal` لإنشاء إشارة تحمل حالة محلية:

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

يتتبع Angular أماكن قراءة الإشارات ووقت تحديثها. ويستخدم إطار العمل هذه المعلومات لتنفيذ أعمال إضافية، مثل تحديث DOM بالحالة الجديدة. وتُعرف هذه القدرة على الاستجابة لتغيّر قيم الإشارات مع مرور الوقت باسم _التفاعلية_ (reactivity).

## التعبيرات المحسوبة {#computed-expressions}

الإشارة `computed`، أي الإشارة المحسوبة (computed signal)، هي إشارة تنتج قيمتها اعتمادًا على إشارات أخرى.

```typescript
import {signal, computed} from '@angular/core';

const firstName = signal('Morgan');
const firstNameCapitalized = computed(() => firstName().toUpperCase());

console.log(firstNameCapitalized()); // MORGAN
```

الإشارة `computed` للقراءة فقط؛ فليس لها دالة `set` ولا دالة `update`. بل تتغير قيمة الإشارة `computed` تلقائيًا عندما تتغير أي من الإشارات التي تقرؤها:

```typescript
import {signal, computed} from '@angular/core';

const firstName = signal('Morgan');
const firstNameCapitalized = computed(() => firstName().toUpperCase());
console.log(firstNameCapitalized()); // MORGAN

firstName.set('Jaime');
console.log(firstNameCapitalized()); // JAIME
```

## استخدام الإشارات في المكوّنات {#using-signals-in-components}

استخدم `signal` و `computed` داخل مكوّناتك لإنشاء الحالة وإدارتها:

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

TIP: هل تريد معرفة المزيد عن إشارات Angular؟ راجع [الدليل المتعمق للإشارات](guide/signals) للاطلاع على التفاصيل الكاملة.

## الخطوة التالية {#next-step}

الآن وقد تعلّمت كيفية التصريح عن البيانات الديناميكية وإدارتها، حان وقت تعلّم كيفية استخدام هذه البيانات داخل القوالب.

<docs-pill-row>
  <docs-pill title="واجهات ديناميكية باستخدام القوالب" href="essentials/templates" />
  <docs-pill title="الدليل المتعمق للإشارات" href="guide/signals" />
</docs-pill-row>
