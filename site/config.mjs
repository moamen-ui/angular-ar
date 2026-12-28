import fs from 'node:fs';
import {defineConfig} from 'vitepress';
const d = JSON.parse(fs.readFileSync(new URL('./data.json', import.meta.url), 'utf8'));
const sidebar = Object.fromEntries(Object.entries(d.sidebar).map(([k, v]) => [k, d[v]]));

export default defineConfig({
  lang: 'ar', dir: 'rtl', base: d.base, outDir: '../dist', cacheDir: '../.vitepress/cache', cleanUrls: true,
  title: 'توثيق Angular بالعربية (غير رسمي)',
  description: 'ترجمة عربية مجتمعية غير رسمية لتوثيق Angular',
  markdown: {
    theme: {light: 'github-light', dark: 'github-dark'},
    container: {tipLabel: 'نصيحة', warningLabel: 'مهم', dangerLabel: 'تحذير', infoLabel: 'ملاحظة', detailsLabel: 'تفاصيل'},
    codeCopyButtonTitle: 'انسخ الشيفرة',
    config(md) {
      md.disable('code'); // Angular pages indent text inside components; it is never code
      const text = md.renderer.rules.text;
      md.renderer.rules.text = (...a) => text(...a).replace(/\{\{/g, '&#123;&#123;');
    },
  },
  themeConfig: {
    nav: d.nav, sidebar,
    outline: {level: [2, 3], label: 'في هذه الصفحة'},
    docFooter: {prev: 'الصفحة السابقة', next: 'الصفحة التالية'},
    darkModeSwitchLabel: 'المظهر', lightModeSwitchTitle: 'المظهر الفاتح', darkModeSwitchTitle: 'المظهر الداكن',
    sidebarMenuLabel: 'القائمة', returnToTopLabel: 'العودة إلى الأعلى', skipToContentLabel: 'انتقل إلى المحتوى', externalLinkIcon: true,
    notFound: {title: 'الصفحة غير موجودة', quote: 'لم نعثر على هذه الصفحة في الترجمة العربية.', linkLabel: 'الصفحة الرئيسية', linkText: 'العودة إلى الصفحة الرئيسية'},
    commit: d.commit,
    search: {provider: 'local', options: {
      translations: {
        button: {buttonText: 'بحث', buttonAriaLabel: 'بحث'},
        modal: {displayDetails: 'عرض التفاصيل', resetButtonTitle: 'مسح البحث', backButtonTitle: 'إغلاق البحث', noResultsText: 'لا نتائج عن',
          footer: {selectText: 'للاختيار', selectKeyAriaLabel: 'Enter', navigateText: 'للتنقل', navigateUpKeyAriaLabel: 'سهم لأعلى', navigateDownKeyAriaLabel: 'سهم لأسفل', closeText: 'للإغلاق', closeKeyAriaLabel: 'Esc'}},
      },
      miniSearch: {options: {processTerm: (t) => t.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')}},
    }},
  },
});
