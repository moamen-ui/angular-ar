# خادم MCP لـ Angular CLI

يتضمن Angular CLI خادم (server) Model Context Protocol (MCP) يمكّن مساعِدي الذكاء الاصطناعي (مثل Cursor و Antigravity و JetBrains AI وغيرها) من التفاعل مباشرة مع Angular CLI. وهو يوفر أدوات لتوليد الشيفرة، وتحليل الـ workspace، وتشغيل عمليات البناء والاختبارات.

<docs-callout title="التكامل مع مهارات وكلاء الذكاء الاصطناعي لـ Angular">
  إذا كانت بيئتك المضيفة تدعم مهارات الوكلاء (Agent Skills) المخصصة (مثل Antigravity)، فيمكنك الجمع بين خادم MCP لـ Angular CLI و[مهارات Angular للذكاء الاصطناعي](https://angular.dev/ai/agent-skills) الرسمية. فبينما تزوّد المهارات الوكيل بإرشادات معمّقة على مستوى التعليمات ومعايير لكتابة الشيفرة، يوفر خادم MCP أدوات التنفيذ (مثل التصريف وتشغيل الاختبارات وتحليل الـ workspaces) لتطبيق تلك الإرشادات، مما ينتج وكيل تطوير متكاملًا وقويًا.
</docs-callout>

## ابدأ {#get-started}

لاستخدام خادم (server) MCP، اضبط بيئتك المضيفة (بيئة التطوير المتكاملة IDE أو CLI) لتشغيل `npx @angular/cli mcp`.

<docs-tab-group>
  <docs-tab label="Antigravity IDE">
    أنشئ ملفًا باسم `.antigravity/mcp.json` في جذر مشروعك:

    ```json
    {
      "mcpServers": {
        "angular-cli": {
          "command": "npx",
          "args": ["-y", "@angular/cli", "mcp"]
        }
      }
    }
    ```

  </docs-tab>

  <docs-tab label="Cursor">
    أنشئ `.cursor/mcp.json` في جذر المشروع (أو على المستوى العام في `~/.cursor/mcp.json`):

    ```json
    {
      "mcpServers": {
        "angular-cli": {
          "command": "npx",
          "args": ["-y", "@angular/cli", "mcp"]
        }
      }
    }
    ```

  </docs-tab>

  <docs-tab label="VS Code">
    أنشئ `.vscode/mcp.json`:

    ```json
    {
      "servers": {
        "angular-cli": {
          "command": "npx",
          "args": ["-y", "@angular/cli", "mcp"]
        }
      }
    }
    ```

  </docs-tab>
</docs-tab-group>

## الأدوات المتاحة (الافتراضية) {#available-tools-default}

عند تفعيل خادم (server) MCP، يتاح لوكلاء الذكاء الاصطناعي استخدام الأدوات التالية:

| الاسم                       | الوصف                                                                                                     |
| :-------------------------- | :-------------------------------------------------------------------------------------------------------- |
| `ai_tutor`                  | تشغّل معلّم Angular تفاعليًا مدعومًا بالذكاء الاصطناعي.                                                         |
| `devserver_start`           | تشغّل خادم تطوير (`ng serve`) بشكل غير متزامن (asynchronous). وتعود فورًا.                                     |
| `devserver_stop`            | توقف خادم التطوير.                                                                                     |
| `devserver_wait_for_build`  | تُرجع سجلات أحدث عملية بناء في خادم تطوير قيد التشغيل.                                        |
| `get_best_practices`        | تسترجع دليل أفضل ممارسات Angular (وهو ضروري للـ standalone components والـ typed forms وغيرها).        |
| `list_projects`             | تسرد جميع التطبيقات والمكتبات في الـ workspace بقراءة `angular.json`.                          |
| `onpush_zoneless_migration` | تحلّل الشيفرة وتقدّم خطة لنقلها إلى الـ change detection من نوع `OnPush` (وهو شرط مسبق للـ zoneless). |
| `run_target`                | تنفّذ هدفًا مُهيّأً (مثل البناء أو الاختبار أو الفحص أو e2e أو النشر).                                      |
| `search_documentation`      | تبحث في التوثيق الرسمي على `https://angular.dev`.                                             |

## مسارات العمل الشائعة {#common-workflows}

توضّح مسارات العمل هذه كيف ينسّق مساعدو الذكاء الاصطناعي بين أدوات MCP المختلفة لإنجاز مهام التطوير المعقدة تلقائيًا.

### 1. ضبط الأداء: الـ migration إلى zoneless و OnPush {#1-performance-tuning-zoneless--onpush-migration}

يحسّن وكيل الذكاء الاصطناعي أداء الـ change detection وينقل الـ components إلى حالة (state) جاهزة لـ zoneless.

1. **استكشاف الـ workspace**: يستدعي الوكيل `list_projects` لتحديد موقع الـ components والمشاريع وإعدادات الأنماط والاختبارات في الـ workspace.
2. **تحديث الـ schematics (شرط مسبق)**: يشغّل الوكيل أي migrations مسبقة للـ signals باستخدام أوامر `ng generate` القياسية (مثل الـ signal inputs والـ signal queries).
3. **تخطيط الـ migration**: يستدعي الوكيل `onpush_zoneless_migration` بالمسار المطلق للمجلد أو ملف الـ component.
4. **تطبيق التغييرات**: يطبّق الوكيل تلقائيًا على قاعدة الشيفرة التغيير الوحيد القابل للتنفيذ الذي تُرجعه الأداة.
5. **التحقق من التغييرات**: يشغّل الوكيل اختبارات الوحدة (unit test) باستدعاء `run_target` مع ضبط معامل (parameter) الهدف على `"test"`.
6. **التكرار**: يستدعي الوكيل `onpush_zoneless_migration` مجددًا للحصول على الخطوة التالية، ويكرر ذلك حتى تشير الأداة إلى اكتمال الـ migration.

### 2. تطوير الميزات وحلقة TDD {#2-feature-development--tdd-loop}

يؤتمت وكيل الذكاء الاصطناعي البحث والتنفيذ والتحقق عند تطوير ميزات جديدة.

1. **البحث في الـ APIs والصياغة**: يستخدم الوكيل `search_documentation` للبحث عن الـ APIs في Angular أو قواعد الصياغة (syntax)، مثل خيارات كتلة `@defer`.
2. **تحميل معايير كتابة الشيفرة**: يستدعي الوكيل `get_best_practices` بمسار الـ workspace لتحميل قواعد كتابة الشيفرة المتوافقة مع إصدار Angular.
3. **تشغيل خادم التطوير (development server) المحلي**: يشغّل الوكيل خادمًا في الخلفية باستدعاء `devserver_start`.
4. **مراقبة البناء**: يستخدم الوكيل `devserver_wait_for_build` لمتابعة سجلات البناء والتأكد من نجاح التصريف أثناء تعديله الشيفرة.
5. **كتابة الاختبارات وتنفيذها**: يحدد الوكيل إطار الاختبار في المشروع (مثل Jasmine أو Jest أو Vitest) عبر `list_projects`، ثم يكتب ملف الاختبار المقابل، ويشغّل الاختبارات باستخدام `run_target` مع `"test"`.
6. **إيقاف خادم التطوير**: عند الانتهاء، يوقف الوكيل خادم التطوير النشط باستدعاء `devserver_stop`.

### 3. تهيئة المطورين الجدد وتعلّمهم {#3-developer-onboarding-and-learning}

يرشد وكيل الذكاء الاصطناعي المطوّر خلال مفاهيم Angular في بيئة تجريبية تفاعلية.

1. **استكشاف المشاريع**: يستدعي الوكيل `list_projects` لفحص الـ workspace وتحديد بنية قاعدة الشيفرة.
2. **تشغيل المعلّم**: يشغّل الوكيل `ai_tutor` لتحميل تعليمات المنهج والشخصية وإرشادات التعليم.
3. **اتباع المنهج**: يرشد الوكيل المستخدم خلال المنهج، شارحًا المفاهيم ومبيّنًا له الـ components التي عليه بناؤها أو تعديلها.
4. **التنفيذ والتحقق**: يساعد الوكيل في كتابة شيفرة البيئة التجريبية ويتحقق من التغييرات باستخدام `run_target` مع `"test"` أو `"build"`.

## خيارات الأمر {#command-options}

يمكنك تمرير وسائط (argument) إلى خادم (server) MCP في مصفوفة `args` ضمن إعداداتك:

- `--read-only`: لا يسجّل إلا الأدوات التي لا تعدّل المشروع.
- `--local-only`: لا يسجّل إلا الأدوات التي لا تتطلب اتصالًا بالإنترنت.

مثال على وضع القراءة فقط:

```json
"args": ["-y", "@angular/cli", "mcp", "--read-only"]
```
