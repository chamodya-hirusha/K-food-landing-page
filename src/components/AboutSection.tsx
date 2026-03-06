import experienceImg from "@/assets/korean-experience.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary font-semibold korean-accent mb-2">우리의 이야기</p>
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
              Korean Street Food,{" "}
              <span className="text-gradient">Sri Lankan Soul</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Born from a love for the vibrant streets of Seoul and the warm hearts of Malabe, 
              K - FOOD brings authentic Korean street food to the doorstep of Sri Lanka's bustling 
              university town. We serve the fiery, comforting flavors of Shin Ramyun and more — 
              crafted for students, food lovers, and anyone craving something bold.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Located at Pittugala Junction, Kaduwela Road, we're the go-to spot for quick, 
              delicious, and affordable Korean eats. Come hungry, leave happy.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="text-3xl font-bold text-gradient">🍜</p>
                <p className="text-sm text-muted-foreground mt-1">Authentic Recipes</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient">🔥</p>
                <p className="text-sm text-muted-foreground mt-1">Spicy & Bold</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient">⚡</p>
                <p className="text-sm text-muted-foreground mt-1">Fast & Fresh</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden neon-border">
              <img
                src={experienceImg}
                alt="Korean street food experience"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-gradient-neon text-primary-foreground px-6 py-3 rounded-xl font-bold korean-accent text-sm">
              📍 Malabe, Sri Lanka
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
