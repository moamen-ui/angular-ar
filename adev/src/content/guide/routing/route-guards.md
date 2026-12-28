# التحكم في الوصول إلى المسارات باستخدام الحرّاس

CRITICAL: لا تعتمد أبدًا على الحرّاس من جهة العميل بوصفها المصدر الوحيد للتحكم في الوصول. يستطيع المستخدم الذي يشغّل المتصفح تعديل كل شيفرة JavaScript تعمل فيه. افرض دائمًا تخويل المستخدم من جهة الخادم، إضافةً إلى أي حرّاس من جهة العميل.

حرّاس المسارات (route guards) دوال تتحكم في ما إذا كان المستخدم يستطيع الانتقال إلى مسار (route) معين أو مغادرته. فهي تشبه نقاط التفتيش التي تدير إمكانية وصول المستخدم إلى مسارات محددة. ومن الأمثلة الشائعة على استخدام حرّاس المسارات المصادقة والتحكم في الوصول.

## إنشاء حارس مسار {#creating-a-route-guard}

يمكنك توليد حارس مسار باستخدام Angular CLI:

```bash
ng generate guard CUSTOM_NAME
```

سيطلب منك هذا الأمر اختيار [نوع حارس المسار](#types-of-route-guards) الذي تريد استخدامه، ثم ينشئ ملف `CUSTOM_NAME-guard.ts` المقابل.

TIP: يمكنك أيضًا إنشاء حارس مسار يدويًا بإنشاء ملف TypeScript منفصل في مشروع Angular. يضيف المطورون عادةً اللاحقة `-guard.ts` إلى اسم الملف لتمييزه عن غيره من الملفات.

## أنواع القيم التي تُرجعها حرّاس المسارات {#route-guard-return-types}

تشترك جميع حرّاس المسارات في أنواع القيم الممكن إعادتها نفسها. ويمنحك ذلك مرونة في كيفية التحكم في التنقل:

| أنواع القيم المعادة             | الوصف                                                                             |
| ------------------------------- | --------------------------------------------------------------------------------- |
| `boolean`                       | تسمح القيمة `true` بالتنقل، وتمنعه القيمة `false` (انظر الملاحظة الخاصة بحارس `CanMatch`) |
| `UrlTree` أو `RedirectCommand`  | يعيد التوجيه إلى مسار آخر بدلًا من المنع                                           |
| `Promise<T>` أو `Observable<T>` | يستخدم الموجِّه (Router) أول قيمة تُصدَر ثم يلغي الاشتراك                          |

NOTE: يجب أن يُصدر حارس المسار قيمة. فالكائن `Observable` الذي يكتمل دون إصدار أي قيمة، مثل `EMPTY` أو أي `Observable<never>`، يترك الموجِّه بلا نتيجة، فيفشل التنقل بخطأ `EmptyError` من RxJS. وغالبًا ما يحدث هذا بسبب طلب يلغيه معترِض (interceptor). إذا كان من الممكن أن يكتمل مصدرك فارغًا، فأعطه قيمة باستخدام `defaultIfEmpty(false)`.

NOTE: الحارس `CanMatch` مختلف. فعندما يُرجع `false`، يجرّب Angular المسارات المطابقة الأخرى بدلًا من منع التنقل.

## أنواع حرّاس المسارات {#types-of-route-guards}

يوفر Angular أربعة أنواع من حرّاس المسارات، لكل منها غرض مختلف:

<docs-pill-row>
  <docs-pill href="#canactivate" title="CanActivate"/>
  <docs-pill href="#canactivatechild" title="CanActivateChild"/>
  <docs-pill href="#candeactivate" title="CanDeactivate"/>
  <docs-pill href="#canmatch" title="CanMatch"/>
</docs-pill-row>

تستطيع جميع الحرّاس الوصول إلى [الخدمات المقدَّمة على مستوى المسار](guide/di/defining-dependency-providers#route-providers)، وكذلك إلى المعلومات الخاصة بالمسار عبر الوسيط `route`.

### CanActivate

يحدد الحارس `CanActivate` ما إذا كان المستخدم يستطيع الوصول إلى مسار. ويشيع استخدامه في المصادقة والتخويل.

ويمكنه الوصول إلى الوسائط الافتراضية التالية:

- `route`: `ActivatedRouteSnapshot` - يحتوي على معلومات عن المسار الجاري تفعيله
- `state`: `RouterStateSnapshot` - يحتوي على الحالة التي ينتقل إليها الموجِّه، وليس الحالة الحالية (استخدم `Router.routerState` لذلك)

ويمكنه أن يُرجع [أنواع القيم القياسية للحرّاس](#route-guard-return-types).

```ts
export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const authService = inject(AuthService);
  return authService.isAuthenticated();
};
```

TIP: إذا احتجت إلى إعادة توجيه المستخدم، فأعد [`URLTree`](api/router/UrlTree) أو [`RedirectCommand`](api/router/RedirectCommand). **لا** تُعِد `false` ثم تنقل المستخدم برمجيًا باستخدام `navigate`.

لمزيد من المعلومات، اطّلع على [توثيق API الخاص بـ CanActivateFn](api/router/CanActivateFn).

### CanActivateChild

يحدد الحارس `CanActivateChild` ما إذا كان المستخدم يستطيع الوصول إلى المسارات الفرعية لمسار أب معين. ويفيد هذا عندما تريد حماية قسم كامل من المسارات المتداخلة. بعبارة أخرى، يعمل `canActivateChild` على _جميع_ المسارات الفرعية. فإذا كان هناك مكوّن (component) فرعي تحته مكوّن فرعي آخر، فسيعمل `canActivateChild` مرة واحدة لكل منهما.

ويمكنه الوصول إلى الوسائط الافتراضية التالية:

- `childRoute`: `ActivatedRouteSnapshot` - يحتوي على معلومات عن اللقطة «المستقبلية» (أي الحالة التي يحاول الموجِّه الانتقال إليها) للمسار الفرعي الجاري تفعيله
- `state`: `RouterStateSnapshot` - يحتوي على الحالة التي ينتقل إليها الموجِّه، وليس الحالة الحالية (استخدم `Router.routerState` لذلك)

ويمكنه أن يُرجع [أنواع القيم القياسية للحرّاس](#route-guard-return-types).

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

يحدد الحارس `CanDeactivate` ما إذا كان المستخدم يستطيع مغادرة مسار. ومن السيناريوهات الشائعة منع الانتقال بعيدًا عن نماذج (forms) لم تُحفظ بعد.

ويمكنه الوصول إلى الوسائط الافتراضية التالية:

- `component`: `T` - نسخة (instance) المكوّن الجاري إلغاء تفعيله
- `currentRoute`: `ActivatedRouteSnapshot` - يحتوي على معلومات عن المسار الحالي
- `currentState`: `RouterStateSnapshot` - يحتوي على حالة الموجِّه الحالية
- `nextState`: `RouterStateSnapshot` - يحتوي على حالة الموجِّه التالية التي يجري الانتقال إليها

ويمكنه أن يُرجع [أنواع القيم القياسية للحرّاس](#route-guard-return-types).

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

يحدد الحارس `CanMatch` ما إذا كان يمكن مطابقة مسار أثناء مطابقة المسار النصي. وعلى خلاف الحرّاس الأخرى، يؤدي الرفض إلى الانتقال لتجربة المسارات المطابقة الأخرى بدلًا من منع التنقل كليًا. وقد يفيد ذلك في مفاتيح تفعيل الميزات (feature flags)، أو اختبار A/B، أو التحميل المشروط للمسارات.

ويمكنه الوصول إلى الوسائط الافتراضية التالية:

- `route`: `Route` - إعداد المسار الجاري تقييمها
- `segments`: `UrlSegment[]` - مقاطع عنوان URL التي لم تستهلكها عمليات تقييم المسارات الأب السابقة
- `currentSnapshot: PartialMatchRouteSnapshot` - لقطة المسار الحالية حتى هذه النقطة من عملية المطابقة

ويمكنه أن يُرجع [أنواع القيم القياسية للحرّاس](#route-guard-return-types)، لكن عندما يُرجع `false` يجرّب Angular المسارات المطابقة الأخرى بدلًا من منع التنقل تمامًا.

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

ويمكنه أيضًا أن يتيح لك استخدام مكوّنات مختلفة للمسار النصي نفسه.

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

في هذا المثال، عندما يزور المستخدم `/dashboard`، يُستخدم أول مسار يطابق الحارس الصحيح.

لمزيد من المعلومات، اطّلع على [توثيق API الخاص بـ CanMatchFn](api/router/CanMatchFn).

## تطبيق الحرّاس على المسارات {#applying-guards-to-routes}

بعد إنشاء حرّاس المسارات، تحتاج إلى إعدادها في تعريفات المسارات.

تُحدَّد الحرّاس على شكل مصفوفات في إعداد المسار لتتيح لك تطبيق أكثر من حارس على المسار الواحد. يبدأ الموجِّه تشغيل الحرّاس بالترتيب الذي تظهر به في المصفوفة، لكنه لا ينتظر انتهاء حارس قبل بدء التالي. ولذلك تعمل الحرّاس التي تُرجع `Promise` أو `Observable` بالتزامن.

ويحدد ترتيب المصفوفة أي النتائج لها الأولوية. فلا يستمر التنقل إلا إذا أرجع كل حارس `true`. وإلا استخدم الموجِّه نتيجة أول حارس في المصفوفة لم يُرجِع `true`، حتى لو انتهى حارس لاحق قبله.

NOTE: لأن الحرّاس غير المتزامنة تعمل بالتزامن، يجب ألا يعتمد حارس على عمل أنجزه حارس سابق في المصفوفة نفسها، مثل تحميل المستخدم الحالي. ضع ذلك العمل في خدمة (service) يستخدمها كلا الحارسين، أو ادمج عمليات التحقق في حارس واحد.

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
