import { Workout, ExerciseType } from './types';

export const USER_PROFILE = {
  weightKg: 55,
  heightCm: 170,
  proteinTarget: 55 * 1.6, // 88g
  caloriesTarget: 1800, // Estimate for maintenance/slight surplus for muscle tone
};

export const WORKOUT_PROGRAM: Workout[] = [
  {
    id: 'strength-a',
    title: 'Силовая А: Верх + Ягодицы',
    type: ExerciseType.STRENGTH,
    durationMin: 45,
    description: 'Акцент на руки, плечи и ягодичный мост.',
    exercises: [
      {
        id: 'ex1',
        name: 'Сгибания на бицепс',
        category: 'Upper',
        sets: 3,
        reps: '12-15',
        description: 'С гантелями 4 кг. Локти прижаты к корпусу, без раскачки.'
      },
      {
        id: 'ex2',
        name: 'Отведения рук в стороны',
        category: 'Upper',
        sets: 3,
        reps: '12-15',
        description: 'Для плеч. Поднимайте локти, не кисти. Плавное движение.'
      },
      {
        id: 'ex3',
        name: 'Ягодичный мостик',
        category: 'Lower',
        sets: 4,
        reps: '20',
        description: 'С весом тела или гантелью на бедрах. Сжимайте ягодицы в верхней точке.'
      },
      {
        id: 'ex4',
        name: 'Отжимания от колен',
        category: 'Upper',
        sets: 3,
        reps: '10-12',
        description: 'Корпус прямой, пресс напряжен. Касаемся грудью пола (или почти).'
      }
    ]
  },
  {
    id: 'strength-b',
    title: 'Силовая B: Ноги + Спина',
    type: ExerciseType.STRENGTH,
    durationMin: 45,
    description: 'Приседания и тяги для осанки и стройных ног.',
    exercises: [
      {
        id: 'ex5',
        name: 'Приседания с гантелями',
        category: 'Lower',
        sets: 3,
        reps: '15',
        description: 'Гантели в руках или у плеч. Колени не выходят за носки, спина прямая.'
      },
      {
        id: 'ex6',
        name: 'Тяга гантелей в наклоне',
        category: 'Upper',
        sets: 3,
        reps: '12-15',
        description: 'Для спины. Наклон корпуса 45 градусов, тянем локти назад и вверх.'
      },
      {
        id: 'ex7',
        name: 'Выпады назад',
        category: 'Lower',
        sets: 3,
        reps: '12 на ногу',
        description: 'Шаг назад, колено задней ноги почти касается пола.'
      }
    ]
  },
  {
    id: 'hiit-c',
    title: 'HIIT: Функционал',
    type: ExerciseType.HIIT,
    durationMin: 25,
    description: 'Интервальная тренировка для выносливости и жиросжигания.',
    exercises: [
      {
        id: 'h1',
        name: 'Бурпи (без отжимания)',
        category: 'Full',
        durationSec: 20,
        restSec: 40,
        description: 'Упрощенная версия. Упор присев -> планка -> упор присев -> прыжок вверх.'
      },
      {
        id: 'h2',
        name: 'Прыжки (Jumping Jacks)',
        category: 'Full',
        durationSec: 20,
        restSec: 40,
        description: 'Классические прыжки "звездочка". Дышите ровно.'
      },
      {
        id: 'h3',
        name: 'Скалолаз',
        category: 'Core',
        durationSec: 20,
        restSec: 40,
        description: 'В планке подтягиваем колени к груди поочередно в быстром темпе.'
      }
    ]
  }
];