import shinRamyun from "@/assets/shin-ramyun.jpg";
import spicyRamen from "@/assets/spicy-ramen.jpg";
import streetNoodles from "@/assets/street-noodles.jpg";
import sideDishes from "@/assets/side-dishes.jpg";

const dishes = [
  {
    name: "Shin Ramyun",
    korean: "신라면",
    description: "The iconic spicy Korean instant ramen, served piping hot with egg and fresh vegetables.",
    image: shinRamyun,
  },
  {
    name: "Spicy Korean Ramen",
    korean: "매운 라면",
    description: "Extra fiery broth loaded with chili flakes, green onions, and perfectly cooked noodles.",
    image: spicyRamen,
  },
  {
    name: "Korean Street Noodles",
    korean: "길거리 국수",
    description: "Classic street-style noodles in a savory broth with authentic Korean seasonings.",
    image: streetNoodles,
  },
  {
    name: "Korean Side Dishes",
    korean: "반찬",
    description: "Traditional banchan — kimchi, pickled radish, and more to complement your meal.",
    image: sideDishes,
  },
];

const PopularDishes = () => {
  return (
    <section id="menu" className="section-padding bg-gradient-warm">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold korean-accent mb-2">인기 메뉴</p>
          <h2 className="text-3xl md:text-5xl font-bold font-display">
            Our <span className="text-gradient">Popular Dishes</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, i) => (
            <div
              key={dish.name}
              className="food-card group"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                <span className="absolute top-3 right-3 bg-background/80 backdrop-blur px-3 py-1 rounded-full text-xs font-medium korean-accent text-primary">
                  {dish.korean}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold font-display mb-2">{dish.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;
