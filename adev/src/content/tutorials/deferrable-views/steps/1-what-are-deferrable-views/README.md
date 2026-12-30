# ما هي الـ deferrable views؟

قد تحتوي صفحة Angular المعروضة بالكامل على كثير من الـ components والـ directives والـ pipes المختلفة. وبينما ينبغي أن تظهر أجزاء معيّنة من الصفحة للمستخدم فورًا، قد توجد أجزاء أخرى يمكن تأجيل عرضها إلى وقت لاحق.
يمكن للـ _deferrable views_ في Angular، باستخدام صياغة `@defer`، أن تساعدك على تسريع تطبيقك عبر إخبار Angular بالانتظار قبل تنزيل JavaScript الخاص بأجزاء الصفحة التي لا يلزم عرضها على الفور.

ستتعلّم في هذا النشاط كيف تستخدم الـ deferrable views لتأجيل تحميل جزء من الـ template الخاص بالـ component.

<hr>

<docs-workflow>

<docs-step title="أضف كتلة `@defer` إلى جزء من القالب {#add-a-defer-block-to-a-section-of-a-template}">
في ملف `app.ts`، أحِط الـ component `article-comments` بكتلة `@defer` لتأجيل تحميله.

```angular-html
@defer {
  <article-comments />
}
```

افتراضيًا، تحمّل `@defer` الـ component `article-comments` عندما يكون المتصفّح خاملًا.

يمكنك أن ترى في وحدة تحكم (console) المطوّر في متصفّحك أن ملف الـ lazy chunk الخاص بالـ component `article-comments-component` يُحمَّل بشكل منفصل (قد تتغيّر أسماء الملفات المحددة من تشغيل لآخر):

```markdown
Initial chunk files | Names | Raw size
chunk-NNSQHFIE.js | - | 769.00 kB |
main.js | main | 229.25 kB |

Lazy chunk files | Names | Raw size
chunk-T5UYXUSI.js | article-comments-component | 1.84 kB |
```

</docs-step>
</docs-workflow>

عمل رائع! لقد تعلّمت أساسيات الـ deferrable views.
