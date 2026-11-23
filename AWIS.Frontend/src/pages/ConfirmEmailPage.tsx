import {
  useEffect,
  useState,
} from 'react';

import {
  Link,
  useSearchParams,
} from 'react-router';

import {
  confirmEmail,
} from '../services/authService';

export default function ConfirmEmailPage() {
  const [searchParams] =
    useSearchParams();

  const userId =
    searchParams.get('userId');

  const token =
    searchParams.get('token');

  const [message, setMessage] =
    useState('Potwierdzanie konta...');

  useEffect(() => {
    if (!userId || !token) {
      return;
    }

    async function confirm() {
      try {
        const result =
          await confirmEmail(
            userId!,
            token!,
          );
        setMessage(result);
      }
      catch {
        setMessage(
          'Nie udało się potwierdzić konta.',
        );
      }
    }

    confirm();
  }, [userId, token]);

  if (!userId || !token) {
    return (
      <div className="flex min-h-[70vh] w-full flex-col items-center justify-center px-6 py-8">
        <section className="flex flex-col gap-4 border border-gray-500 rounded-md w-full max-w-md p-6 bg-neutral-800 text-center">
          <h1 className="text-2xl font-bold">Nieprawidłowy link</h1>
          <Link to="/login" className="text-blue-400 hover:underline">
            Przejdź do logowania
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center px-6 py-8">
      <section className="flex flex-col gap-4 border border-gray-500 rounded-md w-full max-w-md p-6 bg-neutral-800 text-center">
        <h1 className="text-2xl font-bold">Potwierdzenie konta</h1>
        <p className="text-gray-300">{message}</p>
        <Link to="/login" className="text-blue-400 hover:underline">
          Przejdź do logowania
        </Link>
      </section>
    </div>
  );
}

