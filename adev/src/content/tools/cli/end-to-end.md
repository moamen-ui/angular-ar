# الاختبار من طرف إلى طرف

الاختبار من طرف إلى طرف (End-to-end أو E2E) شكل من أشكال الاختبار يُستخدم للتأكد من أن تطبيقك كله يعمل كما هو متوقع من البداية إلى النهاية، أو _"من طرف إلى طرف"_. ويختلف اختبار E2E عن اختبار الوحدة (unit test) في أنه منفصل تمامًا عن تفاصيل التنفيذ الداخلية لشيفرتك. ويُستخدم عادةً للتحقق من التطبيق بطريقة تحاكي تفاعل المستخدم معه. هذه الصفحة دليل للبدء بالاختبار من طرف إلى طرف في Angular باستخدام Angular CLI.

## إعداد اختبار E2E {#set-up-e2e-testing}

تنزّل Angular CLI وتثبّت كل ما تحتاج إليه لتشغيل اختبارات من طرف إلى طرف لتطبيق Angular الخاص بك.

```shell

ng e2e

```

سيتحقق الأمر `ng e2e` أولًا من وجود الهدف "e2e" في مشروعك. فإذا لم يعثر عليه، ستسألك CLI عن حزمة e2e التي تريد استخدامها وترشدك خلال الإعداد.

```text

Cannot find "e2e" target for the specified project.
You can add a package that implements these capabilities.

For example:
Playwright: ng add playwright-ng-schematics
Cypress: ng add @cypress/schematic
Nightwatch: ng add @nightwatch/schematics
WebdriverIO: ng add @wdio/schematics
Puppeteer: ng add @puppeteer/ng-schematics

Would you like to add a package with "e2e" capabilities now?
❯ No
Playwright
Cypress
Nightwatch
WebdriverIO
Puppeteer

```

إذا لم تجد في القائمة أعلاه مشغّل الاختبارات الذي تريد استخدامه، فيمكنك إضافة حزمة يدويًا باستخدام `ng add`.

## تشغيل اختبارات E2E {#running-e2e-tests}

بعد أن أصبح تطبيقك مهيأً للاختبار من طرف إلى طرف، يمكنك الآن تشغيل الأمر نفسه لتنفيذ اختباراتك.

```shell

ng e2e

```

لاحظ أنه لا يوجد شيء "خاص" في تشغيل اختباراتك باستخدام أي من حزم e2e المدمجة. فالأمر `ng e2e` لا يفعل في الحقيقة سوى تشغيل أداة البناء `e2e` في الخلفية. ويمكنك دائمًا [إنشاء أداة بناء مخصصة خاصة بك](tools/cli/cli-builder#creating-a-builder) باسم `e2e` وتشغيلها باستخدام `ng e2e`.

## مزيد من المعلومات حول أدوات الاختبار من طرف إلى طرف {#more-information-on-end-to-end-testing-tools}

| أداة الاختبار | التفاصيل                                                                                                     |
| :------------ | :----------------------------------------------------------------------------------------------------------- |
| Cypress       | [البدء مع Cypress](https://docs.cypress.io/guides/end-to-end-testing/writing-your-first-end-to-end-test)     |
| Nightwatch    | [البدء مع Nightwatch](https://nightwatchjs.org/guide/writing-tests/introduction.html)                        |
| WebdriverIO   | [البدء مع Webdriver.io](https://webdriver.io/docs/gettingstarted)                                            |
| Playwright    | [البدء مع Playwright](https://playwright.dev/docs/writing-tests)                                             |
| Puppeteer     | [البدء مع Puppeteer](https://pptr.dev)                                                                       |
