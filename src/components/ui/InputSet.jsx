// src/components/ui/Input.jsx
export default function Input({
  label,
  error,
  type = "text",
  placeholder,
  register,
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        {...register}
        className="border rounded px-3 py-2 focus:ring focus:outline-none"
      />
      {error && <span className="text-red-500 text-xs">{error}</span>}
    </div>
  );
}
