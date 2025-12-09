import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Coffee, Users, UtensilsCrossed, Leaf, Clock, Award } from "lucide-react";

import aboutInterior from "@/assets/about-interior.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

const whyPeopleLovers = [
  {
    icon: <Home className="w-6 h-6" />,
    title: "Cozy Space",
    description: "Warm ambiance that feels like your second home",
  },
  {
    icon: <Coffee className="w-6 h-6" />,
    title: "Fresh Coffee",
    description: "Expertly sourced and roasted beans, brewed to perfection",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Friendly Staff",
    description: "Genuine smiles and personalized recommendations",
  },
  {
    icon: <UtensilsCrossed className="w-6 h-6" />,
    title: "Homemade Food",
    description: "Every dish crafted with care using quality ingredients",
  },
];

const coffeeProcess = [
  {
    step: "01",
    title: "Source",
    description: "We partner with sustainable farms to source the finest beans from around the world.",
  },
  {
    step: "02",
    title: "Roast",
    description: "Small-batch roasting brings out unique flavor profiles in each blend.",
  },
  {
    step: "03",
    title: "Grind",
    description: "Freshly ground just before brewing for maximum aroma and taste.",
  },
  {
    step: "04",
    title: "Brew",
    description: "Our trained baristas craft each cup with precision and passion.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <span className="text-olive text-sm tracking-[0.2em] uppercase font-medium">
              About Us
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Our Story
            </h1>
            <p className="text-muted-foreground text-lg">
              Where passion for coffee meets the warmth of community
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-tight">
                Born from a Love of Coffee and Community
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Rangoon Coffee Brewery began as a dream — a dream to create a 
                  haven where coffee enthusiasts and casual visitors alike could 
                  find solace from the bustling streets of Jaipur.
                </p>
                <p>
                  Our founders, inspired by the coffee cultures of Melbourne and 
                  the cozy cafés of Scandinavia, set out to blend these influences 
                  with the warmth of Indian hospitality. The result? A space that 
                  feels both worldly and intimately local.
                </p>
                <p>
                  Today, Rangoon is more than a café — it's a community gathering 
                  spot, a remote worker's haven, a first-date destination, and a 
                  comfort zone for anyone seeking a moment of peace with an 
                  exceptional cup of coffee.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={aboutInterior}
                  alt="Rangoon Coffee Brewery interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why People Love Us */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-olive text-sm tracking-[0.2em] uppercase font-medium">
              What Makes Us Special
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
              Why People Love Us
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyPeopleLovers.map((item, index) => (
              <div
                key={item.title}
                className="text-center space-y-4 p-6 bg-card rounded-xl shadow-soft hover-lift"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-olive/10 flex items-center justify-center text-olive">
                  {item.icon}
                </div>
                <h3 className="font-serif text-xl text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-6">
              <span className="text-primary-foreground/70 text-sm tracking-[0.2em] uppercase font-medium">
                Our Philosophy
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-primary-foreground leading-tight">
                Slow Down. Savor. Connect.
              </h2>
              <div className="space-y-4 text-primary-foreground/80 leading-relaxed">
                <p>
                  In a world that moves too fast, we believe in the power of 
                  slowing down. A cup of coffee isn't just a caffeine fix — 
                  it's a ritual, a moment to breathe, a chance to connect.
                </p>
                <p>
                  We're committed to quality over quantity, sustainability over 
                  convenience, and genuine connections over transactions. Every 
                  decision we make — from the beans we source to the music we 
                  play — is guided by these principles.
                </p>
              </div>
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-2 text-primary-foreground/90">
                  <Leaf className="w-5 h-5" />
                  <span className="text-sm">Sustainably Sourced</span>
                </div>
                <div className="flex items-center gap-2 text-primary-foreground/90">
                  <Clock className="w-5 h-5" />
                  <span className="text-sm">Slow Brewing</span>
                </div>
                <div className="flex items-center gap-2 text-primary-foreground/90">
                  <Award className="w-5 h-5" />
                  <span className="text-sm">Quality First</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={gallery2}
                  alt="Barista making pour over coffee"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coffee Process */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-olive text-sm tracking-[0.2em] uppercase font-medium">
              The Journey
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
              Our Coffee Process
            </h2>
            <p className="text-muted-foreground">
              From bean to cup, every step matters
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coffeeProcess.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="space-y-4">
                  <span className="font-serif text-5xl text-olive/20">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-xl text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {index < coffeeProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-1/2 h-px bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              Come Experience It Yourself
            </h2>
            <p className="text-muted-foreground">
              Words can only say so much. The true Rangoon experience awaits you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button variant="default" size="lg" asChild>
                <Link to="/contact">Visit Us Today</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/menu">View Our Menu</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
