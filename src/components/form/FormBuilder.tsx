import FormInput from "./FormInput";
import FormCheckboxGroup from "./FormCheckboxGroup";
import FormChoice from "./FormChoice";
import FormRow from "./FormRow";

export interface FormField {
  type: "input" | "checkbox" | "choice";
  id: string;
  label: string;
  required?: boolean;

  // For input type
  placeholder?: string;
  inputType?: "text" | "email" | "tel" | "textarea";
  description?: string;
  rows?: number; // For textarea

  // For checkbox and choice types
  options?: string[];

  // For choice type
  layout?: "horizontal" | "vertical";
}

export interface FormRowConfig {
  type: "row";
  fields: FormField[];
  gap?: "sm" | "md" | "lg";
}

type FormItem = FormField | FormRowConfig;

type FormValue = string | string[] | null;

export type { FormValue, FormItem };

interface FormBuilderProps {
  items: FormItem[];
  values: Record<string, FormValue>;
  onChange: (id: string, value: FormValue) => void;
  className?: string;
}

export default function FormBuilder({
  items,
  values,
  onChange,
  className = "",
}: FormBuilderProps) {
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

  const renderItem = (item: FormItem, index: number) => {
    if ("fields" in item) {
      // This is a FormRowConfig
      return (
        <FormRow
          key={`row-${index}`}
          fields={item.fields}
          values={values}
          onChange={onChange}
          gap={item.gap}
        />
      );
    } else {
      // This is a FormField
      return <div key={item.id}>{renderField(item)}</div>;
    }
  };

  return (
    <div className={`space-y-8 ${className}`}>
      {items.map((item, index) => renderItem(item, index))}
    </div>
  );
}

export { FormInput, FormCheckboxGroup, FormChoice, FormRow };
