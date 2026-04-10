# 🚀 Быстрый старт (5 минут)

Следуйте этому чек-листу для быстрой инициализации.

## ✅ Чек-лист инициализации

### 1️⃣ Инициализация Next.js (2-3 минуты)

```bash
# Убедитесь, что находитесь в директории /home/wsl-user/peshka
cd /home/wsl-user/peshka

# Инициализируйте Next.js
npx create-next-app@latest . --typescript --tailwind --eslint
```

**Ответьте на вопросы:**
- TypeScript? → `Yes`
- ESLint? → `Yes`
- Tailwind? → `Yes`
- src/? → `No`
- App Router? → `Yes`
- Import alias? → `No`
- Turbopack? → `Yes` (опционально)

---

### 2️⃣ Установка зависимостей (1 минута)

```bash
npm install framer-motion lucide-react
```

---

### 3️⃣ Создание папок (30 секунд)

```bash
mkdir -p app/components app/data app/types app/lib
mkdir -p public/dogs
```

---

### 4️⃣ Создание файлов типов (1 минута)

Создайте файл `app/types/dog.ts`:

```typescript
export type DogSize = 'Small' | 'Medium' | 'Large';

export interface Dog {
  id: string;
  name: string;
  size: DogSize;
  energy: number;           // 1-5
  trainability: number;     // 1-5
  childFriendly: boolean;
  image: string;
  description?: string;
}
```

---

### 5️⃣ Добавление данных

Создайте файл `app/data/dogs.ts`:

```typescript
import { Dog } from '@/app/types/dog';

export const dogsData: Dog[] = [
  {
    id: '1',
    name: 'Корги',
    size: 'Small',
    energy: 4,
    trainability: 4,
    childFriendly: true,
    image: '/dogs/corgi.jpg',
    description: 'Веселая и активная собака',
  },
  {
    id: '2',
    name: 'Лабрадор',
    size: 'Large',
    energy: 5,
    trainability: 5,
    childFriendly: true,
    image: '/dogs/labrador.jpg',
    description: 'Идеальная семейная собака',
  },
  {
    id: '3',
    name: 'Бигль',
    size: 'Small',
    energy: 4,
    trainability: 3,
    childFriendly: true,
    image: '/dogs/beagle.jpg',
    description: 'Активная и любопытная',
  },
  {
    id: '4',
    name: 'Хаски',
    size: 'Large',
    energy: 5,
    trainability: 3,
    childFriendly: true,
    image: '/dogs/husky.jpg',
    description: 'Энергичная и красивая',
  },
  {
    id: '5',
    name: 'Мопс',
    size: 'Small',
    energy: 2,
    trainability: 2,
    childFriendly: true,
    image: '/dogs/pug.jpg',
    description: 'Спокойная и ленивая',
  },
];
```

---

### 6️⃣ Проверка

```bash
# Запустите dev-сервер
npm run dev

# Откройте браузер: http://localhost:3000
```

Должна показаться стандартная Next.js страница. Если видите ошибки — проверьте `npm install`.

---

## 📖 Что дальше?

После этого проверьте:

1. **SETUP.md** — полные инструкции
2. **ARCHITECTURE.md** — структура компонентов

Когда все готово, переходите к разработке компонентов:
- Hero
- Filters
- DogCard
- DogCatalog
- ComparisonModal
- FAQ

**Совет:** Начните с самого простого — `DogCard.tsx`. Это поможет вам понять паттерны проекта.

---

## 🖼️ Где взять изображения?

1. Скачайте 5-6 изображений щенков с:
   - [Unsplash](https://unsplash.com/s/photos/puppies)
   - [Pexels](https://pexels.com/search/puppy/)

2. Сохраните в `public/dogs/`:
   - `corgi.jpg`
   - `labrador.jpg`
   - `beagle.jpg`
   - `husky.jpg`
   - `pug.jpg`

---

## 🔧 Если что-то сломалось

```bash
# Очистите npm кэш
npm cache clean --force

# Удалите node_modules и переустановите
rm -rf node_modules package-lock.json
npm install

# Запустите dev сервер снова
npm run dev
```

---

**Готово!** 🎉 Проект инициализирован. Дайте мне знать, когда будете готовы к разработке компонентов.
