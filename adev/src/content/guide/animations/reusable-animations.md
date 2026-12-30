# الرسوم المتحركة القابلة لإعادة الاستخدام

IMPORTANT: أصبح الـ package `@angular/animations` مهملًا (deprecated) الآن. يوصي فريق Angular باستخدام CSS الأصلية مع `animate.enter` و`animate.leave` للرسوم المتحركة في كل الشيفرة الجديدة. تعرّف على المزيد في [دليل الرسوم المتحركة](guide/animations) الجديد الخاص بالدخول والخروج. راجع أيضًا [الانتقال من الـ package الخاص بالرسوم المتحركة في Angular](guide/animations/migration) لتعرف كيف تبدأ الانتقال إلى رسوم CSS المتحركة الخالصة في تطبيقاتك.

يقدّم هذا الموضوع أمثلة على كيفية إنشاء رسوم متحركة قابلة لإعادة الاستخدام.

## إنشاء رسوم متحركة قابلة لإعادة الاستخدام {#create-reusable-animations}

لإنشاء رسم متحرك قابل لإعادة الاستخدام، استخدم الدالة [`animation()`](api/animations/animation) لتعريف رسم متحرك في ملف `.ts` منفصل، وصرّح بتعريف هذا الرسم كمتغير `const` مُصدَّر.
ويمكنك بعد ذلك استيراد هذا الرسم وإعادة استخدامه في الـ components داخل تطبيقك باستخدام الدالة [`useAnimation()`](api/animations/useAnimation).

<docs-code header="animations.ts" path="adev/src/content/examples/animations/src/app/animations.1.ts" region="animation-const"/>

في مقتطف الشيفرة السابق، صار `transitionAnimation` قابلًا لإعادة الاستخدام بالتصريح به كمتغير (variable) مُصدَّر.

HELPFUL: تُستبدل المُدخلات `height` و`opacity` و`backgroundColor` و`time` أثناء وقت التشغيل (runtime).

يمكنك أيضًا تصدير جزء من رسم متحرك.
على سبيل المثال، يصدّر المقتطف التالي الـ trigger الخاص بالرسوم المتحركة `trigger`.

<docs-code header="animations.ts" path="adev/src/content/examples/animations/src/app/animations.1.ts" region="trigger-const"/>

بعد ذلك، يمكنك استيراد متغيرات الرسوم المتحركة القابلة لإعادة الاستخدام إلى صنف (class) الـ component.
على سبيل المثال، يستورد مقتطف الشيفرة التالي المتغير `transitionAnimation` ويستخدمه عبر الدالة `useAnimation()`.

<docs-code header="open-close.ts" path="adev/src/content/examples/animations/src/app/open-close.3.ts" region="reusable"/>

## المزيد عن رسوم Angular المتحركة {#more-on-angular-animations}

قد يهمك أيضًا ما يلي:

<docs-pill-row>
  <docs-pill href="guide/legacy-animations" title="مقدمة إلى رسوم Angular المتحركة"/>
  <docs-pill href="guide/legacy-animations/transition-and-triggers" title="الانتقالات والـ triggers"/>
  <docs-pill href="guide/legacy-animations/complex-sequences" title="تسلسلات الرسوم المتحركة المعقدة"/>
  <docs-pill href="guide/routing/route-transition-animations" title="رسوم انتقال الـ routes المتحركة"/>
  <docs-pill href="guide/animations/migration" title="الانتقال إلى رسوم CSS المتحركة الأصلية"/>
</docs-pill-row>
