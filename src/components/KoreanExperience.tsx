import experienceImg from "@/assets/korean-experience.jpg";

const features = [
  { icon: "🍜", title: "Authentic Cooking", desc: "Real Korean recipes with premium Shin Ramyun noodles" },
  { icon: "🌶️", title: "Spice Levels", desc: "Choose your heat — from mild to volcanic" },
  { icon: "🥢", title: "Street Food Vibe", desc: "Casual, fast, and buzzing with energy" },
  { icon: "💰", title: "Student Friendly", desc: "Great taste that doesn't break the bank" },
];

const KoreanExperience = () => {
  return (
    <section className="relative section-padding overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={experienceImg} alt="Korean street food scene" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      <div className="relative container mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold korean-accent mb-2">한국 체험</p>
          <h2 className="text-3xl md:text-5xl font-bold font-display">
            The <span className="text-gradient">Korean Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4 text-lg">
            Step into the world of Korean street food — loud, bold, and unforgettable. 
            We recreate the energy of Seoul's bustling night markets right here in Malabe.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="glass-card rounded-2xl p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-neon)]">
              <span className="text-4xl block mb-4">{f.icon}</span>
              <h3 className="font-bold font-display text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KoreanExperience;
