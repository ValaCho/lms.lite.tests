# lms.lite.tests

E2E-автотести для навчальної платформи Dojo LMS Lite. Написані на [Playwright](https://playwright.dev/) і TypeScript з Page Object та компонентами.

## Швидкий старт

Потрібні Node.js 22+ і запущений застосунок [dojo.lms.lite](https://github.com/qa-senpai/dojo.lms.lite) з демо-даними (`npm run db:seed`).

```bash
npm install
npx playwright install chromium
cp .env.example .env
npx playwright test --project=chromium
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
| `npm test` | усі тести в обох проєктах, `chromium` і `search` |
| `npm run test:headed` | те саме з видимим браузером |
| `npm run test:ui` | інтерактивний режим Playwright |
| `npm run report` | HTML-звіт останнього запуску |
| `npm run typecheck` | перевірка типів |
| `npm run lint` | перевірка ESLint |

Проєкти `chromium` і `search` зараз мають однакові налаштування, тому `npm test` запускає кожен тест двічі. Для одного прогону додайте `--project=chromium`:

```bash
npx playwright test tests/e2e/auth --project=chromium    # одна папка
npx playwright test -g "E2E-0019" --project=chromium     # один тест за ID
npx playwright test --grep @catalog --project=chromium   # за тегом
```

## Структура

```text
app/
  api/             запити до API (вхід)
  config/          змінні оточення
  ui/components/   блоки, що повторюються: шапка, форми, картки
  ui/pages/        сторінки
  utils/           сесії, унікальні імена, діалоги, перевірка полів
tests/
  auth.setup.ts    вхід через API один раз за прогін
  data/            тестові дані (@data)
  fixtures/        фікстури Playwright (@fixtures)
  e2e/             тести за розділами: auth, catalog, admin, learning
specs/             тест-плани
```

## Як влаштовані тести

- **Локатори** лежать у класах `<Name>Locators`, перевірки в методах `expect…` сторінок і компонентів.
- **`test` і `expect`** імпортуються з `@fixtures`.
- **Кожен тест** має унікальний ID і теги: `[E2E-0001] назва`, `@e2e` та тег розділу.
- **Вхід:** типово тест працює як студент. Іншого користувача задає `test.use({ userToLogin: adminUser })`, гостя `test.use({ userToLogin: null })`.
- **Помилки в консолі браузера** валять тест. Очікувані дозволяє `test.use({ allowedConsoleErrors: /status of 401/ })`.
- **Дані:** курси, створені тестами, видаляються автоматично. Зареєстровані тестами студенти лишаються в базі.

## Відомі баги застосунку

`E2E-0017` пропускається: після «Скинути» в каталозі список категорій зберігає старе значення.

## CI

Workflow [Playwright Tests](.github/workflows/playwright.yml) запускається вручну: Actions → Playwright Tests → Run workflow. Він збирає застосунок у папці `lms-app`, запускає його з демо-даними й проганяє тести. Звіт зберігається в артефакті `playwright-report`.

Потрібні секрети репозиторію `ADMIN_PASSWORD` і `STUDENT_PASSWORD`. Застосунок створює користувачів із цими паролями. Кожен має містити щонайменше 8 символів.
