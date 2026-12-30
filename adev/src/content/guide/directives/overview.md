<docs-decorative-header title="الـ directives" imgSrc="adev/src/assets/images/directives.svg"> <!-- markdownlint-disable-line -->
تضيف الـ directives سلوكًا إلى العناصر (element) والـ components في تطبيقات Angular.
</docs-decorative-header>

يمكن للـ directive أن يغيّر مظهر العنصر، أو سلوكه، أو طريقة اندماجه في الـ DOM. يأتي Angular مع عدة directives مدمجة، ويمكنك كتابة الـ directives الخاصة بك.

## متى تستخدم الـ directive {#when-to-use-a-directive}

تكون الـ directives في أقصى فعاليتها عندما تغلّف سلوكًا **قابلًا لإعادة الاستخدام** تريد تطبيقه على عنصر (element) أو component موجود.

من الأمثلة الشائعة:

- تطبيق المظهر أو السلوك نفسه على عناصر كثيرة، مثل التركيز التلقائي أو التلميح (tooltip).
- القراءة من الـ DOM الخاص بالـ host element أو من سماته (attribute) أو أصناف CSS (CSS class) الخاصة به، أو الكتابة إليها.
- إضافة سلوك إلى component لا تملكه دون تغيير شيفرته المصدرية.

إذا احتجت إلى عرض ترميز خاص بك أو إدارة جزء من واجهة المستخدم له الـ template الخاص به، فاستخدم [component](guide/components)، وهو directive متخصص له الـ template الخاص به.

## مثال سريع {#a-quick-example}

لنفترض أنك تريد تمييز العناصر (element) عندما يمرر المستخدم مؤشر الفأرة فوقها، بتغيير لون خلفيتها إلى الأصفر. بدلًا من تكرار منطق معالجة الأحداث (event) نفسه على كل عنصر، يمكنك تغليف هذا السلوك في directive وتطبيقه حيثما احتجت إليه.

يضبط الـ directive `appHighlight` التالي لون خلفية الـ host element عند دخول مؤشر الفأرة، ويزيله عند خروجه:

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

يستمع الـ metadata في `host` إلى أحداث الفأرة لتحديث الـ signal `isHovered`، ويربط نمط `background-color` للـ host element بقيمة الـ signal.

طبّق الـ directive بإضافة الـ selector الخاص به بوصفه سمة (attribute) على عنصر:

```angular-html
<p appHighlight>Highlight me!</p>
```

كل عنصر يحمل السمة `appHighlight` يكتسب سلوك التمرير نفسه، مع تعريف المنطق في مكان واحد.

## أنواع الـ directives {#types-of-directives}

في Angular ثلاثة أنواع رئيسية من الـ directives:

| نوع الـ directive                                          | التفاصيل                                                       |
| :----------------------------------------------------- | :------------------------------------------------------------- |
| [الـ components](guide/components)                      | تعرّف واجهة مستخدم قابلة لإعادة الاستخدام لها الـ template الخاص بها.    |
| [الـ attribute directives](guide/directives/attribute-directives) | تغيّر مظهر أو سلوك عنصر أو component أو directive آخر.                 |
| [الـ structural directives](guide/directives/structural-directives) | تغيّر تخطيط الـ DOM بإضافة عناصر DOM وإزالتها.               |

## ما التالي {#whats-next}

تعرّف أكثر على كل نوع من الـ directives في الأدلة التالية.

<docs-pill-row>
  <docs-pill href="guide/directives/attribute-directives" title="الـ attribute directives"/>
  <docs-pill href="guide/directives/structural-directives" title="الـ structural directives"/>
  <docs-pill href="guide/directives/directive-composition-api" title="الـ directive composition API"/>
</docs-pill-row>
