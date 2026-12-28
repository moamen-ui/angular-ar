# الترحيل من `@Injectable` إلى `@Service`

يحوّل مخطط التوليد (schematic) هذا أصناف (classes) `@Injectable` المؤهلة إلى المزخرِف (decorator) [`@Service`](/api/core/Service)، وهو اختصار مريح لـ `@Injectable({providedIn: 'root'})`.
وهو متاح بدءًا من الإصدار v22.1، ولا يرحّل إلا الأصناف التي يُعدّ ترحيلها آمنًا.

شغّل المخطط بالأمر التالي:

```bash
ng generate @angular/core:service
```

الصنف المصرَّح عنه بـ `providedIn: 'root'` يصبح `@Service` دون أي خيارات.

#### قبل {#before}

```ts
import {Injectable} from '@angular/core';

@Injectable({providedIn: 'root'})
export class MyService {}
```

#### بعد {#after}

```ts
import {Service} from '@angular/core';

@Service()
export class MyService {}
```

الصنف المصرَّح عنه دون خيارات لا يُوفَّر تلقائيًا، لذا يحافظ الترحيل (migration) على هذا السلوك باستخدام `autoProvided: false`.
وتظل مسؤولًا عن إضافته إلى مصفوفة `providers`، كما كان الحال سابقًا.

#### قبل {#no-options-before}

```ts
import {Injectable} from '@angular/core';

@Injectable()
export class MyService {}
```

#### بعد {#no-options-after}

```ts
import {Service} from '@angular/core';

@Service({autoProvided: false})
export class MyService {}
```

لمزيد من التفاصيل، انظر [إلغاء التزويد التلقائي](guide/di/creating-and-using-services#opting-out-of-automatic-provisioning).

## خيارات الإعداد {#configuration-options}

### `--path`

افتراضيًا، يحدّث الترحيل مساحة عمل (workspace) Angular CLI بأكملها، بما في ذلك ملفات الاختبار.
ويمكنك باستخدام هذا الخيار حصر الترحيل في مجلد فرعي محدد.

```bash
ng generate @angular/core:service --path src/app/sub-component
```

## القيود {#limitations}

لتجنّب إدخال أعطال إلى تطبيقك، يتخطى المخطط الصنف في الحالات التالية:

- إذا كانت الدالة البانية للصنف، أو لأقرب صنف أب له يعرّف دالة بانية في شيفرتك المصدرية، تحقن (inject) تبعيات (dependencies).
- إذا كان المزخرِف `@Injectable` يتلقى أي خيار غير `providedIn`.
- إذا كانت قيمة الخيار `providedIn` أي شيء غير `'root'`.

عندما يُرحَّل كل `@Injectable` في ملف، يزيل الترحيل استيراد `Injectable`.
أما الملف الذي يحوي أصنافًا مُرحَّلة وأخرى متخطاة فيحتفظ بالاستيرادين معًا.

إذا أبلغ الترحيل بأنه لم يعثر على أي ملفات لترحيلها، فهو لم يغيّر أي ملف.
فإما أنه لم يجد صنف `@Injectable` يمكنه تحويله، وإما أن الشيفرة مُرحَّلة بالفعل.
ويُعدّ الحقن عبر الدالة البانية السبب الأكثر شيوعًا للتخطي، ويمكنك تشغيل [الترحيل إلى الدالة `inject`](reference/migrations/inject-function) أولًا، ثم تشغيل هذا الترحيل مرة أخرى.
