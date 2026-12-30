# استخدام الـ signals مع الـ directives

بعد أن تعلّمت [استخدام الـ signals مع الـ services](/tutorials/signals/7-using-signals-with-services)، لنستكشف كيف تستخدم الـ directives الـ signals. **الخبر السار: تعمل الـ signals في الـ directives تمامًا كما تعمل في الـ components!** والفرق الرئيسي أنه بما أن الـ directives ليس لها templates، فستستخدم الـ signals أساسًا في الـ host bindings لتحديث الـ host element بشكل تفاعلي (reactive).

في هذا النشاط، ستبني directive للتمييز يوضّح كيف تُنشئ الـ signals سلوكًا تفاعليًا في الـ directives.

<hr />

<docs-workflow>

<docs-step title="جهّز الـ signals كما تفعل في الـ component {#set-up-signals-just-like-in-a-component}">
استورد دوال (function) الـ signals وأنشئ حالتك (state) التفاعلية. يعمل هذا تمامًا كما في الـ components:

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

لاحظ أن هذا مطابق لأنماط الـ components؛ والفرق الوحيد أننا داخل `@Directive` بدلًا من `@Component`.
</docs-step>

<docs-step title="استخدم الـ signals في الـ host bindings {#use-signals-in-host-bindings}">
بما أن الـ directives ليس لها templates، فستستخدم الـ signals في **الـ host bindings** لتحديث الـ host element بشكل تفاعلي. أضف إعداد `host` ومعالجات الأحداث (event handler):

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

يُعاد تقييم الـ host bindings تلقائيًا عند تغيّر الـ signals، تمامًا مثل الـ template bindings في الـ components! عندما تتغيّر `isHovered`، يعيد الـ computed signal `backgroundStyle` الحساب، ويحدّث الـ host binding نمط العنصر (element).
</docs-step>

<docs-step title="استخدم الـ directive في الـ template {#use-the-directive-in-your-template}">
حدّث الـ template الخاص بالتطبيق لتوضيح عمل الـ directive التفاعلي:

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

يطبّق الـ directive التمييز التفاعلي تلقائيًا بناءً على الـ signal inputs!
</docs-step>

</docs-workflow>

رائع! لقد رأيت الآن كيف تعمل الـ signals مع الـ directives. من أهم ما تستخلصه من هذا الدرس:

- **الـ signals شاملة** - تعمل جميع الـ APIs الخاصة بالـ signals (`input()` و`signal()` و`computed()` و`effect()`) بالطريقة نفسها في الـ directives والـ components
- **الـ host bindings هي الاستخدام الأساسي** - بما أن الـ directives ليس لها templates، فإنك تستخدم الـ signals في الـ host bindings لتعديل الـ host element بشكل تفاعلي
- **الأنماط التفاعلية نفسها** - تؤدي تحديثات الـ signals تلقائيًا إلى إعادة تقييم الـ computed signals والـ host bindings، تمامًا كما في الـ templates الخاصة بالـ components

في الدرس التالي، ستتعلم [كيف تستعلم عن العناصر الابنة (child) باستخدام الـ signal queries](/tutorials/signals/9-query-child-elements-with-signal-queries)!
