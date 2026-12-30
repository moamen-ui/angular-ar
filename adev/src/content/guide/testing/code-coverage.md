# تغطية الشيفرة

تُظهر لك تقارير تغطية الشيفرة (code coverage) أي أجزاء من قاعدة الشيفرة قد لا تكون مختبرة على الوجه الصحيح باختبارات الوحدة (unit test).

## المتطلبات الأساسية {#prerequisites}

لتوليد تقارير تغطية الشيفرة باستخدام Vitest، يجب أن تثبّت الـ package `@vitest/coverage-v8`:

<docs-code-multifile>
  <docs-code header="npm" language="shell">
    npm install --save-dev @vitest/coverage-v8
  </docs-code>
  <docs-code header="yarn" language="shell">
    yarn add --dev @vitest/coverage-v8
  </docs-code>
  <docs-code header="pnpm" language="shell">
    pnpm add -D @vitest/coverage-v8
  </docs-code>
  <docs-code header="bun" language="shell">
    bun add --dev @vitest/coverage-v8
  </docs-code>
</docs-code-multifile>

## توليد تقرير {#generating-a-report}

لتوليد تقرير التغطية، أضف خيار سطر الأوامر `--coverage` إلى الأمر `ng test`:

```shell
ng test --coverage
```

بعد تشغيل الاختبارات، ينشئ الأمر مجلدًا جديدًا باسم `coverage/` في المشروع. افتح الملف `index.html` لترى تقريرًا يعرض شيفرتك المصدرية وقيم تغطيتها.

إذا أردت إنشاء تقارير تغطية الشيفرة في كل مرة تجري فيها الاختبارات، يمكنك ضبط الخيار `coverage` على `true` في ملف `angular.json`:

```json
{
  "projects": {
    "your-project-name": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {
            "coverage": true
          }
        }
      }
    }
  }
}
```

## فرض حدود دنيا لتغطية الشيفرة {#enforcing-code-coverage-thresholds}

تتيح لك نسب تغطية الشيفرة تقدير مقدار ما يُختبر من شيفرتك. فإذا قرر فريقك حدًّا أدنى لما يجب اختباره باختبارات الوحدة (unit test)، يمكنك فرض هذا الحد الأدنى في إعداداتك.

على سبيل المثال، لنفترض أنك تريد ألا تقل تغطية قاعدة الشيفرة عن 80%. لتفعيل ذلك، أضف الخيار `coverageThresholds` إلى ملف `angular.json`:

```json
{
  "projects": {
    "your-project-name": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {
            "coverage": true,
            "coverageThresholds": {
              "statements": 80,
              "branches": 80,
              "functions": 80,
              "lines": 80
            }
          }
        }
      }
    }
  }
}
```

والآن، إذا انخفضت التغطية عن 80% عند تشغيل اختباراتك، فسيفشل الأمر.

## إعدادات متقدمة {#advanced-configuration}

يمكنك ضبط عدة خيارات أخرى للتغطية في ملف `angular.json`:

- `coverageInclude`: أنماط glob للملفات التي تُضمَّن في تقرير التغطية.
- `coverageExclude`: أنماط glob للملفات التي تُستثنى من تقرير التغطية.
- `coverageReporters`: مصفوفة (array) بمولّدات التقارير المراد استخدامها (مثل `html` و`lcov` و`json`).
- `coverageWatermarks`: كائن (object) يحدد العلامتين `[low, high]` لمولّد تقارير HTML، وقد يؤثر ذلك في الترميز اللوني للتقرير.

```json
{
  "projects": {
    "your-project-name": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {
            "coverage": true,
            "coverageReporters": ["html", "lcov"],
            "coverageWatermarks": {
              "statements": [50, 80],
              "branches": [50, 80],
              "functions": [50, 80],
              "lines": [50, 80]
            }
          }
        }
      }
    }
  }
}
```
