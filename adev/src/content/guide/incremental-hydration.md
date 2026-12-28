# الترطيب التدريجي

**الترطيب التدريجي (incremental hydration)** نوع متقدم من [الترطيب](guide/hydration) يمكنه ترك أجزاء من تطبيقك غير مرطَّبة، ثم تشغيل ترطيب تلك الأجزاء _تدريجيًا_ عند الحاجة إليها.

## لماذا تستخدم الترطيب التدريجي؟ {#why-use-incremental-hydration}

الترطيب التدريجي تحسين للأداء يُبنى على ترطيب التطبيق الكامل. ويمكنه إنتاج حزم أولية أصغر مع الحفاظ على تجربة للمستخدم النهائي تضاهي تجربة ترطيب التطبيق الكامل. تحسّن الحزم الأصغر أوقات التحميل الأولي، ما يقلل [تأخير الإدخال الأول (FID)](https://web.dev/fid) و[إزاحة التخطيط التراكمية (CLS)](https://web.dev/cls).

يتيح لك الترطيب التدريجي أيضًا استخدام العروض المؤجلة (`@defer`، deferrable views) لمحتوى ربما لم يكن تأجيله ممكنًا من قبل. وتحديدًا، يمكنك الآن استخدام العروض المؤجلة للمحتوى الظاهر في الجزء العلوي من الصفحة قبل التمرير. فقبل الترطيب التدريجي، كان وضع كتلة `@defer` في هذا الجزء يؤدي إلى عرض محتوى العنصر النائب (placeholder) ثم استبداله بمحتوى القالب (template) الرئيسي لكتلة `@defer`، ما يسبب إزاحة في التخطيط. أما مع الترطيب التدريجي، فيُعرض القالب الرئيسي لكتلة `@defer` دون أي إزاحة في التخطيط عند الترطيب.

## كيف تفعّل الترطيب التدريجي في Angular؟ {#how-do-you-enable-incremental-hydration-in-angular}

يمكنك تفعيل الترطيب التدريجي للتطبيقات التي تستخدم بالفعل العرض من جهة الخادم (SSR) مع الترطيب. اتبع أولًا [دليل SSR في Angular](guide/ssr) لتفعيل العرض من جهة الخادم، و[دليل الترطيب في Angular](guide/hydration) لتفعيل الترطيب.

يكون الترطيب التدريجي مفعّلًا افتراضيًا عند استخدام `provideClientHydration()`.

```ts
import {bootstrapApplication, provideClientHydration} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [provideClientHydration()],
});
```

NOTE: يعتمد الترطيب التدريجي على [إعادة تشغيل الأحداث](guide/hydration#capturing-and-replaying-events) ويفعّلها تلقائيًا. إذا كان `withEventReplay()` موجودًا بالفعل في قائمتك، فيمكنك إزالته بأمان.

لإلغاء تفعيل الترطيب التدريجي، استخدم `withNoIncrementalHydration()`:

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

## كيف يعمل الترطيب التدريجي؟ {#how-does-incremental-hydration-work}

يُبنى الترطيب التدريجي على [ترطيب](guide/hydration) التطبيق الكامل، و[العروض المؤجلة](/guide/templates/defer)، و[إعادة تشغيل الأحداث](guide/hydration#capturing-and-replaying-events). ومع الترطيب التدريجي، يمكنك إضافة مشغّلات (triggers) إضافية إلى كتل `@defer` تحدد حدود الترطيب التدريجي. تخبر إضافة مشغّل `hydrate` إلى كتلة defer إطار Angular بأن عليه تحميل تبعيات (dependencies) تلك الكتلة أثناء العرض من جهة الخادم، وعرض القالب الرئيسي بدلًا من `@placeholder`. أما عند العرض من جهة العميل، فتظل التبعيات مؤجلة، ويبقى محتوى كتلة defer غير مرطَّب إلى أن ينطلق مشغّل `hydrate` الخاص به. ويخبر ذلك المشغّل كتلة defer بأن تجلب تبعياتها وترطّب المحتوى. وأي أحداث متصفح يُطلقها المستخدم قبل الترطيب، وتحديدًا تلك التي تطابق المستمعين (listeners) المسجَّلين في مكوّنك (component)، توضع في قائمة انتظار، ثم يُعاد تشغيلها بمجرد اكتمال عملية الترطيب.

## التحكم في ترطيب المحتوى باستخدام المشغّلات {#controlling-hydration-of-content-with-triggers}

يمكنك تحديد **مشغّلات الترطيب** التي تتحكم في وقت تحميل Angular للمحتوى المؤجل وترطيبه. وهي مشغّلات إضافية يمكن استخدامها إلى جانب مشغّلات `@defer` العادية.

يمكن أن يكون لكل كتلة `@defer` عدة مشغّلات أحداث للترطيب، تفصل بينها فاصلة منقوطة (`;`). ويشغّل Angular الترطيب عندما ينطلق _أي_ من هذه المشغّلات.

هناك ثلاثة أنواع من مشغّلات الترطيب: `hydrate on` و`hydrate when` و`hydrate never`.

### `hydrate on`

يحدد `hydrate on` الشرط الذي يُشغَّل عنده ترطيب كتلة `@defer`.

المشغّلات المتاحة هي:

| المشغّل                                             | الوصف                                                                  |
| --------------------------------------------------- | ---------------------------------------------------------------------- |
| [`hydrate on idle`](#hydrate-on-idle)               | ينطلق عندما يكون المتصفح خاملًا. ويدعم مهلة اختيارية.                 |
| [`hydrate on viewport`](#hydrate-on-viewport)       | ينطلق عندما يدخل المحتوى المحدد إلى نافذة العرض (viewport)            |
| [`hydrate on interaction`](#hydrate-on-interaction) | ينطلق عندما يتفاعل المستخدم مع العنصر المحدد                          |
| [`hydrate on hover`](#hydrate-on-hover)             | ينطلق عندما يمر مؤشر الفأرة فوق المنطقة المحددة                       |
| [`hydrate on immediate`](#hydrate-on-immediate)     | ينطلق فور انتهاء عرض المحتوى غير المؤجل                               |
| [`hydrate on timer`](#hydrate-on-timer)             | ينطلق بعد مدة محددة                                                   |

#### `hydrate on idle`

يحمّل المشغّل `hydrate on idle` تبعيات العرض المؤجل ويرطّب المحتوى بمجرد وصول المتصفح إلى حالة الخمول، اعتمادًا على `requestIdleCallback`.

يمكنك اختياريًا تحديد مهلة بالملّي ثانية تُمرَّر إلى [`requestIdleCallback`](https://developer.mozilla.org/docs/Web/API/Window/requestIdleCallback). إذا لم يجدول المتصفح دالة رد النداء (callback) في وقت قريب بما يكفي، فسيُنفَّذ العمل في موعد لا يتجاوز المهلة المحددة.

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

يحمّل المشغّل `hydrate on viewport` تبعيات العرض المؤجل ويرطّب الجزء المقابل من صفحة التطبيق عندما يدخل المحتوى المحدد إلى نافذة العرض، باستخدام
[واجهة Intersection Observer البرمجية](https://developer.mozilla.org/docs/Web/API/Intersection_Observer_API).

```angular-html
@defer (hydrate on viewport) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

#### `hydrate on interaction`

يحمّل المشغّل `hydrate on interaction` تبعيات العرض المؤجل ويرطّب المحتوى عندما يتفاعل المستخدم مع العنصر المحدد عبر
الحدث `click` أو `keydown`.

```angular-html
@defer (hydrate on interaction) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

#### `hydrate on hover`

يحمّل المشغّل `hydrate on hover` تبعيات العرض المؤجل ويرطّب المحتوى عندما يمر مؤشر الفأرة فوق المنطقة المشغِّلة عبر
حدثَي `mouseover` و`focusin`.

```angular-html
@defer (hydrate on hover) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

#### `hydrate on immediate`

يحمّل المشغّل `hydrate on immediate` تبعيات العرض المؤجل ويرطّب المحتوى فورًا. وهذا يعني أن الكتلة المؤجلة تُحمَّل بمجرد
انتهاء عرض كل المحتوى الآخر غير المؤجل.

```angular-html
@defer (hydrate on immediate) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

#### `hydrate on timer`

يحمّل المشغّل `hydrate on timer` تبعيات العرض المؤجل ويرطّب المحتوى بعد مدة محددة.

```angular-html
@defer (hydrate on timer(500ms)) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

يجب تحديد معامل المدة بالملّي ثانية (`ms`) أو بالثواني (`s`).

### `hydrate when`

يقبل المشغّل `hydrate when` تعبيرًا شرطيًا مخصصًا، ويحمّل تبعيات العرض المؤجل ويرطّب المحتوى عندما
تصبح قيمة الشرط صحيحة (truthy).

```angular-html
@defer (hydrate when condition) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

NOTE: لا تنطلق شروط `hydrate when` إلا عندما تكون كتلتها هي أعلى كتلة `@defer` غير مرطَّبة. فالشرط المقدَّم للمشغّل
محدد في المكوّن الأب، الذي يجب أن يكون موجودًا قبل أن يمكن تشغيله. وإذا كانت الكتلة الأم غير مرطَّبة، فلن يتمكن Angular
بعدُ من تقييم ذلك التعبير.

### `hydrate never`

يتيح `hydrate never` للمستخدمين تحديد أن المحتوى في كتلة defer يجب أن يبقى غير مرطَّب إلى أجل غير مسمى، فيصبح عمليًا محتوى
ثابتًا. لاحظ أن هذا ينطبق على العرض الأولي فقط. ففي أثناء أي عرض لاحق من جهة العميل، ستظل كتلة `@defer` التي تحمل `hydrate never`
تجلب التبعيات، لأن الترطيب لا ينطبق إلا على التحميل الأولي للمحتوى المعروض من جهة الخادم. في المثال أدناه، ستحمّل عمليات العرض
اللاحقة من جهة العميل تبعيات كتلة `@defer` عند دخولها نافذة العرض.

```angular-html
@defer (on viewport; hydrate never) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

NOTE: يمنع استخدام `hydrate never` ترطيب الشجرة الفرعية المتداخلة بأكملها تحت كتلة `@defer` المعنية. ولا ينطلق أي مشغّل `hydrate` آخر للمحتوى المتداخل تحت تلك الكتلة.

## مشغّلات الترطيب إلى جانب المشغّلات العادية {#hydrate-triggers-alongside-regular-triggers}

مشغّلات الترطيب مشغّلات إضافية تُستخدم إلى جانب المشغّلات العادية على كتلة `@defer`. والترطيب تحسين للتحميل الأولي، ما يعني أن مشغّلات الترطيب لا تنطبق إلا على ذلك التحميل الأولي. أما أي عرض لاحق من جهة العميل فسيظل يستخدم المشغّل العادي.

```angular-html
@defer (on idle; hydrate on interaction) {
  <example-cmp />
} @placeholder {
  <div>Example Placeholder</div>
}
```

في هذا المثال، ينطبق `hydrate on interaction` عند التحميل الأولي. وسيُشغَّل الترطيب عند التفاعل مع المكوّن `<example-cmp />`. أما في أي تحميل لاحق للصفحة يُعرض من جهة العميل، مثلًا عندما ينقر المستخدم على routerLink يحمّل صفحة تحتوي على هذا المكوّن، فسينطبق `on idle`.

## كيف يعمل الترطيب التدريجي مع كتل `@defer` المتداخلة؟ {#how-does-incremental-hydration-work-with-nested-defer-blocks}

نظام المكوّنات والتبعيات في Angular هرمي، ما يعني أن ترطيب أي مكوّن يتطلب ترطيب جميع آبائه أيضًا. لذا إذا شُغّل الترطيب لكتلة `@defer` ابنة ضمن مجموعة متداخلة من كتل `@defer` غير المرطَّبة، فإن الترطيب يُشغَّل من أعلى كتلة `@defer` غير مرطَّبة نزولًا إلى الابنة التي شُغّلت، وينطلق بهذا الترتيب.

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

في المثال أعلاه، يؤدي تمرير المؤشر فوق كتلة `@defer` المتداخلة إلى تشغيل الترطيب. تُرطَّب أولًا كتلة `@defer` الأم التي تحتوي على `<parent-block-cmp />`، ثم تُرطَّب بعدها كتلة `@defer` الابنة التي تحتوي على `<child-block-cmp />`.

## القيود {#constraints}

للترطيب التدريجي القيود نفسها التي لترطيب التطبيق الكامل، ومنها القيود على التعامل المباشر مع DOM واشتراط بنية HTML صالحة. راجع قسم [قيود دليل الترطيب](guide/hydration#constraints) لمزيد من التفاصيل.

## هل ما زلت بحاجة إلى تحديد كتل `@placeholder`؟ {#do-i-still-need-to-specify-placeholder-blocks}

نعم. لا يُستخدم محتوى كتلة `@placeholder` في الترطيب التدريجي، لكن `@placeholder` ما زالت ضرورية لحالات العرض اللاحقة من جهة العميل. فإذا لم يكن محتواك في المسار (route) الذي كان جزءًا من التحميل الأولي، فإن أي انتقال إلى المسار الذي يحتوي على محتوى كتلة `@defer` يعرضه كأي كتلة `@defer` عادية. ولذلك تُعرض `@placeholder` في حالات العرض من جهة العميل هذه.
