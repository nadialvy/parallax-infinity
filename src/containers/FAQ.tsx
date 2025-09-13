import FAQItem from "../components/FAQItem";

const faqData = [
  {
    id: 1,
    question: "What kind of projects do we work on?",
    answer:
      "We work on a diverse range of interior design projects, including private residences, apartments, offices, retail spaces, and hospitality venues. Each project is tailored to reflect the client's vision while maintaining our signature balance of comfort, functionality, and timeless elegance.",
  },
  {
    id: 2,
    question: "How long does it usually take to complete a project?",
    answer: "Answer no 2.",
  },
  {
    id: 3,
    question: "Do we provide customized design solutions?",
    answer: "Answer no 3.",
  },
  {
    id: 4,
    question: "Can we integrate existing furniture into a new design?",
    answer: "Answer no 4.",
  },
  {
    id: 5,
    question: "What is our process for starting a project?",
    answer:
      "We work on a diverse range of interior design projects, including private residences, apartments, offices, retail spaces, and hospitality venues. Each project is tailored to reflect the client's vision while maintaining our signature balance of comfort, functionality, and timeless elegance.",
  },
];

export default function FAQ() {
  return (
    <div className="px-6 min-h-screen bg-primary-beige gap-x-12 w-full flex items-center justify-between pt-20">
      <div className="w-full lg:w-4/6">
        <h1 className="text-[44px]/13 lg:text-[56px]/13 text-yellow-warm-900 ">
          Frequently Asked Questions
        </h1>
        <div className="my-12">
          {faqData.map((faq) => (
            <FAQItem key={faq.id} question={faq.question} answer={faq.answer} />
          ))}
          <hr className="border-t-[1.6px] border-dashed border-yellow-warm-900" />
        </div>
        <div className="pb-12">
          <p className="font-family-inter font-light">
            Still have questions? Visit our information page or contact us at{" "}
            <br className="hidden md:block" />
            <a
              href="mailto:customer@anithdesign.com"
              className="font-semibold hover:cursor-pointer"
            >
              customer@anithdesign.com
            </a>{" "}
            — we'll be glad to assist.
          </p>
        </div>
      </div>
      <div className="hidden lg:block lg:w-2/6">
        <img
          src="/images/faq.webp"
          alt="faq"
          className="w-[85%] mb-12 ml-auto"
        />
      </div>
    </div>
  );
}
