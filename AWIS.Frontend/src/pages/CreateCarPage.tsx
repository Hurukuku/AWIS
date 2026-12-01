import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import type { CarFormValues } from "../models/CarFormValues";
import { createCar, getFeatures } from "../services/carService";
import { queryKeys } from "../queries/queryKeys";

export default function CreateCarPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CarFormValues>({
    defaultValues: {
      brand: "",
      model: "",
      doorsNumber: 5,
      luggageCapacity: 400,
      engineCapacity: 1600,
      fuelType: 0,
      productionDate: "",
      averageFuelConsumption: 6.5,
      bodyType: 0,
      featureIds: [],
    },
  });

  const {
    data: features = [],
    isPending: featuresPending,
    isError: featuresIsError,
    error: featuresError,
  } = useQuery({
    queryKey: queryKeys.features,
    queryFn: ({ signal }) => getFeatures(signal),
  });

  const createMutation = useMutation({
    mutationFn: createCar,
    onSuccess: (createdCar) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.cars,
      });

      navigate(`/cars/${createdCar.id}`);
    },
  });

  function onSubmit(values: CarFormValues) {
    createMutation.mutate(values);
  }

  return (
    <section className="container py-4" style={{ maxWidth: "760px" }}>
      <h1 className="mb-4">Dodaj samochód</h1>

      {createMutation.isError && (
        <p className="alert alert-danger">{createMutation.error.message}</p>
      )}

      <form className="card p-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Marka */}
        <div className="mb-3">
          <label htmlFor="brand" className="form-label">
            Marka
          </label>
          <input
            id="brand"
            className="form-control"
            placeholder="np. Toyota"
            {...register("brand", {
              required: "Marka jest wymagana",
              minLength: {
                value: 2,
                message: "Marka musi mieć co najmniej 2 znaki",
              },
              maxLength: {
                value: 50,
                message: "Marka może mieć maksymalnie 50 znaków",
              },
            })}
          />
          {errors.brand && (
            <p className="text-danger mb-0 mt-1">{errors.brand.message}</p>
          )}
        </div>

        {/* Model */}
        <div className="mb-3">
          <label htmlFor="model" className="form-label">
            Model
          </label>
          <input
            id="model"
            className="form-control"
            placeholder="np. Corolla"
            {...register("model", {
              required: "Model jest wymagany",
              maxLength: {
                value: 50,
                message: "Model może mieć maksymalnie 50 znaków",
              },
            })}
          />
          {errors.model && (
            <p className="text-danger mb-0 mt-1">{errors.model.message}</p>
          )}
        </div>

        {/* Liczba drzwi */}
        <div className="mb-3">
          <label htmlFor="doorsNumber" className="form-label">
            Liczba drzwi
          </label>
          <input
            id="doorsNumber"
            className="form-control"
            type="number"
            {...register("doorsNumber", {
              valueAsNumber: true,
              required: "Podaj liczbę drzwi",
              validate: (value) =>
                !Number.isNaN(value) || "Podaj liczbę drzwi",
              min: {
                value: 2,
                message: "Minimum 2 drzwi",
              },
              max: {
                value: 5,
                message: "Maksimum 5 drzwi",
              },
            })}
          />
          {errors.doorsNumber && (
            <p className="text-danger mb-0 mt-1">
              {errors.doorsNumber.message}
            </p>
          )}
        </div>

        {/* Pojemność bagażnika */}
        <div className="mb-3">
          <label htmlFor="luggageCapacity" className="form-label">
            Pojemność bagażnika [l]
          </label>
          <input
            id="luggageCapacity"
            className="form-control"
            type="number"
            {...register("luggageCapacity", {
              valueAsNumber: true,
              required: "Podaj pojemność bagażnika",
              validate: (value) =>
                !Number.isNaN(value) || "Podaj pojemność bagażnika",
              min: {
                value: 0,
                message: "Wartość nie może być ujemna",
              },
            })}
          />
          {errors.luggageCapacity && (
            <p className="text-danger mb-0 mt-1">
              {errors.luggageCapacity.message}
            </p>
          )}
        </div>

        {/* Pojemność silnika */}
        <div className="mb-3">
          <label htmlFor="engineCapacity" className="form-label">
            Pojemność silnika [cm³]
          </label>
          <input
            id="engineCapacity"
            className="form-control"
            type="number"
            {...register("engineCapacity", {
              valueAsNumber: true,
              required: "Podaj pojemność silnika",
              validate: (value) =>
                !Number.isNaN(value) || "Podaj pojemność silnika",
              min: {
                value: 1,
                message: "Wartość musi być dodatnia",
              },
            })}
          />
          {errors.engineCapacity && (
            <p className="text-danger mb-0 mt-1">
              {errors.engineCapacity.message}
            </p>
          )}
        </div>

        {/* Paliwo */}
        <div className="mb-3">
          <label htmlFor="fuelType" className="form-label">
            Rodzaj paliwa
          </label>
          <select
            id="fuelType"
            className="form-select"
            {...register("fuelType", {
              valueAsNumber: true,
            })}
          >
            <option value="0">Petrol</option>
            <option value="1">Diesel</option>
            <option value="2">Hybrid</option>
            <option value="3">Electric</option>
            <option value="4">LPG</option>
          </select>
        </div>

        {/* Data produkcji */}
        <div className="mb-3">
          <label htmlFor="productionDate" className="form-label">
            Data produkcji
          </label>
          <input
            id="productionDate"
            className="form-control"
            type="date"
            {...register("productionDate", {
              required: "Podaj datę produkcji",
            })}
          />
          {errors.productionDate && (
            <p className="text-danger mb-0 mt-1">
              {errors.productionDate.message}
            </p>
          )}
        </div>

        {/* Spalanie */}
        <div className="mb-3">
          <label htmlFor="averageFuelConsumption" className="form-label">
            Średnie spalanie [l/100 km]
          </label>
          <input
            id="averageFuelConsumption"
            className="form-control"
            type="number"
            step="0.1"
            {...register("averageFuelConsumption", {
              valueAsNumber: true,
              required: "Podaj średnie spalanie",
              validate: (value) =>
                !Number.isNaN(value) || "Podaj średnie spalanie",
              min: {
                value: 0.1,
                message: "Wartość musi być dodatnia",
              },
            })}
          />
          {errors.averageFuelConsumption && (
            <p className="text-danger mb-0 mt-1">
              {errors.averageFuelConsumption.message}
            </p>
          )}
        </div>

        {/* Nadwozie */}
        <div className="mb-3">
          <label htmlFor="bodyType" className="form-label">
            Typ nadwozia
          </label>
          <select
            id="bodyType"
            className="form-select"
            {...register("bodyType", {
              valueAsNumber: true,
            })}
          >
            <option value="0">Hatchback</option>
            <option value="1">Sedan</option>
            <option value="2">Kombi</option>
            <option value="3">SUV</option>
            <option value="4">Roadster</option>
          </select>
        </div>

        {/* Wyposażenie */}
        <div className="mb-4">
          <label className="form-label">Wyposażenie</label>
          {featuresPending ? (
            <p className="mb-0">Ładowanie wyposażenia...</p>
          ) : featuresIsError ? (
            <p className="text-danger mb-0">{featuresError.message}</p>
          ) : (
            <div className="row">
              {features.map((feature) => (
                <div className="col-md-6" key={feature.id}>
                  <label className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value={feature.id}
                      {...register("featureIds")}
                    />
                    <span className="form-check-label">{feature.name}</span>
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Przyciski */}
        <div className="d-flex gap-2">
          <button
            className="btn btn-primary"
            type="submit"
            disabled={createMutation.isPending}
          >
            {createMutation.isPending ? "Zapisywanie..." : "Dodaj samochód"}
          </button>
          <Link className="btn btn-secondary" to="/cars">
            Anuluj
          </Link>
        </div>
      </form>
    </section>
  );
}
