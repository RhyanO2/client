import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Input from "../../components/ui/InputSet";

const schema = z.object({
  placa: z.string().min(1, "Placa obrigatória"),
  chassi: z.string().min(1, "Chassi obrigatório"),
  modelo: z.string().min(1, "Modelo obrigatório"),
});

export default function GenericForm({ initialData, onSubmit, onClose }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: initialData ?? {},
  });

  function submit(data) {
    onSubmit(data);
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 className="text-lg font-bold mb-4">
          {initialData ? "Editar" : "Novo"} Carro
        </h2>
        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          <Input
            label="Placa"
            placeholder="Digite a placa"
            register={register("placa")}
            error={errors.placa?.message}
          />
          <Input
            label="Chassi"
            placeholder="Digite o chassi"
            register={register("chassi")}
            error={errors.chassi?.message}
          />
          <Input
            label="Modelo"
            placeholder="Digite o modelo"
            register={register("modelo")}
            error={errors.modelo?.message}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 border rounded"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-3 py-2 bg-green-600 text-white rounded"
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
