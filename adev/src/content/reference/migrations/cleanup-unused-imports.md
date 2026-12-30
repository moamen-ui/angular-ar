# إزالة الاستيرادات غير المستخدمة

بدءًا من الإصدار 19، يبلّغك Angular عندما تحتوي مصفوفة `imports` في الـ component على رموز لا تُستخدم في الـ template الخاص به.

سيؤدي تشغيل هذا الـ schematic إلى إزالة كل الاستيرادات غير المستخدمة داخل المشروع.

شغّل الـ schematic بالأمر التالي:

```shell
ng generate @angular/core:cleanup-unused-imports
```

#### قبل {#before}

```angular-ts
import {Component} from '@angular/core';
import {UnusedDirective} from './unused';

@Component({
  template: 'Hello',
  imports: [UnusedDirective],
})
export class MyComp {}
```

#### بعد {#after}

```angular-ts
import {Component} from '@angular/core';

@Component({
  template: 'Hello',
  imports: [],
})
export class MyComp {}
```
