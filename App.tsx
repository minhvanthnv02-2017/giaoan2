
import React, { useState } from 'react';
import { Step, Lesson, LessonCompetencyMapping } from './types';
import StepIndicator from './components/StepIndicator';
import ExtractionStep from './components/ExtractionStep';
import CompetencyStep from './components/CompetencyStep';
import ExportStep from './components/ExportStep';
import { GraduationCap, Github } from 'lucide-react';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.UPLOAD_REVIEW);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [mappings, setMappings] = useState<LessonCompetencyMapping[]>([]);
  const [templateFile, setTemplateFile] = useState<File | null>(null);

  const renderStep = () => {
    switch (currentStep) {
      case Step.UPLOAD_REVIEW:
        return (
          <ExtractionStep
            lessons={lessons}
            onLessonsChange={setLessons}
            onNext={() => setCurrentStep(Step.COMPETENCIES)}
          />
        );
      case Step.COMPETENCIES:
        return (
          <CompetencyStep
            lessons={lessons}
            mappings={mappings}
            onMappingsChange={setMappings}
            onBack={() => setCurrentStep(Step.UPLOAD_REVIEW)}
            onNext={() => setCurrentStep(Step.EXPORT)}
          />
        );
      case Step.EXPORT:
        return (
          <ExportStep
            lessons={lessons}
            mappings={mappings}
            templateFile={templateFile}
            onTemplateChange={setTemplateFile}
            onBack={() => setCurrentStep(Step.COMPETENCIES)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#020617] text-slate-200 overflow-hidden selection:bg-indigo-500/30 font-inter">
      {/* Header - Compact */}
      <header className="border-b border-white/10 shrink-0 glass-effect z-50">
        <div className="max-w-[1920px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4 group cursor-pointer">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-500/20">
              <GraduationCap className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black text-white leading-none tracking-tight">T.H -EDU</h1>
              <p className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest mt-1">Cố vấn Giáo dục thông minh</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-4">
             <div className="text-[11px] text-slate-500 italic mr-4">Trường Tiểu học Nam Vân - Nam Định</div>
            <button className="p-2 bg-white/5 rounded-lg text-slate-400 hover:text-white transition-all border border-white/5">
              <Github size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden w-full max-w-[1920px] mx-auto px-6 pt-4">
        {/* Compact Title Section */}
        <div className="flex items-center justify-between mb-4 shrink-0">
          <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">
            <span className="bg-gradient-to-r from-white to-indigo-400 bg-clip-text text-transparent">
              Hệ thống Soạn thảo Kế hoạch Bài dạy Tự động
            </span>
          </h2>
          <div className="w-1/2">
            <StepIndicator currentStep={currentStep} />
          </div>
        </div>

        {/* Dynamic Step Container - Fills remaining height */}
        <div className="flex-1 overflow-hidden pb-4">
          {renderStep()}
        </div>
      </main>

      {/* Footer - Minimized */}
      <footer className="border-t border-white/5 py-2 bg-slate-950/90 shrink-0">
        <div className="max-w-[1920px] mx-auto px-6 flex justify-between items-center text-[11px] text-slate-500 font-medium">
           <p>© 2025 T.H -EDU Platform</p>
           <p className="italic">Người phát triển: GV. Hoàng Thị Thu Hiền - Trường Tiểu học Nam Vân</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
