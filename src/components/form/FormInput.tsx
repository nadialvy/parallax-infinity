interface FormInputProps {
  label: string;
  placeholder: string;
  type?: "text" | "email" | "tel" | "textarea";
  value: string;
  onChange: (value: string) => void;
  description?: string;
  required?: boolean;
  rows?: number; // For textarea
}

export default function FormInput({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  description,
  required = false,
  rows = 4,
}: FormInputProps) {
  const baseClasses =
    "w-full px-6 font-light border bg-white/10 border-white/80 rounded-xl text-white placeholder:text-white/90 focus:border-white/90 focus:outline-none transition-colors duration-200 font-family-inter";

  return (
    <div className="w-full">
      <label className="block text-white text-[16px] lg:text-[26px]/8 font-regular mb-4 uppercase">
        {label}
        {required && <span className="text-white ml-1">*</span>}
      </label>

      {type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          className={`${baseClasses} py-6 resize-none`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${baseClasses} py-4 lg:py-6`}
        />
      )}

      {description && (
        <p className="mt-3 text-white/60 text-sm font-light font-family-inter">
          {description}
        </p>
      )}
    </div>
  );
}
