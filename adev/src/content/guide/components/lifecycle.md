# دورة حياة المكوّن

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل الأساسيات](essentials). اقرأه أولًا إذا كنت جديدًا على Angular.

**دورة حياة (lifecycle)** المكوّن (component) هي تسلسل الخطوات التي تحدث بين إنشاء المكوّن
وتدميره. تمثّل كل خطوة جزءًا مختلفًا من عملية Angular في عرض (rendering)
المكوّنات والتحقق من وجود تحديثات فيها بمرور الوقت.

في مكوّناتك، يمكنك تنفيذ **خطّافات دورة الحياة (lifecycle hooks)** لتشغيل الشيفرة أثناء هذه الخطوات.
تُنفَّذ خطّافات دورة الحياة المتعلقة بنسخة (instance) محددة من المكوّن على هيئة دوال في
صنف (class) المكوّن. أما خطّافات دورة الحياة المتعلقة بتطبيق Angular ككل فتُنفَّذ
على هيئة دوال تقبل دالة رد نداء (callback).

ترتبط دورة حياة المكوّن ارتباطًا وثيقًا بالطريقة التي يتحقق بها Angular من التغييرات في مكوّناتك
بمرور الوقت. ولفهم دورة الحياة هذه، يكفيك أن تعرف أن Angular يمر على
شجرة تطبيقك من الأعلى إلى الأسفل، ويتحقق من التغييرات في عمليات الربط (bindings) في القالب (template). وتعمل خطّافات دورة
الحياة الموضحة أدناه أثناء قيام Angular بهذا المرور. يزور هذا المرور كل
مكوّن مرة واحدة بالضبط، لذا ينبغي أن تتجنب دائمًا إجراء تغييرات إضافية على الحالة (state) في منتصف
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
          دالة البناء (constructor) القياسية لأصناف JavaScript
        </a>. تعمل عندما ينشئ Angular نسخة من المكوّن.
      </td>
    </tr>
    <tr>
      <td rowspan="7">كشف<br>التغييرات</td>
      <td><code>ngOnInit</code>
      </td>
      <td>تعمل مرة واحدة بعد أن يهيّئ Angular جميع مُدخلات (inputs) المكوّن.</td>
    </tr>
    <tr>
      <td><code>ngOnChanges</code></td>
      <td>تعمل في كل مرة تتغير فيها مُدخلات المكوّن.</td>
    </tr>
    <tr>
      <td><code>ngDoCheck</code></td>
      <td>تعمل في كل مرة يُتحقق فيها من التغييرات في هذا المكوّن.</td>
    </tr>
    <tr>
      <td><code>ngAfterContentInit</code></td>
      <td>تعمل مرة واحدة بعد تهيئة <em>محتوى</em> المكوّن.</td>
    </tr>
    <tr>
      <td><code>ngAfterContentChecked</code></td>
      <td>تعمل في كل مرة يُتحقق فيها من التغييرات في محتوى هذا المكوّن.</td>
    </tr>
    <tr>
      <td><code>ngAfterViewInit</code></td>
      <td>تعمل مرة واحدة بعد تهيئة <em>عرض (view)</em> المكوّن.</td>
    </tr>
    <tr>
      <td><code>ngAfterViewChecked</code></td>
      <td>تعمل في كل مرة يُتحقق فيها من التغييرات في عرض المكوّن.</td>
    </tr>
    <tr>
      <td rowspan="2">العرض</td>
      <td><code>afterNextRender</code></td>
      <td>تعمل مرة واحدة في المرة التالية التي تُعرض فيها <strong>جميع</strong> المكوّنات في DOM.</td>
    </tr>
    <tr>
      <td><code>afterEveryRender</code></td>
      <td>تعمل في كل مرة تُعرض فيها <strong>جميع</strong> المكوّنات في DOM.</td>
    </tr>
    <tr>
      <td>التدمير</td>
      <td><code>ngOnDestroy</code></td>
      <td>تعمل مرة واحدة قبل تدمير المكوّن.</td>
    </tr>
  </table>
</div>

### ngOnInit

تعمل الدالة `ngOnInit` بعد أن يهيّئ Angular جميع مُدخلات المكوّن
بقيمها الأولية. وتعمل `ngOnInit` الخاصة بالمكوّن مرة واحدة بالضبط.

تحدث هذه الخطوة _قبل_ تهيئة قالب المكوّن نفسه. وهذا يعني أنه يمكنك
تحديث حالة المكوّن بناءً على القيم الأولية لمُدخلاته.

### ngOnChanges

تعمل الدالة `ngOnChanges` بعد تغيّر أي من مُدخلات المكوّن.

تحدث هذه الخطوة _قبل_ التحقق من قالب المكوّن نفسه. وهذا يعني أنه يمكنك تحديث
حالة المكوّن بناءً على القيم الأولية لمُدخلاته.

أثناء التهيئة، تعمل `ngOnChanges` الأولى قبل `ngOnInit`.

#### فحص التغييرات {#inspecting-changes}

تقبل الدالة `ngOnChanges` وسيطًا واحدًا من نوع `SimpleChanges`. هذا الكائن
هو [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)
يربط اسم كل مُدخل من مُدخلات المكوّن بكائن `SimpleChange`. ويحتوي كل `SimpleChange` على
القيمة السابقة للمُدخل، وقيمته الحالية، وعلامة تبيّن ما إذا كانت هذه هي المرة الأولى التي
يتغير فيها المُدخل.

يمكنك اختياريًا تمرير الصنف الحالي أو this بوصفه أول وسيط عام (generic) للحصول على تحقق أقوى من الأنواع.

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

إذا حدّدت `alias` لأي من خصائص المُدخلات، فإن سجل `SimpleChanges` يظل يستخدم
اسم الخاصية (property) في TypeScript مفتاحًا، لا الاسم المستعار.

### ngOnDestroy

تعمل الدالة `ngOnDestroy` مرة واحدة قبيل تدمير المكوّن مباشرة. يدمّر Angular
المكوّن عندما لا يعود معروضًا في الصفحة، كأن يُخفيه `@if` أو عند الانتقال
إلى صفحة أخرى.

#### DestroyRef

بديلًا عن الدالة `ngOnDestroy`، يمكنك حقن (inject) نسخة من `DestroyRef`. ويمكنك
تسجيل دالة رد نداء تُستدعى عند تدمير المكوّن باستدعاء الدالة `onDestroy`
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

يمكنك تمرير نسخة `DestroyRef` إلى دوال أو أصناف خارج مكوّنك. استخدم هذا
النمط إذا كانت لديك شيفرة أخرى ينبغي أن تنفّذ بعض أعمال التنظيف عند تدمير
المكوّن.

يمكنك أيضًا استخدام `DestroyRef` لإبقاء شيفرة الإعداد قريبة من شيفرة التنظيف، بدلًا من وضع
كل شيفرة التنظيف في الدالة `ngOnDestroy`.

##### اكتشاف تدمير النسخة {#detecting-instance-destruction}

يوفّر `DestroyRef` الخاصية `destroyed` التي تتيح التحقق مما إذا كانت نسخة معينة قد دُمّرت بالفعل. وهذا مفيد لتجنب تنفيذ عمليات على المكوّنات المدمَّرة، خاصة عند التعامل مع منطق مؤجل أو غير متزامن.

بالتحقق من `destroyRef.destroyed`، يمكنك منع تنفيذ الشيفرة بعد تنظيف النسخة، فتتجنب أخطاءً محتملة مثل `NG0911: View has already been destroyed.`.

### ngDoCheck

تعمل الدالة `ngDoCheck` قبل كل مرة يتحقق فيها Angular من التغييرات في قالب المكوّن.

يمكنك استخدام خطّاف دورة الحياة هذا للتحقق يدويًا من تغييرات الحالة خارج
كشف التغييرات (change detection) المعتاد في Angular، مع تحديث حالة المكوّن يدويًا.

تعمل هذه الدالة بوتيرة متكررة جدًا ويمكن أن تؤثر تأثيرًا كبيرًا على أداء صفحتك. تجنّب
تعريف هذا الخطّاف كلما أمكن، ولا تستخدمه إلا عند انعدام البديل.

أثناء التهيئة، تعمل `ngDoCheck` الأولى بعد `ngOnInit`.

### ngAfterContentInit

تعمل الدالة `ngAfterContentInit` مرة واحدة بعد تهيئة جميع الأبناء المتداخلين داخل المكوّن (أي
_محتواه_).

يمكنك استخدام خطّاف دورة الحياة هذا لقراءة نتائج
[استعلامات المحتوى](guide/components/queries#content-queries). ومع أنه يمكنك الوصول إلى الحالة
المهيأة لهذه الاستعلامات، فتجنّب تغيير أي حالة ليست إشارة (signal) سبق أن عرضها قالب
أحد المكوّنات السلف. فقد يؤدي ذلك إلى
الخطأ [ExpressionChangedAfterItHasBeenCheckedError](errors/NG0100).

### ngAfterContentChecked

تعمل الدالة `ngAfterContentChecked` في كل مرة يُتحقق فيها من التغييرات في الأبناء المتداخلين داخل المكوّن (أي
_محتواه_).

تعمل هذه الدالة بوتيرة متكررة جدًا ويمكن أن تؤثر تأثيرًا كبيرًا على أداء صفحتك. تجنّب
تعريف هذا الخطّاف كلما أمكن، ولا تستخدمه إلا عند انعدام البديل.

ومع أنه يمكنك هنا الوصول إلى الحالة المحدَّثة
لـ [استعلامات المحتوى](guide/components/queries#content-queries)، فتجنّب تغيير أي حالة
ليست إشارة سبق أن عرضها قالب أحد المكوّنات السلف. فقد يؤدي ذلك إلى
الخطأ [ExpressionChangedAfterItHasBeenCheckedError](errors/NG0100).

### ngAfterViewInit

تعمل الدالة `ngAfterViewInit` مرة واحدة بعد تهيئة جميع الأبناء في قالب المكوّن (أي
_عرضه_).

يمكنك استخدام خطّاف دورة الحياة هذا لقراءة نتائج
[استعلامات العرض](guide/components/queries#view-queries). ومع أنه يمكنك الوصول إلى الحالة المهيأة
لهذه الاستعلامات، فتجنّب تغيير أي حالة ليست إشارة سبق أن عرضها أحد القوالب. فقد يؤدي ذلك
إلى الخطأ [ExpressionChangedAfterItHasBeenCheckedError](errors/NG0100).

### ngAfterViewChecked

تعمل الدالة `ngAfterViewChecked` في كل مرة يُتحقق فيها من التغييرات في الأبناء الموجودين في قالب المكوّن (أي
_عرضه_).

تعمل هذه الدالة بوتيرة متكررة جدًا ويمكن أن تؤثر تأثيرًا كبيرًا على أداء صفحتك. تجنّب
تعريف هذا الخطّاف كلما أمكن، ولا تستخدمه إلا عند انعدام البديل.

ومع أنه يمكنك هنا الوصول إلى الحالة المحدَّثة لـ [استعلامات العرض](guide/components/queries#view-queries)،
فتجنّب تغيير أي حالة ليست إشارة سبق أن عرضها أحد القوالب. فقد يؤدي ذلك
إلى الخطأ [ExpressionChangedAfterItHasBeenCheckedError](errors/NG0100).

### afterEveryRender و afterNextRender {#aftereveryrender-and-afternextrender}

تتيح لك الدالتان `afterEveryRender` و `afterNextRender` تسجيل **دالة رد نداء للعرض** تُستدعى
بعد أن ينتهي Angular من عرض _جميع المكوّنات_ في الصفحة داخل DOM.

تختلف هاتان الدالتان عن خطّافات دورة الحياة الأخرى الموضحة في هذا الدليل. فبدلًا من أن تكونا
دالتين في الصنف، هما دالتان مستقلتان تقبلان دالة رد نداء. ولا يرتبط تنفيذ دوال رد نداء
العرض بأي نسخة محددة من المكوّنات، بل بخطّاف على مستوى التطبيق كله.

يجب استدعاء `afterEveryRender` و `afterNextRender` ضمن
[سياق الحقن](guide/di/dependency-injection-context)، وعادةً في
دالة بناء المكوّن.

يمكنك استخدام دوال رد نداء العرض لإجراء عمليات يدوية على DOM.
راجع [استخدام واجهات DOM البرمجية](guide/components/dom-apis) للإرشاد حول العمل مع DOM في Angular.

لا تعمل دوال رد نداء العرض أثناء العرض من جهة الخادم (SSR) أو أثناء العرض المسبق في وقت البناء.

#### مراحل after\*Render {#afterrender-phases}

عند استخدام `afterEveryRender` أو `afterNextRender`، يمكنك اختياريًا تقسيم العمل إلى مراحل. تمنحك
المرحلة تحكمًا في تسلسل عمليات DOM، فتتيح لك ترتيب عمليات _الكتابة_
قبل عمليات _القراءة_ من أجل تقليل
[اضطراب التخطيط (layout thrashing)](https://web.dev/avoid-large-complex-layouts-and-layout-thrashing). ولكي
تتواصل المراحل فيما بينها، يمكن لدالة المرحلة أن تُرجع قيمة ناتجة يمكن الوصول إليها في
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
| `earlyRead`      | استخدم هذه المرحلة لقراءة أي خصائص وأنماط في DOM تؤثر على التخطيط وتكون ضرورية حتمًا للحسابات اللاحقة. تجنّب هذه المرحلة إن أمكن، مفضّلًا مرحلتي `write` و `read`. |
| `write`          | استخدم هذه المرحلة لكتابة خصائص DOM وأنماطه التي تؤثر على التخطيط.                                                                                                      |
| `mixedReadWrite` | المرحلة الافتراضية. استخدمها لأي عمليات تحتاج إلى قراءة الخصائص والأنماط المؤثرة على التخطيط وكتابتها معًا. تجنّب هذه المرحلة إن أمكن، مفضّلًا المرحلتين الصريحتين `write` و `read`. |
| `read`           | استخدم هذه المرحلة لقراءة أي خصائص في DOM تؤثر على التخطيط.                                                                                                             |

## واجهات دورة الحياة {#lifecycle-interfaces}

يوفّر Angular واجهة (interface) في TypeScript لكل دالة من دوال دورة الحياة. ويمكنك اختياريًا استيراد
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

توضّح المخططات التالية ترتيب تنفيذ خطّافات دورة الحياة في Angular.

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

### الترتيب مع الموجّهات {#ordering-with-directives}

عندما تضع موجّهًا (directive) أو أكثر على العنصر نفسه الذي عليه مكوّن، سواء في قالب أو عبر
الخاصية `hostDirectives`، فإن إطار العمل لا يضمن أي ترتيب لخطّاف دورة حياة معين
بين المكوّن والموجّهات على عنصر واحد. لا تعتمد أبدًا على ترتيب لاحظته،
فقد يتغير هذا في الإصدارات اللاحقة من Angular.
