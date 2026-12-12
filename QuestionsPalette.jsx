"use client";

import { useExam } from "@/context/ExamContext";
import SubmitExamButton from "./SubmitExamButton";
import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";

export default function QuestionPalette() {
  const {
    questions,
    currentIndex,
    answers,
    section,
    handleNext,
  } = useExam();
  const router = useRouter();

  const sectionAnswers = answers[section] || {};

  const TIME_PER_QUESTION = 30;

  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [timeExpiredQuestions, setTimeExpiredQuestions] = useState(new Set());

  const timerRef = useRef(null);

  // Reset expired tracking + timer when section changes
  useEffect(() => {
    setTimeExpiredQuestions(new Set());
    setTimeLeft(TIME_PER_QUESTION);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [section]);

  // Timer logic – runs for current question
  const handleTimeUp = useCallback(() => {
    setTimeExpiredQuestions((prev) => {
      const updated = new Set(prev);
      updated.add(currentIndex);
      return updated;
    });

    // Auto-advance
    handleNext(router);
  }, [currentIndex, handleNext, router]);

  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setTimeLeft(TIME_PER_QUESTION);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [currentIndex]);

  // Trigger time up actions in a separate effect
  useEffect(() => {
    if (timeLeft === 0) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      handleTimeUp();
    }
  }, [timeLeft, handleTimeUp]);

  const isWarning = timeLeft <= 10 && timeLeft > 0;

  return (
    <div className="flex flex-col min-h-full bg-white font-sans">
      {/* Timer Section */}
      <div className="py-6 px-6 border-b border-gray-100 flex flex-col items-center justify-center bg-gray-50/50">
        <span className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Time Left</span>
        <div className={`text-4xl font-light tracking-tighter tabular-nums ${isWarning ? "text-red-500 animate-pulse" : "text-gray-800"}`}>
          00:{timeLeft.toString().padStart(2, '0')}
        </div>
      </div>

      {/* Palette Grid */}
      <div className="px-6 py-8 flex-1 overflow-y-auto">
        <h3 className="text-sm font-semibold text-gray-800 mb-6">Questions</h3>
        
        <div className="grid grid-cols-5 gap-3">
          {questions.map((_, i) => {
            const isCurrent = i === currentIndex;
            const isAnswered = !!sectionAnswers[i];
            const timeExpired = timeExpiredQuestions.has(i);
            const isEnabled = isCurrent || isAnswered || timeExpired; // Let them click past questions if they want? Or just current.
            // Actually, based on previous logic, only current is enabled. 
            // I'll keep the strict logic: only current is clickable, to not break exam flow rules.

            // Clean Styling Logic
            let btnStyle = "bg-gray-50 text-gray-400 border border-transparent"; // default untouched

            if (isCurrent) {
              btnStyle = "bg-white text-brand-primary border-2 border-brand-primary shadow-sm font-bold scale-110";
            } else if (isAnswered) {
              btnStyle = "bg-green-500 text-white border border-green-600 shadow-sm font-medium";
            } else if (timeExpired) {
              btnStyle = "bg-red-50 text-red-500 border border-red-200 font-medium";
            }

            return (
              <button
                key={i}
                onClick={() => (isCurrent) && setCurrentIndex(i)}
                disabled={!isCurrent}
                className={`
                  w-10 h-10 flex items-center justify-center rounded-full text-sm transition-all duration-200
                  ${!isCurrent ? "opacity-90 cursor-not-allowed" : "cursor-pointer cursor-default"}
                  ${btnStyle}
                `}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend & Actions */}
      <div className="mt-auto px-6 py-6 border-t border-gray-100 bg-white">
        <div className="space-y-4 mb-8">
          <div className="flex items-center text-sm text-gray-600">
            <span className="w-3 h-3 rounded-full bg-green-500 mr-3 shadow-sm"></span>
            Answered
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="w-3 h-3 rounded-full bg-white border-2 border-brand-primary mr-3 shadow-sm"></span>
            Current
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="w-3 h-3 rounded-full bg-red-50 border border-red-200 mr-3"></span>
            Unanswered (Time Up)
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="w-3 h-3 rounded-full bg-gray-100 mr-3"></span>
            Not Visited
          </div>
        </div>
        
        <SubmitExamButton />
      </div>
    </div>
  );
}