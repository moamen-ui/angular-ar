# الـ deferrable views

أحيانًا ينتهي بك الأمر أثناء تطوير التطبيقات إلى عدد كبير من الـ components التي تحتاج إلى الرجوع إليها في تطبيقك، لكن بعضها لا يلزم تحميله فورًا لأسباب مختلفة.

ربما تكون أسفل الجزء الظاهر من الشاشة، أو تكون components ثقيلة لا يتفاعل معها المستخدم إلا لاحقًا. في هذه الحالة، يمكننا تحميل بعض تلك الموارد لاحقًا باستخدام الـ deferrable views.

NOTE: تعرّف على المزيد حول [التحميل المؤجل باستخدام @defer في الدليل المفصّل](/guide/templates/defer).

في هذا النشاط، ستتعلم كيفية استخدام الـ deferrable views لتأجيل تحميل جزء من الـ template الخاص بالـ component.

<hr>

<docs-workflow>

<docs-step title="أضف كتلة `@defer` حول الـ comments component {#add-a-defer-block-around-the-comments-component}">

في تطبيقك، تحتوي صفحة المنشور في المدونة على component للتعليقات بعد تفاصيل المنشور.

غلّف الـ comments component بكتلة `@defer` لتأجيل تحميله.

```angular-html
@defer {
  <comments />
}
```

الشيفرة أعلاه مثال على كيفية استخدام كتلة `@defer` أساسية. افتراضيًا، ستحمّل `@defer` الـ component `comments` عندما يكون المتصفح خاملًا.

</docs-step>

<docs-step title="أضف placeholder {#add-a-placeholder}">

أضف كتلة `@placeholder` إلى كتلة `@defer`. كتلة `@placeholder` هي المكان الذي تضع فيه شيفرة html التي ستظهر قبل بدء التحميل المؤجل. ويُحمَّل محتوى كتل `@placeholder` فورًا.

```angular-html {highlight:[3,4,5]}
@defer {
  <comments />
} @placeholder {
  <p>Future comments</p>
}
```

</docs-step>

<docs-step title="أضف كتلة تحميل {#add-a-loading-block}">

أضف كتلة `@loading` إلى كتلة `@defer`. كتلة `@loading` هي المكان الذي تضع فيه شيفرة html التي ستظهر _أثناء_ جلب المحتوى المؤجل فعليًا وقبل أن يكتمل. ويُحمَّل محتوى كتل `@loading` فورًا.

```angular-html {highlight:[5,6,7]}
@defer {
  <comments />
} @placeholder {
  <p>Future comments</p>
} @loading {
  <p>Loading comments...</p>
}
```

</docs-step>

<docs-step title="أضف حدًا أدنى للمدة {#add-a-minimum-duration}">

لكل من قسمي `@placeholder` و`@loading` معاملات (parameter) اختيارية لمنع الوميض الذي يحدث عندما يتم التحميل بسرعة. فللكتلة `@placeholder` المعامل `minimum`، وللكتلة `@loading` المعاملان `minimum` و`after`. أضف مدة `minimum` إلى كتلة `@loading` لكي تُعرض مدة ثانيتين على الأقل.

```angular-html {highlight:[5]}
@defer {
  <comments />
} @placeholder {
  <p>Future comments</p>
} @loading (minimum 2s) {
  <p>Loading comments...</p>
}
```

</docs-step>

<docs-step title="أضف viewport trigger {#add-a-viewport-trigger}">

للـ deferrable views عدد من خيارات الـ triggers. أضف viewport trigger لكي يُؤجَّل تحميل المحتوى إلى أن يدخل الـ viewport.

```angular-html {highlight:[1]}
@defer (on viewport) {
  <comments />
} @placeholder {
  <p>Future comments</p>
} @loading (minimum 2s) {
  <p>Loading comments...</p>
}
```

</docs-step>

<docs-step title="أضف محتوى {#add-content}">

أفضل استخدام لـ viewport trigger هو عندما تؤجل محتوى يقع في مكان منخفض من الصفحة بحيث يلزم التمرير لرؤيته. لذا لنضف بعض المحتوى إلى منشور المدونة. يمكنك أن تكتب محتواك الخاص، أو أن تنسخ المحتوى أدناه وتضعه داخل العنصر `<article>`.

```html {highlight:[1]}
<article>
  <p>
    Angular is my favorite framework, and this is why. Angular has the coolest deferrable view
    feature that makes defer loading content the easiest and most ergonomic it could possibly be.
    The Angular community is also filled with amazing contributors and experts that create excellent
    content. The community is welcoming and friendly, and it really is the best community out there.
  </p>
  <p>
    I can't express enough how much I enjoy working with Angular. It offers the best developer
    experience I've ever had. I love that the Angular team puts their developers first and takes
    care to make us very happy. They genuinely want Angular to be the best framework it can be, and
    they're doing such an amazing job at it, too. This statement comes from my heart and is not at
    all copied and pasted. In fact, I think I'll say these exact same things again a few times.
  </p>
  <p>
    Angular is my favorite framework, and this is why. Angular has the coolest deferrable view
    feature that makes defer loading content the easiest and most ergonomic it could possibly be.
    The Angular community is also filled with amazing contributors and experts that create excellent
    content. The community is welcoming and friendly, and it really is the best community out there.
  </p>
  <p>
    I can't express enough how much I enjoy working with Angular. It offers the best developer
    experience I've ever had. I love that the Angular team puts their developers first and takes
    care to make us very happy. They genuinely want Angular to be the best framework it can be, and
    they're doing such an amazing job at it, too. This statement comes from my heart and is not at
    all copied and pasted. In fact, I think I'll say these exact same things again a few times.
  </p>
  <p>
    Angular is my favorite framework, and this is why. Angular has the coolest deferrable view
    feature that makes defer loading content the easiest and most ergonomic it could possibly be.
    The Angular community is also filled with amazing contributors and experts that create excellent
    content. The community is welcoming and friendly, and it really is the best community out there.
  </p>
  <p>
    I can't express enough how much I enjoy working with Angular. It offers the best developer
    experience I've ever had. I love that the Angular team puts their developers first and takes
    care to make us very happy. They genuinely want Angular to be the best framework it can be, and
    they're doing such an amazing job at it, too. This statement comes from my heart and is not at
    all copied and pasted.
  </p>
</article>
```

بعد أن تضيف هذه الشيفرة، مرّر الآن إلى الأسفل لترى المحتوى المؤجل يُحمَّل عندما تمرره إلى داخل الـ viewport.

</docs-step>

</docs-workflow>

في هذا النشاط، تعلّمت كيفية استخدام الـ deferrable views في تطبيقاتك. عمل رائع. 🙌

يمكنك فعل المزيد بها، مثل الـ triggers المختلفة، والجلب المسبق، وكتل `@error`.

إذا أردت معرفة المزيد، فاطّلع على [توثيق الـ deferrable views](/guide/templates/defer).
