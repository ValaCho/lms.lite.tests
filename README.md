# lms.lite.tests

E2E-автотести для навчальної платформи Dojo LMS Lite. Написані на [Playwright](https://playwright.dev/) і TypeScript з Page Object та компонентами.

## Швидкий старт

Потрібні Node.js 22+ і запущений застосунок [dojo.lms.lite](https://github.com/qa-senpai/dojo.lms.lite) з демо-даними (`npm run db:seed`).

```bash
npm install
npx playwright install chromium
cp .env.example .env
npm test
```

Перед запуском заповніть `.env`:

| Змінна | Значення |
|---|---|
| `BASEURL` | адреса застосунку, наприклад `http://localhost:3000` |
| `ADMIN_PASSWORD` | пароль користувача `admin@dojo.test` |
| `STUDENT_PASSWORD` | пароль користувача `student@dojo.test` |

`BASEURL` має збігатися з `APP_URL` застосунку. Інакше він відхилить вхід через API.

## Команди

| Команда | Що робить |
|---|---|
| `npm test` | усі тести в Chromium |
| `npm run test:headed` | те саме з видимим браузером |
| `npm run test:ui` | інтерактивний режим Playwright |
| `npm run report` | HTML-звіт останнього запуску |
| `npm run typecheck` | перевірка типів |
| `npm run lint` | перевірка ESLint |

Запустити лише частину тестів:

```bash
npx playwright test tests/e2e/auth --project=chromium    # одна папка
npx playwright test -g "E2E-0019" --project=chromium     # один тест за ID
npx playwright test -g "@catalog" --project=chromium     # за тегом
```

## Структура

```text
app/
  api/             вхід через API, сесії користувачів, перехоплення відповідей
  config/          змінні оточення
  ui/components/   блоки, що повторюються: шапка, форми, картки
  ui/pages/        сторінки
  utils/           унікальні імена, діалоги, перевірка полів
tests/
  setup/           вхід через API один раз за прогін
  data/            тестові дані (@data)
  fixtures/        фікстури Playwright (@fixtures)
  e2e/             тести за розділами: auth, catalog, admin, learning
```

## Як влаштовані тести

- **Локатори** лежать у класах `<Name>Locators`, перевірки в методах `expect…` сторінок і компонентів.
- **`test` і `expect`** імпортуються з `@fixtures`, тестові дані з `@data`, код із папки `app/` через `@app/...`.
- **ESLint** забороняє в тестах `page`, `locator`, `new`, `for`, `if` і `console.log`.
- **Адреси:** `open()` мають лише сторінки зі сталою адресою (`StaticPage`), решта успадковує `BasePage` і відкривається через `openBySlug()` або з іншої сторінки.
- **Кожен тест** має унікальний ID і теги: `[E2E-0001] назва`, `@e2e` та тег розділу.
- **Вхід:** типово тест працює як студент. Іншого користувача задає `test.use({ userToLogin: adminUser })`, гостя `test.use({ userToLogin: null })`.
- **Помилки в консолі браузера** валять тест. Очікувані дозволяє `test.use({ allowedConsoleErrors: /status of 401/ })` у `describe` з негативними сценаріями. Фікстура, що відкриває власний контекст, має викликати `collectConsoleErrors`.
- **Дані:** курси, створені тестами, видаляються автоматично. Зареєстровані тестами студенти лишаються в базі.

## Якщо тести входу падають з 429

Застосунок дозволяє 20 входів на один email за 15 хвилин і рахує також успішні. Повний прогін входить як студент 3 рази, тому після шести прогонів поспіль тести входу впадуть з помилкою «Забагато спроб». Зачекайте 15 хвилин і запустіть знову.

## CI

Workflow [Automation e2e tests](.github/workflows/playwright.yml) запускається лише вручну: Actions → Automation e2e tests → Run workflow. У полі `Which tests to run` можна вибрати тег: `@e2e` (усі тести, типово), `@auth`, `@catalog`, `@admin` або `@learning`. Workflow збирає застосунок у папці `lms-app`, запускає його з демо-даними й проганяє тести. Звіт зберігається в артефакті `playwright-report`.

Потрібні секрети репозиторію `ADMIN_PASSWORD` і `STUDENT_PASSWORD`. Застосунок створює користувачів із цими паролями. Кожен має містити щонайменше 8 символів.
