"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function InterviewPage() {
  const params = useSearchParams();
  const role = params.get("role");

  const [question, setQuestion] = useState("Tell me about yourself.");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [count, setCount] = useState(1);
  const [finished, setFinished] = useState(false);

  const [techScore, setTechScore] = useState(0);
  const [commScore, setCommScore] = useState(0);

  const startListening = () => {
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setAnswer(text);
      sendToServer(text);
    };
  };

  async function sendToServer(userAnswer: string) {
    const res = await fetch("/api/interview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, question, answer: userAnswer }),
    });

    const data = await res.json();

    setFeedback(data.feedback);
    setTechScore((prev) => prev + data.technical);
    setCommScore((prev) => prev + data.communication);

    if (count >= 5) {
      setFinished(true);
    } else {
      setQuestion(data.nextQuestion);
      setCount(count + 1);
    }

    const speech = new SpeechSynthesisUtterance(
      data.feedback + " Next question: " + data.nextQuestion
    );
    speechSynthesis.speak(speech);
  }

  if (finished) {
    const jrs = techScore + commScore;

    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md text-center">
          <h2 className="text-xl font-bold mb-4">Interview Finished 🎉</h2>
          <p>Technical Score: {techScore} / 50</p>
          <p>Communication Score: {commScore} / 50</p>
          <h3 className="mt-4 text-lg font-bold text-green-600">
            JRS Score: {jrs} / 100
          </h3>
          <a
            href="/"
            className="inline-block mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Go Home
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-xl p-6 w-full max-w-lg">
        <h2 className="text-xl font-bold mb-2">Role: {role}</h2>
        <p className="mb-2">Question {count} of 5</p>

        <div className="bg-blue-50 p-4 rounded-lg mb-4">
          <p className="font-semibold">Question:</p>
          <p>{question}</p>
        </div>

        <button
          onClick={startListening}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          🎤 Answer by Voice
        </button>

        <div className="mt-4">
          <p className="font-semibold">Your Answer:</p>
          <p className="text-gray-700">{answer}</p>
        </div>

        {feedback && (
          <div className="mt-4 bg-green-50 p-3 rounded-lg">
            <p className="font-semibold">AI Feedback:</p>
            <p>{feedback}</p>
          </div>
        )}

        <div className="mt-4 text-sm text-gray-600">
          Tech Score: {techScore} | Comm Score: {commScore}
        </div>
      </div>
    </main>
  );
}
