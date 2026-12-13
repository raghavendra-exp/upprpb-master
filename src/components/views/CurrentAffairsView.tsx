import React, { useState } from 'react';
import {
  Newspaper,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Sparkles,
  RotateCw,
  HelpCircle,
  Calendar,
  Tag
} from 'lucide-react';
import { ViewType } from '../common/Sidebar';
import { Breadcrumb } from '../common/Breadcrumb';
import currentAffairsRaw from '../../data/currentAffairs/currentAffairs.json';
import { CurrentAffairItem } from '../../types';

interface CurrentAffairsViewProps {
  language: 'hi' | 'en';
  onNavigate: (view: ViewType, context?: any) => void;
}

export const CurrentAffairsView: React.FC<CurrentAffairsViewProps> = ({
  language,
  onNavigate
}) => {
  const items = currentAffairsRaw as CurrentAffairItem[];
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [flippedFlashcards, setFlippedFlashcards] = useState<Record<string, boolean>>({});
  const [selectedMcqAnswers, setSelectedMcqAnswers] = useState<Record<string, number>>({});

  const categories = ['All', ...Array.from(new Set(items.map(i => i.category)))];

  const filteredItems = selectedCategory === 'All'
    ? items
    : items.filter(i => i.category === selectedCategory);

  const toggleFlashcard = (id: string) => {
    setFlippedFlashcards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 pb-16 animate-fade-in">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { labelEn: 'Current Affairs', labelHi: 'समसामयिकी (Current Affairs)' },
          { labelEn: 'UP & Police Updates (Dec 2026)', labelHi: 'उ.प्र. एवं पुलिस अपडेट (दिसम्बर 2026)' }
        ]}
        language={language}
        onSelectView={onNavigate}
      />

      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
          <Newspaper className="w-4 h-4" />
          <span>{language === 'hi' ? 'दैनिक समसामयिकी एवं उत्तर प्रदेश विशेष बुलेटिन' : 'UP Police & State Current Affairs Digest'}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white">
          {language === 'hi' ? 'समसामयिकी: पुलिस, उ.प्र. एवं राष्ट्रीय (2026)' : 'Current Affairs & UP Police Digest (2026)'}
        </h1>

        <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
          {language === 'hi'
            ? 'आरक्षी, उप-निरीक्षक (SI 2026), जेल वार्डर एवं कंप्यूटर ऑपरेटर परीक्षाओं के लिए उत्तर प्रदेश, नवीन कानून (BNS/BNSS/BSA), पर्यावरण एवं विज्ञान-तकनीक के परीक्षोपयोगी तथ्य, फ्लैशकार्ड व अभ्यास प्रश्न।'
            : 'Exam-focused Uttar Pradesh, Policing, Criminal Law (BNS/BNSS/BSA), Ramsar Sites, and Tech updates with active-recall flashcards and MCQs.'}
        </p>

        {/* Category Filter Tabs */}
        <div
          onWheel={(e) => { if (e.deltaY !== 0) e.currentTarget.scrollLeft += e.deltaY; }}
          className="flex space-x-2 overflow-x-auto pt-2 pb-1 scrollable-tabs scroll-smooth"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Feed */}
      <div className="space-y-5">
        {filteredItems.map((item) => {
          const isFlipped = !!flippedFlashcards[item.id];
          return (
            <article
              key={item.id}
              className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-lg space-y-4"
            >
              {/* Meta row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2 text-xs">
                  <span className="inline-flex items-center space-x-1 font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-lg">
                    <Calendar className="w-3 h-3" />
                    <span>{item.date}</span>
                  </span>
                  <span className="inline-flex items-center space-x-1 font-semibold text-sky-300 bg-sky-500/10 border border-sky-500/20 px-2.5 py-0.5 rounded-lg">
                    <Tag className="w-3 h-3" />
                    <span>{item.category}</span>
                  </span>
                </div>

                <a
                  href={item.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-slate-400 hover:text-amber-400 flex items-center space-x-1"
                >
                  <span>{item.source.name}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Headline & Summary */}
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                  {language === 'hi' ? item.headlineHi : item.headline}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  {language === 'hi' ? item.summaryHi : item.summary}
                </p>
              </div>

              {/* Key Facts */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{language === 'hi' ? 'प्रमुख परीक्षा बिंदु (Key Facts)' : 'High-Yield Exam Takeaways'}</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                  {(language === 'hi' ? item.keyFactsHi : item.keyFacts).map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
                <div className="pt-1 text-[11px] text-emerald-400 font-medium">
                  {language === 'hi' ? item.policeExamRelevanceHi : item.policeExamRelevance}
                </div>
              </div>

              {/* Interactive Flashcard + Inline MCQ Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Quick Flashcard */}
                <div
                  onClick={() => toggleFlashcard(item.id)}
                  className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 hover:border-indigo-400 cursor-pointer transition flex flex-col justify-between min-h-[140px]"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold text-indigo-300 uppercase">
                    <span>{isFlipped ? (language === 'hi' ? 'उत्तर (Answer)' : 'Answer') : (language === 'hi' ? 'फ्लैशकार्ड (क्लिक करें)' : 'Quick Recall Card (Click to Flip)')}</span>
                    <RotateCw className="w-3.5 h-3.5" />
                  </div>
                  <div className="py-2 text-xs sm:text-sm font-semibold text-white">
                    {isFlipped
                      ? (language === 'hi' ? item.flashcard.backHi : item.flashcard.back)
                      : (language === 'hi' ? item.flashcard.frontHi : item.flashcard.front)}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {language === 'hi' ? 'पलटने के लिए कार्ड पर क्लिक करें' : 'Click card to flip question/answer'}
                  </div>
                </div>

                {/* Inline Practice MCQ */}
                {item.mcqs.slice(0, 1).map((mcq) => {
                  const chosen = selectedMcqAnswers[mcq.id];
                  const isAnswered = chosen !== undefined;
                  const options = language === 'hi' ? mcq.optionsHi : mcq.options;
                  return (
                    <div key={mcq.id} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-amber-400">
                        <span className="flex items-center space-x-1">
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>{language === 'hi' ? 'त्वरित अभ्यास प्रश्न' : 'Quick Check MCQ'}</span>
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">{mcq.post}</span>
                      </div>

                      <p className="text-xs font-semibold text-slate-100 leading-snug">
                        {language === 'hi' ? mcq.questionHi : mcq.question}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {options.map((opt, idx) => {
                          const isCorrect = idx === mcq.answer;
                          const isSelected = idx === chosen;
                          let cls = 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800';
                          if (isAnswered) {
                            if (isCorrect) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 font-bold';
                            else if (isSelected) cls = 'bg-rose-500/20 border-rose-500 text-rose-200';
                          }
                          return (
                            <button
                              key={idx}
                              onClick={() => setSelectedMcqAnswers(prev => ({ ...prev, [mcq.id]: idx }))}
                              className={`px-2.5 py-1.5 rounded-lg border text-left text-[11px] transition flex items-center justify-between cursor-pointer ${cls}`}
                            >
                              <span className="truncate pr-1">{opt}</span>
                              {isAnswered && isCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />}
                              {isAnswered && isSelected && !isCorrect && <XCircle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <p className="text-[11px] text-slate-400 leading-snug pt-1 border-t border-slate-800">
                          {language === 'hi' ? mcq.explanationHi : mcq.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
