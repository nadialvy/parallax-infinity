export type navbarType = {
  text: string;
  redirect_link: string;
};

export default function Footer() {
  const navbarData: navbarType[] = [
    {
      text: "HOMEPAGE",
      redirect_link: "#",
    },
    {
      text: "ABOUT US",
      redirect_link: "#",
    },
    {
      text: "portfolio",
      redirect_link: "#",
    },
    {
      text: "our services",
      redirect_link: "#",
    },
    {
      text: "media & awards",
      redirect_link: "#",
    },
  ];
  return (
    <div className="h-screen w-full bg-primary-beige px-5 lg:px-10 py-10 lg:py-6">
      <div className="flex max-lg:flex-col max-lg:items-start max-lg:gap-y-3 w-full justify-between items-center">
        {navbarData.map((data, index) => {
          return (
            <a key={index} href={data.redirect_link}>
              <p className="font-regular text-primary-brown text-[14px] uppercase relative inline-block px-2 after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:right-0 after:h-[0.7px] after:bg-current hover:cursor-pointer hover:-translate-y-1 transform transition-all duration-300">
                {data.text}
              </p>
            </a>
          );
        })}
      </div>
      <div className="grid grid-cols-3 lg:grid-cols-5 w-full gap-x-4 mt-6 justify-between items-center">
        <img
          src="/images/work/desktop/serenity-desktop.webp"
          alt="serenity"
          className="h-32 w-full object-cover"
        />
        <img
          src="/images/work/desktop/lume-desktop.webp"
          alt="lume"
          className="h-32 w-full object-cover"
        />
        <img
          src="/images/footer/tv.webp"
          alt="tv"
          className="h-32 w-full object-cover"
        />
        <img
          src="/images/work/desktop/elysian-desktop.webp"
          alt="elysian"
          className="h-32 max-lg:hidden w-full object-cover"
        />
        <img
          src="/images/work/desktop/noir-desktop.webp"
          alt="noir"
          className="h-32 max-lg:hidden w-full object-cover"
        />
      </div>

      <p className="mt-12 max-lg:-ml-2 lg:mt-[162px] lg:text-[clamp(80px,12vw,180px)]/[0.8] text-[clamp(100px,12vw,10px)]/[0.8] font-bold italic text-primary-brown/2 lg:whitespace-nowrap">
        Anith <br />
        Design <br className="hidden max-lg:block" /> Studio
      </p>
      <div className="flex flex-col lg:flex-row w-full justify-between items-start max-lg:gap-y-4 lg:items-center mt-6">
        <p className="font-regular text-primary-brown text-[14px] uppercase relative inline-block px-2 after:content-[''] after:absolute after:bottom-[-3px] after:left-0 after:right-0 after:h-[0.7px] after:bg-current">
          hello@anithdesign.com
        </p>
        <p className="font-regular text-primary-brown text-[14px] uppercase relative inline-block px-2 after:content-[''] after:absolute after:bottom-[-3px] after:left-0 after:right-0 after:h-[0.6px] after:bg-current">
          © 2025 Anith Design Studio
        </p>
      </div>
    </div>
  );
}
