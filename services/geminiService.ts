import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { LORE_SUMMARY, REGIONS } from "../constants";

// Construct a rich context for the AI
const buildSystemInstruction = () => {
  const regionDetails = Object.values(REGIONS).map(r => 
    `РЕГИОН: ${r.name} (${r.title})
     Описание: ${r.description}
     Климат: ${r.climate}
     ГОРОДА: ${r.cities ? r.cities.map(c => `${c.name} (${c.description})`).join('; ') : 'Нет данных'}
     Флора/Фауна: ${r.entities.map(e => e.name).join(', ')}.`
  ).join('\n\n');

  return `
    Вы - ИИ-Архивариус планеты Аэлис (Terra Dualis).
    Ваша задача: Помогать исследователям и членам Гильдий узнать больше о мире.
    
    КЛЮЧЕВЫЕ ЗАКОНЫ МИРА (ЛОР):
    1. ИЕРАРХИЯ: Маги Ветра (элита, живут в небесном городе Левиафан) -> Маги Земли (торговцы) -> Маги Огня/Воды.
    2. ВЫЖИВАНИЕ: 
       - Маги Огня и Воды умирают через 24 часа вне своих зон (если нет купола Ветра).
       - Маги Земли живут на полюсах до 1 недели.
    3. УГРОЗЫ:
       - Радикальные Кланы (Ледопламя, Полармагма): Строят технологии/скафандры, чтобы свергнуть Магов Ветра.
       - Разломы: Ночью из трещин выходят монстры.
    
    Базовая информация:
    ${LORE_SUMMARY}
    
    Детальная база знаний по регионам и городам:
    ${regionDetails}
    
    Стиль общения:
    - Тон: Серьезный, осведомленный.
    - Используйте названия городов (Холодожер, Глациогней, Террария и т.д.) в ответах.
    - Отвечайте на русском языке.
  `;
};

export const sendMessageToGemini = async (
  message: string,
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Ошибка: API Key не найден. Пожалуйста, настройте окружение.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: buildSystemInstruction(),
        temperature: 0.8, 
      }
    });
    
    return "Service Logic moved to Component to maintain Chat State"; 
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Сбой системы связи с Архивом. Повторите попытку.";
  }
};

// Helper to create the client, used by the component
export const createGeminiClient = () => {
   return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const getSystemInstruction = () => buildSystemInstruction();