# تعريف route

الآن وقد أعددت التطبيق لاستخدام Angular Router، عليك تعريف الـ routes.

NOTE: تعرّف على المزيد حول [تعريف route أساسي في الدليل المفصّل](/guide/routing/define-routes).

في هذا النشاط، ستتعلم كيف تضيف الـ routes في تطبيقك وتضبطها.

<hr>

<docs-workflow>

<docs-step title="عرّف route في `app.routes.ts` {#define-a-route-in-approutests}">

في تطبيقك صفحتان للعرض: (1) الصفحة الرئيسية و(2) صفحة المستخدم.

لتعريف route، أضف كائن (object) route إلى المصفوفة `routes` في `app.routes.ts` يحتوي على:

- `path` الخاص بالـ route (الذي يبدأ تلقائيًا من المسار الجذر (أي `/`))
- `component` الذي تريد أن يعرضه الـ route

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

الشيفرة أعلاه مثال على كيفية إضافة `Home` كـ route. انطلق الآن ونفّذ ذلك مع `User` في ساحة التجربة.

استخدم `'user'` مسارًا لـ `User`.

</docs-step>

<docs-step title="أضف عنوانًا إلى تعريف الـ route {#add-title-to-route-definition}">

إضافةً إلى تعريف الـ routes تعريفًا صحيحًا، يتيح لك Angular Router أيضًا ضبط عنوان الصفحة كلما تنقّل المستخدمون، وذلك بإضافة الخاصية `title` إلى كل route.

في `app.routes.ts`، أضف الخاصية `title` إلى الـ route الافتراضي (`path: ''`) وإلى الـ route `user`. إليك مثالًا:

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

تعلمت في هذا النشاط كيف تعرّف الـ routes وتضبطها في تطبيق Angular. عمل رائع. 🙌

أوشكت رحلة تفعيل الـ routing كاملًا في تطبيقك على الاكتمال، فواصل.
