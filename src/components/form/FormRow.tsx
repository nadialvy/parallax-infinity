import FormInput from "./FormInput";
import FormCheckboxGroup from "./FormCheckboxGroup";
import FormChoice from "./FormChoice";
import { type FormField, type FormValue } from "./FormBuilder";

interface FormRowProps {
  fields: FormField[];
  values: Record<string, FormValue>;
  onChange: (id: string, value: FormValue) => void;
  gap?: "sm" | "md" | "lg";
}

export default function FormRow({
  fields,
  values,
  onChange,
  gap = "md",
}: FormRowProps) {
  const gapClasses = {
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
  };

  const getGridCols = (fieldCount: number) => {
    switch (fieldCount) {
      case 2:
        return "grid-cols-1 md:grid-cols-2";
      case 3:
        return "grid-cols-1 md:grid-cols-3";
      case 4:
        return "grid-cols-1 md:grid-cols-4";
      default:
        return "grid-cols-1 md:grid-cols-2";
    }
  };

  const renderField = (field: FormField) => {
    const value = values[field.id];

    switch (field.type) {
      case "input":
        return (
          <FormInput
            label={field.label}
            placeholder={field.placeholder || ""}
            type={field.inputType || "text"}
            value={typeof value === "string" ? value : ""}
            onChange={(newValue) => onChange(field.id, newValue)}
            description={field.description}
            required={field.required}
            rows={field.rows}
          />
        );

      case "checkbox":
        return (
          <FormCheckboxGroup
            label={field.label}
            options={field.options || []}
            selectedValues={Array.isArray(value) ? value : []}
            onChange={(newValues) => onChange(field.id, newValues)}
            required={field.required}
          />
        );

      case "choice":
        return (
          <FormChoice
            label={field.label}
            options={field.options || []}
            selectedValue={typeof value === "string" ? value : null}
            onChange={(newValue) => onChange(field.id, newValue)}
            required={field.required}
            layout={field.layout}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className={`grid ${getGridCols(fields.length)} ${gapClasses[gap]}`}>
      {fields.map((field) => (
        <div key={field.id} className="w-full">
          {renderField(field)}
        </div>
      ))}
    </div>
  );
}
