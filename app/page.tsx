"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-[350px] text-center">
        <h1 className="text-2xl font-bold mb-4">🎤 AI Interviewer</h1>
        <p className="mb-6 text-gray-600">Select your role</p>

        <button
          onClick={() => router.push("/interview?role=webdev")}
          className="w-full mb-3 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Web Developer
        </button>

        <button
          onClick={() => router.push("/interview?role=marketing")}
          className="w-full mb-3 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Digital Marketing
        </button>

        <button
          onClick={() => router.push("/interview?role=accounting")}
          className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
        >
          Accounting
        </button>
      </div>
    </main>
  );
}
