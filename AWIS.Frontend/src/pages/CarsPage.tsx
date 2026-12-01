import { Link } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import CarCard from "../components/CarCard";
import Loading from "../components/Loading";
import { deleteCar, getCars } from "../services/carService";
import { useCarUiStore } from "../store/useCarUiStore";
import { useAuthStore } from "../store/useAuthStore";
import { queryKeys } from "../queries/queryKeys";

export default function CarsPage() {
  const queryClient = useQueryClient();

  const {
    data: cars = [],
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: queryKeys.cars,
    queryFn: ({ signal }) => getCars(signal),
  });

  const user = useAuthStore((state) => state.user);

  const searchTerm = useCarUiStore((state) => state.searchTerm);
  const setSearchTerm = useCarUiStore((state) => state.setSearchTerm);
  const showFavoritesOnly = useCarUiStore((state) => state.showFavoritesOnly);
  const setShowFavoritesOnly = useCarUiStore(
    (state) => state.setShowFavoritesOnly,
  );
  const favoriteCarIdsByUser = useCarUiStore(
    (state) => state.favoriteCarIdsByUser,
  );
  const removeFavorite = useCarUiStore((state) => state.removeFavorite);

  const favoriteCarIds = user
    ? (favoriteCarIdsByUser[user.id] ?? [])
    : [];

  const deleteMutation = useMutation({
    mutationFn: deleteCar,
    onSuccess: (_data, deletedCarId) => {
      if (user) {
        removeFavorite(user.id, deletedCarId);
      }

      queryClient.invalidateQueries({
        queryKey: queryKeys.cars,
      });
    },
  });

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const visibleCars = cars.filter((car) => {
    const matchesSearch =
      car.brand.toLowerCase().includes(normalizedSearch) ||
      car.model.toLowerCase().includes(normalizedSearch);

    const matchesFavorite =
      !showFavoritesOnly || favoriteCarIds.includes(car.id);

    return matchesSearch && matchesFavorite;
  });

  function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Czy na pewno chcesz usunąć ten samochód?",
    );

    if (!confirmed) {
      return;
    }

    deleteMutation.mutate(id);
  }

  if (isPending) {
    return <Loading message="Ładowanie samochodów..." />;
  }

  if (isError) {
    return (
      <section className="container py-4">
        <h1 className="mb-3">Samochody</h1>
        <p className="alert alert-danger">{error.message}</p>
      </section>
    );
  }

  return (
    <section className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Samochody</h1>
        <Link to="/cars/new" className="btn btn-success">
          + Dodaj samochód
        </Link>
      </div>

      {deleteMutation.isError && (
        <p className="alert alert-danger">{deleteMutation.error.message}</p>
      )}

      <div className="cars-toolbar row g-3 align-items-center mb-3">
        <div className="col-md-8">
          <input
            type="search"
            className="form-control"
            placeholder="Szukaj po marce lub modelu..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
        <div className="col-md-4">
          <label className="favorite-filter form-check mb-0">
            <input
              type="checkbox"
              className="form-check-input"
              checked={showFavoritesOnly}
              onChange={(event) => setShowFavoritesOnly(event.target.checked)}
            />
            <span className="form-check-label">Tylko ulubione</span>
          </label>
        </div>
      </div>

      <p className="text-body-secondary mb-4">
        Wyświetlono: {visibleCars.length} z {cars.length}
      </p>

      {cars.length === 0 ? (
        <p className="text-body-secondary">Brak samochodów w bazie danych.</p>
      ) : visibleCars.length === 0 ? (
        <p className="text-body-secondary">
          Brak samochodów spełniających kryteria.
        </p>
      ) : (
        <div className="row g-3">
          {visibleCars.map((car) => (
            <div className="col-12 col-md-6 col-lg-4" key={car.id}>
              <CarCard car={car} onDelete={handleDelete} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
