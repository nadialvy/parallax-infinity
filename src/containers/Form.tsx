import { useState } from "react";
import FormBuilder, {
  type FormItem,
  type FormValue,
} from "../components/form/FormBuilder";

export default function Form() {
  const [formValues, setFormValues] = useState<Record<string, FormValue>>({});

  const handleFormChange = (id: string, value: FormValue) => {
    setFormValues((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const formFields: FormItem[] = [
    {
      type: "input",
      id: "interior_style",
      label:
        "What interior style would you like us to approach in your project?",
      placeholder: "ENTER YOUR PREFERRED STYLE",
      description:
        "For example – contemporary, classic, minimalist, eclectic, Mediterranean, etc.",
      required: false,
    },
    {
      type: "checkbox",
      id: "space_stage",
      label: "WHAT STAGE IS THE SPACE YOU WANT US TO TRANSFORM CURRENTLY IN?",
      options: [
        "A new space under construction",
        "The construction is complete, the space is empty and unused",
        "Partial remodeling of an already furnished space",
        "An inhabited space, undergoing full renovation",
      ],
      required: false,
    },
    {
      type: "choice",
      id: "project_scope",
      label: "DO YOU WANT A PROJECT FOR A SINGLE SPACE OR MULTIPLE SPACES?",
      options: ["A SINGLE SPACE", "MULTIPLE SPACES"],
      layout: "horizontal",
      required: false,
    },
    {
      type: "checkbox",
      id: "design_status",
      label:
        "HAVE YOU ALREADY STARTED THE DESIGN WITH ANOTHER DESIGNER OR ON YOUR OWN?",
      options: [
        "No, the project is at the beginning",
        "Yes, but I want a completely new approach from scratch",
        "Yes, I just want to continue what I have already started",
      ],
      required: false,
    },
    {
      type: "choice",
      id: "type_of_space",
      label: "What type of space do you want to transform?",
      options: ["HOUSE", "APARTMENT"],
      layout: "horizontal",
      required: false,
    },
    {
      type: "checkbox",
      id: "expectations",
      label:
        "What are your expectations from working with a luxury interior designer?",
      options: [
        "I want a fully transformed space, with a unique identity and consistency from concept to execution",
        "I only need support with specific elements (furniture, walls, lighting, etc.)",
      ],
      required: false,
    },
    {
      type: "input",
      id: "surface_area",
      label: "What is the surface area of the space you want to design?",
      placeholder: "ENTER THE SURFACE AREA",
      required: false,
    },
    {
      type: "choice",
      id: "project_estimate",
      label:
        "When do you estimate you would like the project implementation to begin?",
      options: ["AS SOON AS POSSIBLE", "IN 3-6 MONTHS", "> 6 MONTHS"],
      description: "This helps us plan the stages and resources accurately.",
      layout: "horizontal",
      required: false,
    },
    {
      type: "choice",
      id: "budget_estimate",
      label: "What is the estimated budget allocated for implementation?",
      options: ["€550–850 / SQM", "€850–1100 / SQM", "€1100 / SQM"],
      description:
        "By “implementation” we mean all costs involved in transforming the space: execution teams, construction materials, furniture, lighting fixtures, decorations, and other finishes.",
      layout: "horizontal",
      required: false,
    },
    {
      type: "row" as const,
      gap: "md" as const,
      fields: [
        {
          type: "input" as const,
          id: "first_name",
          label: "FIRST NAME",
          placeholder: "YOUR FIRST NAME",
          required: true,
        },
        {
          type: "input" as const,
          id: "last_name",
          label: "LAST NAME",
          placeholder: "YOUR LAST NAME",
          required: true,
        },
      ],
    },
    {
      type: "input",
      id: "email",
      label: "EMAIL",
      placeholder: "YOUR EMAIL ADDRESS",
      required: true,
    },
    {
      type: "input",

      id: "phone",
      label: "PHONE",
      placeholder: "A NUMBER WE CAN REACH YOU AT ",
      required: true,
    },
    {
      type: "input",
      id: "location",
      label: "LOCATION",
      placeholder: "WHERE IS YOUR PROJECT LOCATED?",
      required: true,
    },
    {
      type: "input",
      inputType: "textarea",
      rows: 6,
      id: "additional_info",
      label:
        "How do you envision your design style, and what should we know about you or your space to create a project that truly represents you?",
      placeholder: "BRIEFLY DESCRIBE YOUR PROJECT",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formValues);
  };

  return (
    <div className="bg-primary-brown flex flex-col items-start min-h-screen w-full">
      <div className="flex items-center lg:py-12 px-6 justify-between w-full">
        <h2 className="max-w-[600px] max-lg:-mt-12 capitalize font-regular w-full lg:w-1/2 text-[44px]/12 lg:text-7xl/18 text-white">
          Fill in the form below and we’ll get back to you within 24h
        </h2>
        <img src="/images/sofa.webp" alt="sofa" className="hidden lg:block lg:w-[500px]" />
      </div>
      {/* form */}
      <div className="w-full mx-auto px-6 object-left">
        <div className="w-full lg:max-w-[60%]">
          <form onSubmit={handleSubmit}>
            <FormBuilder
              items={formFields}
              values={formValues}
              onChange={handleFormChange}
              className="space-y-12"
            />

            <div className="my-16 flex justify-end">
              <button
                type="submit"
                className="px-8 py-2 text-yellow-warm-900 flex items-center justify-between bg-yellow-warm-100 hover:bg-yellow-warm-300 hover:cursor-pointer transition-all duration-300 ease-in-out hover:shadow-md transform hover:-translate-y-1 italic rounded-full w-full font-light font-family-inter"
              >
                <p>Submit</p>
                <img src="/icons/arrow.svg" alt="arrow" className="rotate-180" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
