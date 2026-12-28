# الأنابيب

الأنابيب (pipes) دوال تُستخدم لتحويل البيانات في القوالب (templates). وعمومًا، الأنابيب دوال "نقية" (pure) لا تسبب آثارًا جانبية. يوفّر Angular عددًا من الأنابيب المدمجة المفيدة التي يمكنك استيرادها واستخدامها في مكوّناتك (components). ويمكنك أيضًا إنشاء أنبوب مخصص.

NOTE: تعرّف على المزيد حول [الأنابيب في الدليل المفصّل](/guide/templates/pipes).

في هذا النشاط، ستستورد أنبوبًا وتستخدمه في القالب.

<hr>

لاستخدام أنبوب في قالب، ضمّنه في تعبير استيفاء نصي (interpolation). اطّلع على هذا المثال:

```angular-ts {highlight:[1,5,6]}
import {UpperCasePipe} from '@angular/common';

@Component({
  ...
  template: `{{ loudMessage | uppercase }}`,
  imports: [UpperCasePipe],
})
export class App {
  loudMessage = 'we think you are doing great!'
}
```

والآن، حان دورك لتجرّب ذلك:

<docs-workflow>

<docs-step title="استورد الأنبوب `LowerCase` {#import-the-lowercase-pipe}">
أولًا، حدّث `app.ts` بإضافة استيراد `LowerCasePipe` من `@angular/common` على مستوى الملف.

```ts
import {LowerCasePipe} from '@angular/common';
```

</docs-step>

<docs-step title="أضف الأنبوب إلى استيرادات القالب {#add-the-pipe-to-the-template-imports}">
بعد ذلك، حدّث `imports` في المزخرِف (decorator) `@Component()` ليتضمن إشارةً إلى `LowerCasePipe`

```ts {highlight:[3]}
@Component({
  ...
  imports: [LowerCasePipe]
})
```

</docs-step>

<docs-step title="أضف الأنبوب إلى القالب {#add-the-pipe-to-the-template}">
أخيرًا، حدّث القالب في `app.ts` ليتضمن الأنبوب `lowercase`:

```angular-html
template: `{{ username | lowercase }}`
```

</docs-step>

</docs-workflow>

يمكن للأنابيب أيضًا أن تقبل معاملات تُستخدم لضبط مخرجاتها. اكتشف المزيد في النشاط التالي.

ملاحظة: أداؤك رائع ⭐️
