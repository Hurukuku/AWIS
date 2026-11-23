import {
  useState,
  type ChangeEvent,
  type SyntheticEvent,
} from 'react';

import {
  Link,
} from 'react-router';

import {
  register,
} from '../services/authService';

export default function RegisterPage() {
  const [userName, setUserName] =
    useState('');

  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  const [message, setMessage] =
    useState<string | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  function handleUserNameChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    setUserName(event.target.value);
  }

  function handleEmailChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    setEmail(event.target.value);
  }

  function handlePasswordChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    setPassword(event.target.value);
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
        await register({
          userName,
          email,
          password,
        });

      setMessage(result);
    }
    catch (caughtError) {
      if (caughtError instanceof Error) {
        setError(caughtError.message);
      }
      else {
        setError(
          'Nie udało się zarejestrować.',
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
        <h1 className="text-2xl font-bold">Rejestracja</h1>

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
            Nazwa użytkownika
            <input
              type="text"
              value={userName}
              onChange={handleUserNameChange}
              required
            />
          </label>

          <label>
            E-mail
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              required
            />
          </label>

          <label>
            Hasło
            <input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              required
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? 'Rejestrowanie...'
              : 'Zarejestruj'}
          </button>
        </form>

        <p className="text-sm text-gray-300">
          Masz już konto?{' '}
          <Link to="/login" className="text-blue-400 hover:underline">
            Zaloguj się
          </Link>
        </p>
      </section>
    </div>
  );
}

