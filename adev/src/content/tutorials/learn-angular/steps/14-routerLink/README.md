# استخدم RouterLink للتنقل

في الحالة الحالية للتطبيق، يُعاد تحميل الصفحة كاملةً عند النقر على رابط داخلي موجود ضمن التطبيق. قد لا يبدو هذا مهمًا في تطبيق صغير، لكنه قد يؤثر في الأداء في الصفحات الأكبر ذات المحتوى الكثير، إذ يضطر المستخدمون إلى إعادة تنزيل الأصول وإجراء الحسابات من جديد.

NOTE: تعرّف على المزيد حول [إضافة الـ routes إلى تطبيقك في الدليل المفصّل](/guide/routing/define-routes#adding-the-router-to-your-application).

في هذا النشاط، ستتعلم كيف تستفيد من الـ directive `RouterLink` لتحقيق أقصى استفادة من Angular Router.

<hr>

<docs-workflow>

<docs-step title="استورد الـ directive `RouterLink` {#import-routerlink-directive}">

في `app.ts`، أضف استيراد الـ directive `RouterLink` إلى عبارة (statement) الاستيراد الموجودة من `@angular/router`، ثم أضفه إلى المصفوفة `imports` في الـ decorator الخاص بالـ component.

```ts
...
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  ...
})
```

</docs-step>

<docs-step title="أضف `routerLink` إلى الـ template {#add-a-routerlink-to-template}">

لاستخدام الـ directive `RouterLink`، ضع `routerLink` مكان سمات `href`. حدّث الـ template بهذا التغيير.

```angular-ts
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  ...
  template: `
    ...
    <a routerLink="/">Home</a>
    <a routerLink="/user">User</a>
    ...
  `,
  imports: [RouterLink, RouterOutlet],
})
```

</docs-step>

</docs-workflow>

عندما تنقر الآن على الروابط في شريط التنقل، ينبغي ألا ترى أي وميض، وألا يتغيّر سوى محتوى الصفحة نفسها (أي `router-outlet`) 🎉

أحسنت في تعلّم الـ routing مع Angular. هذا جزء يسير فقط من الـ API الخاص بـ `Router`، ولمعرفة المزيد اطّلع على [توثيق Angular Router](guide/routing).
