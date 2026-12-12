"use client";
import { useExam } from "@/context/Tr1Context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SubmitExamButton() {
  const { answers, questions, time, response, setResponse } = useExam();
  const router = useRouter();

  const handleSubmit = async () => {
 
    const StudentData = JSON.parse(localStorage.getItem("StudentData")) || {};
    // 🔹 Student details from localStorage or form
    const studentName = StudentData.studentName || "Unknown";
    const studentEmail = StudentData.studentEmail || "Unknown";
    const studentId = StudentData.studentId || "Unknown";
    const collegeName = StudentData.collegeName || "Unknown";
    const phone = StudentData.phone || "Unknown";

    // 🔹 Calculate total and correct
    let totalQuestions = 0;
    let correctAnswers = 0;

    Object.keys(answers).forEach((section) => {
      const sectionQs = questions; // your questions array for this section

      const sectionAns = answers[section];


      sectionQs.forEach((q, idx) => {
        totalQuestions++;
        if (sectionAns[idx] === q.Answer) { correctAnswers++; }
      });
    });

    const percentage = ((correctAnswers / totalQuestions) * 100).toFixed(2);

    // 🔹 Result object
    const resultData = {
      studentName,
      studentEmail,
      studentId,
      collegeName,
      totalQuestions,
      correctAnswers,
      percentage,
      phone,
      submittedAt: new Date().toISOString(),

    };

    try {
      const res = await fetch('/api/tr1-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resultData),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.removeItem("exam-time");
        setResponse(<div className='flex justify-center align-middle text-center text-green-800 font-bold mt-6'> ✅ Exam submitted successfully!</div>);
        setTimeout(() => {
          setResponse("");
          router.push("/tr-result");
        }, 2000);


      } else {
        setResponse(<div className='flex justify-center align-middle text-center text-red-800 font-bold mt-6'> ❌ Exam Submition Failed</div>);
        setTimeout(() => {
          setResponse("");
        }, 2000);
      }
    } catch (error) {

      setResponse(<div className='flex justify-center align-middle text-center text-red-800 font-bold mt-6'> ❌ Exam Submition Failed</div>);
      setTimeout(() => {
        setResponse("");
      }, 2000);
    }
  };

  useEffect(() => {
    if (time <= 0) {
      handleSubmit(true); // auto submit
    }
  }, [time]);

  return (
    <div className="flex justify-center mt-6">
      <button
        onClick={handleSubmit}
        className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded"
      >
        Final Submit
      </button>
    </div>
  );
}
