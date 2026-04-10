# 🐕 Выбери своего щенка

Современный лендинг для подбора породы собаки на основе характеристик.

**Стек:** React 19, Next.js 15 (App Router), Tailwind CSS, Framer Motion, Lucide React

---

## 📖 Документация

- **[QUICK_START.md](./QUICK_START.md)** — инициализация за 5 минут (начните отсюда!)
- **[SETUP.md](./SETUP.md)** — подробные шаги инициализации
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — структура компонентов и архитектура

---

## 🚀 Быстрый старт

```bash
# 1. Инициализация Next.js
npx create-next-app@latest . --typescript --tailwind --eslint

# 2. Установка зависимостей
npm install framer-motion lucide-react

# 3. Создание папок
mkdir -p app/components app/data app/types public/dogs

# 4. Запуск dev-сервера
npm run dev

# Откройте http://localhost:3000
```

**Подробные инструкции см. в [QUICK_START.md](./QUICK_START.md)**

---

## 📂 Структура проекта

```
app/
├── components/       # React компоненты
├── data/            # Mock-данные
├── types/           # TypeScript типы
└── lib/             # Утилиты

public/dogs/         # Изображения щенков
```

Полное описание см. в [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## 🎯 Функционал

- ✅ Динамическая фильтрация по параметрам
- ✅ Интерактивные карточки с эффектом hover
- ✅ Модальное окно для сравнения двух пород
- ✅ Адаптивный дизайн (мобильный-планшет-ПК)
- ✅ Оптимизированные изображения (next/image)
- ✅ Плавные анимации (Framer Motion)

---

## 🛠️ Команды разработки

```bash
npm run dev      # Запуск dev-сервера
npm run build    # Сборка для production
npm start        # Запуск production версии
npm run lint     # Проверка кода ESLint
```

---

## 📱 Поддерживаемые устройства

- ✅ Мобильные (320px+)
- ✅ Планшеты (768px+)
- ✅ Десктопы (1024px+)

---

## 🐕 Что дальше?

1. Инициализируйте проект (см. [QUICK_START.md](./QUICK_START.md))
2. Изучите архитектуру в [ARCHITECTURE.md](./ARCHITECTURE.md)
3. Разработайте компоненты в порядке:
   - `types/dog.ts` — типы
   - `data/dogs.ts` — данные
   - `components/Hero.tsx` — заголовок
   - `components/Filters.tsx` — фильтры
   - `components/DogCard.tsx` — карточка
   - `components/DogCatalog.tsx` — каталог с логикой
   - `components/ComparisonModal.tsx` — сравнение
   - `components/FAQ.tsx` — FAQ
   - `app/page.tsx` — главная страница

---

**Вопросы?** Проверьте документацию или смотрите комментарии в коде.

Happy coding! 🚀
