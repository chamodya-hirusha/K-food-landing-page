import heroImg from "@/assets/hero-ramen.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Steaming Korean ramen noodles"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-background/50" />
      </div>

      {/* Steam overlay effect */}
      <div className="absolute inset-0 steam-animation pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="korean-accent text-primary text-lg md:text-xl mb-4 animate-fade-up opacity-0" style={{ animationDelay: "0.2s" }}>
          한국 라면 · Taste of Korean Food
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black font-display leading-tight mb-6 animate-fade-up opacity-0" style={{ animationDelay: "0.4s" }}>
          Taste the Real{" "}
          <span className="text-gradient">Korean Ramen</span>{" "}
          Experience
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl mx-auto animate-fade-up opacity-0" style={{ animationDelay: "0.6s" }}>
          Bringing authentic Korean street food flavors to Malabe, Sri Lanka. 
          Crafted with passion, served with fire. 🔥
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up opacity-0" style={{ animationDelay: "0.8s" }}>
          <a
            href="#menu"
            className="bg-gradient-neon text-primary-foreground px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 hover:shadow-[var(--shadow-neon)]"
          >
            View Menu
          </a>
          <a
            href="tel:0761485077"
            className="neon-border text-foreground px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105"
          >
            Order Now
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/40 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-glow" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
