import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { X } from "lucide-react";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import featuredLatte from "@/assets/featured-latte.jpg";
import featuredToast from "@/assets/featured-toast.jpg";
import featuredCroissant from "@/assets/featured-croissant.jpg";
import featuredAcai from "@/assets/featured-acai.jpg";
import featuredTiramisu from "@/assets/featured-tiramisu.jpg";
import featuredMatcha from "@/assets/featured-matcha.jpg";
import aboutInterior from "@/assets/about-interior.jpg";
import heroCafe from "@/assets/hero-cafe.jpg";

const galleryImages = [
  { src: heroCafe, alt: "Café interior with natural light" },
  { src: gallery1, alt: "Cozy reading corner" },
  { src: gallery2, alt: "Barista crafting pour over coffee" },
  { src: gallery3, alt: "Fresh coffee beans" },
  { src: gallery4, alt: "Bakery display" },
  { src: gallery5, alt: "Outdoor terrace seating" },
  { src: gallery6, alt: "Two lattes on wooden table" },
  { src: featuredLatte, alt: "Signature latte art" },
  { src: featuredToast, alt: "Avocado toast with eggs" },
  { src: featuredCroissant, alt: "Fresh butter croissant" },
  { src: featuredAcai, alt: "Berry açaí bowl" },
  { src: featuredTiramisu, alt: "Classic tiramisu dessert" },
  { src: featuredMatcha, alt: "Matcha latte" },
  { src: aboutInterior, alt: "Café interior with brick wall" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <Layout>
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <span className="text-olive text-sm tracking-[0.2em] uppercase font-medium">
              Gallery
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Captured Moments
            </h1>
            <p className="text-muted-foreground text-lg">
              A visual journey through life at Rangoon Coffee Brewery
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square rounded-xl overflow-hidden shadow-soft cursor-pointer"
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/30 transition-all duration-300 flex items-center justify-center">
                  <span className="text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-espresso/90 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center text-primary-foreground transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery preview"
            className="max-w-full max-h-[90vh] rounded-lg shadow-elevated animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Instagram CTA */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4">
            <p className="text-muted-foreground">
              Follow us on Instagram for more daily inspiration
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              @rangoonbrewery
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
