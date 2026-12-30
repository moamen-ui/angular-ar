# مهام الـ routing الشائعة الأخرى

يتناول هذا الدليل بعض المهام الشائعة الأخرى المرتبطة باستخدام الـ router في Angular داخل تطبيقك.

## الحصول على معلومات الـ route {#getting-route-information}

كثيرًا ما تريد تمرير معلومات من component إلى آخر أثناء تنقل المستخدم في تطبيقك.
فمثلًا، لنفترض تطبيقًا يعرض قائمة تسوّق بمواد البقالة.
لكل عنصر في القائمة `id` فريد.
ولتعديل عنصر، ينقر المستخدمون على زر التعديل، فيفتح الـ component `EditGroceryItem`.
وتريد من ذلك الـ component أن يسترجع `id` الخاص بمادة البقالة حتى يتمكن من عرض المعلومات الصحيحة للمستخدم.

استخدم الـ route لتمرير هذا النوع من المعلومات إلى الـ components في تطبيقك.
ولفعل ذلك، استخدم ميزة `withComponentInputBinding` مع `provideRouter` أو الخيار `bindToComponentInputs` في `RouterModule.forRoot`.

للحصول على معلومات من الـ route:

<docs-workflow>

<docs-step title="أضف `withComponentInputBinding` {#add-withcomponentinputbinding}">

أضف الميزة `withComponentInputBinding` إلى الدالة `provideRouter`.

```ts
providers: [provideRouter(appRoutes, withComponentInputBinding())];
```

</docs-step>

<docs-step title="أضف `input` إلى الـ component {#add-an-input-to-the-component}">

حدّث الـ component ليحتوي على خاصية `input()` يطابق اسمها اسم المعامل (parameter).

```ts
id = input.required<string>();
hero = computed(() => this.service.getHero(this.id()));
```

</docs-step>
<docs-step title="اختياري: استخدم قيمة افتراضية {#optional-use-a-default-value}">
يسند الـ router القيم إلى جميع الـ inputs استنادًا إلى الـ route الحالي عند تفعيل `withComponentInputBinding`.
ويسند الـ router القيمة `undefined` إذا لم تطابق أي بيانات في الـ route مفتاح الـ input، كأن يغيب أحد الـ query parameters الاختيارية.
ينبغي أن تضمّن `undefined` في نوع `input` عندما يُحتمل ألا يطابق الـ route أحد الـ inputs.

وفّر قيمة افتراضية إما باستخدام الخيار `transform` على الـ input أو بإدارة حالة محلية (local state) باستخدام `linkedSignal`.

```ts
id = input.required({
  transform: (maybeUndefined: string | undefined) => maybeUndefined ?? '0',
});
// or
id = input<string | undefined>();
internalId = linkedSignal(() => this.id() ?? getDefaultId());
```

</docs-step>
</docs-workflow>

NOTE: يمكنك ربط جميع بيانات الـ route المكوّنة من أزواج مفتاح وقيمة بالـ inputs الخاصة بالـ component: الـ route resources، وبيانات الـ route الثابتة (static) أو المحلولة، والـ path parameters، والـ matrix parameters، والـ query parameters.

### أولوية الـ input binding {#input-binding-priority}

عندما تعرّف عدة مصادر في الـ route مفاتيح متطابقة، يحلّ الـ router التعارضات وفق ترتيب الأولوية التالي (من الأعلى إلى الأدنى):

1. **الـ route resources**: القيم المعرَّفة في خريطة `resources` الخاصة بالـ route. تربط الـ resources الحاجبة قيمتها المستخرجة (`resource.value()`)، أما الـ resources غير الحاجبة فتربط نسخة `Resource`.
2. **بيانات الـ route والـ resolvers**: البيانات الثابتة (static) المعرَّفة في `data` أو القيم المحلولة عبر `resolve`.
3. **الـ path parameters والـ matrix parameters**: معاملات (parameter) من مسار عنوان URL (مثل `:id`) والـ matrix parameters.
4. **الـ query parameters**: معاملات من سلسلة الاستعلام (مثل `?id=123`).

فمثلًا، إذا كان لـ route كلٌّ من الـ path parameter `:id` والـ query parameter `?id=...` معًا، فإن قيمة الـ path parameter هي التي تُربط بالـ input `id` الخاص بالـ component. وإذا عرّف الـ route أيضًا resource باسم `id`، فتكون لقيمة الـ resource الأولوية على كليهما.

### تعطيل الـ query parameter binding {#disable-query-parameter-binding}

استخدم `ComponentInputBindingOptions` لتعطيل الـ query parameter binding إذا كنت تدير الـ query parameters بشكل منفصل:

```ts
provideRouter(appRoutes, withComponentInputBinding({queryParams: false}));
```

### إعداد السلوك للـ inputs غير المتوفرة في بيانات الـ router {#configure-behavior-for-inputs-not-available-in-router-data}

افتراضيًا، يضبط الـ router الـ input على `undefined` إذا لم يكن متوفرًا في بيانات الـ router أثناء التنقل. ويضمن ذلك عدم الاحتفاظ ببيانات قديمة.

إذا أردت تجنّب ضبط `undefined` للـ inputs التي _لم_ تتوفر قط في بيانات الـ router لنسخة الـ component النشطة، فيمكنك ضبط الخيار `unmatchedInputBehavior` على `'undefinedIfStale'`:

```ts
provideRouter(appRoutes, withComponentInputBinding({unmatchedInputBehavior: 'undefinedIfStale'}));
```

عندما تجمع بين `unmatchedInputBehavior: 'undefinedIfStale'` و`queryParams: false`، تحتفظ الـ inputs بقيمها الأولية ما لم يوفّرها الـ router صراحةً. والاستثناء هو الـ matrix parameters: فإذا قُدّم matrix parameter في تنقل ثم أُزيل في تنقل لاحق، فسيضبط الـ router الـ input على `undefined` لتجنّب الاحتفاظ ببيانات قديمة.

```ts
provideRouter(
  appRoutes,
  withComponentInputBinding({
    queryParams: false,
    unmatchedInputBehavior: 'undefinedIfStale',
  }),
);
```

### وراثة بيانات الـ route الأب {#inherit-parent-route-data}

افتراضيًا، ترث الـ routes الأبناء (child) المعاملات (parameter) والبيانات من الـ routes الأب (parent) (وهو ما يكافئ `paramsInheritanceStrategy: 'always'`). ويعني ذلك أنه يمكنك الوصول إلى معلومات الـ route الأب مباشرةً في الـ components الأبناء.

إذا احتجت إلى استعادة السلوك القديم الذي كانت فيه المعاملات تُورَث من الـ routes ذات مسار URL الفارغ فقط، فيمكنك ضبط `paramsInheritanceStrategy` على `'emptyOnly'`:

```ts
provideRouter(routes, withRouterConfig({paramsInheritanceStrategy: 'emptyOnly'}));
```

راجع [خيارات إعداد الـ router](guide/routing/customizing-route-behavior#router-configuration-options) للتفاصيل حول الإعدادات الأخرى المتاحة.

## عرض صفحة 404 {#displaying-a-404-page}

لعرض صفحة 404، أعدّ [الـ wildcard route](guide/routing/define-routes#wildcards) مع ضبط الخاصية `component` على الـ component الذي تريد استخدامه لصفحة 404 كما يلي:

```ts
const routes: Routes = [
  {path: 'first-component', component: First},
  {path: 'second-component', component: Second},
  {path: '**', component: PageNotFound}, // Wildcard route for a 404 page
];
```

الـ route الأخير ذو `path` بقيمة `**` هو الـ wildcard route.
يختار الـ router هذا الـ route إذا لم يطابق عنوان URL المطلوب أيًّا من المسارات السابقة في القائمة، ويرسل المستخدم إلى `PageNotFound`.

## مصفوفة معاملات الرابط {#link-parameters-array}

تحتوي مصفوفة معاملات الرابط (link parameters array) على العناصر التالية للتنقل عبر الـ router:

- مسار URL (path) الخاص بالـ route المؤدي إلى الـ component الوجهة
- الـ route parameters الإلزامية والاختيارية التي تدخل في عنوان URL الخاص بالـ route

اربط الـ directive `RouterLink` بمثل هذه المصفوفة هكذا:

```angular-html
<a [routerLink]="['/heroes']">Heroes</a>
```

فيما يلي مصفوفة من عنصرين (element) عند تحديد route parameter:

```angular-html
<a [routerLink]="['/hero', hero.id]">
  <span class="badge">{{ hero.id }}</span
  >{{ hero.name }}
</a>
```

وفّر الـ route parameters الاختيارية في كائن (object)، كما في `{ foo: 'foo' }`:

```angular-html
<a [routerLink]="['/crisis-center', {foo: 'foo'}]">Crisis Center</a>
```

تمرّر هذه الصياغة (syntax) الـ matrix parameters، وهي معاملات اختيارية ترتبط بمقطع محدد من عنوان URL. اعرف المزيد عن [الـ matrix parameters](/guide/routing/read-route-state#matrix-parameters).

تغطي هذه الأمثلة الثلاثة احتياجات تطبيق له مستوى واحد من الـ routing.
لكن مع الـ router الابن (child)، كما في مركز الأزمات، تنشأ إمكانيات جديدة لمصفوفة الرابط.

يعتمد مثال `RouterLink` المبسّط التالي على route ابن افتراضي محدد لمركز الأزمات.

```angular-html
<a [routerLink]="['/crisis-center']">Crisis Center</a>
```

راجع ما يلي:

- يحدد العنصر الأول في المصفوفة الـ route الأب (parent) \(`/crisis-center`\)
- لا توجد معاملات لهذا الـ route الأب
- لا يوجد route ابن افتراضي، لذا تحتاج إلى اختيار واحد
- أنت تنتقل إلى `CrisisList` الذي مساره `/`، لكنك لا تحتاج إلى إضافة الشرطة المائلة صراحةً

انظر إلى رابط الـ router التالي الذي ينتقل من الـ root في التطبيق وصولًا إلى أزمة التنين:

```angular-html
<a [routerLink]="['/crisis-center', 1]">Dragon Crisis</a>
```

- يحدد العنصر الأول في المصفوفة الـ route الأب \(`/crisis-center`\)
- لا توجد معاملات لهذا الـ route الأب
- يحدد العنصر الثاني تفاصيل الـ route الابن الخاصة بأزمة معينة \(`/:id`\)
- يتطلب الـ route الابن الخاص بالتفاصيل الـ route parameter `id`
- أضفت `id` الخاص بأزمة التنين بوصفه العنصر الثاني في المصفوفة \(`1`\)
- المسار الناتج هو `/crisis-center/1`

يمكنك أيضًا إعادة تعريف الـ template الخاص بـ `App` ليقتصر على الـ routes الخاصة بمركز الأزمات:

```angular-ts
@Component({
  template: `
    <h1 class="title">Angular Router</h1>
    <nav>
      <a [routerLink]="['/crisis-center']">Crisis Center</a>
      <a [routerLink]="['/crisis-center/1', {foo: 'foo'}]">Dragon Crisis</a>
      <a [routerLink]="['/crisis-center/2']">Shark Crisis</a>
    </nav>
    <router-outlet />
  `,
})
export class App {}
```

خلاصة القول، يمكنك كتابة تطبيقات ذات مستوى واحد أو مستويين أو أكثر من الـ routing.
تمنحك مصفوفة معاملات الرابط المرونة لتمثيل أي عمق للـ routing وأي تسلسل صحيح من مقاطع المسارات، والـ router parameters \(الإلزامية\)، وكائنات الـ route parameters \(الاختيارية\).

## `LocationStrategy` وأنماط عناوين URL في المتصفح {#locationstrategy-and-browser-url-styles}

عندما ينتقل الـ router إلى الـ view الخاص بـ component جديد، يحدّث موقع المتصفح وسجلّه بعنوان URL لذلك الـ view.

تدعم متصفحات HTML5 الحديثة [history.pushState](https://developer.mozilla.org/docs/Web/API/History_API/Working_with_the_History_API#adding_and_modifying_history_entries 'HTML5 browser history push-state')، وهي تقنية تغيّر موقع المتصفح وسجلّه دون إطلاق طلب (request) صفحة من الخادم (server).
يستطيع الـ router تكوين عنوان URL «طبيعي» لا يمكن تمييزه عن عنوان كان سيتطلب تحميل صفحة.

إليك عنوان URL لمركز الأزمات بأسلوب «HTML5 pushState»:

```text
localhost:3002/crisis-center
```

ترسل المتصفحات الأقدم طلبات صفحات إلى الخادم عند تغيّر عنوان URL الحالي، ما لم يحدث التغيير بعد "#" \(ويُسمى "hash"\).
ويمكن للـ routers الاستفادة من هذا الاستثناء بتكوين عناوين URL للـ routes داخل التطبيق باستخدام علامات hash.
إليك «عنوان hash» يوجّه إلى مركز الأزمات.

```text
localhost:3002/src/#/crisis-center
```

يدعم الـ router كلا الأسلوبين عبر اثنين من الـ providers من نوع `LocationStrategy`:

| الـ providers          | التفاصيل                             |
| :--------------------- | :----------------------------------- |
| `PathLocationStrategy` | أسلوب «HTML5 pushState» الافتراضي.   |
| `HashLocationStrategy` | أسلوب «عنوان hash».                  |

تضبط الدالة `RouterModule.forRoot()` `LocationStrategy` على `PathLocationStrategy`، مما يجعلها الاستراتيجية الافتراضية.
ولديك أيضًا خيار التبديل إلى `HashLocationStrategy` عبر تجاوز أثناء عملية الـ bootstrap.

HELPFUL: لمزيد من المعلومات عن الـ providers وعملية الـ bootstrap، راجع [الـ dependency injection](guide/di/defining-dependency-providers).
