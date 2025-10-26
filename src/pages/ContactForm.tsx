import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroBackground from "@/assets/hero-background.jpg";
import { toast } from "sonner";

const ContactForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    project: "",
  });

  const projects = [
    "Evergreen",
    "Tangerine",
    "Life City",
    "Natura Living",
    "Mocean",
    "Rosa Parc",
    "Le Joyau du Parc",
    "Autre projet"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.phone || !formData.email || !formData.project) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    // Store data in sessionStorage for the simulator
    sessionStorage.setItem("contactData", JSON.stringify(formData));
    
    toast.success("Informations enregistrées avec succès");
    navigate("/simulateur");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main 
        className="flex-1 relative bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
        
        <div className="relative container mx-auto px-4 py-12 md:py-20">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 md:p-12 border border-white/20">
              <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Simulateur de Crédit Immobilier
                </h1>
                <p className="text-muted-foreground text-lg">
                  Remplissez vos informations pour accéder au simulateur
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Nom Complet *</Label>
                    <Input
                      id="fullName"
                      placeholder="Votre nom complet"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                      className="bg-white/90"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+212 6XX XXX XXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="bg-white/90"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre.email@exemple.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-white/90"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="project">Projet Intéressé *</Label>
                  <Select
                    value={formData.project}
                    onValueChange={(value) => setFormData({ ...formData, project: value })}
                    required
                  >
                    <SelectTrigger className="bg-white/90">
                      <SelectValue placeholder="Sélectionnez un projet" />
                    </SelectTrigger>
                    <SelectContent>
                      {projects.map((project) => (
                        <SelectItem key={project} value={project}>
                          {project}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4">
                  <Button type="submit" className="w-full h-12 text-lg font-semibold">
                    Accéder au Simulateur
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  En soumettant ce formulaire, vous acceptez que vos données soient collectées et utilisées 
                  pour vous contacter concernant votre projet immobilier. Vos informations restent confidentielles 
                  et ne seront jamais partagées avec des tiers.
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ContactForm;
