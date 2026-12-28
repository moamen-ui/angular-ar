<docs-decorative-header title="الموجّهات" imgSrc="adev/src/assets/images/directives.svg"> <!-- markdownlint-disable-line -->
تضيف الموجّهات (directives) سلوكًا إلى العناصر والمكوّنات في تطبيقات Angular الخاصة بك.
</docs-decorative-header>

يمكن للموجّه أن يغيّر مظهر العنصر، أو سلوكه، أو طريقة اندماجه في DOM. يأتي Angular مع عدة موجّهات مدمجة، ويمكنك كتابة موجّهاتك الخاصة.

## متى تستخدم الموجّه {#when-to-use-a-directive}

تكون الموجّهات في أقصى فعاليتها عندما تغلّف سلوكًا **قابلًا لإعادة الاستخدام** تريد تطبيقه على عنصر أو مكوّن (component) موجود.

من الأمثلة الشائعة:

- تطبيق المظهر أو السلوك نفسه على عناصر كثيرة، مثل التركيز التلقائي أو التلميح (tooltip).
- القراءة من DOM الخاص بالعنصر المضيف (host element) أو من سماته أو أصناف CSS الخاصة به، أو الكتابة إليها.
- إضافة سلوك إلى مكوّن لا تملكه دون تغيير شيفرته المصدرية.

إذا احتجت إلى عرض ترميز خاص بك أو إدارة جزء من واجهة المستخدم له قالبه الخاص، فاستخدم [مكوّنًا](guide/components)، وهو موجّه متخصص له قالبه (template) الخاص.

## مثال سريع {#a-quick-example}

لنفترض أنك تريد تمييز العناصر عندما يمرر المستخدم مؤشر الفأرة فوقها، بتغيير لون خلفيتها إلى الأصفر. بدلًا من تكرار منطق معالجة الأحداث نفسه على كل عنصر، يمكنك تغليف هذا السلوك في موجّه وتطبيقه حيثما احتجت إليه.

يضبط الموجّه `appHighlight` التالي لون خلفية العنصر المضيف عند دخول مؤشر الفأرة، ويزيله عند خروجه:

```ts
import {Directive, signal} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.background-color]': 'isHovered() ? "yellow" : null',
  },
})
export class HighlightDirective {
  protected isHovered = signal(false);
}
```

تستمع البيانات الوصفية (metadata) في `host` إلى أحداث الفأرة لتحديث الإشارة (signal) `isHovered`، وتربط نمط `background-color` للعنصر المضيف بقيمة الإشارة.

طبّق الموجّه بإضافة محدِّده (selector) بوصفه سمة على عنصر:

```angular-html
<p appHighlight>Highlight me!</p>
```

كل عنصر يحمل السمة `appHighlight` يكتسب سلوك التمرير نفسه، مع تعريف المنطق في مكان واحد.

## أنواع الموجّهات {#types-of-directives}

في Angular ثلاثة أنواع رئيسية من الموجّهات:

| نوع الموجّه                                            | التفاصيل                                                       |
| :----------------------------------------------------- | :------------------------------------------------------------- |
| [المكوّنات](guide/components)                          | تعرّف واجهة مستخدم قابلة لإعادة الاستخدام لها قالبها الخاص.    |
| [موجّهات السمة](guide/directives/attribute-directives) | تغيّر مظهر أو سلوك عنصر أو مكوّن أو موجّه آخر.                 |
| [الموجّهات البنيوية](guide/directives/structural-directives) | تغيّر تخطيط DOM بإضافة عناصر DOM وإزالتها.               |

## ما التالي {#whats-next}

تعرّف أكثر على كل نوع من الموجّهات في الأدلة التالية.

<docs-pill-row>
  <docs-pill href="guide/directives/attribute-directives" title="موجّهات السمة"/>
  <docs-pill href="guide/directives/structural-directives" title="الموجّهات البنيوية"/>
  <docs-pill href="guide/directives/directive-composition-api" title="واجهة تركيب الموجّهات البرمجية"/>
</docs-pill-row>
