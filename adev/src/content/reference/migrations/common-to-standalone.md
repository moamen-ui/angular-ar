# تحويل استخدام CommonModule إلى استيرادات standalone

يساعد هذا الـ migration المشاريع على إزالة استيرادات `CommonModule` داخل الـ components، وذلك بإضافة الحد الأدنى من استيرادات الـ directives والـ pipes التي يحتاجها كل template (مثل `NgIf` و`NgFor` و`AsyncPipe` وغيرها).

شغّل الـ schematic بالأمر التالي:

```shell
ng generate @angular/core:common-to-standalone
```

## الخيارات {#options}

| الخيار | التفاصيل                                                                                                                              |
| :----- | :------------------------------------------------------------------------------------------------------------------------------------ |
| `path` | المسار المراد تطبيق الـ migration عليه (نسبةً إلى جذر المشروع). القيمة الافتراضية هي `./`. استخدم هذا الخيار لتطبيق الـ migration على جزء من مشروعك على نحو تدريجي. |

## مثال {#example}

قبل:

```angular-ts
import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-example',
  imports: [CommonModule],
  template: `
    <div *ngIf="show">
      {{ data | async | json }}
    </div>
  `,
})
export class Example {
  show = true;
  data = Promise.resolve({message: 'Hello'});
}
```

بعد تشغيل الـ migration (أُضيفت استيرادات الـ component وأُزيل CommonModule):

```angular-ts
import {Component} from '@angular/core';
import {AsyncPipe, JsonPipe, NgIf} from '@angular/common';

@Component({
  selector: 'app-example',
  imports: [AsyncPipe, JsonPipe, NgIf],
  template: `
    <div *ngIf="show">
      {{ data | async | json }}
    </div>
  `,
})
export class Example {
  show = true;
  data = Promise.resolve({message: 'Hello'});
}
```
