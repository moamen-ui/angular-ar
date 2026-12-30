# سكربتات الـ service worker المخصصة

مع أن الـ service worker في Angular يوفر إمكانات ممتازة، فقد تحتاج إلى إضافة وظائف مخصصة مثل معالجة الإشعارات الفورية، أو المزامنة في الخلفية، أو غيرها من أحداث (event) الـ service worker. يمكنك إنشاء سكربت service worker مخصص يستورد الـ service worker في Angular ويوسّعه.

## إنشاء service worker مخصص {#creating-a-custom-service-worker}

لإنشاء service worker مخصص يوسّع وظائف Angular:

1. أنشئ ملف service worker مخصصًا (مثلًا `custom-sw.js`) في المجلد `src` لديك:

```js
// Import the Angular service worker
importScripts('./ngsw-worker.js');

(function () {
  'use strict';

  // Add custom notification click handler
  self.addEventListener('notificationclick', (event) => {
    console.log('Custom notification click handler');
    console.log('Notification details:', event.notification);

    // Handle notification click - open URL if provided
    if (clients.openWindow && event.notification.data.url) {
      event.waitUntil(clients.openWindow(event.notification.data.url));
      console.log('Opening URL:', event.notification.data.url);
    }
  });

  // Add custom background sync handler
  self.addEventListener('sync', (event) => {
    console.log('Custom background sync handler');

    if (event.tag === 'background-sync') {
      event.waitUntil(doBackgroundSync());
    }
  });

  function doBackgroundSync() {
    // Implement your background sync logic here
    return fetch('https://example.com/api/sync')
      .then((response) => response.json())
      .then((data) => console.log('Background sync completed:', data))
      .catch((error) => console.error('Background sync failed:', error));
  }
})();
```

2. حدّث ملف `angular.json` لاستخدام الـ service worker المخصص:

```json
{
  "projects": {
    "your-app": {
      "architect": {
        "build": {
          "options": {
            "assets": [
              {
                "glob": "**/*",
                "input": "public"
              },
              "app/src/custom-sw.js"
            ]
          }
        }
      }
    }
  }
}
```

3. اضبط تسجيل الـ service worker ليستخدم السكربت المخصص لديك:

```ts
import {ApplicationConfig, isDevMode} from '@angular/core';
import {provideServiceWorker} from '@angular/service-worker';

export const appConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker('custom-sw.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};
```

### أفضل الممارسات للـ service workers المخصصة {#best-practices-for-custom-service-workers}

عند توسيع الـ service worker في Angular:

- **استورد دائمًا الـ service worker في Angular أولًا** باستخدام `importScripts('./ngsw-worker.js')` لتضمن حصولك على كل وظائف الـ caching والتحديث
- **غلّف شيفرتك المخصصة داخل IIFE** (تعبير دالة يُستدعى فورًا، Immediately Invoked Function Expression) لتجنب تلويث النطاق العام
- **استخدم `event.waitUntil()`** مع العمليات غير المتزامنة (asynchronous) لضمان اكتمالها قبل إنهاء الـ service worker
- **اختبر اختبارًا شاملًا** في بيئتي التطوير والإنتاج كلتيهما
- **عالج الأخطاء بأسلوب سليم** حتى لا تعطّل شيفرتك المخصصة وظائف الـ service worker في Angular

### حالات الاستخدام الشائعة {#common-use-cases}

يشيع استخدام الـ service workers المخصصة في:

- **الإشعارات الفورية**: معالجة رسائل push الواردة وعرض الإشعارات
- **المزامنة في الخلفية**: مزامنة البيانات عند استعادة الاتصال بالشبكة
- **التنقل المخصص**: معالجة حالات الـ routing الخاصة أو صفحات العمل دون اتصال
