"use client";
import { useExam } from "@/context/ExamContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SubmitExamButton() {
  const { time, submitExam } = useExam();
  const router = useRouter();

  useEffect(() => {
    if (time <= 0) {
      submitExam(router);
    }
  }, [time, submitExam, router]);

  return (
    <div className="flex justify-center mt-6 opacity-0 pointer-events-none">
      <button
        onClick={() => submitExam(router)}
        className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded"
      >
        Final Submit
      </button>
    </div>
  );
}
