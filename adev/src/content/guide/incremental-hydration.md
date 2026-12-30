# الـ incremental hydration

**الـ incremental hydration** نوع متقدم من [الـ hydration](guide/hydration) يمكنه ترك أجزاء من تطبيقك dehydrated، ثم تشغيل الـ hydration لتلك الأجزاء _تدريجيًا_ عند الحاجة إليها.

## لماذا تستخدم الـ incremental hydration؟ {#why-use-incremental-hydration}

الـ incremental hydration تحسين للأداء يُبنى على الـ hydration للتطبيق الكامل. ويمكنه إنتاج bundles أولية أصغر مع الحفاظ على تجربة للمستخدم النهائي تضاهي تجربة الـ hydration للتطبيق الكامل. تحسّن الـ bundles الأصغر أوقات التحميل الأولي، ما يقلل [تأخير الإدخال الأول (FID)](https://web.dev/fid) و[إزاحة التخطيط التراكمية (CLS)](https://web.dev/cls).

يتيح لك الـ incremental hydration أيضًا استخدام الـ deferrable views (`@defer`) لمحتوى ربما لم يكن تأجيله ممكنًا من قبل. وتحديدًا، يمكنك الآن استخدام الـ deferrable views للمحتوى الظاهر في الجزء العلوي من الصفحة قبل التمرير. فقبل الـ incremental hydration، كان وضع كتلة `@defer` في هذا الجزء يؤدي إلى عرض محتوى الـ placeholder ثم استبداله بمحتوى الـ template الرئيسي لكتلة `@defer`، ما يسبب إزاحة في التخطيط. أما مع الـ incremental hydration، فيُعرض الـ template الرئيسي لكتلة `@defer` دون أي إزاحة في التخطيط عند الـ hydration.

## كيف تفعّل الـ incremental hydration في Angular؟ {#how-do-you-enable-incremental-hydration-in-angular}

يمكنك تفعيل الـ incremental hydration للتطبيقات التي تستخدم بالفعل الـ server-side rendering (SSR) مع الـ hydration. اتبع أولًا [دليل الـ SSR في Angular](guide/ssr) لتفعيل الـ server-side rendering، و[دليل الـ hydration في Angular](guide/hydration) لتفعيل الـ hydration.

يكون الـ incremental hydration مفعّلًا افتراضيًا عند استخدام `provideClientHydration()`.

```ts
import {bootstrapApplication, provideClientHydration} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [provideClientHydration()],
});
```

NOTE: يعتمد الـ incremental hydration على الـ [event replay](guide/hydration#capturing-and-replaying-events) ويفعّله تلقائيًا. إذا كان `withEventReplay()` موجودًا بالفعل في قائمتك، فيمكنك إزالته بأمان.

لإلغاء تفعيل الـ incremental hydration، استخدم `withNoIncrementalHydration()`:

```ts
import {
  bootstrapApplication,
  provideClientHydration,
  withNoIncrementalHydration,
} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [provideClientHydration(withNoIncrementalHydration())],
});
```

## كيف يعمل الـ incremental hydration؟ {#how-does-incremental-hydration-work}

يُبنى الـ incremental hydration على [الـ hydration](guide/hydration) للتطبيق الكامل، و[الـ deferrable views](/guide/templates/defer)، والـ [event replay](guide/hydration#capturing-and-replaying-events). ومع الـ incremental hydration، يمكنك إضافة triggers إضافية إلى كتل `@defer` تحدد حدود الـ incremental hydration. تخبر إضافة trigger `hydrate` إلى كتلة defer إطار Angular بأن عليه تحميل الـ dependencies الخاصة بتلك الكتلة أثناء الـ server-side rendering، وعرض الـ template الرئيسي بدلًا من `@placeholder`. أما عند الـ client-side rendering، فتظل الـ dependencies مؤجلة، ويبقى محتوى كتلة defer dehydrated إلى أن ينطلق الـ trigger `hydrate` الخاص بها. ويخبر ذلك الـ trigger كتلة defer بأن تجلب الـ dependencies الخاصة بها وتعمل hydrate للمحتوى. وأي أحداث (event) متصفح يُطلقها المستخدم قبل الـ hydration، وتحديدًا تلك التي تطابق مستمعي الأحداث (event listener) المسجَّلين في الـ component، توضع في قائمة انتظار، ثم يُعاد تشغيلها بمجرد اكتمال عملية الـ hydration.

## التحكم في الـ hydration للمحتوى باستخدام الـ triggers {#controlling-hydration-of-content-with-triggers}

يمكنك تحديد **hydrate triggers** التي تتحكم في وقت تحميل Angular للمحتوى المؤجل وعمل hydrate له. وهي triggers إضافية يمكن استخدامها إلى جانب الـ triggers العادية في `@defer`.

يمكن أن يكون لكل كتلة `@defer` عدة hydrate event triggers، تفصل بينها فاصلة منقوطة (`;`). ويُطلق Angular الـ hydration عندما ينطلق _أي_ من هذه الـ triggers.

هناك ثلاثة أنواع من الـ hydrate triggers: `hydrate on` و`hydrate when` و`hydrate never`.

### `hydrate on`

يحدد `hydrate on` الشرط الذي يُطلق عنده الـ hydration لكتلة `@defer`.

الـ triggers المتاحة هي:

| الـ trigger                                         | الوصف                                                                  |
| --------------------------------------------------- | ---------------------------------------------------------------------- |
| [`hydrate on idle`](#hydrate-on-idle)               | ينطلق عندما يكون المتصفح خاملًا. ويدعم مهلة اختيارية.                 |
| [`hydrate on viewport`](#hydrate-on-viewport)       | ينطلق عندما يدخل المحتوى المحدد إلى الـ viewport                      |
| [`hydrate on interaction`](#hydrate-on-interaction) | ينطلق عندما يتفاعل المستخدم مع العنصر المحدد                          |
| [`hydrate on hover`](#hydrate-on-hover)             | ينطلق عندما يمر مؤشر الفأرة فوق المنطقة المحددة                       |
| [`hydrate on immediate`](#hydrate-on-immediate)     | ينطلق فور انتهاء عرض المحتوى غير المؤجل                               |
| [`hydrate on timer`](#hydrate-on-timer)             | ينطلق بعد مدة محددة                                                   |

#### `hydrate on idle`

يحمّل الـ trigger `hydrate on idle` الـ dependencies الخاصة بالـ deferrable view ويعمل hydrate للمحتوى بمجرد وصول المتصفح إلى حالة (state) الخمول، اعتمادًا على `requestIdleCallback`.

يمكنك اختياريًا تحديد مهلة بالملّي ثانية تُمرَّر إلى [`requestIdleCallback`](https://developer.mozilla.org/docs/Web/API/Window/requestIdleCallback). إذا لم يجدول المتصفح الـ callback في وقت قريب بما يكفي، فسيُنفَّذ العمل في موعد لا يتجاوز المهلة المحددة.

```angular-html
@defer (hydrate on idle) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}

<!-- With a 500ms timeout -->
@defer (hydrate on idle(500)) {
  <large-cmp />
}
```

#### `hydrate on viewport`

يحمّل الـ trigger `hydrate on viewport` الـ dependencies الخاصة بالـ deferrable view ويعمل hydrate للجزء المقابل من صفحة التطبيق عندما يدخل المحتوى المحدد إلى الـ viewport، باستخدام
[الـ Intersection Observer API](https://developer.mozilla.org/docs/Web/API/Intersection_Observer_API).

```angular-html
@defer (hydrate on viewport) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

#### `hydrate on interaction`

يحمّل الـ trigger `hydrate on interaction` الـ dependencies الخاصة بالـ deferrable view ويعمل hydrate للمحتوى عندما يتفاعل المستخدم مع العنصر (element) المحدد عبر
الحدث `click` أو `keydown`.

```angular-html
@defer (hydrate on interaction) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

#### `hydrate on hover`

يحمّل الـ trigger `hydrate on hover` الـ dependencies الخاصة بالـ deferrable view ويعمل hydrate للمحتوى عندما يمر مؤشر الفأرة فوق المنطقة المشغِّلة عبر
حدثَي `mouseover` و`focusin`.

```angular-html
@defer (hydrate on hover) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

#### `hydrate on immediate`

يحمّل الـ trigger `hydrate on immediate` الـ dependencies الخاصة بالـ deferrable view ويعمل hydrate للمحتوى فورًا. وهذا يعني أن الكتلة المؤجلة تُحمَّل بمجرد
انتهاء عرض كل المحتوى الآخر غير المؤجل.

```angular-html
@defer (hydrate on immediate) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

#### `hydrate on timer`

يحمّل الـ trigger `hydrate on timer` الـ dependencies الخاصة بالـ deferrable view ويعمل hydrate للمحتوى بعد مدة محددة.

```angular-html
@defer (hydrate on timer(500ms)) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

يجب تحديد معامل (parameter) المدة بالملّي ثانية (`ms`) أو بالثواني (`s`).

### `hydrate when`

يقبل الـ trigger `hydrate when` تعبيرًا (expression) شرطيًا مخصصًا، ويحمّل الـ dependencies الخاصة بالـ deferrable view ويعمل hydrate للمحتوى عندما
تصبح قيمة الشرط صحيحة (truthy).

```angular-html
@defer (hydrate when condition) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

NOTE: لا تنطلق شروط `hydrate when` إلا عندما تكون كتلتها هي أعلى كتلة `@defer` dehydrated. فالشرط المقدَّم للـ trigger
محدد في الـ component الأب (parent)، الذي يجب أن يكون موجودًا قبل أن يمكن إطلاقه. وإذا كانت الكتلة الأب dehydrated، فلن يتمكن Angular
بعدُ من تقييم ذلك التعبير.

### `hydrate never`

يتيح `hydrate never` للمستخدمين تحديد أن المحتوى في كتلة defer يجب أن يبقى dehydrated إلى أجل غير مسمى، فيصبح عمليًا محتوى
ثابتًا (static). لاحظ أن هذا ينطبق على العرض الأولي فقط. ففي أثناء أي client-side rendering لاحق، ستظل كتلة `@defer` التي تحمل `hydrate never`
تجلب الـ dependencies، لأن الـ hydration لا ينطبق إلا على التحميل الأولي للمحتوى الذي عُرض عبر الـ server-side rendering. في المثال أدناه، ستحمّل عمليات الـ client-side rendering
اللاحقة الـ dependencies الخاصة بكتلة `@defer` عند دخولها الـ viewport.

```angular-html
@defer (on viewport; hydrate never) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

NOTE: يمنع استخدام `hydrate never` الـ hydration للشجرة الفرعية المتداخلة (nested) بأكملها تحت كتلة `@defer` المعنية. ولا ينطلق أي trigger `hydrate` آخر للمحتوى المتداخل تحت تلك الكتلة.

## الـ hydrate triggers إلى جانب الـ triggers العادية {#hydrate-triggers-alongside-regular-triggers}

الـ hydrate triggers هي triggers إضافية تُستخدم إلى جانب الـ triggers العادية على كتلة `@defer`. والـ hydration تحسين للتحميل الأولي، ما يعني أن الـ hydrate triggers لا تنطبق إلا على ذلك التحميل الأولي. أما أي client-side rendering لاحق فسيظل يستخدم الـ trigger العادي.

```angular-html
@defer (on idle; hydrate on interaction) {
  <example-cmp />
} @placeholder {
  <div>Example Placeholder</div>
}
```

في هذا المثال، ينطبق `hydrate on interaction` عند التحميل الأولي. وسيُطلق الـ hydration عند التفاعل مع الـ component `<example-cmp />`. أما في أي تحميل لاحق للصفحة يعتمد على الـ client-side rendering، مثلًا عندما ينقر المستخدم على routerLink يحمّل صفحة تحتوي على هذا الـ component، فسينطبق `on idle`.

## كيف يعمل الـ incremental hydration مع كتل `@defer` المتداخلة؟ {#how-does-incremental-hydration-work-with-nested-defer-blocks}

نظام الـ components والـ dependencies في Angular هرمي، ما يعني أن عمل hydrate لأي component يتطلب أن يعمل Angular hydrate أيضًا لجميع الـ components الأب (parent) التي تحتويه. لذا إذا أُطلق الـ hydration لكتلة `@defer` الابن (child) ضمن مجموعة متداخلة (nested) من كتل `@defer` dehydrated، فإن الـ hydration يُطلق من أعلى كتلة `@defer` dehydrated نزولًا إلى الابن الذي أُطلق له، وينطلق بهذا الترتيب.

```angular-html
@defer (hydrate on interaction) {
  <parent-block-cmp />
  @defer (hydrate on hover) {
    <child-block-cmp />
  } @placeholder {
    <div>Child placeholder</div>
  }
} @placeholder {
  <div>Parent Placeholder</div>
}
```

في المثال أعلاه، يؤدي تمرير المؤشر فوق كتلة `@defer` المتداخلة إلى إطلاق الـ hydration. يعمل Angular hydrate أولًا لكتلة `@defer` الأب التي تحتوي على `<parent-block-cmp />`، ثم لكتلة `@defer` الابن التي تحتوي على `<child-block-cmp />` بعدها.

## القيود {#constraints}

للـ incremental hydration القيود نفسها التي للـ hydration للتطبيق الكامل، ومنها القيود على التعامل المباشر مع الـ DOM واشتراط بنية HTML صالحة. راجع قسم [قيود دليل الـ hydration](guide/hydration#constraints) لمزيد من التفاصيل.

## هل ما زلت بحاجة إلى تحديد كتل `@placeholder`؟ {#do-i-still-need-to-specify-placeholder-blocks}

نعم. لا يُستخدم محتوى كتلة `@placeholder` في الـ incremental hydration، لكن `@placeholder` ما زالت ضرورية لحالات الـ client-side rendering اللاحقة. فإذا لم يكن محتواك في الـ route الذي كان جزءًا من التحميل الأولي، فإن أي انتقال إلى الـ route الذي يحتوي على محتوى كتلة `@defer` يعرضه كأي كتلة `@defer` عادية. ولذلك تُعرض `@placeholder` في حالات الـ client-side rendering هذه.
