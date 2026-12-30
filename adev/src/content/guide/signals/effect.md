# الـ effects

تكمن فائدة الـ signals في أنها تُعلم المستهلكين (consumer) المهتمين بها عندما تتغير. و**الـ effect** عملية تُنفَّذ كلما تغيرت قيمة signal واحد أو أكثر. يمكنك إنشاء effect باستخدام الدالة `effect`:

```ts
import {effect} from '@angular/core';

effect(() => {
  console.log(`The current count is: ${count()}`);
});
```

تعمل الـ effects دائمًا **مرة واحدة على الأقل.** وعندما يعمل effect، فإنه يتتبّع أي قراءات لقيم الـ signals. وكلما تغيرت أيٌّ من قيم هذه الـ signals، يعمل الـ effect من جديد. وعلى غرار الـ computed signals، تتتبّع الـ effects الـ dependencies الخاصة بها ديناميكيًا، ولا تتتبّع إلا الـ signals التي قُرئت في آخر تنفيذ.

تُنفَّذ الـ effects دائمًا **بشكل غير متزامن** (asynchronous)، أثناء عملية الـ change detection.

## حالات استخدام الـ effects {#use-cases-for-effects}

ينبغي أن تكون الـ effects آخر API تلجأ إليه. فضّل دائمًا `computed()` للقيم المشتقة و`linkedSignal()` للقيم التي يمكن اشتقاقها وتعيينها يدويًا معًا. وإذا وجدت نفسك تنسخ البيانات من signal إلى آخر باستخدام effect، فهذه علامة على أنه ينبغي نقل مصدر الحقيقة إلى مستوى أعلى واستخدام `computed()` أو `linkedSignal()` بدلًا من ذلك. وأنسب استخدام للـ effects هو مزامنة حالة (state) الـ signals مع الـ APIs الأمرية (imperative) التي لا تعتمد على الـ signals.

TIP: لا توجد حالات يكون فيها استخدام الـ effect جيدًا، بل حالات يكون فيها مناسبًا فحسب.

- تسجيل قيم الـ signals، سواء لأغراض التحليلات أو بوصفه أداة لتصحيح الأخطاء.
- إبقاء البيانات متزامنة مع أنواع مختلفة من التخزين: `window.localStorage`، وتخزين الجلسة (session storage)، وملفات تعريف الارتباط (cookies)، وغيرها.
- إضافة سلوك DOM مخصص لا يمكن التعبير عنه بصياغة (syntax) الـ template.
- تنفيذ عرض مخصص على عنصر `<canvas>`، أو مكتبة رسوم بيانية، أو مكتبة واجهة مستخدم أخرى من طرف ثالث.

<docs-callout critical title="متى لا تستخدم الـ effects">
تجنّب استخدام الـ effects لنشر تغييرات الحالة. فقد يؤدي ذلك إلى أخطاء `ExpressionChangedAfterItHasBeenChecked`، أو تحديثات دائرية لا نهائية، أو دورات غير ضرورية من الـ change detection.

وبدلًا من ذلك، استخدم الـ signals من نوع `computed` لتمثيل الحالة التي تعتمد على حالة أخرى.
</docs-callout>

## الـ injection context {#injection-context}

افتراضيًا، لا يمكنك إنشاء `effect()` إلا داخل [injection context](guide/di/dependency-injection-context) (حيث يمكنك الوصول إلى الدالة `inject`). وأسهل طريقة لتلبية هذا الشرط هي استدعاء `effect` داخل `constructor` الخاص بالـ component أو الـ directive أو الـ service:

```ts
@Component(/* ... */)
export class EffectiveCounter {
  readonly count = signal(0);

  constructor() {
    // Register a new effect.
    effect(() => {
      console.log(`The count is: ${this.count()}`);
    });
  }
}
```

لإنشاء effect خارج الـ constructor، يمكنك تمرير `Injector` إلى `effect` عبر خياراته:

```ts
@Component(/* ... */)
export class EffectiveCounter {
  readonly count = signal(0);
  private injector = inject(Injector);

  initializeLogging(): void {
    effect(
      () => {
        console.log(`The count is: ${this.count()}`);
      },
      {injector: this.injector},
    );
  }
}
```

## تنفيذ الـ effects {#execution-of-effects}

يعرّف Angular ضمنيًا سلوكين للـ effects بحسب السياق الذي أُنشئت فيه.

الـ "View Effect" هو `effect` يُنشأ في سياق إنشاء نسخة من component. ويشمل ذلك الـ effects التي تنشئها الـ services المرتبطة بالـ injectors الخاصة بالـ components.<br>
أما الـ "Root Effect" فيُنشأ في سياق إنشاء نسخة من service موفَّر في الـ root.

يرتبط تنفيذ كلا النوعين من `effect` بعملية الـ change detection.

- تُنفَّذ "View effects" _قبل_ أن تفحص عملية الـ change detection الـ component المقابل لها.
- تُنفَّذ "Root effects" قبل أن تفحص عملية الـ change detection أي component.

في كلتا الحالتين، إذا تغيرت واحدة على الأقل من الـ dependencies الخاصة بالـ effect أثناء تنفيذه، فسيعاد تشغيل الـ effect قبل المضي قدمًا في عملية الـ change detection.

## تدمير الـ effects {#destroying-effects}

عند تدمير component أو directive، ينظّف Angular تلقائيًا أي effects مرتبطة به.

يمكن إنشاء `effect` في سياقين مختلفين يؤثران في توقيت تدميره:

- يُدمَّر "View effect" عند تدمير الـ component.
- يُدمَّر "Root effect" عند تدمير التطبيق.

تُرجع الـ effects كائن `EffectRef`. ويمكنك استخدام الدالة `destroy` الخاصة بهذا المرجع للتخلص من effect يدويًا. ويمكنك الجمع بين ذلك وخيار `manualCleanup` عند إنشاء effect لتعطيل التنظيف التلقائي. احرص على تدمير مثل هذه الـ effects فعليًا عندما لا تعود مطلوبة.

## دوال تنظيف الـ effects {#effect-cleanup-functions}

عند تدمير component أو directive، ينظّف Angular تلقائيًا أي effects مرتبطة به.
قد تبدأ الـ effects عمليات طويلة الأمد، وينبغي لك إلغاؤها إذا دُمِّر الـ effect أو عمل من جديد قبل انتهاء العملية الأولى. عند إنشاء effect، يمكن لدالتك (function) أن تقبل اختياريًا دالة `onCleanup` بوصفها معاملها (parameter) الأول. تتيح لك دالة `onCleanup` هذه تسجيل callback يُستدعى قبل بدء التنفيذ التالي للـ effect، أو عند تدمير الـ effect.

```ts
effect((onCleanup) => {
  const user = currentUser();

  const timer = setTimeout(() => {
    console.log(`1 second ago, the user became ${user}`);
  }, 1000);

  onCleanup(() => {
    clearTimeout(timer);
  });
});
```

## الـ side effects على عناصر DOM {#side-effects-on-dom-elements}

الدالة `effect` أداة عامة الغرض لتشغيل شيفرة استجابةً لتغيّرات الـ signals. لكنها تعمل _قبل_ أن يحدّث Angular الـ DOM. وفي بعض الحالات قد تحتاج إلى فحص الـ DOM أو تعديله يدويًا، أو إلى دمج مكتبة من طرف ثالث تتطلب وصولًا مباشرًا إلى الـ DOM.

لهذه الحالات، يمكنك استخدام `afterRenderEffect`. وهي تعمل مثل `effect`، لكنها تُنفَّذ بعد أن ينتهي Angular من العرض ويثبّت تغييراته في الـ DOM.

```ts
@Component(/* ... */)
export class MyFancyChart {
  chartData = input.required<ChartData>();
  canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  chart: ChartInstance;

  constructor() {
    // Run a single time to create the chart instance
    afterNextRender({
      write: () => {
        this.chart = initializeChart(this.canvas().nativeElement, this.chartData());
      },
    });

    // Re-run after DOM has been updated whenever `chartData` changes
    afterRenderEffect(() => {
      this.chart.updateData(this.chartData());
    });
  }
}
```

في هذا المثال تُستخدم `afterRenderEffect` لتحديث رسم بياني أنشأته مكتبة من طرف ثالث.

TIP: غالبًا لا تحتاج إلى `afterRenderEffect` للتحقق من تغيّرات الـ DOM. فالـ APIs مثل `ResizeObserver` و`MutationObserver` و`IntersectionObserver` أفضل من `effect` أو `afterRenderEffect` متى أمكن.

### مراحل العرض {#render-phases}

قد يؤثر الوصول إلى الـ DOM وتعديله في أداء تطبيقك، مثلًا عبر التسبب في عدد كبير من عمليات [إعادة التدفق (reflow)](https://developer.mozilla.org/en-US/docs/Glossary/Reflow) غير الضرورية.

ولتحسين هذه العمليات، توفّر `afterRenderEffect` أربع مراحل لتجميع الـ callbacks وتنفيذها بترتيب محسَّن.

المراحل هي:

| المرحلة          | الوصف                                                                                                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `earlyRead`      | استخدم هذه المرحلة للقراءة من الـ DOM قبل callback لاحق يكتب فيه، مثلًا لتنفيذ تخطيط مخصص لا يوفّر المتصفح دعمًا أصيلًا له. فضّل مرحلة القراءة إذا كان من الممكن تأجيل القراءة.                       |
| `write`          | استخدم هذه المرحلة للكتابة في الـ DOM. **لا** تقرأ من الـ DOM في هذه المرحلة **أبدًا**.                                                                                                     |
| `mixedReadWrite` | استخدم هذه المرحلة للقراءة من الـ DOM والكتابة فيه في الوقت نفسه. لا تستخدم هذه المرحلة أبدًا إذا كان من الممكن تقسيم العمل على المراحل الأخرى بدلًا منها.                            |
| `read`           | استخدم هذه المرحلة للقراءة من الـ DOM. **لا** تكتب في الـ DOM في هذه المرحلة **أبدًا**.                                                                                                     |

يساعد استخدام هذه المراحل على منع إعادة حساب التخطيط المتكررة (layout thrashing)، ويضمن تنفيذ عمليات DOM الخاصة بك بطريقة آمنة وفعالة.

يمكنك تحديد المراحل بتمرير كائن (object) يحتوي على callback لكل مرحلة إلى `afterRenderEffect`:

```ts
afterRenderEffect({
  earlyRead: (cleanupFn) => {
    /* ... */
  },
  write: (previousPhaseValue, cleanupFn) => {
    /* ... */
  },
  mixedReadWrite: (previousPhaseValue, cleanupFn) => {
    /* ... */
  },
  read: (previousPhaseValue, cleanupFn) => {
    /* ... */
  },
});
```

CRITICAL: إذا لم تحدد المرحلة، تُنفّذ `afterRenderEffect` الـ callbacks خلال مرحلة `mixedReadWrite`. وقد يؤدي ذلك إلى تدهور أداء التطبيق بالتسبب في عمليات إعادة تدفق إضافية في الـ DOM.

#### تنفيذ المراحل {#phase-executions}

لا يستقبل الـ callback الخاص بمرحلة `earlyRead` سوى دالة (function) التنظيف. أما كل مرحلة لاحقة فتستقبل القيمة المُرجعة من الـ callback الخاص بالمرحلة السابقة على هيئة Signal. ويمكنك استخدام ذلك لتنسيق العمل بين المراحل.

تعمل الـ effects بترتيب المراحل التالي:

1. `earlyRead`
2. `write`
3. `mixedReadWrite`
4. `read`

إذا عدّلت إحدى المراحل قيمة signal يتتبّعه `afterRenderEffect`، فستُنفَّذ المراحل المتأثرة مرة أخرى.

#### التنظيف {#cleanup}

توفّر كل مرحلة callback للتنظيف بوصفه وسيطًا (argument). وتُنفَّذ الـ callbacks الخاصة بالتنظيف عند تدمير `afterRenderEffect` أو قبل إعادة تشغيل الـ effects الخاصة بالمرحلة.

### محاذير الـ server-side rendering {#server-side-rendering-caveats}

لا تعمل `afterRenderEffect`، على غرار `afterNextRender`/`afterEveryRender`، إلا على العميل (client).

NOTE: ليس من المضمون أن تكون الـ components قد خضعت لعملية [hydration](/guide/hydration) قبل تنفيذ الـ callback. لذا يجب أن تتوخى الحذر عند قراءة الـ DOM والتخطيط أو الكتابة فيهما مباشرةً.
