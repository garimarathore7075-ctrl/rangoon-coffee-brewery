import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { ArrowRight, Quote } from "lucide-react";

import heroCafe from "@/assets/hero-cafe.jpg";
import featuredLatte from "@/assets/featured-latte.jpg";
import featuredToast from "@/assets/featured-toast.jpg";
import featuredCroissant from "@/assets/featured-croissant.jpg";
import featuredAcai from "@/assets/featured-acai.jpg";
import featuredTiramisu from "@/assets/featured-tiramisu.jpg";
import featuredMatcha from "@/assets/featured-matcha.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const featuredItems = [
  {
    name: "Signature Latte",
    description: "Velvety espresso with silky steamed milk and artful foam",
    image: featuredLatte,
  },
  {
    name: "Avocado Toast",
    description: "Fresh avocado on sourdough with poached eggs",
    image: featuredToast,
  },
  {
    name: "Butter Croissant",
    description: "Flaky, golden layers of buttery perfection",
    image: featuredCroissant,
  },
  {
    name: "Berry Açaí Bowl",
    description: "Refreshing açaí topped with fresh fruits and granola",
    image: featuredAcai,
  },
  {
    name: "Classic Tiramisu",
    description: "Layered espresso-soaked delight with mascarpone",
    image: featuredTiramisu,
  },
  {
    name: "Matcha Latte",
    description: "Ceremonial grade matcha with creamy oat milk",
    image: featuredMatcha,
  },
];

const galleryImages = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroCafe})` }}
        />
        <div className="absolute inset-0 bg-espresso/50" />
        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-up">
            <span className="inline-block text-primary-foreground/80 text-sm tracking-[0.3em] uppercase font-medium">
              Jaipur's Cozy Corner
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-primary-foreground leading-tight text-balance">
              Rangoon Coffee Brewery
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-xl mx-auto font-light">
              Where Every Brew Feels Like Home
            </p>
            <p className="text-primary-foreground/70 max-w-lg mx-auto">
              Escape the ordinary. Settle into our cozy nook with handcrafted coffee, 
              homemade comfort food, and the warmth of a place that feels just right.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/menu">View Menu</Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/contact">Visit Us</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-6">
              <span className="text-olive text-sm tracking-[0.2em] uppercase font-medium">
                Our Story
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
                A Passion for Crafting the Perfect Cup
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Rangoon Coffee Brewery was born from a simple dream — to create a space 
                where coffee lovers could escape, unwind, and savor every sip. Nestled 
                in the heart of Jaipur, we're more than just a café; we're a sanctuary 
                for those who appreciate the art of slow brewing and the comfort of 
                homemade goodness.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every cup we serve tells a story — of carefully sourced beans, of 
                patient brewing, and of the hands that craft each drink with love.
              </p>
              <Button variant="outline" asChild>
                <Link to="/about" className="group">
                  Learn More About Us
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={gallery1}
                  alt="Cozy corner of Rangoon Coffee Brewery"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shadow-card border-4 border-background">
                <img
                  src={gallery3}
                  alt="Fresh coffee beans"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="py-24 md:py-32 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-olive text-sm tracking-[0.2em] uppercase font-medium">
              Favorites
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
              Crowd Pleasers
            </h2>
            <p className="text-muted-foreground">
              The dishes and drinks that keep our guests coming back for more
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuredItems.map((item, index) => (
              <div
                key={item.name}
                className="group bg-card rounded-2xl overflow-hidden shadow-soft hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-foreground mb-2">
                    {item.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="default" size="lg" asChild>
              <Link to="/menu">Explore Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 md:py-32 bg-primary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Quote className="w-12 h-12 text-primary-foreground/30 mx-auto mb-6" />
            <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-primary-foreground italic leading-relaxed">
              "Brewed slow. Enjoyed fully."
            </blockquote>
            <p className="mt-6 text-primary-foreground/70 text-sm tracking-wider uppercase">
              — The Rangoon Philosophy
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-olive text-sm tracking-[0.2em] uppercase font-medium">
              Moments
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
              Life at the Brewery
            </h2>
            <p className="text-muted-foreground">
              A glimpse into our cozy corner of Jaipur
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group aspect-square rounded-xl overflow-hidden shadow-soft"
              >
                <img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link to="/gallery">View Full Gallery</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
              Ready for Your Next Favorite Spot?
            </h2>
            <p className="text-muted-foreground text-lg">
              Whether it's your first visit or your hundredth, there's always 
              a warm seat and a perfect brew waiting for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button variant="default" size="lg" asChild>
                <Link to="/menu">Browse Menu</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">Get Directions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
