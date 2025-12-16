export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex flex-col items-center justify-center text-white text-center p-6">
      <h1 className="text-5xl font-bold mb-4">Welcome to AI Resume Tailor</h1>
      <p className="text-lg max-w-xl mb-8">
        A smart resume assistant that helps you craft job-winning resumes and cover letters with ease.
      </p>
      <button className="bg-white text-indigo-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
        Get Started
      </button>
    </section>
  );
}
