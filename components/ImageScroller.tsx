import Image from "next/image";

const imageRowCSS = `
.zp-gallery {
  width:100%;
  background:#fff;
}

.zp-gallery,
.zp-gallery * {
  box-sizing:border-box;
}

.zp-gallery .zpg-wrap {
  max-width:1280px;
  margin:0 auto;
  padding:24px 32px;
}

.zp-gallery .zpg-grid {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:24px;
}

.zp-gallery .zpg-photo {
  position:relative;
  width:100%;
  height:220px;
  overflow:hidden;
  border-radius:22px;
  border:1px solid #d5e0e8;
  background:#f6f9fc;
  box-shadow:0 16px 38px -24px #16395940;
}

.zp-gallery .zpg-photo img {
  object-fit:cover;
  object-position:center;
}

@media (hover:hover) and (prefers-reduced-motion:no-preference) {
  .zp-gallery .zpg-photo img {
    transition:transform .5s ease;
  }

  .zp-gallery .zpg-photo:hover img {
    transform:scale(1.05);
  }
}

@media (max-width:959px) {
  .zp-gallery .zpg-wrap {
    padding:20px 24px;
  }

  .zp-gallery .zpg-grid {
    gap:16px;
  }

  .zp-gallery .zpg-photo {
    height:180px;
    border-radius:18px;
  }
}

@media (max-width:767px) {
  .zp-gallery .zpg-wrap {
    max-width:670px;
    padding:16px 18px;
  }

  .zp-gallery .zpg-grid {
    grid-template-columns:minmax(0,1fr);
    gap:0;
  }

  .zp-gallery .zpg-photo:not(:last-child) {
    display:none;
  }

  .zp-gallery .zpg-photo {
    height:auto;
    aspect-ratio:16/10;
    border-radius:19px;
    box-shadow:0 12px 30px -20px #16395944;
  }
}
`;

export default function ImageRow() {
  const images = [
    {
      src: "/images/ddd.webp",
      alt: "Profesjonalne odpluskwianie mieszkania",
    },
    {
      src: "/images/ddd2.webp",
      alt: "Pluskwy domowe i ślady ich obecności",
    },
    {
      src: "/images/pluskwy_rzeszów.webp",
      alt: "Zwalczanie pluskiew domowych w Rzeszowie",
    },
  ];

  return (
    <section className="zp-gallery">
      <style>{imageRowCSS}</style>

      <div className="zpg-wrap">
        <div className="zpg-grid">
          {images.map((image) => (
            <div
              key={image.src}
              className="zpg-photo"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1280px) 33vw, 390px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}