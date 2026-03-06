const CTASection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-neon opacity-10" />
      <div className="relative container mx-auto text-center">
        <p className="korean-accent text-primary mb-4 text-lg">지금 방문하세요</p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black font-display mb-6 max-w-3xl mx-auto leading-tight">
          Visit Us Today for the Ultimate{" "}
          <span className="text-gradient">Korean Ramen</span>{" "}
          Experience
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          Craving something spicy, bold, and unforgettable? We're waiting for you at Malabe.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:0761485077"
            className="bg-gradient-neon text-primary-foreground px-10 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 hover:shadow-[var(--shadow-neon)]"
          >
            Call to Order 📞
          </a>
          <a
            href="#location"
            className="neon-border text-foreground px-10 py-4 rounded-full text-lg font-bold transition-all hover:scale-105"
          >
            Get Directions 📍
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
