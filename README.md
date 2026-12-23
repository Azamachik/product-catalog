# Каталог товаров

[![CI](https://github.com/Azamachik/product-catalog/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Azamachik/product-catalog/actions/workflows/ci.yml)

Тестовое задание: адаптивный SPA-каталог с поиском и просмотром товара.

[Открыть демо на Vercel](https://product-catalog-navy-nu.vercel.app/)

[Проверить ошибку загрузки](https://product-catalog-navy-nu.vercel.app/?demo=error) — имитация первого сбоя, «Повторить» загружает реальные данные.

[Макеты Figma](https://www.figma.com/design/T9u2Ggx16q0KPZ9V9jKZSf/)

![Интерфейс каталога товаров](docs/catalog-preview.jpg)

## Запуск

Node.js 24, pnpm 10.34.5.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Открыть http://localhost:5173.

## Стек

React, TypeScript, Vite, Tailwind CSS, shadcn/ui (Base UI), Lucide, Inter. Vitest, Playwright, ESLint, Prettier, Husky, lint-staged и GitHub Actions для проверок.

## Решения

- SPA без бэкенда: один fetch из products.json, поиск по названию и отображение порциями по 8 товаров на клиенте.
- Dialog на десктопе, Drawer на тач-устройствах и узких экранах; клавиатурное управление и возврат фокуса.
- Локальные WebP: первый товар загружается приоритетно, остальные лениво; скелетоны и заглушка при ошибке.

## Документация

- [Требования](docs/requirements.md)
- [Архитектура и решения](docs/architecture.md)
- [Тестирование](docs/testing.md)

## Демо-покупка

Кнопка «Купить» увеличивает локальный счётчик, закрывает окно товара и показывает подтверждение. Реального заказа, оплаты и сохранения покупок после перезагрузки нет.

## Использование ИИ

ChatGPT/Codex: анализ задания, макеты Figma, генерация иллюстраций, реализация и рефакторинг кода, тестирование и документация. Astra 6.2: независимый анализ требований.

Для 18 исходных товаров подготовлены локальные AI-иллюстрации (не фотографии реальных моделей). В products.json заменены только ссылки на изображения.
