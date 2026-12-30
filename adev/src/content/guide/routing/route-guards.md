# التحكم في الوصول إلى الـ routes باستخدام الـ guards

CRITICAL: لا تعتمد أبدًا على الـ guards من جهة العميل (client) بوصفها المصدر الوحيد للتحكم في الوصول. يستطيع المستخدم الذي يشغّل المتصفح تعديل كل شيفرة JavaScript تعمل فيه. افرض دائمًا تخويل المستخدم من جهة الخادم (server)، إضافةً إلى أي guards من جهة العميل.

الـ route guards دوال (function) تتحكم في ما إذا كان المستخدم يستطيع الانتقال إلى route معين أو مغادرته. فهي تشبه نقاط التفتيش التي تدير إمكانية وصول المستخدم إلى routes محددة. ومن الأمثلة الشائعة على استخدام الـ route guards المصادقة والتحكم في الوصول.

## إنشاء route guard {#creating-a-route-guard}

يمكنك توليد route guard باستخدام Angular CLI:

```bash
ng generate guard CUSTOM_NAME
```

سيطلب منك هذا الأمر اختيار [نوع الـ route guard](#types-of-route-guards) الذي تريد استخدامه، ثم ينشئ ملف `CUSTOM_NAME-guard.ts` المقابل.

TIP: يمكنك أيضًا إنشاء route guard يدويًا بإنشاء ملف TypeScript منفصل في مشروع Angular. يضيف المطورون عادةً اللاحقة `-guard.ts` إلى اسم الملف لتمييزه عن غيره من الملفات.

## أنواع القيم التي تُرجعها الـ route guards {#route-guard-return-types}

تشترك جميع الـ route guards في أنواع القيم الممكن إعادتها نفسها. ويمنحك ذلك مرونة في كيفية التحكم في التنقل:

| أنواع القيم المعادة             | الوصف                                                                             |
| ------------------------------- | --------------------------------------------------------------------------------- |
| `boolean`                       | تسمح القيمة `true` بالتنقل، وتمنعه القيمة `false` (انظر الملاحظة الخاصة بالـ guard `CanMatch`) |
| `UrlTree` أو `RedirectCommand`  | يعمل redirect إلى route آخر بدلًا من المنع                                           |
| `Promise<T>` أو `Observable<T>` | يستخدم الـ router أول قيمة تُصدَر ثم يلغي الـ subscription                          |

NOTE: يجب أن يُصدر الـ route guard قيمة. فالكائن `Observable` الذي يكتمل دون إصدار أي قيمة، مثل `EMPTY` أو أي `Observable<never>`، يترك الـ router بلا نتيجة، فيفشل التنقل بخطأ `EmptyError` من RxJS. وغالبًا ما يحدث هذا بسبب طلب (request) يلغيه الـ interceptor. إذا كان من الممكن أن يكتمل مصدرك فارغًا، فأعطه قيمة باستخدام `defaultIfEmpty(false)`.

NOTE: الـ guard `CanMatch` مختلف. فعندما يُرجع `false`، يجرّب Angular الـ routes المطابقة الأخرى بدلًا من منع التنقل.

## أنواع الـ route guards {#types-of-route-guards}

يوفر Angular أربعة أنواع من الـ route guards، لكل منها غرض مختلف:

<docs-pill-row>
  <docs-pill href="#canactivate" title="CanActivate"/>
  <docs-pill href="#canactivatechild" title="CanActivateChild"/>
  <docs-pill href="#candeactivate" title="CanDeactivate"/>
  <docs-pill href="#canmatch" title="CanMatch"/>
</docs-pill-row>

تستطيع جميع الـ guards الوصول إلى [الـ services المتوفّرة على مستوى الـ route](guide/di/defining-dependency-providers#route-providers)، وكذلك إلى المعلومات الخاصة بالـ route عبر الوسيط `route`.

### CanActivate

يحدد الـ guard `CanActivate` ما إذا كان المستخدم يستطيع الوصول إلى route. ويشيع استخدامه في المصادقة والتخويل.

ويمكنه الوصول إلى الوسائط (argument) الافتراضية التالية:

- `route`: `ActivatedRouteSnapshot` - يحتوي على معلومات عن الـ route الجاري تفعيله
- `state`: `RouterStateSnapshot` - يحتوي على الحالة (state) التي ينتقل إليها الـ router، وليس الحالة الحالية (استخدم `Router.routerState` لذلك)

ويمكنه أن يُرجع [أنواع القيم القياسية للـ guards](#route-guard-return-types).

```ts
export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const authService = inject(AuthService);
  return authService.isAuthenticated();
};
```

TIP: إذا احتجت إلى عمل redirect للمستخدم، فأعد [`URLTree`](api/router/UrlTree) أو [`RedirectCommand`](api/router/RedirectCommand). **لا** تُعِد `false` ثم تنقل المستخدم برمجيًا باستخدام `navigate`.

لمزيد من المعلومات، اطّلع على [توثيق API الخاص بـ CanActivateFn](api/router/CanActivateFn).

### CanActivateChild

يحدد الـ guard `CanActivateChild` ما إذا كان المستخدم يستطيع الوصول إلى الـ routes الأبناء (child) لـ route أب (parent) معين. ويفيد هذا عندما تريد حماية قسم كامل من الـ routes المتداخلة (nested). بعبارة أخرى، يعمل `canActivateChild` على _جميع_ الـ routes الأبناء. فإذا كان هناك component ابن تحته component ابن آخر، فسيعمل `canActivateChild` مرة واحدة لكل منهما.

ويمكنه الوصول إلى الوسائط (argument) الافتراضية التالية:

- `childRoute`: `ActivatedRouteSnapshot` - يحتوي على معلومات عن اللقطة «المستقبلية» (أي الحالة التي يحاول الـ router الانتقال إليها) للـ route الابن الجاري تفعيله
- `state`: `RouterStateSnapshot` - يحتوي على الحالة (state) التي ينتقل إليها الـ router، وليس الحالة الحالية (استخدم `Router.routerState` لذلك)

ويمكنه أن يُرجع [أنواع القيم القياسية للـ guards](#route-guard-return-types).

```ts
export const adminChildGuard: CanActivateChildFn = (
  childRoute: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const authService = inject(AuthService);
  return authService.hasRole('admin');
};
```

لمزيد من المعلومات، اطّلع على [توثيق API الخاص بـ CanActivateChildFn](api/router/CanActivateChildFn).

### CanDeactivate

يحدد الـ guard `CanDeactivate` ما إذا كان المستخدم يستطيع مغادرة route. ومن السيناريوهات الشائعة منع الانتقال بعيدًا عن نماذج لم تُحفظ بعد.

ويمكنه الوصول إلى الوسائط (argument) الافتراضية التالية:

- `component`: `T` - نسخة الـ component الجاري إلغاء تفعيله
- `currentRoute`: `ActivatedRouteSnapshot` - يحتوي على معلومات عن الـ route الحالي
- `currentState`: `RouterStateSnapshot` - يحتوي على حالة (state) الـ router الحالية
- `nextState`: `RouterStateSnapshot` - يحتوي على حالة الـ router التالية التي يجري الانتقال إليها

ويمكنه أن يُرجع [أنواع القيم القياسية للـ guards](#route-guard-return-types).

```ts
export const unsavedChangesGuard: CanDeactivateFn<Form> = (
  component: Form,
  currentRoute: ActivatedRouteSnapshot,
  currentState: RouterStateSnapshot,
  nextState: RouterStateSnapshot,
) => {
  return component.hasUnsavedChanges()
    ? confirm('You have unsaved changes. Are you sure you want to leave?')
    : true;
};
```

لمزيد من المعلومات، اطّلع على [توثيق API الخاص بـ CanDeactivateFn](api/router/CanDeactivateFn).

### CanMatch

يحدد الـ guard `CanMatch` ما إذا كان يمكن مطابقة route أثناء مطابقة المسار النصي. وعلى خلاف الـ guards الأخرى، يؤدي الرفض إلى الانتقال لتجربة الـ routes المطابقة الأخرى بدلًا من منع التنقل كليًا. وقد يفيد ذلك في الـ feature flags، أو اختبار A/B، أو التحميل المشروط للـ routes.

ويمكنه الوصول إلى الوسائط (argument) الافتراضية التالية:

- `route`: `Route` - إعداد الـ route الجاري تقييمه
- `segments`: `UrlSegment[]` - مقاطع عنوان URL التي لم تستهلكها عمليات تقييم الـ routes الآباء (parent) السابقة
- `currentSnapshot: PartialMatchRouteSnapshot` - لقطة الـ route الحالية حتى هذه النقطة من عملية المطابقة

ويمكنه أن يُرجع [أنواع القيم القياسية للـ guards](#route-guard-return-types)، لكن عندما يُرجع `false` يجرّب Angular الـ routes المطابقة الأخرى بدلًا من منع التنقل تمامًا.

```ts
export const featureToggleGuard: CanMatchFn = (
  route: Route,
  segments: UrlSegment[],
  currentSnapshot: PartialMatchRouteSnapshot,
) => {
  const featureService = inject(FeatureService);
  return featureService.isFeatureEnabled('newDashboard');
};
```

ويمكنه أيضًا أن يتيح لك استخدام components مختلفة للمسار النصي نفسه.

```ts {header: "routes.ts"}
const routes: Routes = [
  {
    path: 'dashboard',
    component: AdminDashboard,
    canMatch: [adminGuard],
  },
  {
    path: 'dashboard',
    component: UserDashboard,
    canMatch: [userGuard],
  },
];
```

في هذا المثال، عندما يزور المستخدم `/dashboard`، يُستخدم أول route يطابق الـ guard الصحيح.

لمزيد من المعلومات، اطّلع على [توثيق API الخاص بـ CanMatchFn](api/router/CanMatchFn).

## تطبيق الـ guards على الـ routes {#applying-guards-to-routes}

بعد إنشاء الـ route guards، تحتاج إلى إعدادها في تعريفات الـ routes.

تُحدَّد الـ guards على شكل مصفوفات (array) في إعداد الـ route لتتيح لك تطبيق أكثر من guard على الـ route الواحد. يبدأ الـ router تشغيل الـ guards بالترتيب الذي تظهر به في المصفوفة، لكنه لا ينتظر انتهاء guard قبل بدء التالي. ولذلك تعمل الـ guards التي تُرجع `Promise` أو `Observable` في الوقت نفسه (concurrent).

ويحدد ترتيب المصفوفة أي النتائج لها الأولوية. فلا يستمر التنقل إلا إذا أرجع كل guard `true`. وإلا استخدم الـ router نتيجة أول guard في المصفوفة لم يُرجِع `true`، حتى لو انتهى guard لاحق قبله.

NOTE: لأن الـ guards غير المتزامنة (asynchronous) تعمل في الوقت نفسه، يجب ألا يعتمد guard على عمل أنجزه guard سابق في المصفوفة نفسها، مثل تحميل المستخدم الحالي. ضع ذلك العمل في service يستخدمه كلا الـ guards، أو ادمج عمليات التحقق في guard واحد.

```ts
import {Routes} from '@angular/router';
import {authGuard} from './guards/auth.guard';
import {adminGuard} from './guards/admin.guard';
import {canDeactivateGuard} from './guards/can-deactivate.guard';
import {featureToggleGuard} from './guards/feature-toggle.guard';

const routes: Routes = [
  // Basic CanActivate - requires authentication
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
  },

  // Multiple CanActivate guards - requires authentication AND admin role
  {
    path: 'admin',
    component: Admin,
    canActivate: [authGuard, adminGuard],
  },

  // CanActivate + CanDeactivate - protected route with unsaved changes check
  {
    path: 'profile',
    component: Profile,
    canActivate: [authGuard],
    canDeactivate: [canDeactivateGuard],
  },

  // CanActivateChild - protects all child routes
  {
    path: 'users', // /user - NOT protected
    canActivateChild: [authGuard],
    children: [
      // /users/list - PROTECTED
      {path: 'list', component: UserList},
      // /users/detail/:id - PROTECTED
      {path: 'detail/:id', component: UserDetail},
    ],
  },

  // CanMatch - conditionally matches route based on feature flag
  {
    path: 'beta-feature',
    component: BetaFeature,
    canMatch: [featureToggleGuard],
  },

  // Fallback route if beta feature is disabled
  {
    path: 'beta-feature',
    component: ComingSoon,
  },
];
```
