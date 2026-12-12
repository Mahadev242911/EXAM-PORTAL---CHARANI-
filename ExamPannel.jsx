"use client";

import { useExam } from "@/context/ExamContext";
import { useRouter } from "next/navigation";

const sections = ["Aptitude", "Reasoning", "Communication"];

export default function ExamPanel() {
  const {
    section,
    questions,
    currentIndex,
    answers,
    setAnswers,
    response,
    handleNext
  } = useExam();
  const router = useRouter();

  const question = questions[currentIndex];
  if (!question) return null;

  const sectionAnswers = answers[section] || {};

  const handleSelect = (opt) => {
    setAnswers({
      ...answers,
      [section]: {
        ...sectionAnswers,
        [currentIndex]: opt,
      },
    });
  };


  return (
    <div className="bg-white/95 backdrop-blur-sm w-full max-w-4xl mx-auto p-8 rounded-2xl shadow-xl border border-gray-100 transition-all duration-300">
      {/* ── Question Header ── */}
      <div className="mb-8">
        <span className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-wider text-white uppercase rounded-full" style={{ backgroundColor: "var(--brand-primary, #1e3a5f)" }}>
          Question {currentIndex + 1} of {questions.length}
        </span>
        <h3 className="text-2xl font-semibold text-gray-800 leading-snug">
          {question.question1}
        </h3>
      </div>

      {/* ── Multiple Choice Options ── */}
      <div className="mt-6 space-y-4">
        {["A", "B", "C", "D"].map((key) => {
          const isSelected = sectionAnswers[currentIndex] === key;
          
          return (
            <button
              key={key}
              onClick={() => handleSelect(key)}
              className={`group w-full flex items-center text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 transform hover:-translate-y-1 ${
                isSelected
                  ? "shadow-md"
                  : "bg-white text-gray-700 border-gray-200 hover:shadow-sm"
              }`}
              style={
                isSelected
                  ? {
                      backgroundColor: "var(--brand-primary, #1e3a5f)",
                      borderColor: "var(--brand-primary, #1e3a5f)",
                      color: "#ffffff"
                    }
                  : {}
              }
            >
              <div 
                className={`flex items-center justify-center w-8 h-8 rounded-lg mr-4 font-bold transition-colors ${
                  isSelected ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500 group-hover:bg-opacity-80"
                }`}
                style={!isSelected ? { color: "var(--brand-primary, #1e3a5f)" } : {}}
              >
                {key}
              </div>
              <span className={`text-lg ${isSelected ? "font-medium" : "font-normal"}`}>
                {question[key]}
              </span>
            </button>
          );
        })}
      </div>


      {response && (
           <div className="mt-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 font-bold text-center animate-pulse">
             {response}
           </div>
      )}
    </div>
  );
}
