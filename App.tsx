import React, { useState } from 'react';
import { Dumbbell, Utensils, Home, Bot, ChevronRight, CheckCircle2, Flame, Info } from 'lucide-react';
import { Tab, Workout, ExerciseType } from './types';
import { WORKOUT_PROGRAM, USER_PROFILE } from './constants';
import Timer from './components/Timer';
import AICoach from './components/AICoach';

// --- Sub-components for cleaner App.tsx ---

interface WorkoutCardProps {
  workout: Workout;
  onClick: () => void;
}

const WorkoutCard: React.FC<WorkoutCardProps> = ({ workout, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-4 cursor-pointer hover:shadow-md transition-shadow active:scale-[0.98] transition-transform"
  >
    <div className="flex justify-between items-start">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${workout.type === ExerciseType.HIIT ? 'bg-orange-100 text-orange-600' : 'bg-rose-100 text-rose-600'}`}>
            {workout.type === ExerciseType.HIIT ? 'HIIT / Кардио' : 'Силовая'}
          </span>
          <span className="text-xs text-slate-400">{workout.durationMin} мин</span>
        </div>
        <h3 className="text-lg font-bold text-slate-800">{workout.title}</h3>
        <p className="text-sm text-slate-500 mt-1">{workout.description}</p>
      </div>
      <div className="bg-slate-50 p-2 rounded-full text-slate-400">
        <ChevronRight size={20} />
      </div>
    </div>
  </div>
);

interface ExerciseRowProps {
  exercise: any;
  type: ExerciseType;
  onComplete: () => void;
}

const ExerciseRow: React.FC<ExerciseRowProps> = ({ exercise, type, onComplete }) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [setsDone, setSetsDone] = useState(0);

  const handleSetClick = () => {
    if (setsDone < (exercise.sets || 1)) {
      setSetsDone(prev => prev + 1);
    } else {
      // Toggle completion if all sets done
      setIsCompleted(!isCompleted);
    }
  };

  return (
    <div className={`p-4 rounded-xl mb-3 transition-colors ${isCompleted ? 'bg-green-50 border border-green-100' : 'bg-white border border-slate-100'}`}>
      <div className="flex justify-between items-start mb-2">
        <h4 className={`font-semibold ${isCompleted ? 'text-green-800' : 'text-slate-800'}`}>{exercise.name}</h4>
        <button 
          onClick={() => setIsCompleted(!isCompleted)}
          className={`text-slate-300 hover:text-green-500 ${isCompleted ? 'text-green-500' : ''}`}
        >
          <CheckCircle2 size={24} />
        </button>
      </div>
      
      <p className="text-sm text-slate-500 mb-3">{exercise.description}</p>
      
      <div className="flex items-center justify-between mt-2">
        <div className="text-sm font-medium text-slate-600">
          {type === ExerciseType.STRENGTH ? (
            <span>{exercise.sets} подхода x {exercise.reps}</span>
          ) : (
            <span>{exercise.durationSec}с работа / {exercise.restSec}с отдых</span>
          )}
        </div>
        
        {/* Simple Set Counter for Strength */}
        {type === ExerciseType.STRENGTH && (
           <div className="flex gap-1">
             {Array.from({ length: exercise.sets }).map((_, idx) => (
               <div 
                 key={idx}
                 onClick={() => setSetsDone(idx + 1)}
                 className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer transition-all ${
                   idx < setsDone ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-400'
                 }`}
               >
                 {idx + 1}
               </div>
             ))}
           </div>
        )}
      </div>

      {/* HIIT Timer embedded for convenience if it's a HIIT exercise */}
      {type === ExerciseType.HIIT && (
        <div className="mt-4 border-t border-slate-100 pt-2">
          <Timer 
            mode="interval" 
            duration={exercise.durationSec} 
            restDuration={exercise.restSec}
            label={exercise.name}
          />
        </div>
      )}
    </div>
  );
};


export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);

  const renderContent = () => {
    // 1. DETAIL VIEW (Active Workout)
    if (selectedWorkout) {
      return (
        <div className="animate-fade-in pb-24">
          <div className="sticky top-0 bg-white/90 backdrop-blur-md z-10 p-4 border-b border-slate-100 flex items-center gap-3">
            <button 
              onClick={() => setSelectedWorkout(null)}
              className="p-2 -ml-2 text-slate-500 hover:text-slate-800"
            >
              <ChevronRight className="rotate-180" size={24} />
            </button>
            <h2 className="font-bold text-lg text-slate-800 truncate">{selectedWorkout.title}</h2>
          </div>

          <div className="p-4">
             {/* Global Workout Timer if needed, or just info */}
             <div className="bg-slate-800 text-white p-4 rounded-xl mb-6 shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <Info size={20} className="text-rose-400" />
                  <span className="font-semibold">Инструкция</span>
                </div>
                <p className="text-sm text-slate-300 opacity-90 leading-relaxed">
                  {selectedWorkout.type === ExerciseType.STRENGTH 
                    ? "Выполняйте упражнения по порядку. Отдых между подходами 60-90 секунд. Следите за техникой."
                    : "Выполняйте интервалы максимально интенсивно, затем полностью отдыхайте."}
                </p>
             </div>

             <div className="space-y-4">
               {selectedWorkout.exercises.map((ex) => (
                 <ExerciseRow 
                   key={ex.id} 
                   exercise={ex} 
                   type={selectedWorkout.type} 
                   onComplete={() => {}}
                 />
               ))}
             </div>

             <div className="mt-8 text-center">
               <button 
                 onClick={() => setSelectedWorkout(null)}
                 className="bg-slate-900 text-white px-8 py-3 rounded-xl font-semibold shadow-lg active:scale-95 transition-transform"
               >
                 Завершить тренировку
               </button>
             </div>
          </div>
        </div>
      );
    }

    // 2. MAIN TABS
    switch (activeTab) {
      case Tab.HOME:
        return (
          <div className="p-4 space-y-6 pb-24 animate-fade-in">
            <header className="flex justify-between items-center mt-2">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Привет, Спортсменка! 👋</h1>
                <p className="text-slate-500 text-sm">Твой план: стройность и тонус</p>
              </div>
              <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 font-bold">
                LS
              </div>
            </header>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl p-4 text-white shadow-lg shadow-rose-200">
                <div className="flex items-center gap-2 mb-1 opacity-90">
                  <Dumbbell size={18} />
                  <span className="text-xs font-semibold">Силовые</span>
                </div>
                <span className="text-3xl font-bold">3</span>
                <span className="text-sm ml-1 opacity-80">в неделю</span>
              </div>
              <div className="bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl p-4 text-white shadow-lg shadow-orange-200">
                <div className="flex items-center gap-2 mb-1 opacity-90">
                  <Flame size={18} />
                  <span className="text-xs font-semibold">HIIT</span>
                </div>
                <span className="text-3xl font-bold">1</span>
                <span className="text-sm ml-1 opacity-80">в неделю</span>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3">Программа на неделю</h2>
              {WORKOUT_PROGRAM.map(workout => (
                <WorkoutCard 
                  key={workout.id} 
                  workout={workout} 
                  onClick={() => setSelectedWorkout(workout)} 
                />
              ))}
              
              {/* Rest Days Visual Filler */}
              <div className="bg-slate-50 border-2 border-dashed border-slate-200 p-4 rounded-xl text-center text-slate-400 text-sm">
                + 3 дня активного отдыха (прогулки, йога)
              </div>
            </div>
          </div>
        );

      case Tab.WORKOUT:
        // Shortcut to list directly if desired, but Home acts as main dashboard here.
        // Let's make this tab show just the tools/timer or a summary.
        // For simplicity based on prompt, let's reuse the list or show specific schedule details.
        return (
          <div className="p-4 space-y-6 pb-24">
             <h2 className="text-2xl font-bold text-slate-800">Инструменты</h2>
             
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
               <h3 className="font-bold text-lg mb-4 text-center">Таймер отдыха</h3>
               <Timer mode="simple" duration={60} label="ОТДЫХ" />
             </div>

             <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100">
               <h3 className="font-bold text-rose-800 mb-2">Напоминание</h3>
               <ul className="list-disc list-inside text-sm text-rose-700 space-y-2">
                 <li>Контролируйте технику, не гонитесь за весом.</li>
                 <li>Прогрессия: когда 15 повторений станут легкими, увеличьте вес или замедлите темп.</li>
                 <li>Если чувствуете боль в суставах — остановитесь.</li>
               </ul>
             </div>
          </div>
        );

      case Tab.NUTRITION:
        return (
          <div className="p-4 space-y-6 pb-24 animate-fade-in">
             <header className="mt-2">
                <h1 className="text-2xl font-bold text-slate-800">Питание & Баланс</h1>
                <p className="text-slate-500 text-sm">Топливо для твоего результата</p>
              </header>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
                <div>
                   <div className="flex justify-between items-end mb-2">
                     <span className="text-slate-500 font-medium">Белок (1.6г/кг)</span>
                     <span className="text-2xl font-bold text-slate-800">{Math.round(USER_PROFILE.proteinTarget)} г</span>
                   </div>
                   <div className="w-full bg-slate-100 rounded-full h-2">
                     <div className="bg-blue-500 h-2 rounded-full w-3/4"></div>
                   </div>
                   <p className="text-xs text-slate-400 mt-2">Для восстановления и рельефа мышц.</p>
                </div>

                <div>
                   <div className="flex justify-between items-end mb-2">
                     <span className="text-slate-500 font-medium">Калории (ориентир)</span>
                     <span className="text-2xl font-bold text-slate-800">~{USER_PROFILE.caloriesTarget}</span>
                   </div>
                   <div className="w-full bg-slate-100 rounded-full h-2">
                     <div className="bg-green-500 h-2 rounded-full w-2/3"></div>
                   </div>
                   <p className="text-xs text-slate-400 mt-2">Поддержка активности без лишнего жира.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                 <div className="bg-white p-4 rounded-xl border-l-4 border-yellow-400 shadow-sm">
                   <h4 className="font-bold text-slate-800">Завтрак</h4>
                   <p className="text-sm text-slate-600">Овсянка/киноа + яйца или протеин. Сложные углеводы для энергии.</p>
                 </div>
                 <div className="bg-white p-4 rounded-xl border-l-4 border-green-400 shadow-sm">
                   <h4 className="font-bold text-slate-800">Обед</h4>
                   <p className="text-sm text-slate-600">Курица/рыба + овощной салат + гречка/рис.</p>
                 </div>
                 <div className="bg-white p-4 rounded-xl border-l-4 border-purple-400 shadow-sm">
                   <h4 className="font-bold text-slate-800">Ужин</h4>
                   <p className="text-sm text-slate-600">Нежирное мясо/творог + зеленые овощи. Минимум углеводов.</p>
                 </div>
              </div>
          </div>
        );

      case Tab.AI_COACH:
        return (
          <div className="p-4 h-[calc(100vh-80px)] animate-fade-in">
            <AICoach />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans max-w-md mx-auto shadow-2xl overflow-hidden relative">
      {/* Content Area */}
      <main className="min-h-screen">
        {renderContent()}
      </main>

      {/* Warning Footer - Only show on Home for cleanliness */}
      {activeTab === Tab.HOME && !selectedWorkout && (
         <div className="pb-24 px-4 text-center">
            <p className="text-xs text-slate-400 max-w-[280px] mx-auto">
              * Важно: Контролируйте технику с тренером при появлении боли. Увеличивайте нагрузку постепенно.
            </p>
         </div>
      )}

      {/* Navigation Bar */}
      {!selectedWorkout && (
        <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50 max-w-md left-1/2 -translate-x-1/2">
          <button 
            onClick={() => setActiveTab(Tab.HOME)}
            className={`flex flex-col items-center gap-1 ${activeTab === Tab.HOME ? 'text-rose-500' : 'text-slate-400'}`}
          >
            <Home size={24} />
            <span className="text-[10px] font-medium">Главная</span>
          </button>
          
          <button 
            onClick={() => setActiveTab(Tab.WORKOUT)}
            className={`flex flex-col items-center gap-1 ${activeTab === Tab.WORKOUT ? 'text-rose-500' : 'text-slate-400'}`}
          >
            <Dumbbell size={24} />
            <span className="text-[10px] font-medium">Тулс</span>
          </button>

          <button 
            onClick={() => setActiveTab(Tab.NUTRITION)}
            className={`flex flex-col items-center gap-1 ${activeTab === Tab.NUTRITION ? 'text-rose-500' : 'text-slate-400'}`}
          >
            <Utensils size={24} />
            <span className="text-[10px] font-medium">Еда</span>
          </button>

          <button 
            onClick={() => setActiveTab(Tab.AI_COACH)}
            className={`flex flex-col items-center gap-1 ${activeTab === Tab.AI_COACH ? 'text-violet-500' : 'text-slate-400'}`}
          >
            <Bot size={24} />
            <span className="text-[10px] font-medium">AI Коуч</span>
          </button>
        </nav>
      )}
    </div>
  );
}