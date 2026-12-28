# استخدام الإشارات مع الموجّهات

بعد أن تعلّمت [استخدام الإشارات (signals) مع الخدمات](/tutorials/signals/7-using-signals-with-services)، لنستكشف كيف تستخدم الموجّهات (directives) الإشارات. **الخبر السار: تعمل الإشارات في الموجّهات تمامًا كما تعمل في المكوّنات!** والفرق الرئيسي أنه بما أن الموجّهات ليس لها قوالب (templates)، فستستخدم الإشارات أساسًا في ربط المضيف (host bindings) لتحديث العنصر المضيف (host element) بشكل تفاعلي.

في هذا النشاط، ستبني موجّه تمييز يوضّح كيف تُنشئ الإشارات سلوكًا تفاعليًا في الموجّهات.

<hr />

<docs-workflow>

<docs-step title="جهّز الإشارات كما تفعل في المكوّن {#set-up-signals-just-like-in-a-component}">
استورد دوال الإشارات وأنشئ حالتك التفاعلية. يعمل هذا تمامًا كما في المكوّنات:

```ts
import {Directive, input, signal, computed} from '@angular/core';

@Directive({
  selector: '[highlight]',
})
export class HighlightDirective {
  // Signal inputs - same as components!
  color = input<string>('yellow');
  intensity = input<number>(0.3);

  // Internal state - same as components!
  private isHovered = signal(false);

  // Computed signals - same as components!
  backgroundStyle = computed(() => {
    const baseColor = this.color();
    const alpha = this.isHovered() ? this.intensity() : this.intensity() * 0.5;

    const colorMap: Record<string, string> = {
      'yellow': `rgba(255, 255, 0, ${alpha})`,
      'blue': `rgba(0, 100, 255, ${alpha})`,
      'green': `rgba(0, 200, 0, ${alpha})`,
      'red': `rgba(255, 0, 0, ${alpha})`,
    };

    return colorMap[baseColor] || colorMap['yellow'];
  });
}
```

لاحظ أن هذا مطابق لأنماط المكوّنات؛ والفرق الوحيد أننا داخل `@Directive` بدلًا من `@Component`.
</docs-step>

<docs-step title="استخدم الإشارات في ربط المضيف {#use-signals-in-host-bindings}">
بما أن الموجّهات ليس لها قوالب، فستستخدم الإشارات في **ربط المضيف** لتحديث العنصر المضيف بشكل تفاعلي. أضف إعداد `host` ومعالجات الأحداث:

```ts
@Directive({
  selector: '[highlight]',
  host: {
    '[style.backgroundColor]': 'backgroundStyle()',
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
  },
})
export class HighlightDirective {
  // ... signals from previous step ...

  onMouseEnter() {
    this.isHovered.set(true);
  }

  onMouseLeave() {
    this.isHovered.set(false);
  }
}
```

يُعاد تقييم ربط المضيف تلقائيًا عند تغيّر الإشارات، تمامًا مثل ربط القوالب في المكوّنات! عندما تتغيّر `isHovered`، تعيد الإشارة المحسوبة `backgroundStyle` الحساب، ويحدّث ربط المضيف نمط العنصر.
</docs-step>

<docs-step title="استخدم الموجّه في قالبك {#use-the-directive-in-your-template}">
حدّث قالب التطبيق لتوضيح عمل الموجّه التفاعلي:

```angular-html
template: `
<div>
  <h1>Directive with Signals</h1>

  <div highlight color="yellow" [intensity]="0.2">Hover me - Yellow highlight</div>

  <div highlight color="blue" [intensity]="0.4">Hover me - Blue highlight</div>

  <div highlight color="green" [intensity]="0.6">Hover me - Green highlight</div>
</div>
`,
```

يطبّق الموجّه التمييز التفاعلي تلقائيًا بناءً على إشارات المُدخلات!
</docs-step>

</docs-workflow>

رائع! لقد رأيت الآن كيف تعمل الإشارات مع الموجّهات. من أهم ما تستخلصه من هذا الدرس:

- **الإشارات شاملة** - تعمل جميع واجهات الإشارات (`input()` و`signal()` و`computed()` و`effect()`) بالطريقة نفسها في الموجّهات والمكوّنات
- **ربط المضيف هو الاستخدام الأساسي** - بما أن الموجّهات ليس لها قوالب، فإنك تستخدم الإشارات في ربط المضيف لتعديل العنصر المضيف بشكل تفاعلي
- **الأنماط التفاعلية نفسها** - تؤدي تحديثات الإشارات تلقائيًا إلى إعادة تقييم الإشارات المحسوبة وربط المضيف، تمامًا كما في قوالب المكوّنات

في الدرس التالي، ستتعلم [كيف تستعلم عن العناصر الابنة باستخدام استعلامات الإشارات](/tutorials/signals/9-query-child-elements-with-signal-queries)!
