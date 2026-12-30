# استخدام Tailwind CSS مع Angular

[Tailwind CSS](https://tailwindcss.com/) إطار عمل (framework) لـ CSS يقوم على الأصناف المساعِدة (utility-first)، ويمكن استخدامه لبناء مواقع حديثة من دون مغادرة HTML. سيرشدك هذا الدليل خلال إعداد Tailwind CSS في مشروع Angular.

## الإعداد الآلي باستخدام `ng add` {#automated-setup-with-ng-add}

يوفر Angular CLI طريقة مبسّطة لدمج Tailwind CSS في مشروعك باستخدام الأمر `ng add`. يثبّت هذا الأمر الـ packages اللازمة تلقائيًا، ويضبط Tailwind CSS، ويحدّث إعدادات البناء (build) في مشروعك.

أولًا، انتقل في الطرفية إلى المجلد الجذر لمشروع Angular ونفّذ الأمر التالي:

```shell
ng add tailwindcss
```

ينفّذ هذا الأمر الإجراءات التالية:

- يثبّت `tailwindcss` والـ peer dependencies له.
- يضبط المشروع لاستخدام Tailwind CSS.
- يضيف عبارة `@import` الخاصة بـ Tailwind CSS إلى ملفات الأنماط لديك.

بعد تنفيذ `ng add tailwindcss`، يمكنك البدء فورًا باستخدام أصناف Tailwind المساعِدة (utility class) في الـ templates الخاصة بالـ components.

## الإعداد اليدوي (طريقة بديلة) {#manual-setup-alternative-method}

إذا كنت تفضل إعداد Tailwind CSS يدويًا، فاتبع الخطوات التالية:

### 1. أنشئ مشروع Angular {#1-create-an-angular-project}

أولًا، أنشئ مشروع Angular جديدًا إن لم يكن لديك مشروع مُعدّ بالفعل.

```shell
ng new my-project
cd my-project
```

### 2. ثبّت Tailwind CSS {#2-install-tailwind-css}

بعد ذلك، افتح طرفية في المجلد الجذر لمشروع Angular ونفّذ الأمر التالي لتثبيت Tailwind CSS والـ peer dependencies له:

<docs-code-multifile>
  <docs-code header="npm" language="shell">
    npm install tailwindcss @tailwindcss/postcss postcss
  </docs-code>
  <docs-code header="yarn" language="shell">
    yarn add tailwindcss @tailwindcss/postcss postcss
  </docs-code>
  <docs-code header="pnpm" language="shell">
    pnpm add tailwindcss @tailwindcss/postcss postcss
  </docs-code>
  <docs-code header="bun" language="shell">
    bun add tailwindcss @tailwindcss/postcss postcss
  </docs-code>
</docs-code-multifile>

### 3. اضبط الـ plugins الخاصة بـ PostCSS {#3-configure-postcss-plugins}

بعد ذلك، أضف ملف `.postcssrc.json` في المجلد الجذر للمشروع.
وأضف الـ plugin `@tailwindcss/postcss` إلى إعدادات PostCSS لديك.

```json {header: '.postcssrc.json'}
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

### 4. استورد Tailwind CSS {#4-import-tailwind-css}

أضف `@import` إلى `./src/styles.css` لاستيراد Tailwind CSS.

```css {header: "src/styles.css"}
@import 'tailwindcss';
```

إذا كنت تستخدم SCSS، فأضف `@use` إلى `./src/styles.scss`.

```scss {header: "src/styles.scss"}
@use 'tailwindcss';
```

### 5. ابدأ باستخدام Tailwind في مشروعك {#5-start-using-tailwind-in-your-project}

يمكنك الآن البدء باستخدام أصناف Tailwind المساعِدة (utility class) في الـ templates الخاصة بالـ components لتنسيق تطبيقك. شغّل عملية البناء باستخدام `ng serve`، ومن المفترض أن ترى العنوان منسقًا.

على سبيل المثال، يمكنك إضافة ما يلي إلى ملف `app.html` لديك:

```html
<h1 class="text-3xl font-bold underline">Hello world!</h1>
```

## موارد إضافية {#additional-resources}

- [توثيق Tailwind CSS](https://tailwindcss.com/docs)
