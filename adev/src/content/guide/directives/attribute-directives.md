# الـ attribute directives

تغيّر الـ attribute directives مظهر أو سلوك عناصر (element) DOM والـ components في Angular.

## استخدم الـ template bindings للسلوك الذي تحتاجه مرة واحدة {#use-template-bindings-for-one-off-behavior}

تغطي صياغة (syntax) الـ template في Angular بالفعل تغيير أصناف CSS (CSS class) وأنماط وخصائص (property) وأحداث (event) عنصر (element) واحد:

- [الـ class bindings والـ style bindings](guide/templates/binding#css-class-and-style-property-bindings) تضيف أصناف CSS والأنماط المضمّنة وتزيلها.
- [الـ property bindings والـ attribute bindings](guide/templates/binding) تضبط خصائص DOM وسمات (attribute) HTML.
- [مستمعو الأحداث (event listener)](guide/templates/event-listeners) يستجيبون لتفاعل المستخدم.

تكون الـ attribute directives مفيدة عندما تريد تغليف هذا النوع من السلوك في وحدة قابلة لإعادة الاستخدام يمكنك تطبيقها على أي عنصر أو component.

## بناء attribute directive {#building-an-attribute-directive}

الـ attribute directive المخصص هو صنف (class) JavaScript يحمل الـ decorator `@Directive()`. يعرّف الـ `selector` في الـ decorator السمة (attribute) التي تطبّق الـ directive. تجعل الأقواس المربعة هذا الـ selector من نوع attribute selector، لذا يطابق الـ directive العناصر (element) التي تحمل السمة. وفق العرف المتبع، استخدم بادئة مثل `app` لتجنب تعارض الأسماء:

```ts
import {Directive} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective {}
```

HELPFUL: يُنشئ أمر CLI [`ng generate directive`](tools/cli/schematics) هيكل directive مع ملف اختباره.

يمكن للـ directive أن يغيّر الـ host element تصريحيًا (declarative) عبر الـ host bindings، أو أمريًا (imperative) عبر مرجع إلى الـ host element. [يحقن](guide/di) هذا المثال [`ElementRef`](api/core/ElementRef) ويصل إلى العنصر عبر خاصيته `nativeElement` لضبط الخلفية على اللون الأصفر:

<docs-code header="highlight.directive.ts" path="adev/src/content/examples/attribute-directives/src/app/highlight.directive.1.ts"/>

IMPORTANT: الـ directives _لا_ تدعم فضاءات الأسماء (namespaces).

```angular-html {avoid}
<p app:Highlight>This is invalid</p>
```

## تطبيق attribute directive {#applying-an-attribute-directive}

لتطبيق الـ directive، أضف الـ selector الخاص به بوصفه سمة (attribute) على عنصر (element):

<docs-code header="app.component.html" path="adev/src/content/examples/attribute-directives/src/app/app.component.1.html" region="applied"/>

يُنشئ Angular نسخة من `HighlightDirective` لعنصر `<p>` هذا، ويحقن مرجعًا إلى العنصر، ويضبط خلفيته على اللون الأصفر.

## معالجة أحداث المستخدم {#handling-user-events}

للاستجابة لتفاعل المستخدم، اربط أحداث (event) الـ host element بدوال الصنف التي تعالجها عبر خاصية `host` في الـ decorator `@Directive()`. يميّز الـ directive التالي الـ host element أثناء وجود المؤشر فوقه، ويزيل التمييز عندما يغادره المؤشر:

<docs-code header="highlight.directive.ts" path="adev/src/content/examples/attribute-directives/src/app/highlight.directive.2.ts"/>

تربط خاصية `host` الحدثين `mouseenter` و`mouseleave` بالدالتين `onMouseEnter()` و`onMouseLeave()`، اللتين تفوّضان العمل إلى الدالة المساعدة `highlight()` التي تضبط لون الخلفية على الـ host element. للمزيد عن الـ host event bindings، راجع [الـ binding بالـ host element](guide/components/host-elements#binding-to-the-host-element).

## قبول قيم الـ inputs {#accepting-input-values}

مثل الـ components، تقبل الـ directives الـ inputs عبر الدالة [`input()`](guide/components/inputs). أعطِ الـ input الاسم نفسه الذي للـ selector، بحيث يطبّق binding واحد الـ directive ويمرر إليه قيمة معًا:

<docs-code header="highlight.directive.ts" path="adev/src/content/examples/attribute-directives/src/app/highlight.directive.3.ts" region="input"/>

اقرأ الـ input باستدعائه بوصفه signal، وارجع إلى قيمة افتراضية عند عدم ضبط أي لون:

<docs-code header="highlight.directive.ts" path="adev/src/content/examples/attribute-directives/src/app/highlight.directive.3.ts" region="mouse-enter"/>

في الـ template، اربط القيمة بالـ selector. ولأن الـ input يشارك الـ selector اسمه، فإن `[appHighlight]` يطبّق الـ directive ويضبط قيمته معًا. والقيمة المربوطة هنا، `color`، خاصية (property) في الـ component:

<docs-code header="app.component.html" path="adev/src/content/examples/attribute-directives/src/app/app.component.html" region="color"/>

<docs-code header="app.component.ts" path="adev/src/content/examples/attribute-directives/src/app/app.component.ts" region="class"/>

يمكن للـ directive أن يصرّح عن أكثر من input. يضيف الـ directive التالي الـ input `defaultColor`، ثم يتدرج في البدائل عبر `appHighlight` ثم `defaultColor` وأخيرًا `red`:

<docs-code header="highlight.directive.ts" path="adev/src/content/examples/attribute-directives/src/app/highlight.directive.ts"/>

اربط كلا الـ inputs على العنصر (element) نفسه. ولأن `defaultColor` يأخذ سلسلة نصية (string) ثابتة لا تعبيرًا (expression) ديناميكيًا، فلا يحتاج إلى أقواس مربعة:

<docs-code header="app.component.html" path="adev/src/content/examples/attribute-directives/src/app/app.component.html" region="defaultColor"/>

## تعطيل معالجة Angular باستخدام `NgNonBindable` {#deactivating-angular-processing-with-ngnonbindable}

لمنع تقييم التعبيرات (expression) في المتصفح، أضف `ngNonBindable` إلى الـ host element.
يعطّل `ngNonBindable` الـ interpolation والـ directives والـ binding في الـ templates.

في المثال التالي، يُعرض التعبير `{{ 1 + 1 }}` كما يظهر في محرر الشيفرة تمامًا، ولا يعرض `2`.

<docs-code header="app.component.html" path="adev/src/content/examples/attribute-directives/src/app/app.component.html" region="ngNonBindable"/>

تطبيق `ngNonBindable` على عنصر (element) يوقف الـ binding لعناصره الأبناء (child).
لكن `ngNonBindable` يظل يسمح للـ directives بالعمل على العنصر الذي تطبّق عليه `ngNonBindable`.
في المثال التالي، يبقى الـ directive `appHighlight` نشطًا، لكن Angular لا يقيّم التعبير `{{ 1 + 1 }}`.

<docs-code header="app.component.html" path="adev/src/content/examples/attribute-directives/src/app/app.component.html" region="ngNonBindable-with-directive"/>

إذا طبّقت `ngNonBindable` على عنصر أب (parent)، فإن Angular يعطّل الـ interpolation وأي نوع من الـ binding، مثل الـ property binding أو الـ event binding، لأبناء ذلك العنصر.

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/directives/structural-directives" title="الـ structural directives"/>
  <docs-pill href="guide/directives/directive-composition-api" title="الـ directive composition API"/>
</docs-pill-row>
