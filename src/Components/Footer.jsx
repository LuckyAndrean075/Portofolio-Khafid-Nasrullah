import Logo from "../../public/assets/logo1.svg";
function Footer() {
  return (
    <div className="mt-32 py-4 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center">
      <div className="logo items-center">
        <img src={Logo} alt="Logo Khafid Nasrullah" />
      </div>

      <div className="flex gap-7 md:-ml-32">
        <a href="#hero">Beranda</a>
        <a href="#pengalaman">Pengalaman</a>
        <a href="#sertifikat">sertifikat</a>
      </div>

      <div className="flex items-center gap-3">
        <a
          href="https://www.instagram.com/khafidhu_?igsh=MW14ZHFlbTNud3dubA=="
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="ri-instagram-fill ri-2x"></i>
        </a>
        <a
          href="https://wa.me/6287782717696"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="ri-whatsapp-fill ri-2x"></i>
        </a>
      </div>
    </div>
  );
}

export default Footer;
