interface FormCheckboxGroupProps {
  label: string;
  options: string[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  required?: boolean;
}

export default function FormCheckboxGroup({
  label,
  options,
  selectedValues,
  onChange,
  required = false,
}: FormCheckboxGroupProps) {
  const handleCheckboxChange = (option: string) => {
    if (selectedValues.includes(option)) {
      onChange(selectedValues.filter((value) => value !== option));
    } else {
      onChange([...selectedValues, option]);
    }
  };

  return (
    <div className="w-full">
      <label className="block text-white uppercase text-[16px] lg:text-[26px]/8 mb-6">
        {label}
        {required && <span className="text-white ml-1">*</span>}
      </label>

      <div className="space-y-2">
        {options.map((option, index) => (
          <label key={index} className="flex items-center cursor-pointer group">
            <div className="relative">
              <input
                type="checkbox"
                checked={selectedValues.includes(option)}
                onChange={() => handleCheckboxChange(option)}
                className="sr-only"
              />
              <div
                className={`w-6 lg:w-5 h-6 lg:h-5 border-[1px] transition-all duration-200 ${
                  selectedValues.includes(option)
                    ? "bg-white border-white"
                    : "bg-transparent border-white/90 group-hover:border-white"
                }`}
              >
                {selectedValues.includes(option) && (
                  <img src="./icons/checkmark.svg" alt="check icon" />
                )}
              </div>
            </div>
            <span className="ml-4 text-white/80 group-hover:text-white transition-colors duration-200 font-family-inter text-[16px] lg:text-[18px] font-light">
              {option}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
