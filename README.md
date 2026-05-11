# Maestro Lead Form

Форма для сбора заявок → отправляет данные в WhatsApp.

## Деплой на Vercel (5 минут)

### Способ 1 — через GitHub (рекомендуется)

1. Создай репозиторий на [github.com](https://github.com) (New → назови `maestro-form`)
2. Загрузи все файлы этой папки в репозиторий
3. Зайди на [vercel.com](https://vercel.com) → Add New → Project
4. Выбери репозиторий `maestro-form`
5. Vercel автоматически определит Vite → нажми **Deploy**
6. Готово — получишь ссылку вида `maestro-form.vercel.app`

### Способ 2 — Vercel CLI

```bash
npm install -g vercel
cd maestro-form
npm install
vercel
```

## Локальный запуск

```bash
npm install
npm run dev
```

## Изменить номер WhatsApp

Открой `src/App.jsx`, найди строку:

```js
const PHONE = "972524388967";
```

И замени на нужный номер в формате без `+` и пробелов.
