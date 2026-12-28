# نظرة عامة على التوجيه

تصل معظم التطبيقات إلى مرحلة يحتاج فيها التطبيق إلى أكثر من صفحة واحدة. وعندما يأتي ذلك الوقت حتمًا، يصبح التوجيه (routing) عاملًا كبيرًا في الأداء الذي يلمسه المستخدمون.

NOTE: تعرّف على المزيد حول [التوجيه في الدليل المفصّل](/guide/routing).

في هذا النشاط، ستتعلم كيفية إعداد تطبيقك وتهيئته لاستخدام موجِّه Angular (Angular Router).

<hr>

<docs-workflow>

<docs-step title="أنشئ ملف app.routes.ts {#create-an-approutests-file}">

داخل `app.routes.ts`، أجرِ التغييرات التالية:

1. استورد `Routes` من الحزمة `@angular/router`.
2. صدّر ثابتًا باسم `routes` من النوع `Routes`، وأسند إليه القيمة `[]`.

```ts
import {Routes} from '@angular/router';

export const routes: Routes = [];
```

</docs-step>

<docs-step title="أضف التوجيه إلى المزوّد (provider) {#add-routing-to-provider}">

في `app.config.ts`، هيّئ التطبيق لاستخدام موجِّه Angular باتباع الخطوات التالية:

1. استورد الدالة `provideRouter` من `@angular/router`.
1. استورد `routes` من `./app.routes.ts`.
1. استدعِ الدالة `provideRouter` مع تمرير `routes` وسيطًا لها في مصفوفة `providers`.

```ts {highlight:[2,3,6]}
import {ApplicationConfig} from '@angular/core';
import {provideRouter} from '@angular/router';
import {routes} from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)],
};
```

</docs-step>

<docs-step title="استورد `RouterOutlet` في المكوّن {#import-routeroutlet-in-the-component}">

أخيرًا، لتتأكد من أن تطبيقك جاهز لاستخدام موجِّه Angular، عليك أن تخبر التطبيق بالمكان الذي تتوقع أن يعرض فيه الموجِّه المحتوى المطلوب. حقّق ذلك باستخدام الموجّه (directive) `RouterOutlet` من `@angular/router`.

حدّث قالب `App` بإضافة `<router-outlet />`

```angular-ts {highlight:[9]}
@Component({
...
template: `
    <nav>
      <a href="/">Home</a>
      |
      <a href="/user">User</a>
    </nav>
    <router-outlet />
  `,
imports: [RouterOutlet],
})
export class App {}
```

</docs-step>

</docs-workflow>

أصبح تطبيقك الآن مُعدًا لاستخدام موجِّه Angular. عمل رائع! 🙌

حافظ على هذا الزخم لتتعلم الخطوة التالية، وهي تعريف المسارات في تطبيقنا.
