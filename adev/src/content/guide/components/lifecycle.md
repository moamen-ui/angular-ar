# دورة حياة الـ component

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل الأساسيات](essentials). اقرأه أولًا إذا كنت جديدًا على Angular.

**دورة حياة (lifecycle)** الـ component هي تسلسل الخطوات التي تحدث بين إنشاء الـ component
وتدميره. تمثّل كل خطوة جزءًا مختلفًا من عملية Angular في عرض
الـ components والتحقق من وجود تحديثات فيها بمرور الوقت.

في الـ components، يمكنك تنفيذ **الـ lifecycle hooks** لتشغيل الشيفرة أثناء هذه الخطوات.
تُنفَّذ الـ lifecycle hooks المتعلقة بنسخة محددة من الـ component على هيئة دوال (function) في
صنف (class) الـ component. أما الـ lifecycle hooks المتعلقة بتطبيق Angular ككل فتُنفَّذ
على هيئة دوال تقبل callback.

ترتبط دورة حياة الـ component ارتباطًا وثيقًا بالطريقة التي يتحقق بها Angular من التغييرات في الـ components
بمرور الوقت. ولفهم دورة الحياة هذه، يكفيك أن تعرف أن Angular يمر على
شجرة (tree) تطبيقك من الأعلى إلى الأسفل، ويتحقق من التغييرات في الـ bindings في الـ template. وتعمل الـ lifecycle
hooks الموضحة أدناه أثناء قيام Angular بهذا المرور. يزور هذا المرور كل
component مرة واحدة بالضبط، لذا ينبغي أن تتجنب دائمًا إجراء تغييرات إضافية على الحالة (state) في منتصف
هذه العملية.

## ملخص {#summary}

<div class="docs-table docs-scroll-track-transparent">
  <table>
    <tr>
      <td><strong>المرحلة</strong></td>
      <td><strong>الدالة</strong></td>
      <td><strong>الملخص</strong></td>
    </tr>
    <tr>
      <td>الإنشاء</td>
      <td><code>constructor</code></td>
      <td>
        <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Classes/constructor" target="_blank">
          الـ constructor القياسي لأصناف (class) JavaScript
        </a>. يعمل عندما ينشئ Angular نسخة من الـ component.
      </td>
    </tr>
    <tr>
      <td rowspan="7">الـ change<br>detection</td>
      <td><code>ngOnInit</code>
      </td>
      <td>تعمل مرة واحدة بعد أن يهيّئ Angular جميع الـ inputs الخاصة بالـ component.</td>
    </tr>
    <tr>
      <td><code>ngOnChanges</code></td>
      <td>تعمل في كل مرة تتغير فيها الـ inputs الخاصة بالـ component.</td>
    </tr>
    <tr>
      <td><code>ngDoCheck</code></td>
      <td>تعمل في كل مرة يُتحقق فيها من التغييرات في هذا الـ component.</td>
    </tr>
    <tr>
      <td><code>ngAfterContentInit</code></td>
      <td>تعمل مرة واحدة بعد تهيئة <em>محتوى</em> الـ component.</td>
    </tr>
    <tr>
      <td><code>ngAfterContentChecked</code></td>
      <td>تعمل في كل مرة يُتحقق فيها من التغييرات في محتوى هذا الـ component.</td>
    </tr>
    <tr>
      <td><code>ngAfterViewInit</code></td>
      <td>تعمل مرة واحدة بعد تهيئة <em>الـ view</em> الخاص بالـ component.</td>
    </tr>
    <tr>
      <td><code>ngAfterViewChecked</code></td>
      <td>تعمل في كل مرة يُتحقق فيها من التغييرات في الـ view الخاص بالـ component.</td>
    </tr>
    <tr>
      <td rowspan="2">العرض</td>
      <td><code>afterNextRender</code></td>
      <td>تعمل مرة واحدة في المرة التالية التي تُعرض فيها <strong>جميع</strong> الـ components في الـ DOM.</td>
    </tr>
    <tr>
      <td><code>afterEveryRender</code></td>
      <td>تعمل في كل مرة تُعرض فيها <strong>جميع</strong> الـ components في الـ DOM.</td>
    </tr>
    <tr>
      <td>التدمير</td>
      <td><code>ngOnDestroy</code></td>
      <td>تعمل مرة واحدة قبل تدمير الـ component.</td>
    </tr>
  </table>
</div>

### ngOnInit

تعمل الدالة `ngOnInit` بعد أن يهيّئ Angular جميع الـ inputs الخاصة بالـ component
بقيمها الأولية. وتعمل `ngOnInit` الخاصة بالـ component مرة واحدة بالضبط.

تحدث هذه الخطوة _قبل_ تهيئة الـ template الخاص بالـ component نفسه. وهذا يعني أنه يمكنك
تحديث حالة (state) الـ component بناءً على القيم الأولية للـ inputs الخاصة به.

### ngOnChanges

تعمل الدالة `ngOnChanges` بعد تغيّر أي من الـ inputs الخاصة بالـ component.

تحدث هذه الخطوة _قبل_ التحقق من الـ template الخاص بالـ component نفسه. وهذا يعني أنه يمكنك تحديث
حالة (state) الـ component بناءً على القيم الأولية للـ inputs الخاصة به.

أثناء التهيئة، تعمل `ngOnChanges` الأولى قبل `ngOnInit`.

#### فحص التغييرات {#inspecting-changes}

تقبل الدالة `ngOnChanges` وسيطًا (argument) واحدًا من نوع `SimpleChanges`. هذا الكائن (object)
هو [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)
يربط اسم كل input من الـ inputs الخاصة بالـ component بكائن `SimpleChange`. ويحتوي كل `SimpleChange` على
القيمة السابقة للـ input، وقيمته الحالية، وعلامة تبيّن ما إذا كانت هذه هي المرة الأولى التي
يتغير فيها الـ input.

يمكنك اختياريًا تمرير الصنف (class) الحالي أو this بوصفه أول وسيط generic للحصول على تحقق أقوى من الأنواع (type).

```ts
@Component({/* ... */})
export class UserProfile {
  name = input('');

  ngOnChanges(changes: SimpleChanges<UserProfile>) {
    if (changes.name) {
      console.log(`Previous: ${changes.name.previousValue}`);
      console.log(`Current: ${changes.name.currentValue}`);
      console.log(`Is first ${changes.name.firstChange}`);
    }
  }
}
```

إذا حدّدت `alias` لأي من خصائص الـ input، فإن سجل `SimpleChanges` يظل يستخدم
اسم الخاصية (property) في TypeScript مفتاحًا، لا الاسم المستعار.

### ngOnDestroy

تعمل الدالة `ngOnDestroy` مرة واحدة قبيل تدمير الـ component مباشرة. يدمّر Angular
الـ component عندما لا يعود معروضًا في الصفحة، كأن يُخفيه `@if` أو عند الانتقال
إلى صفحة أخرى.

#### DestroyRef

بديلًا عن الدالة `ngOnDestroy`، يمكنك حقن (inject) نسخة من `DestroyRef`. ويمكنك
تسجيل callback يُستدعى عند تدمير الـ component باستدعاء الدالة `onDestroy`
الخاصة بـ `DestroyRef`.

```ts
@Component({/* ... */})
export class UserProfile {
  constructor() {
    inject(DestroyRef).onDestroy(() => {
      console.log('UserProfile destruction');
    });
  }
}
```

يمكنك تمرير نسخة `DestroyRef` إلى دوال (function) أو أصناف (class) خارج الـ component. استخدم هذا
النمط إذا كانت لديك شيفرة أخرى ينبغي أن تنفّذ بعض أعمال التنظيف عند تدمير
الـ component.

يمكنك أيضًا استخدام `DestroyRef` لإبقاء شيفرة الإعداد قريبة من شيفرة التنظيف، بدلًا من وضع
كل شيفرة التنظيف في الدالة `ngOnDestroy`.

##### اكتشاف تدمير النسخة {#detecting-instance-destruction}

يوفّر `DestroyRef` الخاصية (property) `destroyed` التي تتيح التحقق مما إذا كانت نسخة معينة قد دُمّرت بالفعل. وهذا مفيد لتجنب تنفيذ عمليات على الـ components المدمَّرة، خاصة عند التعامل مع منطق مؤجل أو غير متزامن (asynchronous).

بالتحقق من `destroyRef.destroyed`، يمكنك منع تنفيذ الشيفرة بعد تنظيف النسخة، فتتجنب أخطاءً محتملة مثل `NG0911: View has already been destroyed.`.

### ngDoCheck

تعمل الدالة `ngDoCheck` قبل كل مرة يتحقق فيها Angular من التغييرات في الـ template الخاص بالـ component.

يمكنك استخدام هذا الـ lifecycle hook للتحقق يدويًا من تغييرات الحالة (state) خارج
الـ change detection المعتاد في Angular، مع تحديث حالة الـ component يدويًا.

تعمل هذه الدالة بوتيرة متكررة جدًا ويمكن أن تؤثر تأثيرًا كبيرًا على أداء صفحتك. تجنّب
تعريف هذا الـ hook كلما أمكن، ولا تستخدمه إلا عند انعدام البديل.

أثناء التهيئة، تعمل `ngDoCheck` الأولى بعد `ngOnInit`.

### ngAfterContentInit

تعمل الدالة `ngAfterContentInit` مرة واحدة بعد تهيئة جميع الأبناء (child) المتداخلين (nested) داخل الـ component (أي
_محتواه_).

يمكنك استخدام هذا الـ lifecycle hook لقراءة نتائج
الـ [content queries](guide/components/queries#content-queries). ومع أنه يمكنك الوصول إلى الحالة (state)
المهيأة لهذه الـ queries، فتجنّب تغيير أي حالة ليست signal سبق أن عرضها الـ template الخاص
بأحد الـ components السلف. فقد يؤدي ذلك إلى
الخطأ [ExpressionChangedAfterItHasBeenCheckedError](errors/NG0100).

### ngAfterContentChecked

تعمل الدالة `ngAfterContentChecked` في كل مرة يُتحقق فيها من التغييرات في الأبناء (child) المتداخلين (nested) داخل الـ component (أي
_محتواه_).

تعمل هذه الدالة بوتيرة متكررة جدًا ويمكن أن تؤثر تأثيرًا كبيرًا على أداء صفحتك. تجنّب
تعريف هذا الـ hook كلما أمكن، ولا تستخدمه إلا عند انعدام البديل.

ومع أنه يمكنك هنا الوصول إلى الحالة (state) المحدَّثة
للـ [content queries](guide/components/queries#content-queries)، فتجنّب تغيير أي حالة
ليست signal سبق أن عرضها الـ template الخاص بأحد الـ components السلف. فقد يؤدي ذلك إلى
الخطأ [ExpressionChangedAfterItHasBeenCheckedError](errors/NG0100).

### ngAfterViewInit

تعمل الدالة `ngAfterViewInit` مرة واحدة بعد تهيئة جميع الأبناء (child) في الـ template الخاص بالـ component (أي
_الـ view_ الخاص به).

يمكنك استخدام هذا الـ lifecycle hook لقراءة نتائج
الـ [view queries](guide/components/queries#view-queries). ومع أنه يمكنك الوصول إلى الحالة (state) المهيأة
لهذه الـ queries، فتجنّب تغيير أي حالة ليست signal سبق أن عرضها أحد الـ templates. فقد يؤدي ذلك
إلى الخطأ [ExpressionChangedAfterItHasBeenCheckedError](errors/NG0100).

### ngAfterViewChecked

تعمل الدالة `ngAfterViewChecked` في كل مرة يُتحقق فيها من التغييرات في الأبناء (child) الموجودين في الـ template الخاص بالـ component (أي
_الـ view_ الخاص به).

تعمل هذه الدالة بوتيرة متكررة جدًا ويمكن أن تؤثر تأثيرًا كبيرًا على أداء صفحتك. تجنّب
تعريف هذا الـ hook كلما أمكن، ولا تستخدمه إلا عند انعدام البديل.

ومع أنه يمكنك هنا الوصول إلى الحالة (state) المحدَّثة للـ [view queries](guide/components/queries#view-queries)،
فتجنّب تغيير أي حالة ليست signal سبق أن عرضها أحد الـ templates. فقد يؤدي ذلك
إلى الخطأ [ExpressionChangedAfterItHasBeenCheckedError](errors/NG0100).

### afterEveryRender و afterNextRender {#aftereveryrender-and-afternextrender}

تتيح لك الدالتان `afterEveryRender` و `afterNextRender` تسجيل **render callback** يُستدعى
بعد أن ينتهي Angular من عرض _جميع الـ components_ في الصفحة داخل الـ DOM.

تختلف هاتان الدالتان عن الـ lifecycle hooks الأخرى الموضحة في هذا الدليل. فبدلًا من أن تكونا
دالتين في الصنف (class)، هما دالتان مستقلتان تقبلان callback. ولا يرتبط تنفيذ الـ render callbacks
بأي نسخة محددة من الـ components، بل بـ hook على مستوى التطبيق كله.

يجب استدعاء `afterEveryRender` و `afterNextRender` ضمن
[الـ injection context](guide/di/dependency-injection-context)، وعادةً في
الـ constructor الخاص بالـ component.

يمكنك استخدام الـ render callbacks لإجراء عمليات يدوية على الـ DOM.
راجع [استخدام الـ DOM APIs](guide/components/dom-apis) للإرشاد حول العمل مع الـ DOM في Angular.

لا تعمل الـ render callbacks أثناء الـ SSR أو أثناء الـ prerendering في وقت البناء (build time).

#### مراحل after\*Render {#afterrender-phases}

عند استخدام `afterEveryRender` أو `afterNextRender`، يمكنك اختياريًا تقسيم العمل إلى مراحل. تمنحك
المرحلة تحكمًا في تسلسل عمليات DOM، فتتيح لك ترتيب عمليات _الكتابة_
قبل عمليات _القراءة_ من أجل تقليل
[اضطراب التخطيط (layout thrashing)](https://web.dev/avoid-large-complex-layouts-and-layout-thrashing). ولكي
تتواصل المراحل فيما بينها، يمكن لدالة (function) المرحلة أن تُرجع قيمة ناتجة يمكن الوصول إليها في
المرحلة التالية.

```ts
import {Component, ElementRef, afterNextRender, inject} from '@angular/core';

@Component(/* ... */)
export class UserProfile {
  private prevPadding = 0;
  private elementHeight = 0;

  constructor() {
    const elementRef = inject(ElementRef);
    const nativeElement = elementRef.nativeElement;

    afterNextRender({
      // Use the `Write` phase to write to a geometric property.
      write: () => {
        const padding = computePadding();
        const changed = padding !== this.prevPadding;
        if (changed) {
          nativeElement.style.padding = padding;
        }
        return changed; // Communicate whether anything changed to the read phase.
      },

      // Use the `Read` phase to read geometric properties after all writes have occurred.
      read: (didWrite) => {
        if (didWrite) {
          this.elementHeight = nativeElement.getBoundingClientRect().height;
        }
      },
    });
  }
}
```

هناك أربع مراحل، تعمل بالترتيب التالي:

| المرحلة          | الوصف                                                                                                                                                                   |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `earlyRead`      | استخدم هذه المرحلة لقراءة أي خصائص وأنماط في الـ DOM تؤثر على التخطيط وتكون ضرورية حتمًا للحسابات اللاحقة. تجنّب هذه المرحلة إن أمكن، مفضّلًا مرحلتي `write` و `read`. |
| `write`          | استخدم هذه المرحلة لكتابة خصائص DOM وأنماطه التي تؤثر على التخطيط.                                                                                                      |
| `mixedReadWrite` | المرحلة الافتراضية. استخدمها لأي عمليات تحتاج إلى قراءة الخصائص والأنماط المؤثرة على التخطيط وكتابتها معًا. تجنّب هذه المرحلة إن أمكن، مفضّلًا المرحلتين الصريحتين `write` و `read`. |
| `read`           | استخدم هذه المرحلة لقراءة أي خصائص في الـ DOM تؤثر على التخطيط.                                                                                                             |

## واجهات دورة الحياة {#lifecycle-interfaces}

يوفّر Angular واجهة (interface) في TypeScript لكل دالة من دوال دورة الحياة (lifecycle). ويمكنك اختياريًا استيراد
هذه الواجهات وتنفيذها عبر `implement` للتأكد من خلو تنفيذك من الأخطاء الإملائية
أو الأسماء المكتوبة خطأً.

تحمل كل واجهة اسم الدالة المقابلة لها دون البادئة `ng`. فعلى سبيل المثال،
واجهة `ngOnInit` هي `OnInit`.

```ts
@Component({/* ... */})
export class UserProfile implements OnInit {
  ngOnInit() {
    /* ... */
  }
}
```

## ترتيب التنفيذ {#execution-order}

توضّح المخططات التالية ترتيب تنفيذ الـ lifecycle hooks في Angular.

### أثناء التهيئة {#during-initialization}

```mermaid
graph TD;
id[constructor]-->CHANGE;
subgraph CHANGE [Change detection]
direction TB
ngOnChanges-->ngOnInit;
ngOnInit-->ngDoCheck;
ngDoCheck-->ngAfterContentInit;
ngDoCheck-->ngAfterViewInit
ngAfterContentInit-->ngAfterContentChecked
ngAfterViewInit-->ngAfterViewChecked
end
CHANGE--Rendering-->afterNextRender-->afterEveryRender
```

### التحديثات اللاحقة {#subsequent-updates}

```mermaid
graph TD;
subgraph CHANGE [Change detection]
direction TB
ngOnChanges-->ngDoCheck
ngDoCheck-->ngAfterContentChecked;
ngDoCheck-->ngAfterViewChecked
end
CHANGE--Rendering-->afterEveryRender
```

### الترتيب مع الـ directives {#ordering-with-directives}

عندما تضع directive واحدًا أو أكثر على العنصر (element) نفسه الذي عليه component، سواء في template أو عبر
الخاصية (property) `hostDirectives`، فإن إطار العمل (framework) لا يضمن أي ترتيب لـ lifecycle hook معين
بين الـ component والـ directives على عنصر واحد. لا تعتمد أبدًا على ترتيب لاحظته،
فقد يتغير هذا في الإصدارات اللاحقة من Angular.
