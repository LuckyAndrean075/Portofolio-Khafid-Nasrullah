import { useState, useEffect } from "react";
import Logo from "../../public/assets/logo1.svg";
const Navbar = () => {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setActive(true);
      } else {
        setActive(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div className="navbar py-7 flex items-center justify-between">
      <div className="logo">
        <img src={Logo} alt="Logo Khafid Nasrullah" />
      </div>
      <ul
        className={` menu flex items-center 
    px-2 py-4 md:px-0 md:py-0
    gap-3 md:gap-10
    md:static md:opacity-100 md:translate-x-0
    fixed left-0 md:left-auto w-full md:w-auto justify-center  md:justify-star z-50 transition-all duration-300
    ${active ? "top-0 opacity-100" : "-top-20 opacity-0"}
    bg-white/30 backdrop-blur-md rounded-b-2xl 
    md:bg-transparent md:backdrop-blur-0 md:rounded-none`}
      >
        <li>
          <a href="#hero" className="md:text-lg text-base font-medium ">
            Beranda
          </a>
        </li>
        <li>
          <a href="#pengalaman" className="md:text-lg text-base font-medium">
            Pengalaman
          </a>
        </li>
        <li>
          <a href="#sertifikat" className="md:text-lg text-base font-medium">
            Sertifikat
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
