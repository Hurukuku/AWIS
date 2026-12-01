import {
  useRef,
  useState,
  type ChangeEvent,
  type SyntheticEvent,
} from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadCarPhoto } from "../services/carService";
import { queryKeys } from "../queries/queryKeys";

interface Props {
  carId: string;
}

export default function CarPhotoUpload({ carId }: Props) {
  const queryClient = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadMutation = useMutation({
    mutationFn: (selectedFile: File) => uploadCarPhoto(carId, selectedFile),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.car(carId),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.cars,
      });

      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
  });

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0] ?? null;
    setFile(selectedFile);
    if (uploadMutation.isError) {
      uploadMutation.reset();
    }
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      return;
    }

    uploadMutation.mutate(file);
  }

  return (
    <form className="card p-3 mt-3" onSubmit={handleSubmit}>
      <h2 className="h5">Dodaj zdjęcie</h2>

      <input
        ref={fileInputRef}
        className="form-control"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
      />

      <button
        type="submit"
        className="btn btn-primary mt-3"
        disabled={!file || uploadMutation.isPending}
      >
        {uploadMutation.isPending ? "Wysyłanie..." : "Wyślij zdjęcie"}
      </button>

      {uploadMutation.isError && (
        <p className="text-danger mt-2 mb-0">
          {uploadMutation.error.message || "Nie udało się wysłać zdjęcia."}
        </p>
      )}
    </form>
  );
}
