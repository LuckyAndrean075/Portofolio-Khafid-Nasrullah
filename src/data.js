import HeroImage from "/assets/foto.png";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/majid.png";
import Tools2 from "/assets/tools/Develop.png";
import Tools3 from "/assets/tools/statistik.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Mubaligh / Dawah Carrier Di Kab Purbalingga Dan Kab Bogor",
    ket: "Agustus 2019 - April 2021",
    dad: [
      "Mengadakan kegiatan-kegiatan agama besar seperti konferensi, seminar, dan kegiatan sosial.",
    ],
    del: "200",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "Magang Study Independen Bersertifikat Di PT Ciheul Teknologi Indonesia",
    ket: "Februari 2024 - Juli 2024",
    dad: [
      "Membantu dalam pengelolaan dan pemeliharaan sistem teknologi informasi.",
      "Mengembangkan sistem teknologi informasi yang efektif dan efisien.",
      "Membuat dokumentasi teknis dan proses pengembangan sistem teknologi informasi.",
    ],
    del: "300",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Magang Di Kedinasan Perdagangan Kab Bojonegoro",
    ket: "Januari 2025 - Februari 2025",
    dad: [
      "Membantu dalam pengelolaan data perdagangan dan statistik.",
      "Membantu dalam pengembangan program dan kegiatan promosi perdagangan.",
      "Membantu dalam pengelolaan dan pemeliharaan sistem informasi perdagangan.",
    ],
    del: "400",
  },
];

import Proyek1 from "/assets/proyek/dakwah.jpg";
import Proyek2 from "/assets/proyek/studpen.jpg";
import Proyek3 from "/assets/proyek/proyek3.webp";
import Proyek4 from "/assets/proyek/proyek4.webp";
import Proyek5 from "/assets/proyek/proyek5.webp";
import Proyek6 from "/assets/proyek/proyek6.webp";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1, // ganti dengan path gambar dakwah.jpg
    nama: "Sertifikat Diklat Dakwah",
    desk: "Mengikuti Pelatihan Dakwah di Pondok Pesantren Gadingmangu pada 11–12 Desember 2018, dengan fokus pada peningkatan keterampilan berdakwah, penyampaian pesan agama secara hikmah, serta penguatan kompetensi komunikasi Islami.",
    dad: "200",
  },

  {
    id: 2,
    gambar: Proyek2, // ganti dengan path gambar studpen.jpg
    nama: "Studi Independen Bersertifikat – VR/AR",
    desk: "Menyelesaikan program Studi Independen Bersertifikat Angkatan 6 di PT Ciheul Teknologi Indonesia dengan tema 'Creating Virtual Worlds: A Comprehensive VR/AR Course' pada 16 Februari – 30 Juni 2024. Program ini berfokus pada pengembangan keterampilan dalam Virtual Reality (VR) dan Augmented Reality (AR) serta penerapannya pada dunia industri.",
    dad: "300",
  },

  // {
  //   id: 3,
  //   gambar: Proyek3,
  //   nama: "Web Pernikahan 2.0",
  //   desk: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quis, laborum!",
  //   tools: ["Vite", "ReactJS", "TailwindCSS", "AOS"],
  //   dad: "400",
  // },
  // {
  //   id: 4,
  //   gambar: Proyek4,
  //   nama: "Website Course",
  //   desk: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quis, laborum!",
  //   tools: ["Vite", "ReactJS", "Bootstrap", "AOS"],
  //   dad: "500",
  // },
  // {
  //   id: 5,
  //   gambar: Proyek5,
  //   nama: "Web Portfolio",
  //   desk: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quis, laborum!",
  //   tools: ["HTML", "CSS", "Javascript", "Bootsrap"],
  //   dad: "600",
  // },
  // {
  //   id: 6,
  //   gambar: Proyek6,
  //   nama: "Company Profile 2.0",
  //   desk: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quis, laborum!",
  //   tools: ["NextJS", "TailwindCSS", "Framermotion"],
  //   dad: "700",
  // },
];
