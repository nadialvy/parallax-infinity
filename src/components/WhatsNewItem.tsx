export interface WhatsNewItemProps {
  image: string;
  type: string;
  title: string;
  url_direction: string;
}

export default function WhatsNewItem(props: WhatsNewItemProps) {
  return (
    <div className="bg-yellow-warm-100 w-[350px] lg:w-[387px] p-4 h-[493px] lg:h-[627px] flex flex-col">
      <img
        src={props.image}
        alt="first pict whats new"
        className="flex-shrink-0 max-lg:h-[287px]"
      />
      <div className="flex flex-col pt-4 flex-1">
        <div className="flex-1">
          <p className="text-yellow-900 uppercase font-semibold font-family-inter text-[14px]">
            {props.type}
          </p>
          <p className="text-[20px]/6 lg:text-[24px]/6 mt-3 text-yellow-warm-900 font-regular">
            {props.title}
          </p>
        </div>
        <div>
          <button
            onClick={() => (window.location.href = props.url_direction)}
            className="uppercase hover:bg-yellow-warm-300 hover:cursor-pointer transition-all duration-300 ease-in-out hover:shadow-md transform hover:-translate-y-1 text-yellow-warm italic text-[14px] border border-yellow-900 rounded-full w-full"
          >
            <div className="flex py-2 lg:py-3 items-center justify-between px-4">
              <p className="text-[12px] font-light lg:text-[16px]">See details</p>
              <img
                src="/icons/arrow.svg"
                alt="arrow"
                className="rotate-180 w-5 h-6"
              />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}