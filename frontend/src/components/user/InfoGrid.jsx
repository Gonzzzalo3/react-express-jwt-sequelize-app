import InfoCard from "./InfoCard";

function InfoGrid({ user, onEditField }) {
  // Lista de campos a mostrar
  const fields = [
    { key: "username", label: "Username", editable: true },
    { key: "email", label: "Email", editable: true },
    { key: "gender", label: "Gender", editable: true },
    { key: "birthdate", label: "Birthdate", editable: true },
    {
      key: "created_at",
      label: "Created at",
      editable: false,
      format: (v) => new Date(v).toLocaleDateString(), // Formato de fecha
    },
  ];

  return (
    <div className="flex flex-col w-full space-y-6">
      {fields.map(({ key, label, editable, format }) => (
        <InfoCard
          key={key}
          label={label}
          value={format ? format(user[key]) : user[key]}
          editable={editable}
          onEdit={() => onEditField(key)}
        />
      ))}
    </div>
  );
}

export default InfoGrid;