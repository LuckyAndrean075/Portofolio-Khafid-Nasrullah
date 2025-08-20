import React from "react";
import DataImage from "./data";
import { listTools, listProyek } from "./data";
import Foto from "../public/assets/hero-img.webp"; // Ganti dengan path gambar kamu

function App() {
  return (
    <>
      <div
        id="hero"
        className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1"
      >
        <div className="animate__animated animate__fadeInUp animate__delay-1s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img
              src={DataImage.HeroImage}
              alt="Hero Image"
              className="w-10 rounded-md"
            />
            <q>Berani Maju Semakin Sukses</q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">
            Hi, Khafid Nasrullah
          </h1>
          <p className="text-base/loose mb-6 opacity-50">
            Saya adalah lulusan jurusan Akuntansi dari STIEKIA BOJONEGORO dengan
            latar belakang pendidikan yang kuat di bidang keuangan dan
            pembukuan. Selain keahlian utama dalam akuntansi, saya juga memiliki
            kemampuan profesional dalam desain dan pengolahan data menggunakan
            Microsoft Office, terutama Excel, Word, dan PowerPoint yang saya
            dapat dari pelatihan Practical Office Advance di BLK BOJONEGORO.
            Saya terbiasa bekerja secara detail dan tepat waktu, serta mampu
            menyesuaikan diri dengan kebutuhan pekerjaan di berbagai bidang.
          </p>
          <div className="flex items-center sm:gap-4 gap-2">
            <a
              href="https://drive.google.com/file/d/1i50pitUQsL6xOP9EDR1OZt0tbQ5T912N/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-600"
            >
              Download CV <i className="ri-download-line ri-lg"></i>
            </a>
          </div>
        </div>
        <img
          src={DataImage.HeroImage}
          alt="Hero Image"
          className="w-[500px] md:ml-auto animate__animated animate__fadeInUp animate__delay-2s"
        />
      </div>

      <div id="tentang" className="tentang mt-32 py-10">
        <div
          className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <img
            src={DataImage.HeroImage}
            alt="Image"
            className="w-12 rounded-md
          mb-10 sm:hidden"
          />
          <p className="text-base/loose mb-10">
            Hi, saya Khafid Nasrullah, lulusan S1 Akuntansi STIE Cendekia
            Bojonegoro dengan keahlian di bidang keuangan, pembukuan, dan
            pengolahan data menggunakan Microsoft Office. Memiliki latar
            belakang multimedia dari SMK Budi Utomo Jombang serta keterampilan
            desain visual, saya menggabungkan ketelitian akuntansi dengan
            kreativitas desain untuk menghasilkan pekerjaan yang akurat,
            menarik, dan fungsional. Saya pribadi yang cepat belajar,
            komunikatif, dan mampu bekerja sama dalam tim, dengan tujuan menjadi
            profesional berintegritas yang memberi kontribusi nyata bagi
            perusahaan dan masyarakat.
          </p>
          <div className="flex items-center justify-between">
            <img
              src={DataImage.HeroImage}
              alt="Image"
              className="w-12 rounded-md sm:block
hidden"
            />
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">
                  4<span className="text-violet-500">+</span>
                </h1>
                <p>Pengalaman</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  4<span className="text-violet-500">+</span>
                </h1>
                <p>Sertifikasi</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="pengalaman" className="tools mt-32">
        <h1
          className="text-4xl/tight font-bold mb-4"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Pengalaman dan Kontribusi
        </h1>
        <p
          className=" w-full| text-base/loose
opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          Berikut adalah rangkaian pengalaman yang telah saya jalani, mencakup
          berbagai peran, tanggung jawab, dan pencapaian yang telah membentuk
          keterampilan serta wawasan saya di bidang profesional.
        </p>
        <div
          className="tools-box mt-14 grid md:grid-cols-2 
grid-cols-1 gap-4"
        >
          {listTools.map((tool) => (
            <div
              className="flex items-start gap-2 p-3 border border-zinc-600 rounded-md
    hover:bg-zinc-800 group"
              key={tool.id}
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={tool.del}
            >
              <img
                src={tool.gambar}
                alt="Tools Image"
                className="w-14 bg-zinc-800 p-1
      group-hover:bg-zinc-900"
              />
              <div>
                <h4 className="font-bold">{tool.nama}</h4>
                <p className="opacity-50">{tool.ket}</p>
                <ul className="list-disc ml-5 mt-1 text-sm opacity-80">
                  {tool.dad.map((d, idx) => (
                    <li key={idx}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div id="sertifikat" className="proyek mt-32 py-10">
        <h1
          className="text-center text-4xl font-bold mb-2"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Sertifikat
        </h1>
        <p
          className="text-base/loose text-center opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          Berikut ini beberapa sertifikat yang telah saya punya.
        </p>

        <div className="proyek-box mt-14 grid  sm:grid-cols-2 grid-cols-1 gap-4">
          {listProyek.map((proyek) => (
            <div
              key={proyek.id}
              className="p-4 bg-zinc-800 rounded-md"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={proyek.dad}
            >
              <img src={proyek.gambar} alt="Proyek Image" loading="lazy" />

              <div>
                <h1 className="text-2xl font-bold my-4">{proyek.nama}</h1>
                <p className="text-base/loose mb-4">{proyek.desk}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
