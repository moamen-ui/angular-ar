import {h} from 'vue';
import {useData} from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import './style.css';

const Footer = () => {
  const {commit} = useData().theme.value;
  const a = (href, text) => h('a', {href, target: '_blank', rel: 'noreferrer'}, text);
  return h('footer', {class: 'd-footer'}, [
    'ترجمة مجتمعية غير رسمية أُنجزت بأدوات الذكاء الاصطناعي وتحتاج إلى مراجعة بشرية · الأصل: ', a('https://angular.dev', 'angular.dev'),
    ' © Google LLC، ', a('https://github.com/angular/angular/blob/main/LICENSE', 'رخصة MIT'),
    ' · نسخة الأصل: ', a(`https://github.com/angular/angular/tree/${commit}`, h('bdi', commit.slice(0, 10))),
    ' · ', a('https://github.com/moamen-ui/taareeb', 'مشروع تعريب'),
  ]);
};
export default {extends: DefaultTheme, Layout: () => h(DefaultTheme.Layout, null, {'layout-bottom': () => h(Footer)})};
