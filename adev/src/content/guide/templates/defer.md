# التحميل المؤجل باستخدام `@defer`

الـ deferrable views، وتُعرف أيضًا بكتل `@defer`، تقلل حجم الـ bundle الأولي لتطبيقك عبر تأجيل تحميل الشيفرة غير الضرورية تمامًا للعرض الأولي للصفحة. وينتج عن ذلك غالبًا تحميل أولي أسرع وتحسّن في Core Web Vitals (CWV)، وبخاصة Largest Contentful Paint (LCP) وTime to First Byte (TTFB).

لاستخدام هذه الميزة، يمكنك بأسلوب تصريحي (declarative) تغليف جزء من الـ template داخل كتلة @defer:

```angular-html
@defer {
  <large-component />
}
```

تُفصل شيفرة أي component وdirective وpipe داخل كتلة `@defer` في ملف JavaScript مستقل، ولا تُحمَّل إلا عند الحاجة، بعد عرض بقية الـ template.

تدعم الـ deferrable views مجموعة متنوعة من الـ triggers وخيارات الجلب المسبق، وكتلًا فرعية لإدارة حالات (state) الـ placeholder والتحميل والخطأ.

## ما الـ dependencies التي تُؤجَّل؟ {#which-dependencies-are-deferred}

يمكن تأجيل الـ components والـ directives والـ pipes وأي أنماط CSS خاصة بالـ components عند تحميل التطبيق.

لكي تُؤجَّل الـ dependencies داخل كتلة `@defer`، يجب أن تستوفي شرطين:

1. **أن تكون standalone.** لا يمكن تأجيل الـ dependencies التي ليست standalone، وتظل تُحمَّل بأسلوب eager، حتى لو كانت داخل كتل `@defer`.
1. **ألا يُشار إليها خارج كتل `@defer` في الملف نفسه.** إذا أُشير إليها خارج كتلة `@defer` أو أُشير إليها في الـ queries الخاصة بـ ViewChild، فستُحمَّل الـ dependencies بأسلوب eager.

ولا يلزم أن تكون الـ dependencies _غير المباشرة (transitive)_ للـ components والـ directives والـ pipes المستخدمة في كتلة `@defer` standalone بالضرورة، إذ يمكن أن تبقى الـ dependencies غير المباشرة مصرَّحًا عنها في `NgModule` وتشارك في التحميل المؤجل.

يُنتج المصرِّف (compiler) في Angular عبارة (statement) [استيراد ديناميكي](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) لكل component وdirective وpipe مستخدم في كتلة `@defer`. ويُعرض المحتوى الرئيسي للكتلة بعد اكتمال جميع عمليات الاستيراد. ولا يضمن Angular أي ترتيب معين لعمليات الاستيراد هذه.

## كيفية إدارة المراحل المختلفة للتحميل المؤجل {#how-to-manage-different-stages-of-deferred-loading}

تحتوي كتل `@defer` على عدة كتل فرعية تتيح لك التعامل بسلاسة مع المراحل المختلفة في عملية التحميل المؤجل.

### `@defer`

هذه هي الكتلة الأساسية التي تحدد جزء المحتوى الذي يُحمَّل بأسلوب lazy. وهي لا تُعرض في البداية، إذ يُحمَّل المحتوى المؤجل ويُعرض فور حدوث [الـ trigger](#controlling-deferred-content-loading-with-triggers) المحدد أو تحقق شرط `when`.

افتراضيًا، تُشغَّل كتلة `@defer` عندما تصبح حالة (state) المتصفح [خاملة (idle)](/guide/templates/defer#idle).

```angular-html
@defer {
  <large-component />
}
```

### عرض محتوى الـ placeholder باستخدام `@placeholder` {#show-placeholder-content-with-placeholder}

افتراضيًا، لا تعرض كتل التأجيل أي محتوى قبل تشغيلها.

`@placeholder` كتلة اختيارية تحدد المحتوى الذي يُعرض قبل تشغيل كتلة `@defer`.

```angular-html
@defer {
  <large-component />
} @placeholder {
  <p>Placeholder content</p>
}
```

ومع أنها اختيارية، فقد تتطلب بعض الـ triggers وجود `@placeholder` أو [الـ template reference variable](/guide/templates/variables#template-reference-variables) لكي تعمل. راجع قسم [الـ triggers](#controlling-deferred-content-loading-with-triggers) لمزيد من التفاصيل.

يُحِلّ Angular المحتوى الرئيسي محل محتوى الـ placeholder فور اكتمال التحميل. يمكنك استخدام أي محتوى في قسم الـ placeholder، بما في ذلك HTML العادي والـ components والـ directives والـ pipes. تذكّر أن _الـ dependencies الخاصة بكتلة الـ placeholder تُحمَّل بأسلوب eager_.

تقبل كتلة `@placeholder` معاملًا (parameter) اختياريًا يحدد الحد الأدنى `minimum` من الوقت الذي ينبغي أن يظل فيه الـ placeholder ظاهرًا بعد أول عرض لمحتواه.

```angular-html
@defer {
  <large-component />
} @placeholder (minimum 500ms) {
  <p>Placeholder content</p>
}
```

يُحدَّد المعامل `minimum` بوحدات زمنية من الملّي ثانية (ms) أو الثواني (s). يمكنك استخدامه لمنع الوميض السريع لمحتوى الـ placeholder في حال جُلبت الـ dependencies المؤجلة بسرعة.

### عرض محتوى التحميل باستخدام `@loading` {#show-loading-content-with-loading}

كتلة `@loading` كتلة اختيارية تتيح لك تحديد المحتوى الذي يُعرض أثناء تحميل الـ dependencies المؤجلة. وهي تحل محل كتلة `@placeholder` فور بدء التحميل.

```angular-html
@defer {
  <large-component />
} @loading {
  <img alt="loading..." src="loading.gif" />
} @placeholder {
  <p>Placeholder content</p>
}
```

وتُحمَّل الـ dependencies الخاصة بها بأسلوب eager (كما هو الحال مع `@placeholder`).

تقبل كتلة `@loading` معاملين (parameter) اختياريين يساعدان على منع الوميض السريع للمحتوى الذي قد يحدث عندما تُجلب الـ dependencies المؤجلة بسرعة:

- `minimum` - الحد الأدنى من الوقت الذي ينبغي أن يظل فيه هذا الـ placeholder ظاهرًا
- `after` - مقدار الوقت المنتظَر بعد بدء التحميل قبل عرض الـ template الخاص بالتحميل

```angular-html
@defer {
  <large-component />
} @loading (after 100ms; minimum 1s) {
  <img alt="loading..." src="loading.gif" />
}
```

يُحدَّد كلا المعاملين بوحدات زمنية من الملّي ثانية (ms) أو الثواني (s). إضافةً إلى ذلك، يبدأ مؤقتا المعاملين كليهما فور تشغيل التحميل.

### عرض حالة الخطأ عند فشل التحميل المؤجل باستخدام `@error` {#show-error-state-when-deferred-loading-fails-with-error}

كتلة `@error` كتلة اختيارية تُعرض إذا فشل التحميل المؤجل. ومثل `@placeholder` و`@loading`، تُحمَّل الـ dependencies الخاصة بكتلة @error بأسلوب eager.

```angular-html
@defer {
  <large-component />
} @error {
  <p>Failed to load large component.</p>
}
```

## التحكم في تحميل المحتوى المؤجل باستخدام الـ triggers {#controlling-deferred-content-loading-with-triggers}

يمكنك تحديد **triggers** تتحكم في توقيت تحميل Angular للمحتوى المؤجل وعرضه.

عندما تُشغَّل كتلة `@defer`، فإنها تُحِلّ محتوى يُحمَّل بأسلوب lazy محل محتوى الـ placeholder.

يمكن تعريف عدة triggers للأحداث (event) بفصلها بفاصلة منقوطة، `;`، وستُقيَّم بوصفها شروط «أو» (OR).

هناك نوعان من الـ triggers: `on` و`when`.

### `on`

تحدد `on` شرطًا لتوقيت تشغيل كتلة `@defer`.

الـ triggers المتاحة هي كما يلي:

| الـ trigger                   | الوصف                                                |
| ----------------------------- | ---------------------------------------------------- |
| [`idle`](#idle)               | يُشغَّل عندما يكون المتصفح خاملًا. يدعم مهلة اختيارية. |
| [`viewport`](#viewport)       | يُشغَّل عندما يدخل المحتوى المحدد إلى الـ viewport      |
| [`interaction`](#interaction) | يُشغَّل عندما يتفاعل المستخدم مع العنصر المحدد        |
| [`hover`](#hover)             | يُشغَّل عندما يمر مؤشر الفأرة فوق المنطقة المحددة     |
| [`immediate`](#immediate)     | يُشغَّل فور انتهاء عرض المحتوى غير المؤجل             |
| [`timer`](#timer)             | يُشغَّل بعد مدة محددة                                 |

#### `idle`

يحمّل الـ trigger `idle` المحتوى المؤجل بمجرد وصول المتصفح إلى حالة (state) الخمول، استنادًا إلى requestIdleCallback. وهذا هو السلوك الافتراضي لكتلة التأجيل.

يمكنك اختياريًا تحديد مهلة بالملّي ثانية تُمرَّر إلى [`requestIdleCallback`](https://developer.mozilla.org/docs/Web/API/Window/requestIdleCallback). فإذا لم يجدول المتصفح الـ callback في وقت قريب بما يكفي، فسيُنفَّذ العمل في موعد لا يتجاوز المهلة المحددة.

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

يمكنك تخصيص الـ trigger `idle` بتقديم تنفيذك الخاص لـ`IdleService` وتسجيله باستخدام `provideIdleServiceWith` في الـ providers الخاصة بتطبيقك.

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

يحمّل الـ trigger `viewport` المحتوى المؤجل عندما يدخل المحتوى المحدد إلى الـ viewport، باستخدام [Intersection Observer API](https://developer.mozilla.org/docs/Web/API/Intersection_Observer_API). وقد يكون المحتوى المراقَب محتوى `@placeholder` أو مرجعًا صريحًا إلى عنصر (element).

افتراضيًا، تراقب كتلة `@defer` دخول الـ placeholder إلى الـ viewport. ويجب أن يكون للـ placeholders المستخدمة بهذه الطريقة عنصر جذر واحد.

```angular-html
@defer (on viewport) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

وبدلًا من ذلك، يمكنك تحديد [الـ template reference variable](/guide/templates/variables) في الـ template نفسه الذي توجد فيه كتلة `@defer` بوصفه العنصر الذي يُراقَب دخوله إلى الـ viewport. ويُمرَّر هذا المتغير معاملًا (parameter) إلى الـ viewport trigger.

```angular-html
<div #greeting>Hello!</div>
@defer (on viewport(greeting)) {
  <greetings-cmp />
}
```

إذا أردت تخصيص خيارات `IntersectionObserver`، فإن الـ trigger `viewport` يدعم تمرير كائن حرفي (object literal). يدعم هذا الكائن الحرفي جميع الخصائص (property) في المعامل الثاني لـ`IntersectionObserver`، باستثناء `root`. وعند استخدام صياغة الكائن الحرفي، عليك تمرير الـ trigger باستخدام الخاصية `trigger`.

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

يحمّل الـ trigger `interaction` المحتوى المؤجل عندما يتفاعل المستخدم مع العنصر (element) المحدد عبر حدثي (event) `click` أو `keydown`.

افتراضيًا، يعمل الـ placeholder بوصفه عنصر التفاعل. ويجب أن يكون للـ placeholders المستخدمة بهذه الطريقة عنصر جذر واحد.

```angular-html
@defer (on interaction) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

وبدلًا من ذلك، يمكنك تحديد [الـ template reference variable](/guide/templates/variables) في الـ template نفسه الذي توجد فيه كتلة `@defer` بوصفه العنصر الذي تُراقَب التفاعلات معه. ويُمرَّر هذا المتغير معاملًا (parameter) إلى الـ interaction trigger.

```angular-html
<div #greeting>Hello!</div>
@defer (on interaction(greeting)) {
  <greetings-cmp />
}
```

#### `hover`

يحمّل الـ trigger `hover` المحتوى المؤجل عندما يمر مؤشر الفأرة فوق منطقة التشغيل عبر حدثي (event) `mouseover` و`focusin`.

افتراضيًا، يعمل الـ placeholder بوصفه عنصر (element) التفاعل. ويجب أن يكون للـ placeholders المستخدمة بهذه الطريقة عنصر جذر واحد.

```angular-html
@defer (on hover) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

وبدلًا من ذلك، يمكنك تحديد [الـ template reference variable](/guide/templates/variables) في الـ template نفسه الذي توجد فيه كتلة `@defer` بوصفه العنصر الذي يمر المؤشر فوقه. ويُمرَّر هذا المتغير معاملًا (parameter) إلى الـ hover trigger.

```angular-html
<div #greeting>Hello!</div>
@defer (on hover(greeting)) {
  <greetings-cmp />
}
```

#### `immediate`

يحمّل الـ trigger `immediate` المحتوى المؤجل على الفور. ويعني ذلك أن الكتلة المؤجلة تُحمَّل بمجرد انتهاء عرض كل المحتوى الآخر غير المؤجل.

```angular-html
@defer (on immediate) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

#### `timer`

يحمّل الـ trigger `timer` المحتوى المؤجل بعد مدة محددة.

```angular-html
@defer (on timer(500ms)) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

يجب تحديد معامل (parameter) المدة بالملّي ثانية (`ms`) أو الثواني (`s`).

### `when`

يقبل الـ trigger `when` تعبيرًا (expression) شرطيًا مخصصًا، ويحمّل المحتوى المؤجل عندما تصبح قيمة الشرط صحيحة منطقيًا (truthy).

```angular-html
@defer (when condition) {
  <large-cmp />
} @placeholder {
  <div>Large component placeholder</div>
}
```

هذه عملية تحدث مرة واحدة، فكتلة `@defer` لا تعود إلى الـ placeholder إذا تغيرت قيمة الشرط إلى قيمة خاطئة منطقيًا (falsy) بعد أن كانت صحيحة منطقيًا.

## الجلب المسبق للبيانات باستخدام `prefetch` {#prefetching-data-with-prefetch}

إضافةً إلى تحديد شرط يقرر توقيت عرض المحتوى المؤجل، يمكنك اختياريًا تحديد **trigger للجلب المسبق**. يتيح لك هذا الـ trigger تحميل JavaScript المرتبط بكتلة `@defer` قبل عرض المحتوى المؤجل.

يتيح الجلب المسبق سلوكيات أكثر تقدمًا، مثل السماح لك ببدء الجلب المسبق للموارد قبل أن يرى المستخدم كتلة التأجيل أو يتفاعل معها فعليًا، ما دام من المحتمل أن يتفاعل معها قريبًا، مما يجعل الموارد متاحة بشكل أسرع.

يمكنك تحديد الـ trigger الخاص بالجلب المسبق بطريقة مشابهة للـ trigger الرئيسي للكتلة، لكن مسبوقًا بالكلمة المفتاحية `prefetch`. ويُفصل بين الـ trigger الرئيسي للكتلة والـ trigger الخاص بالجلب المسبق بمحرف الفاصلة المنقوطة (`;`).

في المثال أدناه، يبدأ الجلب المسبق عندما يصبح المتصفح خاملًا، ولا تُعرض محتويات الكتلة إلا بعد أن يتفاعل المستخدم مع الـ placeholder.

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

يوفر Angular الـ APIs الخاصة بـ TestBed لتبسيط عملية اختبار كتل `@defer` وتشغيل الحالات (state) المختلفة أثناء الاختبار. افتراضيًا، تعمل كتل `@defer` في الاختبارات كما تتصرف كتلة التأجيل في تطبيق حقيقي. وإذا أردت الانتقال بين الحالات يدويًا، فيمكنك تغيير سلوك كتلة التأجيل إلى `Manual` في إعدادات TestBed.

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

كتل `@defer` متوافقة مع الـ components والـ directives والـ pipes من نوع standalone وكذلك المعتمدة على NgModule. لكن **لا يمكن تأجيل سوى الـ components والـ directives والـ pipes من نوع standalone**. فالـ dependencies المعتمدة على NgModule لا تُؤجَّل، وتُضمَّن في الـ bundle الذي يُحمَّل بأسلوب eager.

## التوافق بين كتل `@defer` والـ Hot Module Reload (HMR) {#compatibility-between-defer-blocks-and-hot-module-reload-hmr}

عندما يكون الـ Hot Module Replacement (HMR) مفعّلًا، تُجلب جميع أجزاء (chunks) كتل `@defer` بأسلوب eager، متجاوزةً أي triggers مضبوطة. لاستعادة سلوك الـ triggers المعتاد، يجب عليك تعطيل HMR بتشغيل تطبيقك مع خيار سطر الأوامر `--no-hmr`.

## كيف تعمل `@defer` مع الـ SSR والـ SSG؟ {#how-does-defer-work-with-server-side-rendering-ssr-and-static-site-generation-ssg}

افتراضيًا، عند عرض تطبيق على الخادم (server) باستخدام SSR أو SSG، تعرض كتل التأجيل دائمًا `@placeholder` الخاص بها (أو لا شيء إذا لم يُحدَّد placeholder)، ولا تُستدعى الـ triggers. أما على جهة العميل (client)، فيعمل Angular hydrate لمحتوى `@placeholder` وتُفعَّل الـ triggers.

لعرض المحتوى الرئيسي لكتل `@defer` على الخادم (في كل من SSR وSSG)، يمكنك تفعيل [ميزة الـ incremental hydration](/guide/incremental-hydration) وضبط الـ triggers من نوع `hydrate` للكتل التي تحتاج إليها.

## ملفات التجميع والأجزاء التي تُحمَّل بأسلوب lazy {#barrel-files-and-lazy-chunks}

إذا كنت تستخدم `@defer` لكنك لا ترى جزءًا (chunk) منفصلًا يُحمَّل بأسلوب lazy في مخرجات البناء، فتحقق من طريقة استيرادك للـ component المؤجل. فالاستيراد عبر ملف تجميع `index.ts` (barrel file) سبب شائع، إذ ترى الـ bundlers ملف التجميع بوصفه module واحدًا وتبقي كل صادراته معًا، فينتهي المطاف بالـ component في الـ bundle الرئيسي بصرف النظر عن `@defer`.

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

الحل بسيط، وهو الاستيراد مباشرةً من ملف الـ component نفسه:

```typescript
import {HeavyComponent} from './heavy.component';
```

وهذا يكفي لكي يفصله الـ bundler في جزء خاص به ويحمّله بأسلوب lazy عند انطلاق الـ trigger.

## أفضل الممارسات لتأجيل الـ views {#best-practices-for-deferring-views}

### تجنّب التحميل المتتالي مع كتل `@defer` المتداخلة {#avoid-cascading-loads-with-nested-defer-blocks}

عندما تكون لديك كتل `@defer` متداخلة (nested)، ينبغي أن تكون لها triggers مختلفة لتجنب تحميلها في الوقت نفسه، إذ يسبب ذلك طلبات (request) متتالية وقد يؤثر سلبًا على أداء تحميل الصفحة.

### تجنّب انزياحات التخطيط {#avoid-layout-shifts}

تجنّب تأجيل الـ components الظاهرة في الـ viewport الخاص بالمستخدم عند التحميل الأولي. فقد يؤثر ذلك سلبًا على Core Web Vitals بالتسبب في زيادة الانزياح التراكمي للتخطيط (CLS).

وفي حال كان ذلك ضروريًا، فتجنب الـ triggers `immediate` و`timer` و`viewport` وكذلك الـ triggers المخصصة من نوع `when` التي تؤدي إلى تحميل المحتوى أثناء العرض الأولي للصفحة.

### ضع إمكانية الوصول في الحسبان {#keep-accessibility-in-mind}

عند استخدام كتل `@defer`، راعِ تأثيرها على المستخدمين الذين يعتمدون على التقنيات المساعدة مثل قارئات الشاشة.
فقارئات الشاشة التي تركز على قسم مؤجل ستقرأ في البداية محتوى الـ placeholder أو محتوى التحميل، لكنها قد لا تعلن التغييرات عند تحميل المحتوى المؤجل.

لضمان إعلان تغييرات المحتوى المؤجل لقارئات الشاشة، يمكنك تغليف كتلة `@defer` في عنصر (element) يحتوي على منطقة حية (live region):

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

يضمن ذلك إعلان التغييرات للمستخدم عند حدوث الانتقالات (الـ placeholder &rarr; التحميل &rarr; المحتوى/الخطأ).
