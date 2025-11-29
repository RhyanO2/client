import { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import GenericForm from "./Formulario";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { FiTrash2, FiEdit, FiSettings } from "react-icons/fi";
import { Plus } from "lucide-react";
import TableComponent from "@/components/layout/Table";
import api from "@/service/api";

function FilterGrid({ fields, onFilter }) {
  const methods = useForm();
  const { register } = methods;

  return (
    <FormProvider {...methods}>
      <form className="mb-6 rounded-lg shadow-custom p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {fields.map((field, idx) => (
            <div key={idx} className="flex flex-col">
              <label className="font-semibold mb-1">{field.label}</label>
              <input
                {...register(field.name, {
                  onChange: (e) => onFilter({ [field.name]: e.target.value }),
                })}
                type="text"
                className="border rounded px-3 py-2"
                placeholder={field.placeholder || ""}
              />
            </div>
          ))}
        </div>
      </form>
    </FormProvider>
  );
}

export default function Carros() {
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const actions = ["edit","delete"];


  // Carregar veículos da API
  async function fetchVehicles() {
    try {
      const { data } = await api.get("/carros");// busca de /carros
      setVehicles(data);// armazena a resposta de data
      setFilteredVehicles(data);//filtro do carro
    } catch (err) {
      console.error("Erro ao buscar veículos:", err);
    }
  }

  useEffect(() => {
    fetchVehicles();//aparece toda vez que acessa a apgina
  }, []);

  async function handleCreate(data) {
    try {
      await api.post("/carros", data);
      fetchVehicles();
      setShowForm(false);
    } catch (err) {
      console.error("Erro ao criar veículo:", err);
    }
  }

  async function handleEdit(data) {
    if (!editing) return;
    try {
      await api.put(`/carros/${editing.id_carro}`, data);
      fetchVehicles();
      setEditing(null);
      setShowForm(false);
    } catch (err) {
      console.error("Erro ao editar veículo:", err);
    }
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/carros/${id}`);
      fetchVehicles();
    } catch (err) {
      console.error("Erro ao deletar veículo:", err);
    }
  }

  function handleFilter(filters) {
    const { chassi = "", modelo = "" } = filters;
    const filtered = vehicles.filter(
      (v) =>
        v.chassi.toLowerCase().includes(chassi.toLowerCase()) &&
        v.modelo.toLowerCase().includes(modelo.toLowerCase())
    );
    setFilteredVehicles(filtered);
  }

  const rows = filteredVehicles.map((v) => [
    v.placa,
    v.chassi,
    v.modelo,
    <div key={v.id_carro} className="flex gap-2 flex-wrap text-sm sm:text-base">
      {actions.includes("edit") && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setEditing(v);
            setShowForm(true);
          }}
          className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
        >
          <FiEdit className="h-4 w-4" /> Editar
        </Button>
      )}
      {actions.includes("delete") && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleDelete(v.id_carro)}
          className="flex items-center gap-1 text-red-600 hover:text-red-800"
        >
          <FiTrash2 className="h-4 w-4" /> Excluir
        </Button>
      )}
      {actions.includes("manage") && (
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-1 text-green-600 hover:text-green-800"
        >
          <FiSettings className="h-4 w-4" /> Gerenciar
        </Button>
      )}
    </div>,
  ]);

  return (
    <div className="p-4 sm:p-2">
      <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4">
        Veículos
      </h2>

      <FilterGrid
        fields={[
          { type: "text", name: "chassi", label: "Chassi" },
          { type: "text", name: "modelo", label: "Modelo" },
        ]}
        onFilter={handleFilter}
      />

      <div className="flex w-full justify-end">
        <Button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
          variant="outline"
          className="mb-4 bg-green-600 text-white hover:bg-green-800 hover:text-white hover:cursor-pointer"
        >
          <Plus />
          Novo Veículo
        </Button>
      </div>

      <div className="overflow-x-auto ">
        <TableComponent
          headers={["Placa", "Chassi", "Modelo", "Ações"]}
          rows={rows}
        />
      </div>

      <div className="mt-4 flex justify-center">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Anterior
              </PaginationPrevious>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink isActive>{page}</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" onClick={() => setPage((p) => p + 1)}>
                Próximo
              </PaginationNext>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>

      {showForm && (
        <GenericForm
          initialData={editing}
          onClose={() => setShowForm(false)}
          onSubmit={editing ? handleEdit : handleCreate}
        />
      )}
    </div>
  );
}
