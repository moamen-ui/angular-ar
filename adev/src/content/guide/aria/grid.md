# الـ grid

<docs-pill-row>
  <docs-pill href="https://www.w3.org/WAI/ARIA/apg/patterns/grid/" title="نمط الـ grid في ARIA"/>
  <docs-pill href="/api?query=grid#angular_aria_grid" title="مرجع الـ API للـ grid"/>
</docs-pill-row>

## نظرة عامة {#overview}

تمكّن الـ grid المستخدمين من التنقل في البيانات ثنائية الأبعاد أو العناصر (element) التفاعلية باستخدام مفاتيح الأسهم وHome وEnd وPage Up/Down. تصلح الـ grids لجداول البيانات، والتقويمات، وجداول البيانات الحسابية، وأنماط التخطيط التي تجمع العناصر التفاعلية المترابطة.

<docs-code-multifile preview hideCode path="adev/src/content/examples/aria/grid/src/overview/basic/app/app.ts">
  <docs-code header="TS" path="adev/src/content/examples/aria/grid/src/overview/basic/app/app.ts"/>
  <docs-code header="HTML" path="adev/src/content/examples/aria/grid/src/overview/basic/app/app.html"/>
  <docs-code header="CSS" path="adev/src/content/examples/aria/grid/src/overview/basic/app/app.css"/>
</docs-code-multifile>

## الاستخدام {#usage}

تصلح الـ grids للبيانات أو العناصر (element) التفاعلية المنظمة في صفوف وأعمدة حيث يحتاج المستخدمون إلى التنقل بلوحة المفاتيح في اتجاهات متعددة.

**استخدم الـ grids عند:**

- بناء جداول بيانات تفاعلية ذات خلايا قابلة للتحرير أو التحديد
- إنشاء تقويمات أو أدوات اختيار التاريخ
- تنفيذ واجهات (interface) شبيهة بجداول البيانات الحسابية
- تجميع العناصر التفاعلية (الأزرار ومربعات الاختيار) لتقليل محطات مفتاح Tab في الصفحة
- بناء واجهات تتطلب تنقلًا ثنائي الأبعاد بلوحة المفاتيح

**تجنب الـ grids عند:**

- عرض جداول بسيطة للقراءة فقط (استخدم عنصر HTML الدلالي `<table>` بدلًا منها)
- عرض قوائم ذات عمود واحد (استخدم [Listbox](guide/aria/listbox) بدلًا منها)
- عرض بيانات هرمية (استخدم [Tree](guide/aria/tree) بدلًا منها)
- بناء نماذج دون تخطيط جدولي (استخدم الـ form controls القياسية)

## الميزات {#features}

- **التنقل ثنائي الأبعاد** - تنقل مفاتيح الأسهم بين الخلايا في جميع الاتجاهات
- **أوضاع التركيز** - اختر بين استراتيجيتَي التركيز: tabindex المتنقل أو activedescendant
- **دعم التحديد** - تحديد اختياري للخلايا بوضع الاختيار الفردي أو المتعدد
- **سلوك الالتفاف** - اضبط كيفية التفاف التنقل عند حواف الـ grid (continuous أو loop أو nowrap)
- **تحديد النطاق** - حدد عدة خلايا باستخدام مفاتيح التعديل أو السحب
- **حالات (state) التعطيل** - عطّل الـ grid كله أو خلايا منفردة
- **دعم RTL** - تنقل تلقائي للغات المكتوبة من اليمين إلى اليسار

## أمثلة {#examples}

### الـ grid لجدول البيانات {#data-table-grid}

استخدم الـ grid للجداول التفاعلية حيث يحتاج المستخدمون إلى التنقل بين الخلايا باستخدام مفاتيح الأسهم. يعرض هذا المثال جدول بيانات أساسيًا مع التنقل بلوحة المفاتيح.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/grid/src/table/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/grid/src/table/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/grid/src/table/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/grid/src/table/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/grid/src/table/retro/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/grid/src/table/retro/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/grid/src/table/retro/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/grid/src/table/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

طبّق الـ directive `ngGrid` على عنصر (element) الجدول، و`ngGridRow` على كل صف، و`ngGridCell` على كل خلية.

### الـ grid للتقويم {#calendar-grid}

التقويمات من حالات الاستخدام الشائعة للـ grids. يعرض هذا المثال عرضًا شهريًا يتنقل فيه المستخدمون بين التواريخ باستخدام مفاتيح الأسهم.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/grid/src/calendar/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/grid/src/calendar/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/grid/src/calendar/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/grid/src/calendar/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/grid/src/calendar/material/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/grid/src/calendar/material/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/grid/src/calendar/material/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/grid/src/calendar/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/grid/src/calendar/retro/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/grid/src/calendar/retro/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/grid/src/calendar/retro/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/grid/src/calendar/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

يمكن للمستخدمين تفعيل تاريخ بالضغط على Enter أو Space عندما يكون التركيز على خلية.

### الـ grid للتخطيط {#layout-grid}

استخدم الـ grid الخاص بالتخطيط لتجميع العناصر (element) التفاعلية وتقليل محطات مفتاح Tab. يعرض هذا المثال grid من الأزرار البيضوية (pill).

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/grid/src/pill-list/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/grid/src/pill-list/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/grid/src/pill-list/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/grid/src/pill-list/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/grid/src/pill-list/material/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/grid/src/pill-list/material/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/grid/src/pill-list/material/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/grid/src/pill-list/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/grid/src/pill-list/retro/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/grid/src/pill-list/retro/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/grid/src/pill-list/retro/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/grid/src/pill-list/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

بدلًا من الانتقال بمفتاح Tab عبر كل زر، يتنقل المستخدمون بمفاتيح الأسهم ولا يتلقى التركيز بمفتاح Tab سوى زر واحد.

### أوضاع التحديد والتركيز {#selection-and-focus-modes}

فعّل التحديد عبر `[enableSelection]="true"` واضبط كيفية تفاعل التركيز مع التحديد.

```angular-html
<table
  ngGrid
  [enableSelection]="true"
  [selectionMode]="'explicit'"
  [multi]="true"
  [focusMode]="'roving'"
>
  <tr ngGridRow>
    <td ngGridCell>Cell 1</td>
    <td ngGridCell>Cell 2</td>
  </tr>
</table>
```

**أوضاع التحديد:**

- `follow`: تُحدَّد الخلية التي عليها التركيز تلقائيًا
- `explicit`: يحدد المستخدمون الخلايا بمفتاح Space أو بالنقر

**أوضاع التركيز:**

- `roving`: ينتقل التركيز إلى الخلايا باستخدام `tabindex` (أفضل للـ grids البسيطة)
- `activedescendant`: يبقى التركيز على حاوية الـ grid، وتشير `aria-activedescendant` إلى الخلية النشطة (أفضل للتمرير الافتراضي virtual scrolling)

## الاختبار {#testing}

يوفر Angular Aria الـ component harnesses لاختبار الـ components الخاصة بالـ grid.
إليك مثالًا على كيفية استخدام الـ harnesses في اختبار الـ component:

```typescript
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {GridHarness} from '@angular/aria/grid/testing';
import {MyGridComponent} from './my-grid'; // Your component

describe('MyGridComponent', () => {
  let fixture: ComponentFixture<MyGridComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MyGridComponent],
    });

    fixture = TestBed.createComponent(MyGridComponent);
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should read cell values and focus cells', async () => {
    const grid = await loader.getHarness(GridHarness);

    // Get all cells text in a 2D array organized by rows
    const cellTexts = await grid.getCellTextByIndex();
    expect(cellTexts).toEqual([
      ['Cell 1.1', 'Cell 1.2'],
      ['Cell 2.1', 'Cell 2.2'],
    ]);

    // Get a specific cell by text
    const cells = await grid.getCells({text: 'Cell 1.1'});
    expect(cells.length).toBe(1);
    const cell = cells[0];

    // Verify cell state
    expect(await cell.isSelected()).toBe(true);
    expect(await cell.isActive()).toBe(true);

    // Focus the cell
    await cell.focus();
    expect(await cell.isFocused()).toBe(true);
  });
});
```

## مرجع الـ API {#api-reference}

للاطلاع على توثيق الـ API بالتفصيل، راجع مراجع الـ API التالية:

- [`Grid`](/api/aria/grid/Grid)
- [`GridRow`](/api/aria/grid/GridRow)
- [`GridCell`](/api/aria/grid/GridCell)
- [`GridCellWidget`](/api/aria/grid/GridCellWidget)
