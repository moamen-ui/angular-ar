# تحسين الصور

تشكّل الصور جزءًا كبيرًا من تطبيقات كثيرة، ويمكن أن تكون سببًا رئيسيًا في مشكلات أداء التطبيق، ومنها انخفاض درجات [Core Web Vitals](https://web.dev/explore/learn-core-web-vitals).

قد يكون تحسين الصور موضوعًا معقدًا، لكن Angular يتولى معظمه عنك باستخدام الموجّه (directive) `NgOptimizedImage`.

NOTE: تعرّف على المزيد حول [تحسين الصور باستخدام NgOptimizedImage في الدليل المفصّل](/guide/image-optimization).

في هذا النشاط، ستتعلم كيفية استخدام `NgOptimizedImage` لضمان تحميل صورك بكفاءة.

<hr>

<docs-workflow>

<docs-step title="استورد الموجّه NgOptimizedImage {#import-the-ngoptimizedimage-directive}">

للاستفادة من الموجّه `NgOptimizedImage`، استورده أولًا من مكتبة `@angular/common` وأضفه إلى مصفوفة `imports` في المكوّن (component).

```ts
import { NgOptimizedImage } from '@angular/common';

@Component({
  imports: [NgOptimizedImage],
  ...
})
```

</docs-step>

<docs-step title="غيّر السمة src إلى ngSrc {#update-the-src-attribute-to-be-ngsrc}">

لتفعيل الموجّه `NgOptimizedImage`، ضع السمة `ngSrc` مكان السمة `src`. ينطبق ذلك على مصادر الصور الثابتة (أي `src`) ومصادر الصور الديناميكية (أي `[src]`) على حد سواء.

```angular-ts {highlight:[[7],[11]]}
import { NgOptimizedImage } from '@angular/common';

@Component({
template: `     ...
    <li>
      Static Image:
      <img ngSrc="/logo.svg" alt="Angular logo" width="32" height="32" />
    </li>
    <li>
      Dynamic Image:
      <img [ngSrc]="logoUrl" [alt]="logoAlt" width="32" height="32" />
    </li>
    ...
  `,
imports: [NgOptimizedImage],
})
```

</docs-step>

<docs-step title="أضف سمتي العرض والارتفاع {#add-width-and-height-attributes}">

لاحظ أن لكل صورة في مثال الشيفرة أعلاه السمتين `width` و`height`. ولمنع [إزاحة التخطيط](https://web.dev/articles/cls)، يتطلب الموجّه `NgOptimizedImage` وجود سمتي الحجم كلتيهما على كل صورة.

في الحالات التي لا يمكنك فيها أو لا تريد تحديد `height` و`width` ثابتين للصور، يمكنك استخدام [السمة `fill`](/guide/image-optimization#using-fill-mode) لتجعل الصورة تتصرف مثل "صورة خلفية"، فتملأ العنصر الذي يحتويها:

```angular-html
// Container div has 'position: "relative"'
<div class="image-container">
  <img ngSrc="www.example.com/image.png" fill />
</div>
```

NOTE: لكي تُعرض صورة `fill` بشكل صحيح، يجب أن يُنسَّق عنصرها الأب باستخدام `position: "relative"` أو `position: "fixed"` أو `position: "absolute"`.

</docs-step>

<docs-step title="أعطِ الأولوية للصور المهمة {#prioritize-important-images}">

من أهم التحسينات لأداء التحميل إعطاء الأولوية لأي صورة قد تكون ["عنصر LCP"](https://web.dev/articles/optimize-lcp)، وهو أكبر عنصر رسومي على الشاشة عند تحميل الصفحة. ولتحسين أوقات التحميل، تأكد من إضافة السمة `priority` إلى "الصورة الرئيسية" (hero image) أو أي صور أخرى تعتقد أنها قد تكون عنصر LCP.

```ts
<img ngSrc="www.example.com/image.png" height="600" width="800" priority />
```

</docs-step>

<docs-step title="اختياري: استخدم محمّل صور {#optional-use-an-image-loader}">

يتيح لك `NgOptimizedImage` تحديد [محمّل صور](guide/image-optimization#configuring-an-image-loader-for-ngoptimizedimage)، يخبر الموجّه بكيفية صياغة عناوين URL لصورك. ويسمح لك استخدام المحمّل بتعريف صورك بعناوين URL نسبية قصيرة:

```ts
providers: [provideImgixLoader('https://my.base.url/')],
```

سيكون عنوان URL النهائي 'https://my.base.url/image.png'

```angular-html
<img ngSrc="image.png" height="600" width="800" />
```

محمّلات الصور ليست للتسهيل فحسب، بل تتيح لك استخدام كامل إمكانات `NgOptimizedImage`. تعرّف على المزيد حول هذه التحسينات والمحمّلات المدمجة لشبكات CDN الشائعة [هنا](guide/image-optimization#configuring-an-image-loader-for-ngoptimizedimage).

</docs-step>

</docs-workflow>

بإضافة هذا الموجّه إلى سير عملك، أصبحت صورك تُحمَّل الآن وفق أفضل الممارسات بمساعدة Angular 🎉

إذا أردت معرفة المزيد، فاطّلع على [توثيق `NgOptimizedImage`](guide/image-optimization). واصل العمل الرائع، ولنتعلم عن التوجيه تاليًا.
