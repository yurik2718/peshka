# Инструкция по инициализации проекта "Выбери своего щенка"

## 🚀 Шаг 1: Инициализация Next.js проекта

Выполните команду в корневой директории:

```bash
npx create-next-app@latest . --typescript --tailwind --eslint
```

При запросе выберите следующие опции:
- **Would you like to use TypeScript?** → `Yes`
- **Would you like to use ESLint?** → `Yes`
- **Would you like to use Tailwind CSS?** → `Yes`
- **Would you like to use `src/` directory?** → `No`
- **Would you like to use App Router?** → `Yes`
- **Would you like to customize the import alias?** → `No`
- **Would you like to use Turbopack for next dev?** → `Yes` (опционально)

---

## 📦 Шаг 2: Установка дополнительных зависимостей

```bash
npm install framer-motion lucide-react
```

Эти пакеты необходимы для:
- **framer-motion** — плавные анимации карточек
- **lucide-react** — иконки характеристик (энергия, обучаемость и т.д.)

---

## 📁 Шаг 3: Создание структуры папок

После инициализации создайте следующую структуру в директории `app/`:

```
app/
├── page.tsx                 (главная страница)
├── layout.tsx              (основной layout)
├── components/
│   ├── Hero.tsx            (заголовок + кнопка)
│   ├── Filters.tsx         (фильтры)
│   ├── DogCard.tsx         (карточка щенка)
│   ├── DogCatalog.tsx      (сетка карточек)
│   ├── ComparisonModal.tsx (модальное окно сравнения)
│   └── FAQ.tsx             (часто задаваемые вопросы)
├── data/
│   └── dogs.ts             (массив с породами)
└── types/
    └── dog.ts              (TypeScript типы)
```

Создайте эти папки вручную:

```bash
mkdir -p app/components app/data app/types
```

---

## 📋 Шаг 4: Структура данных (модель Dog)

В файле `app/types/dog.ts` определите тип:

```typescript
export type DogSize = 'Small' | 'Medium' | 'Large';

export interface Dog {
  id: string;
  name: string;
  size: DogSize;
  energy: number;           // 1-5
  trainability: number;     // 1-5
  childFriendly: boolean;
  image: string;           // путь к изображению
  description?: string;    // краткое описание
}
```

В файле `app/data/dogs.ts` создайте массив с примерами пород:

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
    description: 'Веселая и активная собака с короткими лапками',
  },
  {
    id: '2',
    name: 'Лабрадор',
    size: 'Large',
    energy: 5,
    trainability: 5,
    childFriendly: true,
    image: '/dogs/labrador.jpg',
    description: 'Идеальная семейная собака, дружелюбная и умная',
  },
  // ... добавьте ещё породы
];
```

---

## 🖼️ Шаг 5: Структура public (изображения)

Создайте папку для изображений щенков:

```bash
mkdir -p public/dogs
```

Добавьте туда изображения с названиями:
- `corgi.jpg`
- `labrador.jpg`
- `beagle.jpg`
- `husky.jpg`
- и т.д.

**Совет:** Используйте бесплатные изображения с:
- [Unsplash](https://unsplash.com/)
- [Pexels](https://pexels.com/)
- [Pixabay](https://pixabay.com/)

---

## ⚙️ Шаг 6: Очистка проекта

После создания проекта удалите ненужные файлы:

```bash
rm -f app/page.module.css
```

---

## ✅ Шаг 7: Проверка работы

Запустите dev-сервер:

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере. Должна отобразиться стандартная страница Next.js.

---

## 📝 Следующие шаги

После инициализации вы готовы к разработке компонентов:

1. **Hero.tsx** — заголовок с кнопкой
2. **Filters.tsx** — выбор параметров фильтрации
3. **DogCard.tsx** — карточка одной породы
4. **DogCatalog.tsx** — сетка со всеми собаками и логика фильтрации
5. **ComparisonModal.tsx** — сравнение выбранных пород
6. **page.tsx** — соберите всё вместе

---

## 🛠️ Команды для разработки

```bash
# Запуск dev-сервера
npm run dev

# Сборка для production
npm run build

# Запуск production сборки локально
npm start

# Проверка кода ESLint
npm run lint
```

---

Когда инициализация будет завершена, дайте мне знать, и я помогу с компонентами! 🚀
