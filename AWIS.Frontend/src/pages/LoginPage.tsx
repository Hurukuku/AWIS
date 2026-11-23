import {
  useState,
  type ChangeEvent,
  type SyntheticEvent,
} from 'react';

import {
  Link,
  useNavigate,
} from 'react-router';

import {
  login,
} from '../services/authService';

import {
  useAuthStore,
} from '../store/useAuthStore';

export default function LoginPage() {
  const navigate = useNavigate();

  const setUser =
    useAuthStore(
      (state) => state.setUser,
    );

  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  const [error, setError] =
    useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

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

      const user =
        await login({
          email,
          password,
        });

      setUser(user);

      navigate('/cars');
    }
    catch (caughtError) {
      if (caughtError instanceof Error) {
        setError(caughtError.message);
      }
      else {
        setError(
          'Nie udało się zalogować.',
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
        <h1 className="text-2xl font-bold">Logowanie</h1>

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
              ? 'Logowanie...'
              : 'Zaloguj'}
          </button>
        </form>

        <p className="text-sm text-gray-300">
          <Link to="/forgot-password" className="text-blue-400 hover:underline">
            Nie pamiętasz hasła?
          </Link>
        </p>

        <p className="text-sm text-gray-300">
          Nie masz konta?{' '}
          <Link to="/register" className="text-blue-400 hover:underline">
            Zarejestruj się
          </Link>
        </p>
      </section>
    </div>
  );
}

