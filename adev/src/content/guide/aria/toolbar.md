# شريط الأدوات (Toolbar)

<docs-pill-row>
  <docs-pill href="https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/" title="نمط شريط الأدوات في ARIA"/>
  <docs-pill href="/api/aria/toolbar/Toolbar" title="مرجع واجهة Toolbar البرمجية"/>
</docs-pill-row>

## نظرة عامة {#overview}

حاوية لتجميع عناصر التحكم والإجراءات المترابطة مع التنقل بلوحة المفاتيح، وتُستخدم عادةً في تنسيق النصوص وأشرطة الأدوات ولوحات الأوامر.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

## الاستخدام {#usage}

يكون شريط الأدوات في أفضل حالاته عند تجميع عناصر تحكم مترابطة يصل إليها المستخدمون بكثرة. فكّر في استخدام شريط الأدوات عندما:

- **تكون هناك إجراءات مترابطة متعددة** - لديك عدة عناصر تحكم تؤدي وظائف مترابطة (مثل أزرار تنسيق النص)
- **تكون كفاءة لوحة المفاتيح مهمة** - يستفيد المستخدمون من التنقل السريع بلوحة المفاتيح باستخدام مفاتيح الأسهم
- **تكون عناصر التحكم مجمَّعة** - تحتاج إلى تنظيم عناصر التحكم في أقسام منطقية مفصولة بفواصل
- **يكون الوصول متكررًا** - تُستخدم عناصر التحكم مرارًا ضمن سير عمل

تجنب شريط الأدوات عندما:

- تكفي مجموعة أزرار بسيطة - لمجرد إجراءين أو 3 إجراءات غير مترابطة، تكون الأزرار المنفردة أفضل
- لا تكون عناصر التحكم مترابطة - يوحي شريط الأدوات بتجميع منطقي، والعناصر غير المترابطة تربك المستخدمين
- يكون التنقل متداخلًا ومعقدًا - القوائم أو مكوّنات (components) التنقل أنسب للتسلسلات الهرمية العميقة

## الميزات {#features}

يوفر شريط الأدوات في Angular تنفيذًا يراعي إمكانية الوصول (accessibility) بالكامل، مع:

- **التنقل بلوحة المفاتيح** - تنقل بين الأدوات بمفاتيح الأسهم وHome وEnd باستخدام roving tabindex، مع احتفاظ عناصر التحكم بطريقة تفعيلها الأصلية
- **دعم قارئات الشاشة** - سمات ARIA مدمجة للتقنيات المساعدة
- **مجموعات الأدوات** - نظّم الأدوات المترابطة مثل مجموعات أزرار الاختيار أو مجموعات أزرار التبديل
- **اتجاه مرن** - تخطيطات أفقية أو عمودية مع تنقل تلقائي بلوحة المفاتيح
- **تفاعلية قائمة على الإشارات** - إدارة حالة تفاعلية باستخدام إشارات (signals) Angular
- **دعم النصوص ثنائية الاتجاه** - يتعامل تلقائيًا مع اللغات التي تُكتب من اليمين إلى اليسار (RTL)
- **تركيز قابل للضبط** - اختر بين التنقل الملتف أو التوقف عند الحواف

## أمثلة {#examples}

### شريط أدوات أفقي أساسي {#basic-horizontal-toolbar}

تنظّم أشرطة الأدوات الأفقية عناصر التحكم من اليسار إلى اليمين، بما يطابق النمط الشائع في محررات النصوص وأدوات التصميم. وتنقلك مفاتيح الأسهم بين الأدوات، مع بقاء التركيز داخل شريط الأدوات إلى أن يضغط المستخدمون Tab للانتقال إلى العنصر التالي في الصفحة.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

### شريط أدوات عمودي {#vertical-toolbar}

ترصّ أشرطة الأدوات العمودية عناصر التحكم من الأعلى إلى الأسفل، وهي مفيدة للوحات الجانبية أو لوحات الأوامر العمودية. وينقلك مفتاحا السهمين لأعلى ولأسفل بين الأدوات.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/vertical/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/vertical/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/vertical/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/vertical/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/vertical/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/vertical/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/vertical/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/vertical/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/vertical/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/vertical/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/vertical/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/vertical/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

### مجموعات الأدوات {#widget-groups}

تنظّم مجموعات الأدوات عناصر التحكم المترابطة التي تعمل معًا، مثل خيارات محاذاة النص أو أزرار تبديل التنسيق. وتحافظ المجموعات على التنقل بأسلوب roving tabindex مع تقديم البنية الدلالية المناسبة للتقنيات المساعدة.

في الأمثلة أعلاه، غُلِّفت أزرار المحاذاة في `ngToolbarWidgetGroup` مع `role="radiogroup"`. والتحديد مفصول عن حاوية شريط الأدوات، مما يتيح لك إدارة الحالة باستخدام إشارات Angular أو موجّهات (directives) مخصصة:

```angular-html
<!-- Mutually exclusive radio group -->
<div ngToolbarWidgetGroup role="radiogroup" aria-label="Alignment">
  <button
    ngToolbarWidget
    role="radio"
    type="button"
    [attr.aria-checked]="alignment() === 'left'"
    (click)="alignment.set('left')"
  >
    Left
  </button>
  <button
    ngToolbarWidget
    role="radio"
    type="button"
    [attr.aria-checked]="alignment() === 'center'"
    (click)="alignment.set('center')"
  >
    Center
  </button>
  <button
    ngToolbarWidget
    role="radio"
    type="button"
    [attr.aria-checked]="alignment() === 'right'"
    (click)="alignment.set('right')"
  >
    Right
  </button>
</div>

<!-- Toggle button group -->
<div class="group" role="group" aria-label="Text styling">
  <button ngToolbarWidget type="button" [attr.aria-pressed]="bold()" (click)="bold.set(!bold())">
    Bold
  </button>
  <button
    ngToolbarWidget
    type="button"
    [attr.aria-pressed]="italic()"
    (click)="italic.set(!italic())"
  >
    Italic
  </button>
</div>
```

### الأدوات المعطَّلة {#disabled-widgets}

تدعم أشرطة الأدوات وضعين للتعطيل:

1. الأدوات **المعطَّلة تعطيلًا ليّنًا** (Soft-disabled) تبقى قابلة للتركيز لكنها تشير بصريًا إلى أنها غير متاحة
2. الأدوات **المعطَّلة تعطيلًا تامًا** (Hard-disabled) تُزال كليًا من التنقل بلوحة المفاتيح.

افتراضيًا، تكون قيمة `softDisabled` هي `true`، مما يتيح للأدوات المعطَّلة أن تحصل على التركيز رغم تعطيلها. وإذا أردت تفعيل وضع التعطيل التام، فاضبط `[softDisabled]="false"` على شريط الأدوات.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/disabled/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/disabled/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/disabled/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/disabled/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/disabled/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/disabled/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/disabled/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/disabled/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/disabled/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/disabled/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/disabled/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/disabled/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

### دعم الاتجاه من اليمين إلى اليسار (RTL) {#right-to-left-rtl-support}

تدعم أشرطة الأدوات تلقائيًا اللغات التي تُكتب من اليمين إلى اليسار. غلّف شريط الأدوات في حاوية تحمل `dir="rtl"` لعكس التخطيط واتجاه التنقل بلوحة المفاتيح. ويتكيف التنقل بمفاتيح الأسهم تلقائيًا: ينقلك السهم الأيسر إلى الأداة التالية، والسهم الأيمن إلى السابقة.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/rtl/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/rtl/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/rtl/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/rtl/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/rtl/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/rtl/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/rtl/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/rtl/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/rtl/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/rtl/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/rtl/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/rtl/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

## الاختبار {#testing}

يوفر Angular Aria أدوات تسخير الاختبار (harnesses) لاختبار مكوّنات شريط الأدوات.
إليك مثالًا على كيفية استخدام أدوات التسخير في اختبار مكوّن:

```typescript
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {ToolbarHarness} from '@angular/aria/toolbar/testing';
import {MyToolbarComponent} from './my-toolbar'; // Your component

describe('MyToolbarComponent', () => {
  let fixture: ComponentFixture<MyToolbarComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MyToolbarComponent],
    });

    fixture = TestBed.createComponent(MyToolbarComponent);
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should have widgets and update toggle state on click', async () => {
    // Load the toolbar harness
    const toolbar = await loader.getHarness(ToolbarHarness);

    // Get all widgets
    const widgets = await toolbar.getWidgets();
    expect(widgets.length).toBe(3);

    // Click the first widget
    await widgets[0].click();

    // Verify pressed state updated via click handler
    expect(await widgets[0].isSelected()).toBe(true);
  });
});
```

## مرجع الواجهة البرمجية {#api-reference}

للاطلاع على توثيق الواجهة البرمجية بالتفصيل، راجع المراجع التالية:

- [`Toolbar`](/api/aria/toolbar/Toolbar)
- [`ToolbarWidget`](/api/aria/toolbar/ToolbarWidget)
- [`ToolbarWidgetGroup`](/api/aria/toolbar/ToolbarWidgetGroup)
