"use client";

import Image from "next/image";

const portfolio = [
  {
    year: 2024,
    title: "PT Sekar Bumi Tbk",
    description:
      "Website resmi PT Sekar Bumi Tbk, perusahaan yang bergerak di bidang produksi dan distribusi makanan. Menampilkan informasi perusahaan, produk, berita, dan laporan keuangan.",
    link: "https://sekarbumi.com/",
    screenshot: "/img/skb.png",
  },
  {
    year: 2024,
    title: "Website Desa Moronge",
    description:
      "Website resmi Desa Moronge. Menampilkan laporan dana desa, artikel/berita, jadwal kegiatan, serta layanan surat keterangan online.",
    link: "https://moronge.desa.id/",
    screenshot:
      "https://cdn.projects.co.id/upload/usr1a031d/202204226262dc2ae3d62.jpg",
  },
  {
    year: 2023,
    title: "The Shopper Guardian",
    description:
      "Platform verifikasi toko online asal Singapura. Mencatat dan memverifikasi laporan pengguna terhadap toko online untuk menilai reputasi toko.",
    link: null,
    screenshot:
      "https://cdn.projects.co.id/upload/usr1a031d/202210246355e0c6b27cb.jpg",
  },
  {
    year: 2025,
    title: "Monarq Restaurant ",
    description:
      "Monarq adalah kafe dan resto dengan konsep cozy yang menyajikan hidangan nusantara dengan sentuhan Asia dan Eropa, menghadirkan pengalaman bersantap yang nyaman dan berkesan.",
    link: "https://monarq.id/",
    screenshot: "/img/monarq.png",
  },
  {
    year: 2024,
    title: "Sibalita Web & Mobile App",
    description:
      "Sistem pengelolaan data balita stunting untuk Dinas BAPELITBANG Talaud, memonitor data dari setiap kecamatan di Kab. Kepulauan Talaud.",
    link: "https://www.talaudkab.go.id/",
    screenshot: "/img/sibalita.png",
  },
  {
    year: 2026,
    title: "Talaku Ojek Online",
    description:
      "Platform layanan transportasi online dan informasi yang dirancang khusus untuk mempermudah mobilitas masyarakat di wilayah Kepulauan Talaud. Developed by PO Smart Solution Computer.",
    link: "https://talaku.cloud", // Silakan ganti dengan tautan Play Store atau website resmi Talaku jika sudah tersedia
    screenshot: "/img/talaku.jpg",
  },
];

export default function Projects() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {portfolio.map((item, idx) => (
        <div key={idx} className="project-card">
          <div className="relative overflow-hid=den" style={{ height: 180 }}>
            <Image
              src={item.screenshot}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="project-body">
            <span className="project-year">{item.year}</span>
            <h3 className="project-title">{item.title}</h3>
            <p className="project-desc">{item.description}</p>
            {item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                Visit Project
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            ) : (
              <span className="project-no-link">Private / Internal</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
