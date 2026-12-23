# Каталог товаров

Тестовое задание: адаптивный SPA-каталог с поиском и просмотром товара.

[Макет Figma: Nothing × Teenage Engineering](https://www.figma.com/design/T9u2Ggx16q0KPZ9V9jKZSf/%D0%9A%D0%B0%D1%82%D0%B0%D0%BB%D0%BE%D0%B3-%D1%82%D0%BE%D0%B2%D0%B0%D1%80%D0%BE%D0%B2-%E2%80%94-%D1%82%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-%D0%B7%D0%B0%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5?node-id=7-3)

## Запуск

Node.js 24, pnpm 10.34.5.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Открыть http://localhost:5173.

## Стек

React, TypeScript, Vite, Tailwind CSS, shadcn/ui (Base UI), Lucide, Inter. Vitest, Playwright, ESLint, Prettier, Husky, lint-staged и GitHub Actions для проверок.

## Документация

- [Требования](docs/requirements.md)
- [Архитектура и решения](docs/architecture.md)
- [Тестирование](docs/testing.md)

## Демо-покупка

Кнопка «Купить» увеличивает локальный счётчик, закрывает окно товара и показывает подтверждение. Реального заказа, оплаты и сохранения покупок после перезагрузки нет.

## Использование ИИ

ChatGPT: анализ задания, макеты Figma, иллюстрации товаров, настройка проекта и документация. Astra 6.2: независимый анализ требований.

Для 18 исходных товаров подготовлены локальные AI-иллюстрации (не фотографии реальных моделей). В products.json заменены только ссылки на изображения.
