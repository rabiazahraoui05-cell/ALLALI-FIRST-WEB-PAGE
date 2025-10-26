import { Facebook, Instagram, Youtube, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">allali</h3>
            <p className="text-background/80">
              L'expert de la promotion immobilière au Maroc
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-background/80">
              <li><a href="https://www.allali.ma/" className="hover:text-background transition-colors">Accueil</a></li>
              <li><a href="https://www.allali.ma/" className="hover:text-background transition-colors">Projets</a></li>
              <li><a href="https://www.allali.ma/" className="hover:text-background transition-colors">Actualités</a></li>
              <li><a href="https://www.allali.ma/" className="hover:text-background transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-background/80">
              <li>05 23 30 40 50</li>
              <li>contact@allali.ma</li>
              <li>Casablanca, Maroc</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Suivez-nous</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-background/20 text-center text-background/80">
          <p>&copy; {new Date().getFullYear()} Groupe Allali. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
