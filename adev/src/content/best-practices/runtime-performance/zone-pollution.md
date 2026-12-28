# معالجة تلوّث المنطقة

**Zone.js** هي آلية إشعار يستخدمها Angular للكشف عن اللحظة التي قد تكون فيها حالة التطبيق قد تغيرت. فهي تلتقط العمليات غير المتزامنة مثل `setTimeout` وطلبات الشبكة ومستمعي الأحداث (event listeners). ويجدول Angular كشف التغييرات (change detection) بناءً على الإشعارات الواردة من Zone.js.

في بعض الحالات لا تُجري [المهام (tasks)](https://developer.mozilla.org/docs/Web/API/HTML_DOM_API/Microtask_guide#tasks) أو [المهام الدقيقة (microtasks)](https://developer.mozilla.org/docs/Web/API/HTML_DOM_API/Microtask_guide#microtasks) المجدولة أي تغييرات في نموذج البيانات، مما يجعل تشغيل كشف التغييرات غير ضروري. ومن الأمثلة الشائعة:

- `requestAnimationFrame` أو `setTimeout` أو `setInterval`
- جدولة المهام أو المهام الدقيقة بواسطة مكتبات خارجية

يتناول هذا القسم كيفية تحديد مثل هذه الحالات، وكيفية تشغيل الشيفرة خارج منطقة Angular (Angular zone) لتجنب استدعاءات كشف التغييرات غير الضرورية.

## تحديد استدعاءات كشف التغييرات غير الضرورية {#identifying-unnecessary-change-detection-calls}

يمكنك اكتشاف استدعاءات كشف التغييرات غير الضرورية باستخدام Angular DevTools. وغالبًا ما تظهر على شكل أشرطة متتالية في المخطط الزمني لمحلل الأداء (profiler) يكون مصدرها `setTimeout` أو `setInterval` أو `requestAnimationFrame` أو معالج أحداث. وعندما تكون استدعاءاتك لهذه الواجهات البرمجية داخل تطبيقك محدودة، فعادةً ما يكون سبب استدعاء كشف التغييرات مكتبة خارجية.

<img alt="معاينة محلل الأداء في Angular DevTools تظهر تلوّث المنطقة" src="assets/images/best-practices/runtime-performance/zone-pollution.png">

في الصورة أعلاه، توجد سلسلة من استدعاءات كشف التغييرات التي أطلقتها معالجات أحداث مرتبطة بعنصر. وهذا تحدٍّ شائع عند استخدام مكوّنات خارجية ليست أصلية في Angular، لا تغيّر السلوك الافتراضي لـ `NgZone`.

## تشغيل المهام خارج `NgZone` {#run-tasks-outside-ngzone}

في مثل هذه الحالات، يمكنك توجيه Angular إلى تجنب استدعاء كشف التغييرات للمهام التي تجدولها قطعة معينة من الشيفرة باستخدام [NgZone](/api/core/NgZone).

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

يوجّه المقتطف السابق Angular إلى استدعاء `setInterval` خارج منطقة Angular وتخطي تشغيل كشف التغييرات بعد تنفيذ `pollForUpdates`.

عادةً ما تتسبب المكتبات الخارجية في إطلاق دورات غير ضرورية من كشف التغييرات عندما تُستدعى واجهاتها البرمجية داخل منطقة Angular. وتؤثر هذه الظاهرة بشكل خاص في المكتبات التي تضبط مستمعي الأحداث أو تبدأ مهام أخرى (مثل المؤقتات وطلبات XHR وما إلى ذلك). تجنب هذه الدورات الإضافية باستدعاء الواجهات البرمجية للمكتبة خارج منطقة Angular:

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

تشغيل `Plotly.newPlot('chart', data);` داخل `runOutsideAngular` يوجّه إطار العمل إلى أنه لا ينبغي له تشغيل كشف التغييرات بعد تنفيذ المهام التي جدولها منطق التهيئة.

على سبيل المثال، إذا أضافت `Plotly.newPlot('chart', data)` مستمعي أحداث إلى عنصر DOM، فإن Angular لا يشغّل كشف التغييرات بعد تنفيذ معالجاتها.

لكن أحيانًا قد تحتاج إلى الاستماع إلى أحداث ترسلها واجهات برمجية خارجية. في مثل هذه الحالات، من المهم أن تتذكر أن دوال الاستماع إلى تلك الأحداث ستُنفَّذ أيضًا خارج منطقة Angular إذا كان منطق التهيئة قد نُفِّذ هناك:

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

إذا كنت بحاجة إلى إرسال أحداث إلى المكوّنات الأب وتنفيذ منطق محدد لتحديث العرض (view)، فينبغي أن تفكر في العودة إلى منطقة Angular لتوجيه إطار العمل إلى تشغيل كشف التغييرات، أو أن تشغّل كشف التغييرات يدويًا:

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

قد يظهر أيضًا سيناريو إرسال الأحداث خارج منطقة Angular. ومن المهم أن تتذكر أن إطلاق كشف التغييرات (يدويًا على سبيل المثال) قد يؤدي إلى إنشاء العروض أو تحديثها خارج منطقة Angular.
