import { Link } from "react-router";
import { bodyTypeNames, type Car } from "../models/Car";
import { useCarUiStore } from "../store/useCarUiStore";
import { useAuthStore } from "../store/useAuthStore";
import starIcon from "../assets/Star.svg";
import starEmptyIcon from "../assets/StarEmpty.svg";
import { getYearFromDate } from "../utils/dateUtils";

interface CarCardProps {
  car: Car;
  onDelete?: (id: string) => void;
}

export default function CarCard({ car, onDelete }: CarCardProps) {
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.roles.includes("Admin") ?? false;

  const favoriteCarIdsByUser = useCarUiStore(
    (state) => state.favoriteCarIdsByUser,
  );

  const favoriteCarIds = user
    ? (favoriteCarIdsByUser[user.id] ?? [])
    : [];

  const isFavorite = favoriteCarIds.includes(car.id);
  const toggleFavorite = useCarUiStore((state) => state.toggleFavorite);

  const mainPhoto =
    car.photos?.find((photo) => photo.isMain) ?? car.photos?.[0];
  const year = getYearFromDate(car.productionDate);

  return (
    <div className="card h-100 shadow-sm">
      {mainPhoto ? (
        <img
          src={mainPhoto.url}
          alt={`${car.brand} ${car.model}`}
          className="card-img-top"
          style={{ height: "180px", objectFit: "cover" }}
        />
      ) : (
        <div
          className="card-img-top d-flex align-items-center justify-content-center bg-body-tertiary text-body-secondary border-bottom"
          style={{ height: "180px" }}
        >
          Brak zdjęcia
        </div>
      )}

      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <h3 className="card-title h5 mb-0">
            {car.brand} {car.model}{" "}
            {year && (
              <small className="text-body-secondary fs-6">({year})</small>
            )}
          </h3>

          <button
            type="button"
            onClick={() => {
              if (user) {
                toggleFavorite(user.id, car.id);
              }
            }}
            className={`btn btn-sm p-1 border-0 favorite-button ${isFavorite ? "active-favorite" : ""}`}
            title={isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
            aria-label={
              isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"
            }
          >
            <img
              src={isFavorite ? starIcon : starEmptyIcon}
              alt={isFavorite ? "Ulubione" : "Dodaj do ulubionych"}
              style={{ width: "20px", height: "20px", filter: "invert(1)" }}
            />
          </button>
        </div>

        <p className="card-text text-body-secondary mb-3">
          {bodyTypeNames[car.bodyType] ?? car.bodyType}
        </p>

        <div className="d-flex gap-2 mt-auto">
          <Link
            to={`/cars/${car.id}`}
            className="btn btn-outline-primary btn-sm flex-fill"
          >
            Szczegóły
          </Link>
          <Link
            to={`/cars/${car.id}/edit`}
            className="btn btn-outline-warning btn-sm flex-fill"
          >
            Edytuj
          </Link>
          {isAdmin && (
            <button
              type="button"
              onClick={() => onDelete?.(car.id)}
              className="btn btn-outline-danger btn-sm flex-fill"
            >
              Usuń
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
