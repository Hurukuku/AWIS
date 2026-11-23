import {
  useState,
  type ChangeEvent,
  type SyntheticEvent,
} from 'react';

import {
  Link,
  useSearchParams,
} from 'react-router';

import {
  resetPassword,
} from '../services/authService';

export default function ResetPasswordPage() {
  const [searchParams] =
    useSearchParams();

  const email =
    searchParams.get('email');

  const token =
    searchParams.get('token');

  const [newPassword, setNewPassword] =
    useState('');

  const [message, setMessage] =
    useState<string | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  function handlePasswordChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    setNewPassword(event.target.value);
  }

  async function handleSubmit(
    event: SyntheticEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!email || !token) {
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const result =
        await resetPassword(
          email,
          token,
          newPassword,
        );

      setMessage(result);
    }
    catch (caughtError) {
      if (caughtError instanceof Error) {
        setError(caughtError.message);
      }
      else {
        setError(
          'Nie udało się zmienić hasła.',
        );
      }
    }
    finally {
      setIsSubmitting(false);
    }
  }

  if (!email || !token) {
    return (
      <div className="flex min-h-[70vh] w-full flex-col items-center justify-center px-6 py-8">
        <section className="flex flex-col gap-4 border border-gray-500 rounded-md w-full max-w-md p-6 bg-neutral-800 text-center">
          <h1 className="text-2xl font-bold">Nieprawidłowy link</h1>
          <Link to="/login" className="text-blue-400 hover:underline">
            Wróć do logowania
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center px-6 py-8">
      <section className="flex flex-col gap-4 border border-gray-500 rounded-md w-full max-w-md p-6 bg-neutral-800">
        <h1 className="text-2xl font-bold">Ustaw nowe hasło</h1>

        {message && (
          <p className="p-3 border border-green-500 bg-green-900/30 text-green-200 rounded text-sm">
            {message}
          </p>
        )}

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <form
          className="car-form"
          onSubmit={handleSubmit}
        >
          <label>
            Nowe hasło
            <input
              type="password"
              value={newPassword}
              onChange={handlePasswordChange}
              required
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? 'Zapisywanie...'
              : 'Zmień hasło'}
          </button>
        </form>

        <p className="text-sm text-gray-300">
          <Link to="/login" className="text-blue-400 hover:underline">
            Wróć do logowania
          </Link>
        </p>
      </section>
    </div>
  );
}

