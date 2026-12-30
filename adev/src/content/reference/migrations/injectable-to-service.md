# الـ migration من `@Injectable` إلى `@Service`

يحوّل هذا الـ schematic أصناف `@Injectable` المؤهلة إلى الـ decorator [`@Service`](/api/core/Service)، وهو اختصار مريح لـ `@Injectable({providedIn: 'root'})`.
وهو متاح بدءًا من الإصدار v22.1، ولا يشمل إلا الأصناف (class) التي يُعدّ تطبيق الـ migration عليها آمنًا.

شغّل الـ schematic بالأمر التالي:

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

الصنف (class) المصرَّح عنه دون خيارات لا يُوفَّر تلقائيًا، لذا يحافظ الـ migration على هذا السلوك باستخدام `autoProvided: false`.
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

افتراضيًا، يحدّث الـ migration الـ workspace في Angular CLI بأكمله، بما في ذلك ملفات الاختبار.
ويمكنك باستخدام هذا الخيار حصر الـ migration في مجلد فرعي محدد.

```bash
ng generate @angular/core:service --path src/app/sub-component
```

## القيود {#limitations}

لتجنّب إدخال أعطال إلى تطبيقك، يتخطى الـ schematic الصنف (class) في الحالات التالية:

- إذا كان الصنف، أو أقرب صنف سلف له يعرّف constructor في شيفرتك المصدرية، يحقن الـ dependencies عبر الـ constructor.
- إذا كان الـ decorator `@Injectable` يتلقى أي خيار غير `providedIn`.
- إذا كانت قيمة الخيار `providedIn` أي شيء غير `'root'`.

عندما يُطبَّق الـ migration على كل `@Injectable` في ملف، يزيل الـ migration استيراد `Injectable`.
أما الملف الذي يحوي أصنافًا طُبّق عليها الـ migration وأخرى متخطاة فيحتفظ بالاستيرادين معًا.

إذا أبلغ الـ migration بأنه لم يعثر على أي ملفات يمكن تطبيقه عليها، فهو لم يغيّر أي ملف.
فإما أنه لم يجد صنف `@Injectable` يمكنه تحويله، وإما أن الـ migration طُبّق على الشيفرة بالفعل.
ويُعدّ الحقن عبر الـ constructor السبب الأكثر شيوعًا للتخطي، ويمكنك تشغيل [الـ migration إلى الدالة `inject`](reference/migrations/inject-function) أولًا، ثم تشغيل هذا الـ migration مرة أخرى.
