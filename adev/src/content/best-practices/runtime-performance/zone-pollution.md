# معالجة تلوّث المنطقة

**Zone.js** هي آلية إشعار يستخدمها Angular للكشف عن اللحظة التي قد تكون فيها حالة التطبيق (state) قد تغيرت. فهي تلتقط العمليات غير المتزامنة (asynchronous) مثل `setTimeout` وطلبات الشبكة (request) ومستمعي الأحداث (event listener). ويجدول Angular الـ change detection بناءً على الإشعارات الواردة من Zone.js.

في بعض الحالات لا تُجري [المهام (tasks)](https://developer.mozilla.org/docs/Web/API/HTML_DOM_API/Microtask_guide#tasks) أو [المهام الدقيقة (microtasks)](https://developer.mozilla.org/docs/Web/API/HTML_DOM_API/Microtask_guide#microtasks) المجدولة أي تغييرات في نموذج البيانات، مما يجعل تشغيل الـ change detection غير ضروري. ومن الأمثلة الشائعة:

- `requestAnimationFrame` أو `setTimeout` أو `setInterval`
- جدولة المهام أو المهام الدقيقة بواسطة مكتبات خارجية

يتناول هذا القسم كيفية تحديد مثل هذه الحالات، وكيفية تشغيل الشيفرة خارج منطقة Angular (Angular zone) لتجنب استدعاءات الـ change detection غير الضرورية.

## تحديد استدعاءات الـ change detection غير الضرورية {#identifying-unnecessary-change-detection-calls}

يمكنك اكتشاف استدعاءات الـ change detection غير الضرورية باستخدام Angular DevTools. وغالبًا ما تظهر على شكل أشرطة متتالية في المخطط الزمني لمحلل الأداء (profiler) يكون مصدرها `setTimeout` أو `setInterval` أو `requestAnimationFrame` أو معالج الحدث (event handler). وعندما تكون استدعاءاتك لهذه الـ APIs داخل تطبيقك محدودة، فعادةً ما يكون سبب استدعاء الـ change detection مكتبة خارجية.

<img alt="معاينة محلل الأداء في Angular DevTools تظهر تلوّث المنطقة" src="assets/images/best-practices/runtime-performance/zone-pollution.png">

في الصورة أعلاه، توجد سلسلة من استدعاءات الـ change detection التي أطلقتها معالجات أحداث مرتبطة بعنصر (element). وهذا تحدٍّ شائع عند استخدام components خارجية ليست أصلية في Angular، لا تغيّر السلوك الافتراضي لـ `NgZone`.

## تشغيل المهام خارج `NgZone` {#run-tasks-outside-ngzone}

في مثل هذه الحالات، يمكنك توجيه Angular إلى تجنب استدعاء الـ change detection للمهام التي تجدولها قطعة معينة من الشيفرة باستخدام [NgZone](/api/core/NgZone).

```ts {header:"Run outside of the Zone" , linenums}
import { Component, NgZone, OnInit, inject } from '@angular/core';

@Component(...)
class App implements OnInit {
  private ngZone = inject(NgZone);

  ngOnInit() {
    this.ngZone.runOutsideAngular(() => setInterval(pollForUpdates, 500));
  }
}
```

يوجّه المقتطف السابق Angular إلى استدعاء `setInterval` خارج منطقة Angular وتخطي تشغيل الـ change detection بعد تنفيذ `pollForUpdates`.

عادةً ما تتسبب المكتبات الخارجية في إطلاق دورات غير ضرورية من الـ change detection عندما تُستدعى الـ APIs الخاصة بها داخل منطقة Angular. وتؤثر هذه الظاهرة بشكل خاص في المكتبات التي تضبط مستمعي الأحداث (event listener) أو تبدأ مهام أخرى (مثل المؤقتات وطلبات (request) XHR وما إلى ذلك). تجنب هذه الدورات الإضافية باستدعاء الـ APIs الخاصة بالمكتبة خارج منطقة Angular:

```ts {header:"Move the plot initialization outside of the Zone" , linenums}
import { Component, NgZone, OnInit, inject } from '@angular/core';
import * as Plotly from 'plotly.js-dist-min';

@Component(...)
class App implements OnInit {
  private ngZone = inject(NgZone);

  ngOnInit() {
    this.ngZone.runOutsideAngular(() => {
      Plotly.newPlot('chart', data);
    });
  }
}
```

تشغيل `Plotly.newPlot('chart', data);` داخل `runOutsideAngular` يوجّه إطار العمل (framework) إلى أنه لا ينبغي له تشغيل الـ change detection بعد تنفيذ المهام التي جدولها منطق التهيئة.

على سبيل المثال، إذا أضافت `Plotly.newPlot('chart', data)` مستمعي أحداث إلى عنصر (element) DOM، فإن Angular لا يشغّل الـ change detection بعد تنفيذ معالجاتها (handler).

لكن أحيانًا قد تحتاج إلى الاستماع إلى أحداث تعمل APIs خارجية dispatch لها. في مثل هذه الحالات، من المهم أن تتذكر أن مستمعي تلك الأحداث ستُنفَّذ أيضًا خارج منطقة Angular إذا كان منطق التهيئة قد نُفِّذ هناك:

```ts {header:"Check whether the handler is called outside of the Zone" , linenums}
import { Component, NgZone, OnInit, output, inject } from '@angular/core';
import * as Plotly from 'plotly.js-dist-min';

@Component(...)
class App implements OnInit {
  private ngZone = inject(NgZone);

  plotlyClick = output<Plotly.PlotMouseEvent>();

  ngOnInit() {
    this.ngZone.runOutsideAngular(() => {
      this.createPlotly();
    });
  }

  private async createPlotly() {
    const plotly = await Plotly.newPlot('chart', data);

    plotly.on('plotly_click', (event: Plotly.PlotMouseEvent) => {
      // This handler will be called outside of the Angular zone because
      // the initialization logic is also called outside of the zone. To check
      // whether we're in the Angular zone, we can call the following:
      console.log(NgZone.isInAngularZone());
      this.plotlyClick.emit(event);
    });
  }
}
```

إذا كنت بحاجة إلى عمل dispatch للأحداث إلى الـ components الأب (parent) وتنفيذ منطق محدد لتحديث الـ view، فينبغي أن تفكر في العودة إلى منطقة Angular لتوجيه إطار العمل إلى تشغيل الـ change detection، أو أن تشغّل الـ change detection يدويًا:

```ts {header:"Re-enter the Angular zone when dispatching event" , linenums}
import { Component, NgZone, OnInit, output, inject } from '@angular/core';
import * as Plotly from 'plotly.js-dist-min';

@Component(...)
class App implements OnInit {
  private ngZone = inject(NgZone);

  plotlyClick = output<Plotly.PlotMouseEvent>();

  ngOnInit() {
    this.ngZone.runOutsideAngular(() => {
      this.createPlotly();
    });
  }

  private async createPlotly() {
    const plotly = await Plotly.newPlot('chart', data);

    plotly.on('plotly_click', (event: Plotly.PlotMouseEvent) => {
      this.ngZone.run(() => {
        this.plotlyClick.emit(event);
      });
    });
  }
}
```

قد يظهر أيضًا سيناريو عمل dispatch للأحداث خارج منطقة Angular. ومن المهم أن تتذكر أن إطلاق الـ change detection (يدويًا على سبيل المثال) قد يؤدي إلى إنشاء الـ views أو تحديثها خارج منطقة Angular.
