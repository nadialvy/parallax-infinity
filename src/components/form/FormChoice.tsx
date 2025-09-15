interface FormChoiceProps {
  label: string;
  options: string[];
  selectedValue: string | null;
  onChange: (value: string) => void;
  required?: boolean;
  layout?: "horizontal" | "vertical";
}

export default function FormChoice({
  label,
  options,
  selectedValue,
  onChange,
  required = false,
  layout = "horizontal",
}: FormChoiceProps) {
  return (
    <div className="w-full">
      <label className="block text-[26px]/8 text-white font-regular mb-6 font-family-inter">
        {label}
        {required && <span className="text-white ml-1">*</span>}
      </label>

      <div
        className={`${
          layout === "horizontal"
            ? "flex flex-wrap gap-4"
            : "flex flex-col space-y-4"
        }`}
      >
        {options.map((option, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onChange(option)}
            className={`px-8 py-4 rounded-xl bg-primary-beige/5 hover:cursor-pointer border-2 transition-all duration-200 font-family-inter ${
              selectedValue === option
                ? "bg-white text-black border-white"
                : "bg-transparent text-center font-light text-white/75 border-white/40 hover:border-white/60 hover:bg-white/5"
            } ${layout === "vertical" ? "w-full text-center" : "flex-1 text-center min-w-0"}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
