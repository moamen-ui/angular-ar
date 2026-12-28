# تحويل استخدام CommonModule إلى استيرادات مستقلة

يساعد هذا الترحيل (migration) المشاريع على إزالة استيرادات `CommonModule` داخل المكوّنات (components)، وذلك بإضافة الحد الأدنى من استيرادات الموجّهات (directives) والأنابيب (pipes) التي يحتاجها كل قالب (مثل `NgIf` و`NgFor` و`AsyncPipe` وغيرها).

شغّل مخطط التوليد (schematic) بالأمر التالي:

```shell
ng generate @angular/core:common-to-standalone
```

## الخيارات {#options}

| الخيار | التفاصيل                                                                                                                              |
| :----- | :------------------------------------------------------------------------------------------------------------------------------------ |
| `path` | المسار المراد ترحيله (نسبةً إلى جذر المشروع). القيمة الافتراضية هي `./`. استخدم هذا الخيار لترحيل جزء من مشروعك على نحو تدريجي. |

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

بعد تشغيل الترحيل (أُضيفت استيرادات المكوّن وأُزيل CommonModule):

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
