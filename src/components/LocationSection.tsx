import { MapPin, Phone, Clock } from "lucide-react";

const LocationSection = () => {
  return (
    <section id="location" className="section-padding bg-gradient-warm">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold korean-accent mb-2">위치</p>
          <h2 className="text-3xl md:text-5xl font-bold font-display">
            Find <span className="text-gradient">Us</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Info */}
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold font-display mb-6 text-gradient">K - FOOD</h3>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Address</p>
                  <p className="text-muted-foreground">
                    Pittugala Junction<br />
                    Kaduwela Road<br />
                    Malabe, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Phone</p>
                  <a href="tel:0761485077" className="text-muted-foreground hover:text-primary transition-colors">
                    076 148 5077
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Hours</p>
                  <p className="text-muted-foreground">
                    Mon - Sun: 10:00 AM - 10:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden neon-border min-h-[350px]">
            <iframe
              title="K-FOOD Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.0!2d79.96!3d6.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTQnMDAuMCJOIDc5wrA1Nyc0NS42IkU!5e0!3m2!1sen!2slk!4v1600000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 350, filter: "invert(0.9) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
