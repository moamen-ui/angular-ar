# تعريف مسار

الآن وقد أعددت التطبيق لاستخدام موجِّه Angular (Angular Router)، عليك تعريف المسارات (routes).

NOTE: تعرّف على المزيد حول [تعريف مسار أساسي في الدليل المفصّل](/guide/routing/define-routes).

في هذا النشاط، ستتعلم كيف تضيف المسارات في تطبيقك وتضبطها.

<hr>

<docs-workflow>

<docs-step title="عرّف مسارًا في `app.routes.ts` {#define-a-route-in-approutests}">

في تطبيقك صفحتان للعرض: (1) الصفحة الرئيسية و(2) صفحة المستخدم.

لتعريف مسار، أضف كائن مسار إلى المصفوفة `routes` في `app.routes.ts` يحتوي على:

- `path` الخاص بالمسار (الذي يبدأ تلقائيًا من المسار الجذر (أي `/`))
- `component` الذي تريد أن يعرضه المسار

```ts
import {Routes} from '@angular/router';
import {Home} from './home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
];
```

الشيفرة أعلاه مثال على كيفية إضافة `Home` كمسار. انطلق الآن ونفّذ ذلك مع `User` في ساحة التجربة.

استخدم `'user'` مسارًا لـ `User`.

</docs-step>

<docs-step title="أضف عنوانًا إلى تعريف المسار {#add-title-to-route-definition}">

إضافةً إلى تعريف المسارات تعريفًا صحيحًا، يتيح لك موجِّه Angular أيضًا ضبط عنوان الصفحة كلما تنقّل المستخدمون، وذلك بإضافة الخاصية `title` إلى كل مسار.

في `app.routes.ts`، أضف الخاصية `title` إلى المسار الافتراضي (`path: ''`) وإلى مسار `user`. إليك مثالًا:

```ts {highlight:[7]}
import {Routes} from '@angular/router';
import {Home} from './home/home';

export const routes: Routes = [
  {
    path: '',
    title: 'App Home Page',
    component: Home,
  },
];
```

</docs-step>

</docs-workflow>

تعلمت في هذا النشاط كيف تعرّف المسارات وتضبطها في تطبيق Angular الخاص بك. عمل رائع. 🙌

أوشكت رحلة تفعيل التوجيه (routing) كاملًا في تطبيقك على الاكتمال، فواصل.
