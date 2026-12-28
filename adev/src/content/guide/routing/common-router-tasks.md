# مهام توجيه شائعة أخرى

يتناول هذا الدليل بعض المهام الشائعة الأخرى المرتبطة باستخدام الموجِّه (Router) في Angular داخل تطبيقك.

## الحصول على معلومات المسار {#getting-route-information}

كثيرًا ما تريد تمرير معلومات من مكوّن (component) إلى آخر أثناء تنقل المستخدم في تطبيقك.
فمثلًا، لنفترض تطبيقًا يعرض قائمة تسوّق بمواد البقالة.
لكل عنصر في القائمة `id` فريد.
ولتعديل عنصر، ينقر المستخدمون على زر التعديل، فيفتح المكوّن `EditGroceryItem`.
وتريد من ذلك المكوّن أن يسترجع `id` الخاص بمادة البقالة حتى يتمكن من عرض المعلومات الصحيحة للمستخدم.

استخدم مسارًا (route) لتمرير هذا النوع من المعلومات إلى مكوّنات تطبيقك.
ولفعل ذلك، استخدم ميزة `withComponentInputBinding` مع `provideRouter` أو الخيار `bindToComponentInputs` في `RouterModule.forRoot`.

للحصول على معلومات من مسار:

<docs-workflow>

<docs-step title="أضف `withComponentInputBinding` {#add-withcomponentinputbinding}">

أضف الميزة `withComponentInputBinding` إلى الدالة `provideRouter`.

```ts
providers: [provideRouter(appRoutes, withComponentInputBinding())];
```

</docs-step>

<docs-step title="أضف `input` إلى المكوّن {#add-an-input-to-the-component}">

حدّث المكوّن ليحتوي على خاصية `input()` يطابق اسمها اسم المعامل.

```ts
id = input.required<string>();
hero = computed(() => this.service.getHero(this.id()));
```

</docs-step>
<docs-step title="اختياري: استخدم قيمة افتراضية {#optional-use-a-default-value}">
يسند الموجِّه القيم إلى جميع المُدخلات (inputs) استنادًا إلى المسار الحالي عند تفعيل `withComponentInputBinding`.
ويسند الموجِّه القيمة `undefined` إذا لم تطابق أي بيانات في المسار مفتاح المُدخل، كأن يكون معامل استعلام (query parameter) اختياري مفقودًا.
ينبغي أن تضمّن `undefined` في نوع `input` عندما يُحتمل ألا يطابق المسار مُدخلًا ما.

وفّر قيمة افتراضية إما باستخدام الخيار `transform` على المُدخل أو بإدارة حالة محلية باستخدام `linkedSignal`.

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

NOTE: يمكنك ربط جميع بيانات المسار المكوّنة من أزواج مفتاح وقيمة بمُدخلات المكوّن: موارد المسار، وبيانات المسار الثابتة أو المحلولة، ومعاملات المسار، ومعاملات المصفوفة (matrix parameters)، ومعاملات الاستعلام.

### أولوية ربط المُدخلات {#input-binding-priority}

عندما تعرّف عدة مصادر في المسار مفاتيح متطابقة، يحلّ الموجِّه التعارضات وفق ترتيب الأولوية التالي (من الأعلى إلى الأدنى):

1. **موارد المسار**: القيم المعرَّفة في خريطة `resources` الخاصة بالمسار. تربط الموارد الحاجبة قيمتها المستخرجة (`resource.value()`)، أما الموارد غير الحاجبة فتربط نسخة (instance) `Resource`.
2. **بيانات المسار والمحلِّلات (resolvers)**: البيانات الثابتة المعرَّفة في `data` أو القيم المحلولة عبر `resolve`.
3. **معاملات المسار ومعاملات المصفوفة**: معاملات من مسار عنوان URL (مثل `:id`) ومعاملات المصفوفة.
4. **معاملات الاستعلام**: معاملات من سلسلة الاستعلام (مثل `?id=123`).

فمثلًا، إذا كان لمسار معامل مسار `:id` ومعامل استعلام `?id=...` معًا، فإن قيمة معامل المسار هي التي تُربط بمُدخل المكوّن `id`. وإذا عرّف المسار أيضًا موردًا باسم `id`، فتكون لقيمة المورد الأولوية على كليهما.

### تعطيل ربط معاملات الاستعلام {#disable-query-parameter-binding}

استخدم `ComponentInputBindingOptions` لتعطيل ربط معاملات الاستعلام إذا كنت تدير معاملات الاستعلام بشكل منفصل:

```ts
provideRouter(appRoutes, withComponentInputBinding({queryParams: false}));
```

### إعداد السلوك للمُدخلات غير المتوفرة في بيانات الموجِّه {#configure-behavior-for-inputs-not-available-in-router-data}

افتراضيًا، يضبط الموجِّه المُدخل على `undefined` إذا لم يكن متوفرًا في بيانات الموجِّه أثناء التنقل. ويضمن ذلك عدم الاحتفاظ ببيانات قديمة.

إذا أردت تجنّب ضبط `undefined` للمُدخلات التي _لم_ تتوفر قط في بيانات الموجِّه لنسخة المكوّن النشطة، فيمكنك ضبط الخيار `unmatchedInputBehavior` على `'undefinedIfStale'`:

```ts
provideRouter(appRoutes, withComponentInputBinding({unmatchedInputBehavior: 'undefinedIfStale'}));
```

عندما تجمع بين `unmatchedInputBehavior: 'undefinedIfStale'` و`queryParams: false`، تحتفظ المُدخلات بقيمها الأولية ما لم يوفّرها الموجِّه صراحةً. والاستثناء هو معاملات المصفوفة: فإذا قُدّم معامل مصفوفة في تنقل ثم أُزيل في تنقل لاحق، فسيضبط الموجِّه المُدخل على `undefined` لتجنّب الاحتفاظ ببيانات قديمة.

```ts
provideRouter(
  appRoutes,
  withComponentInputBinding({
    queryParams: false,
    unmatchedInputBehavior: 'undefinedIfStale',
  }),
);
```

### وراثة بيانات المسار الأب {#inherit-parent-route-data}

افتراضيًا، ترث المسارات الفرعية المعاملات والبيانات من المسارات الأب (وهو ما يكافئ `paramsInheritanceStrategy: 'always'`). ويعني ذلك أنه يمكنك الوصول إلى معلومات المسار الأب مباشرةً في المكوّنات الفرعية.

إذا احتجت إلى استعادة السلوك القديم الذي كانت فيه المعاملات تُورَث من المسارات ذات مسار URL الفارغ فقط، فيمكنك ضبط `paramsInheritanceStrategy` على `'emptyOnly'`:

```ts
provideRouter(routes, withRouterConfig({paramsInheritanceStrategy: 'emptyOnly'}));
```

راجع [خيارات إعداد الموجِّه](guide/routing/customizing-route-behavior#router-configuration-options) للتفاصيل حول الإعدادات الأخرى المتاحة.

## عرض صفحة 404 {#displaying-a-404-page}

لعرض صفحة 404، أعدّ [مسار محرف البدل](guide/routing/define-routes#wildcards) (wildcard route) مع ضبط الخاصية `component` على المكوّن الذي تريد استخدامه لصفحة 404 كما يلي:

```ts
const routes: Routes = [
  {path: 'first-component', component: First},
  {path: 'second-component', component: Second},
  {path: '**', component: PageNotFound}, // Wildcard route for a 404 page
];
```

المسار الأخير ذو `path` بقيمة `**` هو مسار محرف البدل.
يختار الموجِّه هذا المسار إذا لم يطابق عنوان URL المطلوب أيًّا من المسارات السابقة في القائمة، ويرسل المستخدم إلى `PageNotFound`.

## مصفوفة معاملات الرابط {#link-parameters-array}

تحتوي مصفوفة معاملات الرابط (link parameters array) على العناصر التالية للتنقل عبر الموجِّه:

- مسار URL (path) الخاص بالمسار المؤدي إلى مكوّن الوجهة
- معاملات المسار الإلزامية والاختيارية التي تدخل في عنوان URL للمسار

اربط الموجّه (directive) `RouterLink` بمثل هذه المصفوفة هكذا:

```angular-html
<a [routerLink]="['/heroes']">Heroes</a>
```

فيما يلي مصفوفة من عنصرين عند تحديد معامل مسار:

```angular-html
<a [routerLink]="['/hero', hero.id]">
  <span class="badge">{{ hero.id }}</span
  >{{ hero.name }}
</a>
```

وفّر معاملات المسار الاختيارية في كائن، كما في `{ foo: 'foo' }`:

```angular-html
<a [routerLink]="['/crisis-center', {foo: 'foo'}]">Crisis Center</a>
```

تمرّر هذه الصياغة معاملات المصفوفة، وهي معاملات اختيارية ترتبط بمقطع محدد من عنوان URL. اعرف المزيد عن [معاملات المصفوفة](/guide/routing/read-route-state#matrix-parameters).

تغطي هذه الأمثلة الثلاثة احتياجات تطبيق له مستوى توجيه واحد.
لكن مع موجِّه فرعي، كما في مركز الأزمات، تنشأ إمكانيات جديدة لمصفوفة الرابط.

يعتمد مثال `RouterLink` المبسّط التالي على مسار فرعي افتراضي محدد لمركز الأزمات.

```angular-html
<a [routerLink]="['/crisis-center']">Crisis Center</a>
```

راجع ما يلي:

- يحدد العنصر الأول في المصفوفة المسار الأب \(`/crisis-center`\)
- لا توجد معاملات لهذا المسار الأب
- لا يوجد مسار فرعي افتراضي، لذا تحتاج إلى اختيار واحد
- أنت تنتقل إلى `CrisisList` الذي مساره `/`، لكنك لا تحتاج إلى إضافة الشرطة المائلة صراحةً

انظر إلى رابط الموجِّه التالي الذي ينتقل من جذر التطبيق وصولًا إلى أزمة التنين:

```angular-html
<a [routerLink]="['/crisis-center', 1]">Dragon Crisis</a>
```

- يحدد العنصر الأول في المصفوفة المسار الأب \(`/crisis-center`\)
- لا توجد معاملات لهذا المسار الأب
- يحدد العنصر الثاني تفاصيل المسار الفرعي الخاصة بأزمة معينة \(`/:id`\)
- يتطلب مسار التفاصيل الفرعي معامل المسار `id`
- أضفت `id` الخاص بأزمة التنين بوصفه العنصر الثاني في المصفوفة \(`1`\)
- المسار الناتج هو `/crisis-center/1`

يمكنك أيضًا إعادة تعريف قالب `App` ليقتصر على مسارات مركز الأزمات:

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

خلاصة القول، يمكنك كتابة تطبيقات ذات مستوى توجيه واحد أو مستويين أو أكثر.
تمنحك مصفوفة معاملات الرابط المرونة لتمثيل أي عمق توجيه وأي تسلسل صحيح من مقاطع المسارات، ومعاملات الموجِّه \(الإلزامية\)، وكائنات معاملات المسار \(الاختيارية\).

## `LocationStrategy` وأنماط عناوين URL في المتصفح {#locationstrategy-and-browser-url-styles}

عندما ينتقل الموجِّه إلى عرض (view) مكوّن جديد، يحدّث موقع المتصفح وسجلّه بعنوان URL لذلك العرض.

تدعم متصفحات HTML5 الحديثة [history.pushState](https://developer.mozilla.org/docs/Web/API/History_API/Working_with_the_History_API#adding_and_modifying_history_entries 'HTML5 browser history push-state')، وهي تقنية تغيّر موقع المتصفح وسجلّه دون إطلاق طلب صفحة من الخادم.
يستطيع الموجِّه تكوين عنوان URL «طبيعي» لا يمكن تمييزه عن عنوان كان سيتطلب تحميل صفحة.

إليك عنوان URL لمركز الأزمات بأسلوب «HTML5 pushState»:

```text
localhost:3002/crisis-center
```

ترسل المتصفحات الأقدم طلبات صفحات إلى الخادم عند تغيّر عنوان URL الحالي، ما لم يحدث التغيير بعد "#" \(ويُسمى "hash"\).
ويمكن للموجِّهات الاستفادة من هذا الاستثناء بتكوين عناوين URL للمسارات داخل التطبيق باستخدام علامات hash.
إليك «عنوان hash» يوجّه إلى مركز الأزمات.

```text
localhost:3002/src/#/crisis-center
```

يدعم الموجِّه كلا الأسلوبين عبر مزوّدَين (providers) من نوع `LocationStrategy`:

| المزوّدون              | التفاصيل                             |
| :--------------------- | :----------------------------------- |
| `PathLocationStrategy` | أسلوب «HTML5 pushState» الافتراضي.   |
| `HashLocationStrategy` | أسلوب «عنوان hash».                  |

تضبط الدالة `RouterModule.forRoot()` `LocationStrategy` على `PathLocationStrategy`، مما يجعلها الاستراتيجية الافتراضية.
ولديك أيضًا خيار التبديل إلى `HashLocationStrategy` عبر تجاوز (override) أثناء عملية الإقلاع.

HELPFUL: لمزيد من المعلومات عن المزوّدات وعملية الإقلاع، راجع [حقن التبعيات](guide/di/defining-dependency-providers).
