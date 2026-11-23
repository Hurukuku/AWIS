import { Link } from 'react-router';

export default function AboutPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-bold mb-4">O aplikacji</h1>
      <p className="text-lg text-gray-400 max-w-lg mb-8">
        Cars Client to aplikacja do przeglądania i zarządzania bazą samochodów,
        wykorzystująca React, TypeScript, Zustand, Axios oraz uwierzytelnianie JWT
        oparte na ASP.NET Core Identity.
      </p>
      <Link
        to="/"
        className="rounded-md border border-blue-500 bg-neutral-800 px-6 py-2 text-white hover:bg-blue-600 transition"
      >
        Wróć na stronę główną
      </Link>
    </div>
  );
}

