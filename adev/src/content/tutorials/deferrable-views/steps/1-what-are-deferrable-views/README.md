# ما هي العروض المؤجلة؟

قد تحتوي صفحة Angular المعروضة بالكامل على كثير من المكوّنات (components) والموجّهات (directives) والأنابيب (pipes) المختلفة. وبينما ينبغي أن تظهر أجزاء معيّنة من الصفحة للمستخدم فورًا، قد توجد أجزاء أخرى يمكن تأجيل عرضها إلى وقت لاحق.
يمكن لـ _العروض المؤجلة_ (deferrable views) في Angular، باستخدام صياغة `@defer`، أن تساعدك على تسريع تطبيقك عبر إخبار Angular بالانتظار قبل تنزيل JavaScript الخاص بأجزاء الصفحة التي لا يلزم عرضها على الفور.

ستتعلّم في هذا النشاط كيف تستخدم العروض المؤجلة لتأجيل تحميل جزء من قالب (template) مكوّنك.

<hr>

<docs-workflow>

<docs-step title="أضف كتلة `@defer` إلى جزء من القالب {#add-a-defer-block-to-a-section-of-a-template}">
في ملف `app.ts`، أحِط المكوّن `article-comments` بكتلة `@defer` لتأجيل تحميله.

```angular-html
@defer {
  <article-comments />
}
```

افتراضيًا، تحمّل `@defer` المكوّن `article-comments` عندما يكون المتصفّح خاملًا.

يمكنك أن ترى في وحدة تحكم المطوّر في متصفّحك أن ملف الجزء الكسول (lazy chunk) للمكوّن `article-comments-component` يُحمَّل بشكل منفصل (قد تتغيّر أسماء الملفات المحددة من تشغيل لآخر):

```markdown
Initial chunk files | Names | Raw size
chunk-NNSQHFIE.js | - | 769.00 kB |
main.js | main | 229.25 kB |

Lazy chunk files | Names | Raw size
chunk-T5UYXUSI.js | article-comments-component | 1.84 kB |
```

</docs-step>
</docs-workflow>

عمل رائع! لقد تعلّمت أساسيات العروض المؤجلة.
