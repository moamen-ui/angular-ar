# عرض الـ templates القادمة من الـ component الأب باستخدام `ng-content`

`<ng-content>` عنصر (element) خاص يقبل ترميزًا (markup) أو مقطعًا من الـ template، ويتحكم في كيفية عرض الـ components للمحتوى. ولا يُنشئ عنصر DOM حقيقيًا.

فيما يلي مثال لـ component `BaseButton` يقبل أي ترميز من الـ component الأب (parent).

```angular-ts {header:'base-button/base-button.ts'}
import {Component} from '@angular/core';

@Component({
  selector: 'button[baseButton]',
  template: `<ng-content />`,
})
export class BaseButton {}
```

```angular-ts {header:'app.ts'}
import {Component} from '@angular/core';
import {BaseButton} from './base-button';

@Component({
  selector: 'app-root',
  imports: [BaseButton],
  template: `<button baseButton>Next <span class="icon arrow-right"></span></button>`,
})
export class App {}
```

لمزيد من التفاصيل، اطّلع على [الدليل المتعمق لـ `<ng-content>`](/guide/components/content-projection) لتعرف طرقًا أخرى يمكنك بها الاستفادة من هذا النمط.
