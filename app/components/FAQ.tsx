'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'Как выбрать идеального щенка?',
    answer:
      'Используйте наш фильтр для подбора по размеру, энергии и обучаемости. Учитывайте ваш образ жизни: активный образ жизни — выбирайте энергичные породы, спокойный — более ленивые. Также важно, есть ли дома дети.',
  },
  {
    question: 'Какой уход требуется щенку?',
    answer:
      'Все щенки нуждаются в регулярных прогулках, кормлении, обучении и ветеринарном уходе. Энергичные породы требуют более активных прогулок и игр. Следуйте графику вакцинации и посещайте ветеринара регулярно.',
  },
  {
    question: 'Сколько стоит щенок?',
    answer:
      'Цена варьируется в зависимости от породы и заводчика. В среднем щенок стоит от 10 000 до 100 000 рублей. Убедитесь, что вы выбираете ответственного заводчика с документами.',
  },
  {
    question: 'Где купить щенка?',
    answer:
      'Рекомендуем покупать у проверенных заводчиков с документами или в приютах. Избегайте покупок на сомнительных сайтах. Убедитесь, что щенок здоров и привит.',
  },
  {
    question: 'Как подготовить дом к щенку?',
    answer:
      'Купите необходимые предметы: лежанку, миски, игрушки, ошейник и поводок. Подготовьте безопасное пространство, убрав опасные предметы. Обеспечьте доступ к свежей воде и назначьте место для туалета.',
  },
  {
    question: 'С какого возраста можно приносить щенка домой?',
    answer:
      'Обычно щенков можно забирать у матери в возрасте 8-12 недель. К этому времени они уже основательно отучены и готовы к новой среде. Проконсультируйтесь с заводчиком или ветеринаром.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          ❓ Часто задаваемые вопросы
        </h2>
        <p className="text-gray-600 text-lg">
          Найдите ответы на самые важные вопросы об уходе за щенком
        </p>
      </div>

      <div className="space-y-4">
        {faqItems.map((item, index) => (
          <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleOpen(index)}
              className="w-full px-6 py-4 bg-white hover:bg-gray-50 transition-colors flex items-center justify-between"
            >
              <h3 className="text-lg font-semibold text-gray-900 text-left">
                {item.question}
              </h3>
              <ChevronDown
                size={24}
                className={`text-gray-600 transition-transform duration-300 flex-shrink-0 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openIndex === index && (
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <p className="text-gray-700 leading-relaxed">{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
