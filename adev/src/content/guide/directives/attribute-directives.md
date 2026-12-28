# موجّهات السمة

تغيّر موجّهات السمة (attribute directives) مظهر أو سلوك عناصر DOM ومكوّنات (components) Angular.

## استخدم ربط القوالب للسلوك الذي تحتاجه مرة واحدة {#use-template-bindings-for-one-off-behavior}

تغطي صياغة القوالب (template) في Angular بالفعل تغيير أصناف CSS وأنماط وخصائص وأحداث عنصر واحد:

- [ربط الأصناف والأنماط](guide/templates/binding#css-class-and-style-property-bindings) يضيف أصناف CSS والأنماط المضمّنة ويزيلها.
- [ربط الخصائص والسمات](guide/templates/binding) يضبط خصائص DOM وسمات HTML.
- [مستمعو الأحداث](guide/templates/event-listeners) يستجيبون لتفاعل المستخدم.

تكون موجّهات السمة مفيدة عندما تريد تغليف هذا النوع من السلوك في وحدة قابلة لإعادة الاستخدام يمكنك تطبيقها على أي عنصر أو مكوّن.

## بناء موجّه سمة {#building-an-attribute-directive}

موجّه السمة المخصص هو صنف JavaScript يحمل المزخرِف (decorator) `@Directive()`. تعرّف خاصية `selector` في المزخرِف السمة التي تطبّق الموجّه. تجعله الأقواس المربعة محدِّد سمة (attribute selector)، لذا يطابق الموجّه العناصر التي تحمل السمة. وفق العرف المتبع، استخدم بادئة مثل `app` لتجنب تعارض الأسماء:

```ts
import {Directive} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective {}
```

HELPFUL: يُنشئ أمر CLI [`ng generate directive`](tools/cli/schematics) هيكل موجّه مع ملف اختباره.

يمكن للموجّه أن يغيّر العنصر المضيف (host element) تصريحيًا عبر ربط العنصر المضيف، أو أمريًا عبر مرجع إلى العنصر المضيف. [يحقن](guide/di) هذا المثال [`ElementRef`](api/core/ElementRef) ويصل إلى العنصر عبر خاصيته `nativeElement` لضبط الخلفية على اللون الأصفر:

<docs-code header="highlight.directive.ts" path="adev/src/content/examples/attribute-directives/src/app/highlight.directive.1.ts"/>

IMPORTANT: الموجّهات _لا_ تدعم فضاءات الأسماء (namespaces).

```angular-html {avoid}
<p app:Highlight>This is invalid</p>
```

## تطبيق موجّه سمة {#applying-an-attribute-directive}

لتطبيق الموجّه، أضف محدِّده بوصفه سمة على عنصر:

<docs-code header="app.component.html" path="adev/src/content/examples/attribute-directives/src/app/app.component.1.html" region="applied"/>

يُنشئ Angular نسخة (instance) من `HighlightDirective` لعنصر `<p>` هذا، ويحقن مرجعًا إلى العنصر، ويضبط خلفيته على اللون الأصفر.

## معالجة أحداث المستخدم {#handling-user-events}

للاستجابة لتفاعل المستخدم، اربط أحداث العنصر المضيف بدوال المعالجة عبر خاصية `host` في المزخرِف `@Directive()`. يميّز الموجّه التالي العنصر المضيف أثناء وجود المؤشر فوقه، ويزيل التمييز عندما يغادره المؤشر:

<docs-code header="highlight.directive.ts" path="adev/src/content/examples/attribute-directives/src/app/highlight.directive.2.ts"/>

تربط خاصية `host` الحدثين `mouseenter` و`mouseleave` بالدالتين `onMouseEnter()` و`onMouseLeave()`، اللتين تفوّضان العمل إلى الدالة المساعدة `highlight()` التي تضبط لون الخلفية على العنصر المضيف. للمزيد عن ربط أحداث العنصر المضيف، راجع [الربط بالعنصر المضيف](guide/components/host-elements#binding-to-the-host-element).

## قبول قيم المُدخلات {#accepting-input-values}

مثل المكوّنات، تقبل الموجّهات المُدخلات (inputs) عبر الدالة [`input()`](guide/components/inputs). أعطِ المُدخل الاسم نفسه الذي للمحدِّد، بحيث يطبّق ربط واحد الموجّه ويمرر إليه قيمة معًا:

<docs-code header="highlight.directive.ts" path="adev/src/content/examples/attribute-directives/src/app/highlight.directive.3.ts" region="input"/>

اقرأ المُدخل باستدعائه بوصفه إشارة (signal)، وارجع إلى قيمة افتراضية عند عدم ضبط أي لون:

<docs-code header="highlight.directive.ts" path="adev/src/content/examples/attribute-directives/src/app/highlight.directive.3.ts" region="mouse-enter"/>

في القالب، اربط القيمة بالمحدِّد. ولأن المُدخل يشارك المحدِّد اسمه، فإن `[appHighlight]` يطبّق الموجّه ويضبط قيمته معًا. والقيمة المربوطة هنا، `color`، خاصية في المكوّن:

<docs-code header="app.component.html" path="adev/src/content/examples/attribute-directives/src/app/app.component.html" region="color"/>

<docs-code header="app.component.ts" path="adev/src/content/examples/attribute-directives/src/app/app.component.ts" region="class"/>

يمكن للموجّه أن يصرّح بأكثر من مُدخل. يضيف الموجّه التالي المُدخل `defaultColor`، ثم يتدرج في البدائل عبر `appHighlight` ثم `defaultColor` وأخيرًا `red`:

<docs-code header="highlight.directive.ts" path="adev/src/content/examples/attribute-directives/src/app/highlight.directive.ts"/>

اربط كلا المُدخلين على العنصر نفسه. ولأن `defaultColor` يأخذ سلسلة نصية ثابتة لا تعبيرًا ديناميكيًا، فلا يحتاج إلى أقواس مربعة:

<docs-code header="app.component.html" path="adev/src/content/examples/attribute-directives/src/app/app.component.html" region="defaultColor"/>

## تعطيل معالجة Angular باستخدام `NgNonBindable` {#deactivating-angular-processing-with-ngnonbindable}

لمنع تقييم التعبيرات في المتصفح، أضف `ngNonBindable` إلى العنصر المضيف.
يعطّل `ngNonBindable` الاستيفاء النصي (interpolation) والموجّهات والربط في القوالب.

في المثال التالي، يُعرض التعبير `{{ 1 + 1 }}` كما يظهر في محرر الشيفرة تمامًا، ولا يعرض `2`.

<docs-code header="app.component.html" path="adev/src/content/examples/attribute-directives/src/app/app.component.html" region="ngNonBindable"/>

تطبيق `ngNonBindable` على عنصر يوقف الربط لعناصره الأبناء.
لكن `ngNonBindable` يظل يسمح للموجّهات بالعمل على العنصر الذي تطبّق عليه `ngNonBindable`.
في المثال التالي، يبقى الموجّه `appHighlight` نشطًا، لكن Angular لا يقيّم التعبير `{{ 1 + 1 }}`.

<docs-code header="app.component.html" path="adev/src/content/examples/attribute-directives/src/app/app.component.html" region="ngNonBindable-with-directive"/>

إذا طبّقت `ngNonBindable` على عنصر أب، فإن Angular يعطّل الاستيفاء النصي وأي نوع من الربط، مثل ربط الخصائص أو ربط الأحداث، لأبناء ذلك العنصر.

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/directives/structural-directives" title="الموجّهات البنيوية"/>
  <docs-pill href="guide/directives/directive-composition-api" title="واجهة تركيب الموجّهات البرمجية"/>
</docs-pill-row>
