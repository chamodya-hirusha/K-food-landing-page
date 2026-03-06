import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border section-padding !py-12">
      <div className="container mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-gradient font-display mb-3">K - FOOD</h3>
            <p className="text-sm text-muted-foreground korean-accent">맛있는 한국 음식 · Taste of Korean Food</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-3">Quick Links</h4>
            <div className="space-y-2">
              {["Home", "About", "Menu", "Gallery", "Location"].map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-3">Contact</h4>
            <div className="space-y-3">
              <a href="tel:0761485077" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-4 h-4" /> 076 148 5077
              </a>
              <a href="mailto:kfoodmalabe@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-4 h-4" /> kfoodmalabe@gmail.com
              </a>
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-bold mb-3">Location</h4>
            <div className="flex gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>Pittugala Junction, Kaduwela Road, Malabe, Sri Lanka</span>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} K - FOOD. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
