# الأكورديون

<docs-pill-row>
  <docs-pill href="https://www.w3.org/WAI/ARIA/apg/patterns/accordion/" title="نمط ARIA للأكورديون"/>
  <docs-pill href="/api?query=accordion#angular_aria_accordion" title="مرجع API للأكورديون"/>
</docs-pill-row>

## نظرة عامة {#overview}

ينظّم الأكورديون (accordion) المحتوى المترابط في أقسام قابلة للتوسيع والطي، مما يقلل تمرير الصفحة ويساعد المستخدمين على التركيز على المعلومات ذات الصلة. يتكون كل قسم من زر مشغِّل (trigger) ولوحة محتوى. يؤدي النقر على المشغِّل إلى تبديل ظهور اللوحة المرتبطة به.

<docs-code-multifile preview hideCode path="adev/src/content/examples/aria/accordion/src/single-expansion/basic/app/app.ts">
  <docs-code header="TS" path="adev/src/content/examples/aria/accordion/src/single-expansion/basic/app/app.ts"/>
  <docs-code header="HTML" path="adev/src/content/examples/aria/accordion/src/single-expansion/basic/app/app.html"/>
  <docs-code header="CSS" path="adev/src/content/examples/aria/accordion/src/single-expansion/basic/app/app.css"/>
</docs-code-multifile>

## الاستخدام {#usage}

يلائم الأكورديون تنظيم المحتوى في مجموعات منطقية يحتاج المستخدمون عادةً إلى عرض قسم واحد منها في كل مرة.

**استخدم الأكورديون عندما:**

- تعرض الأسئلة الشائعة بأسئلتها وأجوبتها المتعددة
- تنظّم النماذج الطويلة في أقسام يسهل التعامل معها
- تقلل التمرير في الصفحات الغنية بالمحتوى
- تكشف المعلومات المترابطة تدريجيًا

**تجنّب الأكورديون عندما:**

- تبني قوائم تنقل (استخدم مكوّن [القائمة](guide/aria/menu) بدلًا من ذلك)
- تنشئ واجهات ذات ألسنة تبويب (استخدم مكوّن [ألسنة التبويب](guide/aria/tabs) بدلًا من ذلك)
- تعرض قسمًا واحدًا قابلًا للطي (استخدم نمط الإفصاح (disclosure) بدلًا من ذلك)
- يحتاج المستخدمون إلى رؤية أقسام متعددة في الوقت نفسه (فكّر في تخطيط مختلف)

## الميزات {#features}

- **أوضاع التوسيع** - تحكم في إمكانية فتح لوحة واحدة أو عدة لوحات في الوقت نفسه
- **التنقل بلوحة المفاتيح** - تنقّل بين المشغِّلات باستخدام مفاتيح الأسهم وHome وEnd
- **العرض الكسول** - لا يُنشأ المحتوى إلا عند توسيع اللوحة، مما يحسّن أداء التحميل الأولي
- **حالات التعطيل** - عطّل المجموعة كلها أو مشغِّلات منفردة
- **إدارة التركيز** - تحكم في إمكانية حصول العناصر المعطَّلة على تركيز لوحة المفاتيح
- **التحكم البرمجي** - وسّع اللوحات أو اطوِها أو بدّل حالتها من شيفرة المكوّن
- **دعم RTL** - دعم تلقائي للغات المكتوبة من اليمين إلى اليسار

## أمثلة {#examples}

### وضع التوسيع المفرد {#single-expansion-mode}

اضبط `[multiExpandable]="false"` للسماح بفتح لوحة واحدة فقط في كل مرة. يؤدي فتح لوحة جديدة إلى إغلاق أي لوحة مفتوحة سابقًا تلقائيًا.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/accordion/src/single-expansion/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/accordion/src/single-expansion/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/accordion/src/single-expansion/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/accordion/src/single-expansion/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/accordion/src/single-expansion/material/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/accordion/src/single-expansion/material/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/accordion/src/single-expansion/material/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/accordion/src/single-expansion/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/accordion/src/single-expansion/retro/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/accordion/src/single-expansion/retro/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/accordion/src/single-expansion/retro/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/accordion/src/single-expansion/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

يلائم هذا الوضع الأسئلة الشائعة أو الحالات التي تريد فيها أن يركز المستخدمون على إجابة واحدة في كل مرة.

### وضع التوسيع المتعدد {#multiple-expansion-mode}

اضبط `[multiExpandable]="true"` للسماح بفتح لوحات متعددة في الوقت نفسه. يمكن للمستخدمين توسيع أي عدد من اللوحات يحتاجون إليه دون إغلاق غيرها.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/accordion/src/multi-expansion/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/accordion/src/multi-expansion/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/accordion/src/multi-expansion/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/accordion/src/multi-expansion/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/accordion/src/multi-expansion/material/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/accordion/src/multi-expansion/material/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/accordion/src/multi-expansion/material/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/accordion/src/multi-expansion/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/accordion/src/multi-expansion/retro/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/accordion/src/multi-expansion/retro/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/accordion/src/multi-expansion/retro/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/accordion/src/multi-expansion/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

يفيد هذا الوضع في أقسام النماذج أو عندما يحتاج المستخدمون إلى مقارنة المحتوى بين لوحات متعددة.

NOTE: القيمة الافتراضية للمُدخل (input) `multiExpandable` هي `true`. اضبطه على `false` صراحةً إذا أردت سلوك التوسيع المفرد.

### عناصر الأكورديون المعطَّلة {#disabled-accordion-items}

عطّل مشغِّلات معينة باستخدام المُدخل `disabled`. تحكم في سلوك العناصر المعطَّلة أثناء التنقل بلوحة المفاتيح باستخدام المُدخل `softDisabled` على مجموعة الأكورديون.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/accordion/src/disabled-focusable/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/accordion/src/disabled-focusable/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/accordion/src/disabled-focusable/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/accordion/src/disabled-focusable/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/accordion/src/disabled-focusable/material/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/accordion/src/disabled-focusable/material/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/accordion/src/disabled-focusable/material/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/accordion/src/disabled-focusable/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/accordion/src/disabled-focusable/retro/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/accordion/src/disabled-focusable/retro/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/accordion/src/disabled-focusable/retro/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/accordion/src/disabled-focusable/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

عند ضبط `[softDisabled]="true"` (وهو الافتراضي)، يمكن للعناصر المعطَّلة أن تحصل على التركيز لكن لا يمكن تفعيلها. وعند ضبط `[softDisabled]="false"`، تُتخطى العناصر المعطَّلة تمامًا أثناء التنقل بلوحة المفاتيح.

### العرض الكسول للمحتوى {#lazy-content-rendering}

استخدم الموجّه (directive) `ngAccordionContent` على `ng-template` لتأجيل عرض المحتوى حتى تتوسع اللوحة. يحسّن هذا أداء الأكورديون الذي يحتوي على محتوى ثقيل مثل الصور أو المخططات أو المكوّنات المعقدة.

```angular-html
<div ngAccordionGroup>
  <div>
    <button ngAccordionTrigger [panel]="panel1">Trigger Text</button>
    <div ngAccordionPanel #panel1="ngAccordionPanel">
      <ng-template ngAccordionContent>
        <!-- This content only renders when the panel opens -->
        <img src="large-image.jpg" alt="Description" />
        <app-expensive-component />
      </ng-template>
    </div>
  </div>
</div>
```

افتراضيًا، يُزال المحتوى من DOM عند طي اللوحة. اضبط `[preserveContent]="true"` للاحتفاظ به، مثلًا عندما تحتوي اللوحة على فيديو لا ينبغي أن يُعاد ضبطه عند الطي.

## الاختبار {#testing}

يوفر Angular Aria أدوات تسخير المكوّنات (component harnesses) لاختبار مكوّنات الأكورديون.
فيما يلي مثال على كيفية استخدام أدوات التسخير في اختبار مكوّن:

```typescript
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {AccordionGroupHarness} from '@angular/aria/accordion/testing';
import {MyAccordionComponent} from './my-accordion'; // Your component

describe('MyAccordionComponent', () => {
  let fixture: ComponentFixture<MyAccordionComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MyAccordionComponent],
    });

    fixture = TestBed.createComponent(MyAccordionComponent);
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should allow expanding panels', async () => {
    // Load the accordion group harness
    const group = await loader.getHarness(AccordionGroupHarness);

    // Get all individual accordions (items) in the group
    const accordions = await group.getAccordions();
    expect(accordions.length).toBe(3);

    // Verify initial state (first expanded, others collapsed)
    expect(await accordions[0].isExpanded()).toBe(true);
    expect(await accordions[1].isExpanded()).toBe(false);

    // Expand the second panel
    await accordions[1].expand();

    // Verify updated state
    expect(await accordions[1].isExpanded()).toBe(true);
    // If multiExpandable is false, the first one should now be collapsed
    expect(await accordions[0].isExpanded()).toBe(false);
  });
});
```

## مرجع API {#api-reference}

للاطلاع على توثيق API المفصّل، راجع مراجع API التالية:

- [`AccordionGroup`](/api/aria/accordion/AccordionGroup)
- [`AccordionTrigger`](/api/aria/accordion/AccordionTrigger)
- [`AccordionPanel`](/api/aria/accordion/AccordionPanel)
- [`AccordionContent`](/api/aria/accordion/AccordionContent)
