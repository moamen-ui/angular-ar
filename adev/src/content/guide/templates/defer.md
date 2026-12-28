# التحميل المؤجل باستخدام `@defer`

العروض المؤجلة (deferrable views)، وتُعرف أيضًا بكتل `@defer`، تقلل حجم حزمة (bundle) تطبيقك الأولية عبر تأجيل تحميل الشيفرة غير الضرورية تمامًا للعرض الأولي للصفحة. وينتج عن ذلك غالبًا تحميل أولي أسرع وتحسّن في Core Web Vitals (CWV)، وبخاصة Largest Contentful Paint (LCP) وTime to First Byte (TTFB).

لاستخدام هذه الميزة، يمكنك بأسلوب تصريحي تغليف جزء من قالبك (template) داخل كتلة @defer:

```angular-html
@defer {
  <large-component />
}
```

تُفصل شيفرة أي مكوّنات (components) وموجّهات (directives) وأنابيب (pipes) داخل كتلة `@defer` في ملف JavaScript مستقل، ولا تُحمَّل إلا عند الحاجة، بعد عرض بقية القالب.

تدعم العروض المؤجلة مجموعة متنوعة من المشغّلات (triggers) وخيارات الجلب المسبق، وكتلًا فرعية لإدارة حالات العنصر النائب والتحميل والخطأ.

## ما التبعيات التي تُؤجَّل؟ {#which-dependencies-are-deferred}

يمكن تأجيل المكوّنات والموجّهات والأنابيب وأي أنماط CSS خاصة بالمكوّنات عند تحميل التطبيق.

لكي تُؤجَّل التبعيات (dependencies) داخل كتلة `@defer`، يجب أن تستوفي شرطين:

1. **أن تكون مستقلة (standalone).** لا يمكن تأجيل التبعيات غير المستقلة، وتظل تُحمَّل فورًا، حتى لو كانت داخل كتل `@defer`.
1. **ألا يُشار إليها خارج كتل `@defer` في الملف نفسه.** إذا أُشير إليها خارج كتلة `@defer` أو أُشير إليها في استعلامات ViewChild، فستُحمَّل التبعيات فورًا.

ولا يلزم أن تكون التبعيات _غير المباشرة (transitive)_ للمكوّنات والموجّهات والأنابيب المستخدمة في كتلة `@defer` مستقلة بالضرورة، إذ يمكن أن تبقى التبعيات غير المباشرة معلنة في `NgModule` وتشارك في التحميل المؤجل.

يُنتج مصرِّف Angular تعليمة [استيراد ديناميكي](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) لكل مكوّن وموجّه وأنبوب مستخدم في كتلة `@defer`. ويُعرض المحتوى الرئيسي للكتلة بعد اكتمال جميع عمليات الاستيراد. ولا يضمن Angular أي ترتيب معين لعمليات الاستيراد هذه.

## كيفية إدارة المراحل المختلفة للتحميل المؤجل {#how-to-manage-different-stages-of-deferred-loading}

تحتوي كتل `@defer` على عدة كتل فرعية تتيح لك التعامل بسلاسة مع المراحل المختلفة في عملية التحميل المؤجل.

### `@defer`

هذه هي الكتلة الأساسية التي تحدد جزء المحتوى الذي يُحمَّل بالتحميل الكسول. وهي لا تُعرض في البداية، إذ يُحمَّل المحتوى المؤجل ويُعرض فور حدوث [المشغّل](#controlling-deferred-content-loading-with-triggers) المحدد أو تحقق شرط `when`.

افتراضيًا، تُشغَّل كتلة `@defer` عندما تصبح حالة المتصفح [خاملة (idle)](/guide/templates/defer#idle).

```angular-html
@defer {
  <large-component />
}
```

### عرض محتوى العنصر النائب باستخدام `@placeholder` {#show-placeholder-content-with-placeholder}

افتراضيًا، لا تعرض كتل التأجيل أي محتوى قبل تشغيلها.

`@placeholder` كتلة اختيارية تحدد المحتوى الذي يُعرض قبل تشغيل كتلة `@defer`.

```angular-html
@defer {
  <large-component />
} @placeholder {
  <p>Placeholder content</p>
}
```

ومع أنها اختيارية، فقد تتطلب بعض المشغّلات وجود `@placeholder` أو [متغيّر مرجع القالب](/guide/templates/variables#template-reference-variables) لكي تعمل. راجع قسم [المشغّلات](#controlling-deferred-content-loading-with-triggers) لمزيد من التفاصيل.

يُحِلّ Angular المحتوى الرئيسي محل محتوى العنصر النائب فور اكتمال التحميل. يمكنك استخدام أي محتوى في قسم العنصر النائب، بما في ذلك HTML العادي والمكوّنات والموجّهات والأنابيب. تذكّر أن _تبعيات كتلة العنصر النائب تُحمَّل فورًا_.

تقبل كتلة `@placeholder` معاملًا اختياريًا يحدد الحد الأدنى `minimum` من الوقت الذي ينبغي أن يظل فيه العنصر النائب ظاهرًا بعد أول عرض لمحتواه.

```angular-html
@defer {
  <large-component />
} @placeholder (minimum 500ms) {
  <p>Placeholder content</p>
}
```

يُحدَّد المعامل `minimum` بوحدات زمنية من الملّي ثانية (ms) أو الثواني (s). يمكنك استخدامه لمنع الوميض السريع لمحتوى العنصر النائب في حال جُلبت التبعيات المؤجلة بسرعة.

### عرض محتوى التحميل باستخدام `@loading` {#show-loading-content-with-loading}

كتلة `@loading` كتلة اختيارية تتيح لك تحديد المحتوى الذي يُعرض أثناء تحميل التبعيات المؤجلة. وهي تحل محل كتلة `@placeholder` فور بدء التحميل.

```angular-html
@defer {
  <large-component />
} @loading {
  <img alt="loading..." src="loading.gif" />
} @placeholder {
  <p>Placeholder content</p>
}
```

وتُحمَّل تبعياتها فورًا (كما هو الحال مع `@placeholder`).

تقبل كتلة `@loading` معاملين اختياريين يساعدان على منع الوميض السريع للمحتوى الذي قد يحدث عندما تُجلب التبعيات المؤجلة بسرعة:

- `minimum` - الحد الأدنى من الوقت الذي ينبغي أن يظل فيه هذا العنصر النائب ظاهرًا
- `after` - مقدار الوقت المنتظَر بعد بدء التحميل قبل عرض قالب التحميل

```angular-html
@defer {
  <large-component />
} @loading (after 100ms; minimum 1s) {
  <img alt="loading..." src="loading.gif" />
}
```

يُحدَّد كلا المعاملين بوحدات زمنية من الملّي ثانية (ms) أو الثواني (s). إضافةً إلى ذلك، يبدأ مؤقتا المعاملين كليهما فور تشغيل التحميل.

### عرض حالة الخطأ عند فشل التحميل المؤجل باستخدام `@error` {#show-error-state-when-deferred-loading-fails-with-error}

كتلة `@error` كتلة اختيارية تُعرض إذا فشل التحميل المؤجل. ومثل `@placeholder` و`@loading`، تُحمَّل تبعيات كتلة @error فورًا.

```angular-html
@defer {
  <large-component />
} @error {
  <p>Failed to load large component.</p>
}
```

## التحكم في تحميل المحتوى المؤجل باستخدام المشغّلات {#controlling-deferred-content-loading-with-triggers}

يمكنك تحديد **مشغّلات** تتحكم في توقيت تحميل Angular للمحتوى المؤجل وعرضه.

عندما تُشغَّل كتلة `@defer`، فإنها تُحِلّ محتوى يُحمَّل بالتحميل الكسول محل محتوى العنصر النائب.

يمكن تعريف عدة مشغّلات أحداث بفصلها بفاصلة منقوطة، `;`، وستُقيَّم بوصفها شروط «أو» (OR).

هناك نوعان من المشغّلات: `on` و`when`.

### `on`

تحدد `on` شرطًا لتوقيت تشغيل كتلة `@defer`.

المشغّلات المتاحة هي كما يلي:

| المشغّل                       | الوصف                                                |
| ----------------------------- | ---------------------------------------------------- |
| [`idle`](#idle)               | يُشغَّل عندما يكون المتصفح خاملًا. يدعم مهلة اختيارية. |
| [`viewport`](#viewport)       | يُشغَّل عندما يدخل المحتوى المحدد إلى نافذة العرض      |
| [`interaction`](#interaction) | يُشغَّل عندما يتفاعل المستخدم مع العنصر المحدد        |
| [`hover`](#hover)             | يُشغَّل عندما يمر مؤشر الفأرة فوق المنطقة المحددة     |
| [`immediate`](#immediate)     | يُشغَّل فور انتهاء عرض المحتوى غير المؤجل             |
| [`timer`](#timer)             | يُشغَّل بعد مدة محددة                                 |

#### `idle`

يحمّل المشغّل `idle` المحتوى المؤجل بمجرد وصول المتصفح إلى حالة الخمول، استنادًا إلى requestIdleCallback. وهذا هو السلوك الافتراضي لكتلة التأجيل.

يمكنك اختياريًا تحديد مهلة بالملّي ثانية تُمرَّر إلى [`requestIdleCallback`](https://developer.mozilla.org/docs/Web/API/Window/requestIdleCallback). فإذا لم يجدول المتصفح دالة رد النداء (callback) في وقت قريب بما يكفي، فسيُنفَّذ العمل في موعد لا يتجاوز المهلة المحددة.

```angular-html
<!-- @defer (on idle) -->
@defer {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}

<!-- With a 500ms timeout -->
@defer (on idle(500)) {
  <large-cmp />
}
```

##### تخصيص سلوك `idle` {#customizing-idle-behavior}

يمكنك تخصيص المشغّل `idle` بتقديم تنفيذك الخاص لـ`IdleService` وتسجيله باستخدام `provideIdleServiceWith` في مزوّدي (providers) تطبيقك.

```ts
@Service()
class CustomIdleService implements IdleService {
  requestOnIdle(callback: (deadline?: IdleDeadline) => void, options?: IdleRequestOptions): number {
    // Custom idle scheduling logic can be implemented here.
    return requestIdleCallback(callback, options);
  }

  cancelOnIdle(id: number) {
    // Implement custom idle cancellation here.
  }
}

bootstrapApplication(App, {
  providers: [provideIdleServiceWith(CustomIdleService)],
});
```

#### `viewport`

يحمّل المشغّل `viewport` المحتوى المؤجل عندما يدخل المحتوى المحدد إلى نافذة العرض (viewport)، باستخدام [Intersection Observer API](https://developer.mozilla.org/docs/Web/API/Intersection_Observer_API). وقد يكون المحتوى المراقَب محتوى `@placeholder` أو مرجعًا صريحًا إلى عنصر.

افتراضيًا، تراقب كتلة `@defer` دخول العنصر النائب إلى نافذة العرض. ويجب أن يكون للعناصر النائبة المستخدمة بهذه الطريقة عنصر جذر واحد.

```angular-html
@defer (on viewport) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

وبدلًا من ذلك، يمكنك تحديد [متغيّر مرجع القالب](/guide/templates/variables) في القالب نفسه الذي توجد فيه كتلة `@defer` بوصفه العنصر الذي يُراقَب دخوله إلى نافذة العرض. ويُمرَّر هذا المتغير معاملًا إلى مشغّل viewport.

```angular-html
<div #greeting>Hello!</div>
@defer (on viewport(greeting)) {
  <greetings-cmp />
}
```

إذا أردت تخصيص خيارات `IntersectionObserver`، فإن المشغّل `viewport` يدعم تمرير كائن حرفي (object literal). يدعم هذا الكائن الحرفي جميع خصائص المعامل الثاني لـ`IntersectionObserver`، باستثناء `root`. وعند استخدام صياغة الكائن الحرفي، عليك تمرير المشغّل باستخدام الخاصية `trigger`.

```angular-html
<div #greeting>Hello!</div>

<!-- With options and a trigger -->
@defer (
  on viewport({trigger: greeting, rootMargin: '100px', scrollMargin: '50px', threshold: 0.5})
) {
  <greetings-cmp />
}

<!-- With options and an implied trigger -->
@defer (on viewport({rootMargin: '100px', scrollMargin: '50px', threshold: 0.5})) {
  <greetings-cmp />
} @placeholder {
  <div>Implied trigger</div>
}
```

#### `interaction`

يحمّل المشغّل `interaction` المحتوى المؤجل عندما يتفاعل المستخدم مع العنصر المحدد عبر حدثي `click` أو `keydown`.

افتراضيًا، يعمل العنصر النائب بوصفه عنصر التفاعل. ويجب أن يكون للعناصر النائبة المستخدمة بهذه الطريقة عنصر جذر واحد.

```angular-html
@defer (on interaction) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

وبدلًا من ذلك، يمكنك تحديد [متغيّر مرجع القالب](/guide/templates/variables) في القالب نفسه الذي توجد فيه كتلة `@defer` بوصفه العنصر الذي تُراقَب التفاعلات معه. ويُمرَّر هذا المتغير معاملًا إلى مشغّل interaction.

```angular-html
<div #greeting>Hello!</div>
@defer (on interaction(greeting)) {
  <greetings-cmp />
}
```

#### `hover`

يحمّل المشغّل `hover` المحتوى المؤجل عندما يمر مؤشر الفأرة فوق منطقة التشغيل عبر حدثي `mouseover` و`focusin`.

افتراضيًا، يعمل العنصر النائب بوصفه عنصر التفاعل. ويجب أن يكون للعناصر النائبة المستخدمة بهذه الطريقة عنصر جذر واحد.

```angular-html
@defer (on hover) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

وبدلًا من ذلك، يمكنك تحديد [متغيّر مرجع القالب](/guide/templates/variables) في القالب نفسه الذي توجد فيه كتلة `@defer` بوصفه العنصر الذي يمر المؤشر فوقه. ويُمرَّر هذا المتغير معاملًا إلى مشغّل hover.

```angular-html
<div #greeting>Hello!</div>
@defer (on hover(greeting)) {
  <greetings-cmp />
}
```

#### `immediate`

يحمّل المشغّل `immediate` المحتوى المؤجل على الفور. ويعني ذلك أن الكتلة المؤجلة تُحمَّل بمجرد انتهاء عرض كل المحتوى الآخر غير المؤجل.

```angular-html
@defer (on immediate) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

#### `timer`

يحمّل المشغّل `timer` المحتوى المؤجل بعد مدة محددة.

```angular-html
@defer (on timer(500ms)) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

يجب تحديد معامل المدة بالملّي ثانية (`ms`) أو الثواني (`s`).

### `when`

يقبل المشغّل `when` تعبيرًا شرطيًا مخصصًا، ويحمّل المحتوى المؤجل عندما تصبح قيمة الشرط صحيحة منطقيًا (truthy).

```angular-html
@defer (when condition) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

هذه عملية تحدث مرة واحدة، فكتلة `@defer` لا تعود إلى العنصر النائب إذا تغيرت قيمة الشرط إلى قيمة خاطئة منطقيًا (falsy) بعد أن كانت صحيحة منطقيًا.

## الجلب المسبق للبيانات باستخدام `prefetch` {#prefetching-data-with-prefetch}

إضافةً إلى تحديد شرط يقرر توقيت عرض المحتوى المؤجل، يمكنك اختياريًا تحديد **مشغّل جلب مسبق**. يتيح لك هذا المشغّل تحميل JavaScript المرتبط بكتلة `@defer` قبل عرض المحتوى المؤجل.

يتيح الجلب المسبق سلوكيات أكثر تقدمًا، مثل السماح لك ببدء الجلب المسبق للموارد قبل أن يرى المستخدم كتلة التأجيل أو يتفاعل معها فعليًا، ما دام من المحتمل أن يتفاعل معها قريبًا، مما يجعل الموارد متاحة بشكل أسرع.

يمكنك تحديد مشغّل الجلب المسبق بطريقة مشابهة للمشغّل الرئيسي للكتلة، لكن مسبوقًا بالكلمة المفتاحية `prefetch`. ويُفصل بين المشغّل الرئيسي للكتلة ومشغّل الجلب المسبق بمحرف الفاصلة المنقوطة (`;`).

في المثال أدناه، يبدأ الجلب المسبق عندما يصبح المتصفح خاملًا، ولا تُعرض محتويات الكتلة إلا بعد أن يتفاعل المستخدم مع العنصر النائب.

```angular-html
@defer (on interaction; prefetch on idle) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}

<!-- Prefetching with a 500ms idle timeout -->
@defer (on interaction; prefetch on idle(500)) {
  <large-cmp />
}
```

## اختبار كتل `@defer` {#testing-defer-blocks}

يوفر Angular واجهات برمجة في TestBed لتبسيط عملية اختبار كتل `@defer` وتشغيل الحالات المختلفة أثناء الاختبار. افتراضيًا، تعمل كتل `@defer` في الاختبارات كما تتصرف كتلة التأجيل في تطبيق حقيقي. وإذا أردت الانتقال بين الحالات يدويًا، فيمكنك تغيير سلوك كتلة التأجيل إلى `Manual` في إعدادات TestBed.

```angular-ts
it('should render a defer block in different states', async () => {
  // configures the defer block behavior to start in "paused" state for manual control.
  TestBed.configureTestingModule({deferBlockBehavior: DeferBlockBehavior.Manual});
  @Component({
    // ...
    template: `
      @defer {
        <large-component />
      } @placeholder {
        Placeholder
      } @loading {
        Loading...
      }
    `,
  })
  class ExampleA {}
  // Create component fixture.
  const componentFixture = TestBed.createComponent(ExampleA);
  // Retrieve the list of all defer block fixtures and get the first block.
  const deferBlockFixture = (await componentFixture.getDeferBlocks())[0];
  // Renders placeholder state by default.
  expect(componentFixture.nativeElement.innerHTML).toContain('Placeholder');
  // Render loading state and verify rendered output.
  await deferBlockFixture.render(DeferBlockState.Loading);
  expect(componentFixture.nativeElement.innerHTML).toContain('Loading');
  // Render final state and verify the output.
  await deferBlockFixture.render(DeferBlockState.Complete);
  expect(componentFixture.nativeElement.innerHTML).toContain('large works!');
});
```

## هل تعمل `@defer` مع `NgModule`؟ {#does-defer-work-with-ngmodule}

كتل `@defer` متوافقة مع المكوّنات والموجّهات والأنابيب المستقلة وكذلك المعتمدة على NgModule. لكن **لا يمكن تأجيل سوى المكوّنات والموجّهات والأنابيب المستقلة**. فالتبعيات المعتمدة على NgModule لا تُؤجَّل، وتُضمَّن في الحزمة التي تُحمَّل فورًا.

## التوافق بين كتل `@defer` وإعادة التحميل الفوري للوحدات (HMR) {#compatibility-between-defer-blocks-and-hot-module-reload-hmr}

عندما يكون الاستبدال الفوري للوحدات (Hot Module Replacement - HMR) مفعّلًا، تُجلب جميع أجزاء (chunks) كتل `@defer` فورًا، متجاوزةً أي مشغّلات مضبوطة. لاستعادة سلوك المشغّلات المعتاد، يجب عليك تعطيل HMR بتشغيل تطبيقك مع الراية `--no-hmr`.

## كيف تعمل `@defer` مع العرض من جهة الخادم (SSR) وتوليد المواقع الثابتة (SSG)؟ {#how-does-defer-work-with-server-side-rendering-ssr-and-static-site-generation-ssg}

افتراضيًا، عند عرض تطبيق على الخادم (باستخدام SSR أو SSG)، تعرض كتل التأجيل دائمًا `@placeholder` الخاص بها (أو لا شيء إذا لم يُحدَّد عنصر نائب)، ولا تُستدعى المشغّلات. أما على جهة العميل، فيخضع محتوى `@placeholder` للترطيب (hydration) وتُفعَّل المشغّلات.

لعرض المحتوى الرئيسي لكتل `@defer` على الخادم (في كل من SSR وSSG)، يمكنك تفعيل [ميزة الترطيب التدريجي](/guide/incremental-hydration) وضبط مشغّلات `hydrate` للكتل التي تحتاج إليها.

## ملفات التجميع (barrel) والأجزاء الكسولة {#barrel-files-and-lazy-chunks}

إذا كنت تستخدم `@defer` لكنك لا ترى جزءًا كسولًا منفصلًا في مخرجات البناء، فتحقق من طريقة استيرادك للمكوّن المؤجل. فالاستيراد عبر ملف تجميع (`index.ts`) سبب شائع، إذ ترى أدوات التحزيم ملف التجميع وحدةً واحدة وتبقي كل صادراته معًا، فينتهي المطاف بمكوّنك في الحزمة الرئيسية بصرف النظر عن `@defer`.

```typescript {header: "index.ts"}
export {HeavyComponent} from './heavy.component';
export {OtherComponent} from './other.component';
```

```typescript {header: "parent.component.ts"}
import {Component} from '@angular/core';
import {HeavyComponent} from './index'; // pulls in OtherComponent too

@Component({
  imports: [HeavyComponent],
  template: `@defer {
    <heavy-component />
  }`,
})
export class ParentComponent {}
```

الحل بسيط، وهو الاستيراد مباشرةً من ملف المكوّن نفسه:

```typescript
import {HeavyComponent} from './heavy.component';
```

وهذا يكفي لكي تفصله أداة التحزيم في جزء خاص به وتحمّله بالتحميل الكسول عند انطلاق المشغّل.

## أفضل الممارسات لتأجيل العروض {#best-practices-for-deferring-views}

### تجنّب التحميل المتتالي مع كتل `@defer` المتداخلة {#avoid-cascading-loads-with-nested-defer-blocks}

عندما تكون لديك كتل `@defer` متداخلة، ينبغي أن تكون لها مشغّلات مختلفة لتجنب تحميلها في الوقت نفسه، إذ يسبب ذلك طلبات متتالية وقد يؤثر سلبًا على أداء تحميل الصفحة.

### تجنّب انزياحات التخطيط {#avoid-layout-shifts}

تجنّب تأجيل المكوّنات الظاهرة في نافذة عرض المستخدم عند التحميل الأولي. فقد يؤثر ذلك سلبًا على Core Web Vitals بالتسبب في زيادة الانزياح التراكمي للتخطيط (CLS).

وفي حال كان ذلك ضروريًا، فتجنب مشغّلات `immediate` و`timer` و`viewport` ومشغّلات `when` المخصصة التي تؤدي إلى تحميل المحتوى أثناء العرض الأولي للصفحة.

### ضع إمكانية الوصول في الحسبان {#keep-accessibility-in-mind}

عند استخدام كتل `@defer`، راعِ تأثيرها على المستخدمين الذين يعتمدون على التقنيات المساعدة مثل قارئات الشاشة.
فقارئات الشاشة التي تركز على قسم مؤجل ستقرأ في البداية محتوى العنصر النائب أو محتوى التحميل، لكنها قد لا تعلن التغييرات عند تحميل المحتوى المؤجل.

لضمان إعلان تغييرات المحتوى المؤجل لقارئات الشاشة، يمكنك تغليف كتلة `@defer` في عنصر يحتوي على منطقة حية (live region):

```angular-html
<div aria-live="polite" aria-atomic="true">
  @defer (on timer(2000)) {
    <user-profile [user]="currentUser" />
  } @placeholder {
    Loading user profile...
  } @loading {
    Please wait...
  } @error {
    Failed to load profile
  }
</div>
```

يضمن ذلك إعلان التغييرات للمستخدم عند حدوث الانتقالات (العنصر النائب &rarr; التحميل &rarr; المحتوى/الخطأ).
