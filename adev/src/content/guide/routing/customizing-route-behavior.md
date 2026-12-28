# تخصيص سلوك المسارات

يوفّر الموجِّه (Router) في Angular نقاط توسعة قوية تتيح لك تخصيص سلوك المسارات في تطبيقك. ومع أن سلوك التوجيه الافتراضي يعمل جيدًا في معظم التطبيقات، فإن متطلبات معينة تستدعي غالبًا تنفيذات مخصصة لتحسين الأداء، أو معالجة خاصة لعناوين URL، أو منطق توجيه معقد.

قد يصبح تخصيص المسارات مفيدًا عندما يحتاج تطبيقك إلى:

- **الحفاظ على حالة المكوّن (component)** عبر عمليات التنقل لتجنب إعادة جلب البيانات
- **التحميل الكسول (lazy loading) المدروس للوحدات** بناءً على سلوك المستخدم أو ظروف الشبكة
- **التكامل مع عناوين URL الخارجية** أو معالجة مسارات Angular إلى جانب الأنظمة القديمة
- **مطابقة المسارات ديناميكيًا** بناءً على شروط وقت التشغيل تتجاوز أنماط المسار
  البسيطة

NOTE: قبل تنفيذ استراتيجيات مخصصة، تأكد من أن سلوك الموجِّه الافتراضي لا يلبي احتياجاتك. التوجيه الافتراضي في Angular محسَّن لحالات الاستخدام الشائعة ويقدّم أفضل توازن بين الأداء والبساطة. يمكن أن يؤدي تخصيص استراتيجيات المسارات إلى زيادة تعقيد الشيفرة، وأن تكون له تبعات على استهلاك الذاكرة إن لم يُدَر بعناية.

## خيارات إعداد الموجِّه {#router-configuration-options}

تتيح `withRouterConfig` أو `RouterModule.forRoot` تقديم خيارات `RouterConfigOptions` إضافية لضبط سلوك الموجِّه.

### معالجة عمليات التنقل الملغاة {#handle-canceled-navigations}

يتحكم `canceledNavigationResolution` في الطريقة التي يستعيد بها الموجِّه سجل المتصفح عند إلغاء عملية تنقل. القيمة الافتراضية هي `'replace'`، وهي تعيد عنوان URL السابق للتنقل باستخدام `location.replaceState`. ويعني ذلك عمليًا أنه في كل مرة يكون فيها شريط العنوان قد حُدّث بالفعل لأجل التنقل، كما يحدث مع زرَّي الرجوع والتقدم في المتصفح، تُستبدل مدخلة السجل بقيمة "التراجع" إذا فشل التنقل أو رفضه حارس (guard).
أما التبديل إلى `'computed'` فيبقي فهرس السجل الجاري متزامنًا مع تنقل Angular، بحيث يؤدي إلغاء تنقل بزر الرجوع إلى تنقل إلى الأمام (والعكس صحيح) للعودة إلى الصفحة الأصلية.

يكون هذا الإعداد مفيدًا للغاية عندما يستخدم تطبيقك `urlUpdateStrategy: 'eager'` أو عندما تلغي الحرّاس كثيرًا عمليات تنقل popstate التي يبدؤها المتصفح.

```ts
provideRouter(routes, withRouterConfig({canceledNavigationResolution: 'computed'}));
```

### الاستجابة لعمليات التنقل إلى العنوان نفسه {#react-to-same-url-navigations}

يضبط `onSameUrlNavigation` ما ينبغي أن يحدث عندما يطلب المستخدم التنقل إلى عنوان URL الحالي. تتخطى القيمة الافتراضية `'ignore'` أي عمل، بينما توجّه `'reload'` الموجِّه إلى معالجة عنوان URL ضمن مراحل التنقل لديه بدلًا من تخطيه. وتخضع إعادة تشغيل الحرّاس والمحلِّلات لـ [`runGuardsAndResolvers`](api/router/RunGuardsAndResolvers)، بينما تحدد [استراتيجية إعادة استخدام المسارات](#route-reuse-strategy) إعادة استخدام المكوّنات.

يفيد ذلك عندما تريد أن تؤدي النقرات المتكررة على مرشّح قائمة، أو عنصر في التنقل الجانبي، أو زر التحديث إلى استرجاع البيانات من جديد رغم أن عنوان URL لا يتغير.

```ts
provideRouter(routes, withRouterConfig({onSameUrlNavigation: 'reload'}));
```

يمكنك أيضًا التحكم في هذا السلوك لكل عملية تنقل على حدة بدلًا من ضبطه على المستوى العام. ويتيح لك ذلك الإبقاء على القيمة الافتراضية `'ignore'` مع تفعيل سلوك إعادة التحميل انتقائيًا لحالات استخدام محددة:

```ts
router.navigate(['/some-path'], {onSameUrlNavigation: 'reload'});
```

TIP: إذا كنت تستخدم [موارد المسارات](/guide/routing/data-fetching-with-resources#reloading-resources-without-renavigation)، يمكنك تحديث البيانات عند الطلب باستدعاء `.reload()` على المورد أو بتحديث الإشارات (signals) المقروءة في `params`، دون الحاجة إلى ضبط `onSameUrlNavigation` أو تشغيل عملية تنقل في الموجِّه.

### التحكم في توريث المعاملات {#control-parameter-inheritance}

يحدد `paramsInheritanceStrategy` كيف تتدفق معاملات المسار وبياناته من المسارات الآباء.

افتراضيًا (`'always'`)، ترث المسارات الفرعية تلقائيًا المعاملات وبيانات المسار والقيم المحلولة من المسارات الآباء. ويضمن ذلك توفر معاملات المصفوفة وبيانات المسار والقيم المحلولة في المستويات الأدنى من شجرة المسارات، وهو أمر مريح عندما تشارك معرّفات سياقية عبر أقسام الميزات، مثل:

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

لاستعادة السلوك القديم، اضبط `paramsInheritanceStrategy` على `'emptyOnly'`. مع `'emptyOnly'` لا ترث المسارات الفرعية المعاملات إلا عندما يكون مسارها فارغًا أو عندما لا يصرّح المسار الأب بمكوّن:

```ts
provideRouter(routes, withRouterConfig({paramsInheritanceStrategy: 'emptyOnly'}));
```

في هذه الحالة، على المكوّن `Customer` أن يقرأ معاملات الأب من المسارات الأسلاف:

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

يحدد `urlUpdateStrategy` متى يكتب Angular في شريط عنوان المتصفح. تنتظر القيمة الافتراضية `'deferred'` نجاح التنقل قبل تغيير عنوان URL. استخدم `'eager'` للتحديث فور بدء التنقل. يسهّل التحديث الفوري إظهار عنوان URL المطلوب إذا فشل التنقل بسبب الحرّاس أو الأخطاء، لكنه قد يعرض لفترة وجيزة عنوانًا قيد المعالجة إذا كانت لديك حرّاس تستغرق وقتًا طويلًا.

فكّر في هذا الخيار عندما يحتاج نظام التحليلات لديك إلى رؤية المسار المطلوب حتى لو منعته الحرّاس.

```ts
provideRouter(routes, withRouterConfig({urlUpdateStrategy: 'eager'}));
```

### اختيار المعالجة الافتراضية لمعاملات الاستعلام {#choose-default-query-parameter-handling}

يضبط `defaultQueryParamsHandling` السلوك الاحتياطي لـ `Router.createUrlTree` عندما لا يحدد الاستدعاء `queryParamsHandling`. القيمة `'replace'` هي الافتراضية، وهي تستبدل سلسلة الاستعلام الحالية. وتدمج `'merge'` القيم المقدَّمة مع القيم الحالية، بينما تحتفظ `'preserve'` بمعاملات الاستعلام الحالية وتتجاهل أي `queryParams` تمررها إلى الاستدعاء.

```ts
provideRouter(routes, withRouterConfig({defaultQueryParamsHandling: 'merge'}));
```

وهذا مفيد بوجه خاص في صفحات البحث والتصفية للاحتفاظ تلقائيًا بالمرشّحات الحالية عند تقديم معاملات إضافية.

### ضبط معالجة الشرطة المائلة الختامية {#configure-trailing-slash-handling}

افتراضيًا، تزيل الخدمة `Location` الشرطات المائلة الختامية من عناوين URL عند القراءة.

يمكنك ضبط الخدمة `Location` لفرض شرطة مائلة ختامية على جميع عناوين URL المكتوبة في المتصفح بتوفير `TrailingSlashPathLocationStrategy` في تطبيقك.

```ts
import {LocationStrategy, TrailingSlashPathLocationStrategy} from '@angular/common';
import {bootstrapApplication} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [{provide: LocationStrategy, useClass: TrailingSlashPathLocationStrategy}],
});
```

يمكنك أيضًا إجبار الخدمة `Location` على ألا تضع شرطة مائلة ختامية أبدًا في أي عنوان URL يُكتب في المتصفح بتوفير `NoTrailingSlashPathLocationStrategy` في تطبيقك.

```ts
import {LocationStrategy, NoTrailingSlashPathLocationStrategy} from '@angular/common';
import {bootstrapApplication} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [{provide: LocationStrategy, useClass: NoTrailingSlashPathLocationStrategy}],
});
```

لا تؤثر هاتان الاستراتيجيتان إلا في عنوان URL المكتوب في المتصفح.
وستستمر `Location.path()` و`Location.normalize()` في إزالة الشرطات المائلة الختامية عند قراءة عنوان URL.

يتيح الموجِّه في Angular أربعة مجالات رئيسية للتخصيص:

  <docs-pill-row>
    <docs-pill href="#route-reuse-strategy" title="استراتيجية إعادة استخدام المسارات"/>
    <docs-pill href="#preloading-strategy" title="استراتيجية التحميل المسبق"/>
    <docs-pill href="#url-handling-strategy" title="استراتيجية معالجة عناوين URL"/>
    <docs-pill href="#custom-route-matchers" title="مطابِقات المسارات المخصصة"/>
  </docs-pill-row>

## استراتيجية إعادة استخدام المسارات {#route-reuse-strategy}

تتحكم استراتيجية إعادة استخدام المسارات في ما إذا كان Angular يدمّر المكوّنات ويعيد إنشاءها أثناء التنقل أو يحتفظ بها لإعادة استخدامها. افتراضيًا، يدمّر Angular نسخ (instance) المكوّنات عند الانتقال بعيدًا عن مسار، وينشئ نسخًا جديدة عند العودة إليه.

### متى تنفّذ إعادة استخدام المسارات {#when-to-implement-route-reuse}

تفيد استراتيجيات إعادة استخدام المسارات المخصصة التطبيقات التي تحتاج إلى:

- **الحفاظ على حالة النماذج** - الإبقاء على النماذج المملوءة جزئيًا عندما ينتقل المستخدمون بعيدًا ثم يعودون
- **الاحتفاظ بالبيانات المكلفة** - تجنب إعادة جلب مجموعات البيانات الكبيرة أو إعادة الحسابات المعقدة
- **الحفاظ على موضع التمرير** - إبقاء مواضع التمرير في القوائم الطويلة أو تنفيذات التمرير اللانهائي
- **الواجهات الشبيهة بعلامات التبويب** - الحفاظ على حالة المكوّن عند التبديل بين علامات التبويب

### إنشاء استراتيجية مخصصة لإعادة استخدام المسارات {#creating-a-custom-route-reuse-strategy}

يتيح لك الصنف `RouteReuseStrategy` في Angular تخصيص سلوك التنقل من خلال مفهوم "مقابض المسارات المفصولة".

"مقابض المسارات المفصولة" هي طريقة Angular في تخزين نسخ المكوّنات وتسلسل عروضها (view) الهرمي كاملًا. عند فصل مسار، يحتفظ Angular في الذاكرة بنسخة المكوّن ومكوّناته الفرعية وكل الحالة المرتبطة بها. ويمكن لاحقًا إعادة إرفاق هذه الحالة المحفوظة عند العودة إلى المسار.

يوفّر الصنف `RouteReuseStrategy` الدوال التالية التي تتحكم في دورة حياة مكوّنات المسارات:

| الدالة                                                                         | الوصف                                                                                                       |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| [`shouldDetach`](api/router/RouteReuseStrategy#shouldDetach)                   | تحدد ما إذا كان ينبغي تخزين المسار لإعادة استخدامه لاحقًا عند الانتقال بعيدًا عنه                           |
| [`store`](api/router/RouteReuseStrategy#store)                                 | تخزّن مقبض المسار المفصول عندما تُرجع `shouldDetach` القيمة true                                            |
| [`shouldAttach`](api/router/RouteReuseStrategy#shouldAttach)                   | تحدد ما إذا كان ينبغي إعادة إرفاق مسار مخزَّن عند الانتقال إليه                                             |
| [`retrieve`](api/router/RouteReuseStrategy#retrieve)                           | تُرجع مقبض المسار المخزَّن سابقًا لإعادة إرفاقه                                                             |
| [`shouldReuseRoute`](api/router/RouteReuseStrategy#shouldReuseRoute)           | تحدد ما إذا كان على الموجِّه إعادة استخدام نسخة المسار الحالية بدلًا من تدميرها أثناء التنقل                |
| [`shouldDestroyInjector`](api/router/RouteReuseStrategy#shouldDestroyInjector) | تحدد ما إذا كان على الموجِّه تدمير الحاقن (injector) الخاص بمسار مفصول عندما لا يعود مخزَّنًا               |

يوضح المثال التالي استراتيجية مخصصة لإعادة استخدام المسارات تحافظ انتقائيًا على حالة المكوّن بناءً على البيانات الوصفية للمسار:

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

IMPORTANT: لا تعمل [موارد](guide/routing/data-fetching-with-resources#resource-inheritance) المسارات الموروثة مع `RouteReuseStrategy` مخصصة تفصل مسارًا دون أن تفصل أيضًا الأسلاف التي يعتمد على مواردها.

IMPORTANT: يحتفظ المسار المفصول بحاقن مكوّنه الأصلي. إذا فصلت استراتيجيةٌ مسارًا دون أن تفصل أيضًا سلفًا يعتمد المسار على `providers` الخاصة بمكوّنه، فسيستمر المكوّن المعاد إرفاقه في استخدام خدمات السلف المدمَّر بدلًا من خدمات السلف المعاد إنشاؤه. لتجنب ذلك، افصل السلف المشترك أو وفّر الخدمات المشتركة على مستوى المسار أو البيئة.

### التدمير اليدوي لمقابض المسارات المفصولة {#manually-destroying-detached-route-handles}

عند تنفيذ `RouteReuseStrategy` مخصصة، قد تحتاج إلى تدمير `DetachedRouteHandle` يدويًا إذا قررت التخلص منه دون إعادة إرفاقه. على سبيل المثال، إذا كان لاستراتيجيتك حدّ لحجم الذاكرة المخبئية أو كانت تنهي صلاحية المقابض بعد مدة معينة، فعليك التأكد من تدمير المكوّن وحالته تدميرًا سليمًا لتجنب تسرب الذاكرة.

بما أن `DetachedRouteHandle` نوع معتم، لا يمكنك استدعاء دالة تدمير عليه مباشرةً. بدلًا من ذلك، استخدم الدالة `destroyDetachedRouteHandle` التي يوفرها الموجِّه.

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

NOTE: تجنب استخدام قيمة path الخاصة بالمسار مفتاحًا عندما تدخل حرّاس `canMatch` في العملية، لأن ذلك قد يؤدي إلى مدخلات مكررة.

### التنظيف التلقائي لحاقنات المسارات غير المستخدمة {#automatic-cleanup-of-unused-route-injectors}

افتراضيًا، لا يدمّر Angular حاقنات المسارات المفصولة، حتى لو لم تعد `RouteReuseStrategy` تخزّنها. ويعود ذلك أساسًا إلى أن معظم التطبيقات لا تحتاج عادةً إلى هذا المستوى من إدارة الذاكرة.

لتفعيل التنظيف التلقائي لحاقنات المسارات غير المستخدمة، يمكنك استخدام الميزة `withAutoCleanupInjectors` في إعداد الموجِّه. تتحقق هذه الميزة بعد عمليات التنقل من المسارات التي تخزّنها الاستراتيجية حاليًا، وتدمّر حاقنات أي مسارات مفصولة لا تخزّنها استراتيجية إعادة الاستخدام حاليًا.

```ts
import {provideRouter, withAutoCleanupInjectors} from '@angular/router';
import {ApplicationConfig} from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withAutoCleanupInjectors())],
};
```

إذا لم توفّر `RouteReuseStrategy` مخصصة، أو كانت استراتيجيتك المخصصة توسّع `BaseRouteReuseStrategy`، فستُدمَّر الحاقنات الآن عندما يكون المسار غير نشط.

#### التنظيف مع `RouteReuseStrategy` مخصصة {#cleanup-with-a-custom-routereusestrategy}

إذا كان تطبيقك يستخدم `RouteReuseStrategy` مخصصة _و_ كانت الاستراتيجية لا توسّع `BaseRouteReuseStrategy`، فعليك تنفيذ `shouldDestroyInjector` لإخبار الموجِّه بالمسارات التي ينبغي تدمير حاقناتها:

```ts
@Injectable()
export class CustomRouteReuseStrategy implements RouteReuseStrategy {
  // ... other methods

  shouldDestroyInjector(route: Route): boolean {
    return !route.data?.['retainInjector'];
  }
}
```

إذا كانت استراتيجيتك تخزّن `DetachedRouteHandle` في أي وقت، فستحتاج أيضًا إلى إبلاغ الموجِّه بها حتى لا يدمّر أي حاقنات يحتاج إليها ذلك المقبض المفصول:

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

### ضبط مسار لاستخدام استراتيجية مخصصة لإعادة استخدام المسارات {#configuring-a-route-to-use-a-custom-route-reuse-strategy}

يمكن للمسارات أن تشترك في سلوك إعادة الاستخدام من خلال البيانات الوصفية في إعداد المسار. يُبقي هذا الأسلوب منطق إعادة الاستخدام منفصلًا عن شيفرة المكوّن، مما يسهّل ضبط السلوك دون تعديل المكوّنات:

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

يمكنك أيضًا ضبط استراتيجية مخصصة لإعادة استخدام المسارات على مستوى التطبيق من خلال نظام حقن التبعيات (dependency injection) في Angular. في هذه الحالة، ينشئ Angular نسخة واحدة من الاستراتيجية تدير كل قرارات إعادة استخدام المسارات في التطبيق كله:

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    {provide: RouteReuseStrategy, useClass: CustomRouteReuseStrategy},
  ],
};
```

## استراتيجية التحميل المسبق {#preloading-strategy}

تحدد استراتيجيات التحميل المسبق متى يحمّل Angular وحدات المسارات ذات التحميل الكسول في الخلفية. ومع أن التحميل الكسول يحسّن زمن التحميل الأولي بتأجيل تنزيل الوحدات، يظل المستخدمون يلاحظون تأخيرًا عند انتقالهم لأول مرة إلى مسار كسول. تزيل استراتيجيات التحميل المسبق هذا التأخير بتحميل الوحدات قبل أن يطلبها المستخدمون.

### استراتيجيات التحميل المسبق المدمجة {#built-in-preloading-strategies}

يوفّر Angular استراتيجيتين جاهزتين للتحميل المسبق:

| الاستراتيجية                                        | الوصف                                                                                                            |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [`NoPreloading`](api/router/NoPreloading)           | الاستراتيجية الافتراضية التي تعطّل كل تحميل مسبق. بعبارة أخرى، لا تُحمَّل الوحدات إلا عندما ينتقل المستخدمون إليها |
| [`PreloadAllModules`](api/router/PreloadAllModules) | تحمّل كل الوحدات ذات التحميل الكسول فور انتهاء التنقل الأولي                                                     |

يمكن ضبط استراتيجية `PreloadAllModules` على النحو التالي:

```ts
import {ApplicationConfig} from '@angular/core';
import {provideRouter, withPreloading, PreloadAllModules} from '@angular/router';
import {routes} from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withPreloading(PreloadAllModules))],
};
```

تعمل استراتيجية `PreloadAllModules` جيدًا في التطبيقات الصغيرة والمتوسطة حيث لا يؤثر تنزيل كل الوحدات تأثيرًا كبيرًا في الأداء. أما التطبيقات الأكبر التي تضم وحدات ميزات كثيرة فقد تستفيد من تحميل مسبق أكثر انتقائية.

### إنشاء استراتيجية مخصصة للتحميل المسبق {#creating-a-custom-preloading-strategy}

تنفّذ استراتيجيات التحميل المسبق المخصصة الواجهة `PreloadingStrategy`، وهي تتطلب دالة واحدة هي `preload`. تستقبل هذه الدالة إعداد المسار ودالة تشغّل تحميل الوحدة الفعلي. وتُرجع الاستراتيجية كائنًا قابلًا للمراقبة (observable) من النوع Observable يُصدر قيمة عند اكتمال التحميل المسبق، أو كائن Observable فارغًا لتخطي التحميل المسبق:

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

تتحقق هذه الاستراتيجية الانتقائية من البيانات الوصفية للمسار لتحديد سلوك التحميل المسبق. ويمكن للمسارات أن تشترك في التحميل المسبق من خلال إعدادها:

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

### اعتبارات الأداء في التحميل المسبق {#performance-considerations-for-preloading}

يؤثر التحميل المسبق في استخدام الشبكة واستهلاك الذاكرة معًا. فكل وحدة تُحمَّل مسبقًا تستهلك من عرض النطاق الترددي وتزيد من مقدار الذاكرة التي يشغلها التطبيق. وقد يفضّل مستخدمو الأجهزة المحمولة على اتصالات محدودة الاستهلاك أقل قدر من التحميل المسبق، بينما يستطيع مستخدمو أجهزة سطح المكتب على شبكات سريعة تحمّل استراتيجيات تحميل مسبق مكثفة.

ولتوقيت التحميل المسبق أهميته أيضًا. فالتحميل المسبق الفوري بعد التحميل الأولي قد ينافس موارد حرجة أخرى مثل الصور أو استدعاءات API. ينبغي أن تراعي الاستراتيجيات سلوك التطبيق بعد التحميل وأن تنسّق مع مهام الخلفية الأخرى لتجنب تدهور الأداء.

كما تؤثر حدود موارد المتصفح في سلوك التحميل المسبق. فالمتصفحات تحدّ من اتصالات HTTP المتزامنة، ولذلك قد يصطف التحميل المسبق المكثف خلف طلبات أخرى. ويمكن لعمال الخدمة (service workers) أن تساعد بتوفير تحكم دقيق في التخزين المؤقت وطلبات الشبكة، بما يكمّل استراتيجية التحميل المسبق.

## استراتيجية معالجة عناوين URL {#url-handling-strategy}

تحدد استراتيجيات معالجة عناوين URL العناوين التي يعالجها الموجِّه في Angular وتلك التي يتجاهلها. افتراضيًا، يحاول Angular معالجة كل أحداث التنقل داخل التطبيق، لكن تطبيقات العالم الحقيقي تحتاج غالبًا إلى التعايش مع أنظمة أخرى، أو معالجة روابط خارجية، أو التكامل مع تطبيقات قديمة تدير مساراتها الخاصة.

يمنحك الصنف `UrlHandlingStrategy` التحكم في هذا الحد الفاصل بين المسارات التي يديرها Angular وعناوين URL الخارجية. ويصبح ذلك ضروريًا عند ترحيل التطبيقات إلى Angular تدريجيًا، أو عندما تحتاج تطبيقات Angular إلى مشاركة فضاء عناوين URL مع أطر عمل أخرى.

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

تنشئ هذه الاستراتيجية حدودًا واضحة في فضاء عناوين URL. يعالج Angular المسارين `/app` و`/admin` ويتجاهل كل ما عداهما. ويعمل هذا النمط جيدًا عند ترحيل التطبيقات القديمة حيث يتحكم Angular في أقسام محددة بينما يحتفظ النظام القديم بالأقسام الأخرى.

### ضبط استراتيجية مخصصة لمعالجة عناوين URL {#configuring-a-custom-url-handling-strategy}

يمكنك تسجيل استراتيجية مخصصة من خلال نظام حقن التبعيات في Angular:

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

## مطابِقات المسارات المخصصة {#custom-route-matchers}

افتراضيًا، يمرّ الموجِّه في Angular على المسارات بالترتيب الذي عُرِّفت به، محاولًا مطابقة مسار عنوان URL مع نمط المسار في كل منها. وهو يدعم المقاطع الثابتة، والمقاطع ذات المعاملات (`:id`)، ومحارف البدل (`**`). يفوز أول مسار يطابق، ويتوقف الموجِّه عن البحث.

عندما تتطلب التطبيقات منطق مطابقة أكثر تطورًا يعتمد على شروط وقت التشغيل، أو أنماط URL معقدة، أو قواعد مخصصة أخرى، توفّر المطابِقات المخصصة هذه المرونة دون المساس ببساطة المسارات العادية.

يقيّم الموجِّه المطابِقات المخصصة خلال مرحلة مطابقة المسارات، قبل مطابقة المسار (path). وعندما يُرجع المطابِق مطابقة ناجحة، يمكنه أيضًا استخراج معاملات من عنوان URL، وإتاحتها للمكوّن المفعَّل تمامًا مثل معاملات المسار العادية.

### إنشاء مطابِق مخصص {#creating-a-custom-matcher}

المطابِق المخصص دالة تستقبل مقاطع URL وتُرجع إما نتيجة مطابقة تتضمن المقاطع المستهلكة والمعاملات، وإما null للدلالة على عدم وجود مطابقة. تُنفَّذ دالة المطابِق قبل أن يقيّم Angular خاصية path في المسار:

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

### تنفيذ التوجيه المعتمد على الإصدار {#implementing-version-based-routing}

لنفترض موقعًا لتوثيق API يحتاج إلى التوجيه بناءً على أرقام الإصدارات في عنوان URL. قد تختلف بنية المكوّنات أو مجموعة الميزات من إصدار إلى آخر:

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

إذا فعّلت [`withComponentInputBinding`](api/router/withComponentInputBinding)، يستقبل المكوّن المعاملات المستخرجة من خلال مُدخلات المسار:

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

### التوجيه المراعي للغة المحلية {#locale-aware-routing}

كثيرًا ما تضمّن التطبيقات الدولية معلومات اللغة المحلية في عناوين URL. يمكن لمطابِق مخصص أن يستخرج رموز اللغات المحلية ويوجّه إلى المكوّنات المناسبة مع إتاحة اللغة المحلية بوصفها معاملًا:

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

تُنفَّذ المطابِقات المخصصة في كل محاولة تنقل إلى أن يُعثر على مطابقة. ونتيجةً لذلك، قد يؤثر منطق المطابقة المعقد في أداء التنقل، خاصةً في التطبيقات ذات المسارات الكثيرة. اجعل المطابِقات مركّزة وفعّالة:

- أرجِع النتيجة مبكرًا عندما تكون المطابقة مستحيلة
- تجنب العمليات المكلفة مثل استدعاءات API أو التعابير النمطية المعقدة
- فكّر في تخزين النتائج مؤقتًا لأنماط URL المتكررة

مع أن المطابِقات المخصصة تحل متطلبات التوجيه المعقدة بأناقة، فإن الإفراط في استخدامها قد يجعل إعداد المسارات أصعب فهمًا وصيانة. احتفظ بالمطابِقات المخصصة للحالات التي تقصر فيها مطابقة المسارات العادية فعلًا.
