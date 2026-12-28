# شريط القوائم

<docs-pill-row>
  <docs-pill href="https://www.w3.org/WAI/ARIA/apg/patterns/menubar/" title="نمط ARIA لشريط القوائم"/>
  <docs-pill href="/api/aria/menu/MenuBar" title="مرجع API لشريط القوائم"/>
</docs-pill-row>

## نظرة عامة {#overview}

شريط القوائم (menubar) هو شريط تنقل أفقي يوفر وصولًا دائمًا إلى قوائم التطبيق. تنظّم أشرطة القوائم الأوامر في فئات منطقية مثل File وEdit وView، مما يساعد المستخدمين على اكتشاف ميزات التطبيق وتنفيذها باستخدام لوحة المفاتيح أو الفأرة.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/basic/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/basic/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/basic/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/basic/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/basic/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/basic/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/basic/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/basic/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

## الاستخدام {#usage}

تلائم أشرطة القوائم تنظيم أوامر التطبيق في تنقل دائم يسهل اكتشافه.

**استخدم أشرطة القوائم عندما:**

- تبني أشرطة أوامر التطبيق (مثل File وEdit وView وInsert وFormat)
- تنشئ تنقلًا دائمًا يبقى ظاهرًا في الواجهة كلها
- تنظّم الأوامر في فئات منطقية في المستوى الأعلى
- تحتاج إلى تنقل أفقي بين القوائم مع دعم لوحة المفاتيح
- تبني واجهات تطبيقات على نمط تطبيقات سطح المكتب

**تجنّب أشرطة القوائم عندما:**

- تبني قوائم منسدلة لإجراءات منفردة (استخدم [القائمة مع مشغِّل](guide/aria/menu) بدلًا من ذلك)
- تنشئ قوائم سياقية (استخدم النمط الوارد في دليل [القائمة](guide/aria/menu))
- تحتاج إلى قوائم إجراءات بسيطة ومستقلة (استخدم [القائمة](guide/aria/menu) بدلًا من ذلك)
- تبني واجهات للأجهزة المحمولة تكون المساحة الأفقية فيها محدودة
- يكون مكان التنقل الأنسب هو الشريط الجانبي أو نمط التنقل في الترويسة

## الميزات {#features}

- **التنقل الأفقي** - ينقلك مفتاحا السهمين الأيسر والأيمن بين فئات المستوى الأعلى
- **ظهور دائم** - يبقى ظاهرًا دائمًا، فليس نافذة حصرية (modal) ولا يمكن إغلاقه
- **الفتح عند مرور المؤشر** - تُفتح القوائم الفرعية عند مرور المؤشر فوقها بعد أول تفاعل بلوحة المفاتيح أو بالنقر
- **قوائم فرعية متداخلة** - يدعم مستويات متعددة من عمق القوائم
- **التنقل بلوحة المفاتيح** - مفاتيح الأسهم وEnter/Space وEscape والبحث بالكتابة (typeahead)
- **حالات التعطيل** - يمكنك تعطيل شريط القوائم كله أو عناصر منفردة
- **دعم RTL** - تنقل تلقائي ملائم للغات المكتوبة من اليمين إلى اليسار

## أمثلة {#examples}

### شريط قوائم أساسي {#basic-menubar}

يوفر شريط القوائم وصولًا دائمًا إلى أوامر التطبيق المنظمة في فئات المستوى الأعلى. يتنقل المستخدمون بين الفئات بالسهمين الأيسر والأيمن، ويفتحون القوائم بمفتاح Enter أو السهم لأسفل.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/basic/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/basic/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/basic/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/basic/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/basic/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/basic/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/basic/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/basic/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

اضغط على السهم الأيمن للتنقل بين File وEdit وView. اضغط على Enter أو السهم لأسفل لفتح قائمة، وتنقّل بين عناصر القائمة الفرعية بالسهمين لأعلى ولأسفل.

### عناصر شريط القوائم المعطَّلة {#disabled-menubar-items}

عطّل عناصر معينة من القائمة أو شريط القوائم كله لمنع التفاعل معها. تحكم في إمكانية حصول العناصر المعطَّلة على تركيز لوحة المفاتيح باستخدام المُدخل (input) `softDisabled`.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/disabled/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/disabled/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/disabled/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/disabled/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/disabled/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/disabled/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/disabled/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/disabled/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/disabled/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/disabled/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/disabled/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/disabled/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

عند ضبط `[softDisabled]="true"` على شريط القوائم، يمكن للعناصر المعطَّلة أن تحصل على التركيز لكن لا يمكن تفعيلها. وعند ضبط `[softDisabled]="false"`، تُتخطى العناصر المعطَّلة أثناء التنقل بلوحة المفاتيح.

### دعم RTL {#rtl-support}

تتكيف أشرطة القوائم تلقائيًا مع اللغات المكتوبة من اليمين إلى اليسار (RTL). ينعكس اتجاه التنقل بمفاتيح الأسهم، وتظهر القوائم الفرعية على الجانب الأيسر.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/rtl/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/rtl/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/rtl/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/rtl/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/rtl/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/rtl/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/rtl/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/rtl/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/menubar/src/rtl/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/menubar/src/rtl/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/menubar/src/rtl/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/menubar/src/rtl/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

تفعّل السمة `dir="rtl"` وضع RTL. ينقلك السهم الأيسر إلى اليمين، وينقلك السهم الأيمن إلى اليسار، مما يحافظ على تنقل طبيعي لمستخدمي لغات RTL.

## الاختبار {#testing}

يوفر Angular Aria أدوات تسخير المكوّنات (component harnesses) لاختبار مكوّنات شريط القوائم.
فيما يلي مثال على كيفية استخدام أدوات التسخير في اختبار مكوّن:

```typescript
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {MenuHarness} from '@angular/aria/menu/testing';
import {MyMenubarComponent} from './my-menubar'; // Your component

describe('MyMenubarComponent', () => {
  let fixture: ComponentFixture<MyMenubarComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MyMenubarComponent],
    });

    fixture = TestBed.createComponent(MyMenubarComponent);
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should interact with menubar items', async () => {
    // Load the menubar harness (which is a MenuHarness with selector '[ngMenuBar]')
    const menubar = await loader.getHarness(MenuHarness.with({selector: '[ngMenuBar]'}));

    // Menubars are persistent and always "open"
    expect(await menubar.isOpen()).toBe(true);
    expect(await menubar.isMenuBar()).toBe(true);

    // Get top-level items
    const items = await menubar.getItems();
    expect(items.length).toBe(2);
    expect(await items[0].getText()).toBe('File');
    expect(await items[1].getText()).toBe('Edit');

    // Click an item to open its dropdown menu
    await items[0].click();

    const fileMenu = await items[0].getSubmenu();
    expect(fileMenu).toBeTruthy();
    expect(await fileMenu!.isOpen()).toBe(true);
  });
});
```

## مرجع API {#api-reference}

للاطلاع على توثيق API المفصّل، راجع مراجع API التالية:

- [`MenuBar`](/api/aria/menu/MenuBar)
- [`MenuItem`](/api/aria/menu/MenuItem)
- [`MenuTrigger`](/api/aria/menu/MenuTrigger)
- [`Menu`](/api/aria/menu/Menu)
