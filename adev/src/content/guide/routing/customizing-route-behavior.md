# تخصيص سلوك الـ routes

يوفّر الـ router في Angular نقاط توسعة قوية تتيح لك تخصيص سلوك الـ routes في تطبيقك. ومع أن سلوك الـ routing الافتراضي يعمل جيدًا في معظم التطبيقات، فإن متطلبات معينة تستدعي غالبًا تنفيذات مخصصة لتحسين الأداء، أو معالجة خاصة لعناوين URL، أو منطق routing معقد.

قد يصبح تخصيص الـ routes مفيدًا عندما يحتاج تطبيقك إلى:

- **الحفاظ على الحالة (state) الخاصة بالـ component** عبر عمليات التنقل لتجنب إعادة جلب البيانات
- **الـ lazy loading المدروس للـ modules** بناءً على سلوك المستخدم أو ظروف الشبكة
- **التكامل مع عناوين URL الخارجية** أو معالجة الـ routes في Angular إلى جانب الأنظمة القديمة
- **مطابقة الـ routes ديناميكيًا** بناءً على شروط وقت التشغيل (runtime) تتجاوز أنماط المسار
  البسيطة

NOTE: قبل تنفيذ استراتيجيات مخصصة، تأكد من أن سلوك الـ router الافتراضي لا يلبي احتياجاتك. الـ routing الافتراضي في Angular محسَّن لحالات الاستخدام الشائعة ويقدّم أفضل توازن بين الأداء والبساطة. يمكن أن يؤدي تخصيص استراتيجيات الـ routes إلى زيادة تعقيد الشيفرة، وأن تكون له تبعات على استهلاك الذاكرة إن لم يُدَر بعناية.

## خيارات إعداد الـ router {#router-configuration-options}

تتيح `withRouterConfig` أو `RouterModule.forRoot` تقديم خيارات `RouterConfigOptions` إضافية لضبط سلوك الـ router.

### معالجة عمليات التنقل الملغاة {#handle-canceled-navigations}

يتحكم `canceledNavigationResolution` في الطريقة التي يستعيد بها الـ router سجل المتصفح عند إلغاء عملية تنقل. القيمة الافتراضية هي `'replace'`، وهي تعيد عنوان URL السابق للتنقل باستخدام `location.replaceState`. ويعني ذلك عمليًا أنه في كل مرة يكون فيها شريط العنوان قد حُدّث بالفعل لأجل التنقل، كما يحدث مع زرَّي الرجوع والتقدم في المتصفح، تُستبدل مدخلة السجل بقيمة "التراجع" إذا فشل التنقل أو رفضه guard.
أما التبديل إلى `'computed'` فيبقي فهرس السجل الجاري متزامنًا مع تنقل Angular، بحيث يؤدي إلغاء تنقل بزر الرجوع إلى تنقل إلى الأمام (والعكس صحيح) للعودة إلى الصفحة الأصلية.

يكون هذا الإعداد مفيدًا للغاية عندما يستخدم تطبيقك `urlUpdateStrategy: 'eager'` أو عندما تلغي الـ guards كثيرًا عمليات تنقل popstate التي يبدؤها المتصفح.

```ts
provideRouter(routes, withRouterConfig({canceledNavigationResolution: 'computed'}));
```

### الاستجابة لعمليات التنقل إلى العنوان نفسه {#react-to-same-url-navigations}

يضبط `onSameUrlNavigation` ما ينبغي أن يحدث عندما يطلب المستخدم التنقل إلى عنوان URL الحالي. تتخطى القيمة الافتراضية `'ignore'` أي عمل، بينما توجّه `'reload'` الـ router إلى معالجة عنوان URL ضمن مراحل التنقل لديه بدلًا من تخطيه. وتخضع إعادة تشغيل الـ guards والـ resolvers لـ [`runGuardsAndResolvers`](api/router/RunGuardsAndResolvers)، بينما تحدد [استراتيجية إعادة استخدام الـ routes](#route-reuse-strategy) إعادة استخدام الـ components.

يفيد ذلك عندما تريد أن تؤدي النقرات المتكررة على مرشّح قائمة، أو عنصر في التنقل الجانبي، أو زر التحديث إلى استرجاع البيانات من جديد رغم أن عنوان URL لا يتغير.

```ts
provideRouter(routes, withRouterConfig({onSameUrlNavigation: 'reload'}));
```

يمكنك أيضًا التحكم في هذا السلوك لكل عملية تنقل على حدة بدلًا من ضبطه على المستوى العام. ويتيح لك ذلك الإبقاء على القيمة الافتراضية `'ignore'` مع تفعيل سلوك إعادة التحميل انتقائيًا لحالات استخدام محددة:

```ts
router.navigate(['/some-path'], {onSameUrlNavigation: 'reload'});
```

TIP: إذا كنت تستخدم [الـ route resources](/guide/routing/data-fetching-with-resources#reloading-resources-without-renavigation)، يمكنك تحديث البيانات عند الطلب باستدعاء `.reload()` على الـ resource أو بتحديث الـ signals المقروءة في `params`، دون الحاجة إلى ضبط `onSameUrlNavigation` أو تشغيل عملية تنقل في الـ router.

### التحكم في توريث المعاملات {#control-parameter-inheritance}

يحدد `paramsInheritanceStrategy` كيف تتدفق الـ route parameters والبيانات من الـ routes الأب (parent).

افتراضيًا (`'always'`)، ترث الـ routes الأبناء (child) تلقائيًا المعاملات (parameter) وبيانات الـ route والقيم المحلولة من الـ routes الأب. ويضمن ذلك توفر الـ matrix parameters وبيانات الـ route والقيم المحلولة في المستويات الأدنى من شجرة الـ routes، وهو أمر مريح عندما تشارك معرّفات سياقية عبر أقسام الميزات، مثل:

```text {hideCopy}
/org/:orgId/projects/:projectId/customers/:customerId
```

```ts
export const routes: Routes = [
  {
    path: 'org/:orgId',
    component: Organization,
    children: [
      {
        path: 'projects/:projectId',
        component: Project,
        children: [
          {
            path: 'customers/:customerId',
            component: Customer,
          },
        ],
      },
    ],
  },
];
```

```ts
@Component({/* ... */})
export class Customer {
  private route = inject(ActivatedRoute);

  // All parent parameters are available directly
  orgId = this.route.snapshot.params['orgId'];
  projectId = this.route.snapshot.params['projectId'];
  customerId = this.route.snapshot.params['customerId'];
}
```

لاستعادة السلوك القديم، اضبط `paramsInheritanceStrategy` على `'emptyOnly'`. مع `'emptyOnly'` لا ترث الـ routes الأبناء المعاملات إلا عندما يكون مسارها فارغًا أو عندما لا يصرّح الـ route الأب بـ component:

```ts
provideRouter(routes, withRouterConfig({paramsInheritanceStrategy: 'emptyOnly'}));
```

في هذه الحالة، على الـ component `Customer` أن يقرأ معاملات الأب من الـ routes الأسلاف:

```ts
@Component({/* ... */})
export class Customer {
  private route = inject(ActivatedRoute);

  orgId = this.route.parent?.parent?.snapshot.params['orgId'];
  projectId = this.route.parent?.snapshot.params['projectId'];
  customerId = this.route.snapshot.params['customerId'];
}
```

### تحديد وقت تحديث عنوان URL {#decide-when-the-url-updates}

يحدد `urlUpdateStrategy` متى يكتب Angular في شريط عنوان المتصفح. تنتظر القيمة الافتراضية `'deferred'` نجاح التنقل قبل تغيير عنوان URL. استخدم `'eager'` للتحديث فور بدء التنقل. يسهّل التحديث الفوري إظهار عنوان URL المطلوب إذا فشل التنقل بسبب الـ guards أو الأخطاء، لكنه قد يعرض لفترة وجيزة عنوانًا قيد المعالجة إذا كانت لديك guards تستغرق وقتًا طويلًا.

فكّر في هذا الخيار عندما يحتاج نظام التحليلات لديك إلى رؤية الـ route المطلوب حتى لو منعته الـ guards.

```ts
provideRouter(routes, withRouterConfig({urlUpdateStrategy: 'eager'}));
```

### اختيار المعالجة الافتراضية للـ query parameters {#choose-default-query-parameter-handling}

يضبط `defaultQueryParamsHandling` السلوك الاحتياطي لـ `Router.createUrlTree` عندما لا يحدد الاستدعاء `queryParamsHandling`. القيمة `'replace'` هي الافتراضية، وهي تستبدل سلسلة الاستعلام الحالية. وتدمج `'merge'` القيم المقدَّمة مع القيم الحالية، بينما تحتفظ `'preserve'` بالـ query parameters الحالية وتتجاهل أي `queryParams` تمررها إلى الاستدعاء.

```ts
provideRouter(routes, withRouterConfig({defaultQueryParamsHandling: 'merge'}));
```

وهذا مفيد بوجه خاص في صفحات البحث والتصفية للاحتفاظ تلقائيًا بالمرشّحات الحالية عند تقديم معاملات (parameter) إضافية.

### ضبط معالجة الشرطة المائلة الختامية {#configure-trailing-slash-handling}

افتراضيًا، تزيل الـ service `Location` الشرطات المائلة الختامية من عناوين URL عند القراءة.

يمكنك ضبط الـ service `Location` لفرض شرطة مائلة ختامية على جميع عناوين URL المكتوبة في المتصفح بتوفير `TrailingSlashPathLocationStrategy` في تطبيقك.

```ts
import {LocationStrategy, TrailingSlashPathLocationStrategy} from '@angular/common';
import {bootstrapApplication} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [{provide: LocationStrategy, useClass: TrailingSlashPathLocationStrategy}],
});
```

يمكنك أيضًا إجبار الـ service `Location` على ألا يضع شرطة مائلة ختامية أبدًا في أي عنوان URL يُكتب في المتصفح بتوفير `NoTrailingSlashPathLocationStrategy` في تطبيقك.

```ts
import {LocationStrategy, NoTrailingSlashPathLocationStrategy} from '@angular/common';
import {bootstrapApplication} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [{provide: LocationStrategy, useClass: NoTrailingSlashPathLocationStrategy}],
});
```

لا تؤثر هاتان الاستراتيجيتان إلا في عنوان URL المكتوب في المتصفح.
وستستمر `Location.path()` و`Location.normalize()` في إزالة الشرطات المائلة الختامية عند قراءة عنوان URL.

يتيح الـ router في Angular أربعة مجالات رئيسية للتخصيص:

  <docs-pill-row>
    <docs-pill href="#route-reuse-strategy" title="استراتيجية إعادة استخدام الـ routes"/>
    <docs-pill href="#preloading-strategy" title="استراتيجية الـ preloading"/>
    <docs-pill href="#url-handling-strategy" title="استراتيجية معالجة عناوين URL"/>
    <docs-pill href="#custom-route-matchers" title="مطابِقات الـ routes المخصصة"/>
  </docs-pill-row>

## استراتيجية إعادة استخدام الـ routes {#route-reuse-strategy}

تتحكم استراتيجية إعادة استخدام الـ routes في ما إذا كان Angular يدمّر الـ components ويعيد إنشاءها أثناء التنقل أو يحتفظ بها لإعادة استخدامها. افتراضيًا، يدمّر Angular نسخ الـ components عند الانتقال بعيدًا عن route، وينشئ نسخًا جديدة عند العودة إليه.

### متى تنفّذ إعادة استخدام الـ routes {#when-to-implement-route-reuse}

تفيد استراتيجيات إعادة استخدام الـ routes المخصصة التطبيقات التي تحتاج إلى:

- **الحفاظ على حالة (state) النماذج** - الإبقاء على النماذج المملوءة جزئيًا عندما ينتقل المستخدمون بعيدًا ثم يعودون
- **الاحتفاظ بالبيانات المكلفة** - تجنب إعادة جلب مجموعات البيانات الكبيرة أو إعادة الحسابات المعقدة
- **الحفاظ على موضع التمرير** - إبقاء مواضع التمرير في القوائم الطويلة أو تنفيذات التمرير اللانهائي
- **الواجهات الشبيهة بعلامات التبويب** - الحفاظ على حالة الـ component عند التبديل بين علامات التبويب

### إنشاء استراتيجية مخصصة لإعادة استخدام الـ routes {#creating-a-custom-route-reuse-strategy}

يتيح لك الصنف `RouteReuseStrategy` في Angular تخصيص سلوك التنقل من خلال مفهوم "مقابض الـ routes المفصولة".

"مقابض الـ routes المفصولة" هي طريقة Angular في تخزين نسخ الـ components وتسلسل الـ views الهرمي الخاص بها كاملًا. عند فصل route، يحتفظ Angular في الذاكرة بنسخة الـ component والـ components الأبناء (child) الخاصة به وكل الحالة (state) المرتبطة بها. ويمكن لاحقًا إعادة إرفاق هذه الحالة المحفوظة عند العودة إلى الـ route.

يوفّر الصنف `RouteReuseStrategy` الدوال التالية التي تتحكم في دورة الحياة (lifecycle) الخاصة بالـ components في الـ routes:

| الدالة                                                                         | الوصف                                                                                                       |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| [`shouldDetach`](api/router/RouteReuseStrategy#shouldDetach)                   | تحدد ما إذا كان ينبغي تخزين الـ route لإعادة استخدامه لاحقًا عند الانتقال بعيدًا عنه                           |
| [`store`](api/router/RouteReuseStrategy#store)                                 | تخزّن مقبض الـ route المفصول عندما تُرجع `shouldDetach` القيمة true                                            |
| [`shouldAttach`](api/router/RouteReuseStrategy#shouldAttach)                   | تحدد ما إذا كان ينبغي إعادة إرفاق route مخزَّن عند الانتقال إليه                                             |
| [`retrieve`](api/router/RouteReuseStrategy#retrieve)                           | تُرجع مقبض الـ route المخزَّن سابقًا لإعادة إرفاقه                                                             |
| [`shouldReuseRoute`](api/router/RouteReuseStrategy#shouldReuseRoute)           | تحدد ما إذا كان على الـ router إعادة استخدام نسخة الـ route الحالية بدلًا من تدميرها أثناء التنقل                |
| [`shouldDestroyInjector`](api/router/RouteReuseStrategy#shouldDestroyInjector) | تحدد ما إذا كان على الـ router تدمير الـ injector الخاص بـ route مفصول عندما لا يعود مخزَّنًا               |

يوضح المثال التالي استراتيجية مخصصة لإعادة استخدام الـ routes تحافظ انتقائيًا على حالة الـ component بناءً على الـ metadata الخاص بالـ route:

```ts
import {
  RouteReuseStrategy,
  Route,
  ActivatedRouteSnapshot,
  DetachedRouteHandle,
} from '@angular/router';
import {Injectable} from '@angular/core';

@Injectable()
export class CustomRouteReuseStrategy implements RouteReuseStrategy {
  private handlers = new Map<Route | null, DetachedRouteHandle>();

  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    // Determines if a route should be stored for later reuse
    return route.data['reuse'] === true;
  }

  store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle | null): void {
    // Stores the detached route handle when shouldDetach returns true
    if (handle && route.data['reuse'] === true) {
      const key = this.getRouteKey(route);
      this.handlers.set(key, handle);
    }
  }

  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    // Checks if a stored route should be reattached
    const key = this.getRouteKey(route);
    return route.data['reuse'] === true && this.handlers.has(key);
  }

  retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    // Returns the stored route handle for reattachment
    const key = this.getRouteKey(route);
    return route.data['reuse'] === true ? (this.handlers.get(key) ?? null) : null;
  }

  shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    // Determines if the router should reuse the current route instance
    return future.routeConfig === curr.routeConfig;
  }

  private getRouteKey(route: ActivatedRouteSnapshot): Route | null {
    return route.routeConfig;
  }
}
```

IMPORTANT: لا تعمل [الـ resources](guide/routing/data-fetching-with-resources#resource-inheritance) الموروثة في الـ routes مع `RouteReuseStrategy` مخصصة تفصل route دون أن تفصل أيضًا الأسلاف التي يعتمد على الـ resources الخاصة بها.

IMPORTANT: يحتفظ الـ route المفصول بالـ component injector الأصلي الخاص به. إذا فصلت استراتيجيةٌ أحد الـ routes دون أن تفصل أيضًا سلفًا يعتمد الـ route على `providers` الخاصة بالـ component التابع له، فسيستمر الـ component المعاد إرفاقه في استخدام الـ services الخاصة بالسلف المدمَّر بدلًا من الـ services الخاصة بالسلف المعاد إنشاؤه. لتجنب ذلك، افصل السلف المشترك أو وفّر الـ services المشتركة على مستوى الـ route أو البيئة.

### التدمير اليدوي لمقابض الـ routes المفصولة {#manually-destroying-detached-route-handles}

عند تنفيذ `RouteReuseStrategy` مخصصة، قد تحتاج إلى تدمير `DetachedRouteHandle` يدويًا إذا قررت التخلص منه دون إعادة إرفاقه. على سبيل المثال، إذا كان لاستراتيجيتك حدّ لحجم الـ cache أو كانت تنهي صلاحية المقابض بعد مدة معينة، فعليك التأكد من تدمير الـ component وحالته (state) تدميرًا سليمًا لتجنب تسرب الذاكرة.

بما أن `DetachedRouteHandle` نوع (type) معتم، لا يمكنك استدعاء دالة تدمير عليه مباشرةً. بدلًا من ذلك، استخدم الدالة `destroyDetachedRouteHandle` التي يوفرها الـ router.

```ts
import {destroyDetachedRouteHandle} from '@angular/router';

// ... inside your strategy
if (this.handles.size > MAX_CACHE_SIZE) {
  const handle = this.handles.get(oldestKey);
  if (handle) {
    destroyDetachedRouteHandle(handle);
    this.handles.delete(oldestKey);
  }
}
```

NOTE: تجنب استخدام قيمة path الخاصة بالـ route مفتاحًا عندما تدخل الـ guards من نوع `canMatch` في العملية، لأن ذلك قد يؤدي إلى مدخلات مكررة.

### التنظيف التلقائي للـ route injectors غير المستخدمة {#automatic-cleanup-of-unused-route-injectors}

افتراضيًا، لا يدمّر Angular الـ injectors الخاصة بالـ routes المفصولة، حتى لو لم تعد `RouteReuseStrategy` تخزّنها. ويعود ذلك أساسًا إلى أن معظم التطبيقات لا تحتاج عادةً إلى هذا المستوى من إدارة الذاكرة.

لتفعيل التنظيف التلقائي للـ route injectors غير المستخدمة، يمكنك استخدام الميزة `withAutoCleanupInjectors` في إعداد الـ router. تتحقق هذه الميزة بعد عمليات التنقل من الـ routes التي تخزّنها الاستراتيجية حاليًا، وتدمّر الـ injectors الخاصة بأي routes مفصولة لا تخزّنها استراتيجية إعادة الاستخدام حاليًا.

```ts
import {provideRouter, withAutoCleanupInjectors} from '@angular/router';
import {ApplicationConfig} from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withAutoCleanupInjectors())],
};
```

إذا لم توفّر `RouteReuseStrategy` مخصصة، أو كانت استراتيجيتك المخصصة توسّع `BaseRouteReuseStrategy`، فستُدمَّر الـ injectors الآن عندما يكون الـ route غير نشط.

#### التنظيف مع `RouteReuseStrategy` مخصصة {#cleanup-with-a-custom-routereusestrategy}

إذا كان تطبيقك يستخدم `RouteReuseStrategy` مخصصة _و_ كانت الاستراتيجية لا توسّع `BaseRouteReuseStrategy`، فعليك تنفيذ `shouldDestroyInjector` لإخبار الـ router بالـ routes التي ينبغي تدمير الـ injectors الخاصة بها:

```ts
@Injectable()
export class CustomRouteReuseStrategy implements RouteReuseStrategy {
  // ... other methods

  shouldDestroyInjector(route: Route): boolean {
    return !route.data?.['retainInjector'];
  }
}
```

إذا كانت استراتيجيتك تخزّن `DetachedRouteHandle` في أي وقت، فستحتاج أيضًا إلى إبلاغ الـ router بها حتى لا يدمّر أي injectors يحتاج إليها ذلك المقبض المفصول:

```ts
@Injectable()
export class CustomRouteReuseStrategy implements RouteReuseStrategy {
  private readonly handles = new Map<Route, DetachedRouteHandle>();

  store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle | null) {
    if (handle) {
      this.handles.set(route.routeConfig!, handle);
    }
  }

  retrieveStoredRouteHandles(): DetachedRouteHandle[] {
    return Array.from(this.handles.values());
  }

  // ... other methods
}
```

### ضبط route لاستخدام استراتيجية مخصصة لإعادة استخدام الـ routes {#configuring-a-route-to-use-a-custom-route-reuse-strategy}

يمكن للـ routes أن تشترك في سلوك إعادة الاستخدام من خلال الـ metadata في إعداد الـ route. يُبقي هذا الأسلوب منطق إعادة الاستخدام منفصلًا عن شيفرة الـ component، مما يسهّل ضبط السلوك دون تعديل الـ components:

```ts
export const routes: Routes = [
  {
    path: 'products',
    component: ProductList,
    data: {reuse: true}, // Component state persists across navigations
  },
  {
    path: 'products/:id',
    component: ProductDetail,
    // No reuse flag - component recreates on each navigation
  },
  {
    path: 'search',
    component: Search,
    data: {reuse: true}, // Preserves search results and filter state
  },
];
```

يمكنك أيضًا ضبط استراتيجية مخصصة لإعادة استخدام الـ routes على مستوى التطبيق من خلال نظام الـ dependency injection في Angular. في هذه الحالة، ينشئ Angular نسخة واحدة من الاستراتيجية تدير كل قرارات إعادة استخدام الـ routes في التطبيق كله:

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    {provide: RouteReuseStrategy, useClass: CustomRouteReuseStrategy},
  ],
};
```

## استراتيجية الـ preloading {#preloading-strategy}

تحدد استراتيجيات الـ preloading متى يحمّل Angular الـ modules الخاصة بالـ routes التي تُحمَّل بأسلوب lazy في الخلفية. ومع أن الـ lazy loading يحسّن زمن التحميل الأولي بتأجيل تنزيل الـ modules، يظل المستخدمون يلاحظون تأخيرًا عند انتقالهم لأول مرة إلى route من نوع lazy. تزيل استراتيجيات الـ preloading هذا التأخير بتحميل الـ modules قبل أن يطلبها المستخدمون.

### استراتيجيات الـ preloading المدمجة {#built-in-preloading-strategies}

يوفّر Angular استراتيجيتين جاهزتين للـ preloading:

| الاستراتيجية                                        | الوصف                                                                                                            |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [`NoPreloading`](api/router/NoPreloading)           | الاستراتيجية الافتراضية التي تعطّل كل preloading. بعبارة أخرى، لا تُحمَّل الـ modules إلا عندما ينتقل المستخدمون إليها |
| [`PreloadAllModules`](api/router/PreloadAllModules) | تحمّل كل الـ modules التي تُحمَّل بأسلوب lazy فور انتهاء التنقل الأولي                                                     |

يمكن ضبط استراتيجية `PreloadAllModules` على النحو التالي:

```ts
import {ApplicationConfig} from '@angular/core';
import {provideRouter, withPreloading, PreloadAllModules} from '@angular/router';
import {routes} from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withPreloading(PreloadAllModules))],
};
```

تعمل استراتيجية `PreloadAllModules` جيدًا في التطبيقات الصغيرة والمتوسطة حيث لا يؤثر تنزيل كل الـ modules تأثيرًا كبيرًا في الأداء. أما التطبيقات الأكبر التي تضم الكثير من الـ feature modules فقد تستفيد من preloading أكثر انتقائية.

### إنشاء استراتيجية مخصصة للـ preloading {#creating-a-custom-preloading-strategy}

تنفّذ استراتيجيات الـ preloading المخصصة الواجهة `PreloadingStrategy`، وهي تتطلب دالة واحدة هي `preload`. تستقبل هذه الدالة إعداد الـ route ودالة (function) تشغّل تحميل الـ module الفعلي. وتُرجع الاستراتيجية Observable يُصدر قيمة عند اكتمال الـ preloading، أو Observable فارغًا لتخطي الـ preloading:

```ts
import {Injectable} from '@angular/core';
import {PreloadingStrategy, Route} from '@angular/router';
import {Observable, of, timer} from 'rxjs';
import {mergeMap} from 'rxjs/operators';

@Injectable()
export class SelectivePreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<any>): Observable<any> {
    // Only preload routes marked with data: { preload: true }
    if (route.data?.['preload']) {
      return load();
    }
    return of(null);
  }
}
```

تتحقق هذه الاستراتيجية الانتقائية من الـ metadata الخاص بالـ route لتحديد سلوك الـ preloading. ويمكن للـ routes أن تشترك في الـ preloading من خلال إعدادها:

```ts
import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.routes'),
    data: {preload: true}, // Preload immediately after initial navigation
  },
  {
    path: 'reports',
    loadChildren: () => import('./reports/reports.routes'),
    data: {preload: false}, // Only load when user navigates to reports
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes'),
    // No preload flag - won't be preloaded
  },
];
```

### اعتبارات الأداء في الـ preloading {#performance-considerations-for-preloading}

يؤثر الـ preloading في استخدام الشبكة واستهلاك الذاكرة معًا. فكل module يخضع للـ preloading يستهلك من عرض النطاق الترددي وتزيد من مقدار الذاكرة التي يشغلها التطبيق. وقد يفضّل مستخدمو الأجهزة المحمولة على اتصالات محدودة الاستهلاك أقل قدر من الـ preloading، بينما يستطيع مستخدمو أجهزة سطح المكتب على شبكات سريعة تحمّل استراتيجيات preloading مكثفة.

ولتوقيت الـ preloading أهميته أيضًا. فالـ preloading الفوري بعد التحميل الأولي قد ينافس موارد حرجة أخرى مثل الصور أو استدعاءات الـ API. ينبغي أن تراعي الاستراتيجيات سلوك التطبيق بعد التحميل وأن تنسّق مع مهام الخلفية الأخرى لتجنب تدهور الأداء.

كما تؤثر حدود موارد المتصفح في سلوك الـ preloading. فالمتصفحات تحدّ من اتصالات HTTP التي تعمل في الوقت نفسه (concurrent)، ولذلك قد يصطف الـ preloading المكثف خلف طلبات (request) أخرى. ويمكن للـ service workers أن تساعد بتوفير تحكم دقيق في الـ caching وطلبات الشبكة، بما يكمّل استراتيجية الـ preloading.

## استراتيجية معالجة عناوين URL {#url-handling-strategy}

تحدد استراتيجيات معالجة عناوين URL العناوين التي يعالجها الـ router في Angular وتلك التي يتجاهلها. افتراضيًا، يحاول Angular معالجة كل أحداث (event) التنقل داخل التطبيق، لكن تطبيقات العالم الحقيقي تحتاج غالبًا إلى التعايش مع أنظمة أخرى، أو معالجة روابط خارجية، أو التكامل مع تطبيقات قديمة تدير الـ routes الخاصة بها.

يمنحك الصنف `UrlHandlingStrategy` التحكم في هذا الحد الفاصل بين الـ routes التي يديرها Angular وعناوين URL الخارجية. ويصبح ذلك ضروريًا عند الـ migration التدريجي للتطبيقات إلى Angular، أو عندما تحتاج تطبيقات Angular إلى مشاركة فضاء عناوين URL مع أطر عمل (framework) أخرى.

### تنفيذ استراتيجية مخصصة لمعالجة عناوين URL {#implementing-a-custom-url-handling-strategy}

توسّع استراتيجيات معالجة عناوين URL المخصصة الصنف `UrlHandlingStrategy` وتنفّذ ثلاث دوال. تحدد الدالة `shouldProcessUrl` ما إذا كان على Angular معالجة عنوان URL معين، وتُرجع `extract` الجزء الذي ينبغي لـ Angular معالجته من العنوان، وتجمع `merge` جزء العنوان مع بقية عنوان URL:

```ts
import {Injectable} from '@angular/core';
import {UrlHandlingStrategy, UrlTree} from '@angular/router';

@Injectable()
export class CustomUrlHandlingStrategy implements UrlHandlingStrategy {
  shouldProcessUrl(url: UrlTree): boolean {
    // Only handle URLs that start with /app or /admin
    return url.toString().startsWith('/app') || url.toString().startsWith('/admin');
  }

  extract(url: UrlTree): UrlTree {
    // Return the URL unchanged if we should process it
    return url;
  }

  merge(newUrlPart: UrlTree, rawUrl: UrlTree): UrlTree {
    // Combine the URL fragment with the rest of the URL
    return newUrlPart;
  }
}
```

تنشئ هذه الاستراتيجية حدودًا واضحة في فضاء عناوين URL. يعالج Angular المسارين `/app` و`/admin` ويتجاهل كل ما عداهما. ويعمل هذا النمط جيدًا عند الـ migration للتطبيقات القديمة حيث يتحكم Angular في أقسام محددة بينما يحتفظ النظام القديم بالأقسام الأخرى.

### ضبط استراتيجية مخصصة لمعالجة عناوين URL {#configuring-a-custom-url-handling-strategy}

يمكنك تسجيل استراتيجية مخصصة من خلال نظام الـ dependency injection في Angular:

```ts
import {ApplicationConfig} from '@angular/core';
import {provideRouter, UrlHandlingStrategy} from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    {provide: UrlHandlingStrategy, useClass: CustomUrlHandlingStrategy},
  ],
};
```

## مطابِقات الـ routes المخصصة {#custom-route-matchers}

افتراضيًا، يمرّ الـ router في Angular على الـ routes بالترتيب الذي عُرِّفت به، محاولًا مطابقة مسار عنوان URL مع نمط المسار في كل منها. وهو يدعم المقاطع الثابتة (static)، والمقاطع ذات المعاملات (`:id`)، والـ wildcards (`**`). يفوز أول route يطابق، ويتوقف الـ router عن البحث.

عندما تتطلب التطبيقات منطق مطابقة أكثر تطورًا يعتمد على شروط وقت التشغيل (runtime)، أو أنماط URL معقدة، أو قواعد مخصصة أخرى، توفّر المطابِقات المخصصة هذه المرونة دون المساس ببساطة الـ routes العادية.

يقيّم الـ router المطابِقات المخصصة خلال مرحلة مطابقة الـ routes، قبل مطابقة المسار (path). وعندما يُرجع المطابِق مطابقة ناجحة، يمكنه أيضًا استخراج معاملات (parameter) من عنوان URL، وإتاحتها للـ component المفعَّل تمامًا مثل الـ route parameters العادية.

### إنشاء مطابِق مخصص {#creating-a-custom-matcher}

المطابِق المخصص دالة (function) تستقبل مقاطع URL وتُرجع إما نتيجة مطابقة تتضمن المقاطع المستهلكة والمعاملات (parameter)، وإما null للدلالة على عدم وجود مطابقة. تُنفَّذ دالة المطابِق قبل أن يقيّم Angular خاصية (property) path في الـ route:

```ts
import {Route, UrlSegment, UrlSegmentGroup, UrlMatchResult} from '@angular/router';

export function customMatcher(
  segments: UrlSegment[],
  group: UrlSegmentGroup,
  route: Route,
): UrlMatchResult | null {
  // Matching logic here
  if (matchSuccessful) {
    return {
      consumed: segments,
      posParams: {
        paramName: new UrlSegment('paramValue', {}),
      },
    };
  }
  return null;
}
```

### تنفيذ الـ routing المعتمد على الإصدار {#implementing-version-based-routing}

لنفترض موقعًا لتوثيق الـ API يحتاج إلى الـ routing بناءً على أرقام الإصدارات في عنوان URL. قد تختلف بنية الـ components أو مجموعة الميزات من إصدار إلى آخر:

```ts
import {Routes, UrlSegment, UrlMatchResult} from '@angular/router';

export function versionMatcher(segments: UrlSegment[]): UrlMatchResult | null {
  // Match patterns like /v1/docs, /v2.1/docs, /v3.0.1/docs
  if (segments.length >= 2 && segments[0].path.match(/^v\d+(\.\d+)*$/)) {
    return {
      consumed: segments.slice(0, 2), // Consume version and 'docs'
      posParams: {
        version: segments[0], // Make version available as a parameter
        section: segments[1], // Make section available too
      },
    };
  }
  return null;
}

// Route configuration
export const routes: Routes = [
  {
    matcher: versionMatcher,
    component: Documentation,
  },
  {
    path: 'latest/docs',
    redirectTo: 'v3/docs',
  },
];
```

إذا فعّلت [`withComponentInputBinding`](api/router/withComponentInputBinding)، يستقبل الـ component المعاملات (parameter) المستخرجة من خلال الـ inputs الخاصة بالـ route:

```angular-ts
import {Component, input, inject, resource} from '@angular/core';

@Component({
  selector: 'app-documentation',
  template: `
    @if (documentation.isLoading()) {
      <div>Loading documentation...</div>
    } @else if (documentation.error()) {
      <div>Error loading documentation</div>
    } @else if (documentation.value(); as docs) {
      <article>{{ docs.content }}</article>
    }
  `,
})
export class Documentation {
  // The router sets these inputs from the route parameters
  version = input.required<string>(); // Receives the version parameter
  section = input.required<string>(); // Receives the section parameter

  private docsService = inject(DocumentationService);

  // Resource automatically loads documentation when version or section changes
  documentation = resource({
    params: () => {
      if (!this.version() || !this.section()) return;

      return {
        version: this.version(),
        section: this.section(),
      };
    },
    loader: ({params}) => {
      return this.docsService.loadDocumentation(params.version, params.section);
    },
  });
}
```

### الـ routing المراعي للغة المحلية {#locale-aware-routing}

كثيرًا ما تضمّن التطبيقات الدولية معلومات اللغة المحلية في عناوين URL. يمكن لمطابِق مخصص أن يستخرج رموز اللغات المحلية ويوجّه إلى الـ components المناسبة مع إتاحة اللغة المحلية بوصفها معاملًا (parameter):

```ts
// Supported locales
const locales = ['en', 'es', 'fr', 'de', 'ja', 'zh'];

export function localeMatcher(segments: UrlSegment[]): UrlMatchResult | null {
  if (segments.length > 0) {
    const potentialLocale = segments[0].path;

    if (locales.includes(potentialLocale)) {
      // This is a locale prefix, consume it and continue matching
      return {
        consumed: [segments[0]],
        posParams: {
          locale: segments[0],
        },
      };
    } else {
      // No locale prefix, use default locale
      return {
        consumed: [], // Don't consume any segments
        posParams: {
          locale: new UrlSegment('en', {}),
        },
      };
    }
  }

  return null;
}
```

### مطابقة منطق الأعمال المعقد {#complex-business-logic-matching}

تتفوق المطابِقات المخصصة في تنفيذ قواعد أعمال يصعب التعبير عنها بأنماط المسارات. لنفترض موقع تجارة إلكترونية تتبع فيه عناوين المنتجات أنماطًا مختلفة بحسب نوع المنتج:

```ts
export function productMatcher(segments: UrlSegment[]): UrlMatchResult | null {
  if (segments.length === 0) return null;

  const firstSegment = segments[0].path;

  // Books: /isbn-1234567890
  if (firstSegment.startsWith('isbn-')) {
    return {
      consumed: [segments[0]],
      posParams: {
        productType: new UrlSegment('book', {}),
        identifier: new UrlSegment(firstSegment.substring(5), {}),
      },
    };
  }

  // Electronics: /sku/ABC123
  if (firstSegment === 'sku' && segments.length > 1) {
    return {
      consumed: segments.slice(0, 2),
      posParams: {
        productType: new UrlSegment('electronics', {}),
        identifier: segments[1],
      },
    };
  }

  // Clothing: /style/BRAND/ITEM
  if (firstSegment === 'style' && segments.length > 2) {
    return {
      consumed: segments.slice(0, 3),
      posParams: {
        productType: new UrlSegment('clothing', {}),
        brand: segments[1],
        identifier: segments[2],
      },
    };
  }

  return null;
}
```

### اعتبارات الأداء في المطابِقات المخصصة {#performance-considerations-for-custom-matchers}

تُنفَّذ المطابِقات المخصصة في كل محاولة تنقل إلى أن يُعثر على مطابقة. ونتيجةً لذلك، قد يؤثر منطق المطابقة المعقد في أداء التنقل، خاصةً في التطبيقات ذات الـ routes الكثيرة. اجعل المطابِقات مركّزة وفعّالة:

- أرجِع النتيجة مبكرًا عندما تكون المطابقة مستحيلة
- تجنب العمليات المكلفة مثل استدعاءات الـ API أو التعابير النمطية المعقدة
- فكّر في الـ caching للنتائج الخاصة بأنماط URL المتكررة

مع أن المطابِقات المخصصة تحل متطلبات الـ routing المعقدة بأناقة، فإن الإفراط في استخدامها قد يجعل إعداد الـ routes أصعب فهمًا وصيانة. احتفظ بالمطابِقات المخصصة للحالات التي تقصر فيها مطابقة المسارات العادية فعلًا.
