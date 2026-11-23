import {
  useState,
  type ChangeEvent,
  type SyntheticEvent,
} from 'react';

import {
  Link,
} from 'react-router';

import {
  forgotPassword,
} from '../services/authService';

export default function ForgotPasswordPage() {
  const [email, setEmail] =
    useState('');

  const [message, setMessage] =
    useState<string | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  function handleEmailChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    setEmail(event.target.value);
  }

  async function handleSubmit(
    event: SyntheticEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setError(null);
      setMessage(null);

      const result =
        await forgotPassword(email);

      setMessage(result);
    }
    catch (caughtError) {
      if (caughtError instanceof Error) {
        setError(caughtError.message);
      }
      else {
        setError(
          'Nie udało się wysłać instrukcji resetu hasła.',
        );
      }
    }
    finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center px-6 py-8">
      <section className="flex flex-col gap-4 border border-gray-500 rounded-md w-full max-w-md p-6 bg-neutral-800">
        <h1 className="text-2xl font-bold">Resetowanie hasła</h1>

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
            E-mail
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              required
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? 'Wysyłanie...'
              : 'Wyślij link resetujący'}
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

