import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import shinRamyun from "@/assets/shin-ramyun.jpg";
import spicyRamen from "@/assets/spicy-ramen.jpg";
import streetNoodles from "@/assets/street-noodles.jpg";
import sideDishes from "@/assets/side-dishes.jpg";

const images = [
  { src: shinRamyun, alt: "Shin Ramyun", span: "col-span-1 row-span-2" },
  { src: gallery1, alt: "Tteokbokki", span: "col-span-1" },
  { src: gallery2, alt: "Korean Fried Chicken", span: "col-span-1" },
  { src: spicyRamen, alt: "Spicy Ramen", span: "col-span-1 row-span-2" },
  { src: gallery3, alt: "Cooking Ramen", span: "col-span-1" },
  { src: sideDishes, alt: "Banchan", span: "col-span-1" },
  { src: streetNoodles, alt: "Street Noodles", span: "col-span-1" },
  { src: gallery4, alt: "Kimbap", span: "col-span-1" },
];

const PhotoGallery = () => {
  return (
    <section id="gallery" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold korean-accent mb-2">사진 갤러리</p>
          <h2 className="text-3xl md:text-5xl font-bold font-display">
            Food <span className="text-gradient">Gallery</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`${img.span} rounded-xl overflow-hidden group relative`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-all duration-300 flex items-end p-4">
                <span className="text-primary-foreground font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;
