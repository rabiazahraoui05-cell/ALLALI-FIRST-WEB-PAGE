import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";
import { toast } from "sonner";
import cihBank from "@/assets/banks/cih-bank.webp";
import bankOfAfrica from "@/assets/banks/bank-of-africa.webp";
import banquePopulaire from "@/assets/banks/banque-populaire.webp";
import attijariBank from "@/assets/banks/attijariwafa-bank.webp";

interface BankData {
  name: string;
  logo: string;
  tva: number;
}

const banks: BankData[] = [
  { name: "Attijariwafa Bank", logo: attijariBank, tva: 4.20 },
  { name: "CIH Bank", logo: cihBank, tva: 4.25 },
  { name: "Banque Populaire", logo: banquePopulaire, tva: 4.30 },
  { name: "Bank of Africa", logo: bankOfAfrica, tva: 4.35 },
];

// Helper function to format numbers with spaces instead of commas
const formatNumber = (num: number): string => {
  return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

const LoanSimulator = () => {
  const [selectedBank, setSelectedBank] = useState<BankData | null>(null);
  const [customTVA, setCustomTVA] = useState<number>(5.0);
  const [useCustomTVA, setUseCustomTVA] = useState(false);
  const [propertyPrice, setPropertyPrice] = useState<number>(1000000);
  const [monthlySalary, setMonthlySalary] = useState<number>(15000);
  const [savings, setSavings] = useState<number>(100000);
  const [duration, setDuration] = useState<number>(20);
  const [durationUnit, setDurationUnit] = useState<"years" | "months">("years");
  const [results, setResults] = useState<any>(null);
  const [showResults, setShowResults] = useState(false);

  const calculateLoan = () => {
    if (propertyPrice <= 0 || monthlySalary <= 0) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    if (!useCustomTVA && !selectedBank) {
      toast.error("Veuillez sélectionner une banque ou entrer un TVA personnalisé");
      return;
    }

    // Montant à emprunter = Prix du bien - Apport personnel
    const borrowAmount = Math.max(0, propertyPrice - savings);
    
    if (borrowAmount <= 0) {
      toast.error("L'apport personnel est supérieur au prix du bien");
      return;
    }
    
    // Capacité d'emprunt mensuelle (33% du salaire max)
    const monthlyCapacity = monthlySalary * 0.33;
    
    // Taux à utiliser
    const tvaRate = useCustomTVA ? customTVA : selectedBank!.tva;
    
    // Taux mensuel
    const monthlyRate = tvaRate / 100 / 12;
    
    // Nombre de mois
    const months = durationUnit === "years" ? duration * 12 : duration;
    
    // Vérification pour éviter division par zéro
    if (months <= 0 || monthlyRate <= 0) {
      toast.error("Erreur dans les paramètres de calcul");
      return;
    }
    
    // Mensualité estimée avec formule standard
    const monthlyPayment = borrowAmount * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    
    // Montant total à rembourser
    const totalAmount = monthlyPayment * months;
    
    // Coût total du crédit
    const totalCost = Math.max(0, totalAmount - borrowAmount);
    
    // Check if exceeds capacity
    const exceedsCapacity = monthlyPayment > monthlyCapacity;

    setResults({
      borrowAmount,
      monthlyPayment,
      monthlyCapacity,
      totalAmount,
      totalCost,
      exceedsCapacity,
    });
    
    setShowResults(true);

    // Send to Formspree
    const contactData = JSON.parse(sessionStorage.getItem("contactData") || "{}");
    
    fetch("https://formspree.io/f/xpwozwdg", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...contactData,
        bank: useCustomTVA ? "Custom TVA" : selectedBank?.name,
        propertyPrice,
        monthlySalary,
        savings,
        duration,
        durationUnit,
        tva: tvaRate,
        borrowAmount,
        monthlyPayment,
        totalAmount,
        totalCost,
      }),
    });

    // Scroll to results on mobile
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main 
        className="flex-1 relative bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
        
        <div className="relative container mx-auto px-4 py-12">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                Simulateur de Crédit Immobilier
              </h1>
              <p className="text-gray-600 text-lg md:text-xl font-light">
                Calculez votre capacité d'emprunt avec les meilleures banques marocaines
              </p>
            </div>

            {/* Banks Selection */}
            <Card className="p-6 bg-white/80 backdrop-blur-md border border-white/20">
              <h2 className="text-xl font-semibold mb-4">Choisissez votre banque</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {banks.map((bank) => (
                  <button
                    key={bank.name}
                    onClick={() => {
                      setSelectedBank(bank);
                      setUseCustomTVA(false);
                      setCustomTVA(bank.tva);
                      // Scroll to form
                      setTimeout(() => {
                        document.getElementById("loan-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }, 100);
                    }}
                    className={`p-4 rounded-lg border-2 transition-all hover:scale-105 flex items-center justify-center ${
                      selectedBank?.name === bank.name && !useCustomTVA
                        ? "border-primary bg-primary/5 shadow-md"
                        : "border-border bg-white hover:border-primary/30"
                    }`}
                  >
                    <img 
                      src={bank.logo} 
                      alt={bank.name} 
                      className="w-20 h-20 md:w-24 md:h-24 object-contain filter drop-shadow-sm"
                    />
                  </button>
                ))}
              </div>
            </Card>

            {/* Inputs */}
            <Card id="loan-form" className="p-6 md:p-8 bg-white/80 backdrop-blur-md border border-white/20 space-y-6">
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <Label className="text-base">Prix du Bien</Label>
                      <p className="text-sm text-muted-foreground">Combien voulez-vous emprunter?</p>
                    </div>
                    <span className="text-xl font-bold text-primary">{formatNumber(propertyPrice)} MAD</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[propertyPrice]}
                      onValueChange={(value) => setPropertyPrice(value[0])}
                      min={100000}
                      max={10000000}
                      step={50000}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={propertyPrice}
                      onChange={(e) => setPropertyPrice(parseInt(e.target.value) || 0)}
                      min={100000}
                      max={10000000}
                      step={50000}
                      className="w-32"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base">Salaire Mensuel</Label>
                    <span className="text-xl font-bold text-primary">{formatNumber(monthlySalary)} MAD</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[monthlySalary]}
                      onValueChange={(value) => setMonthlySalary(value[0])}
                      min={3000}
                      max={100000}
                      step={1000}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={monthlySalary}
                      onChange={(e) => setMonthlySalary(parseInt(e.target.value) || 0)}
                      min={3000}
                      max={100000}
                      step={1000}
                      className="w-32"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base">Apport Personnel</Label>
                    <span className="text-xl font-bold text-primary">{formatNumber(savings)} MAD</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[savings]}
                      onValueChange={(value) => setSavings(value[0])}
                      min={0}
                      max={5000000}
                      step={10000}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={savings}
                      onChange={(e) => setSavings(parseInt(e.target.value) || 0)}
                      min={0}
                      max={5000000}
                      step={10000}
                      className="w-32"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base">Durée du Prêt</Label>
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-bold text-primary">{duration} {durationUnit === "years" ? "ans" : "mois"}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDurationUnit(durationUnit === "years" ? "months" : "years")}
                        className="text-xs"
                      >
                        {durationUnit === "years" ? "Ans" : "Mois"}
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[duration]}
                      onValueChange={(value) => setDuration(value[0])}
                      min={durationUnit === "years" ? 5 : 12}
                      max={durationUnit === "years" ? 30 : 360}
                      step={1}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={duration}
                      onChange={(e) => setDuration(parseInt(e.target.value) || 0)}
                      min={durationUnit === "years" ? 5 : 12}
                      max={durationUnit === "years" ? 30 : 360}
                      step={1}
                      className="w-32"
                    />
                  </div>
                </div>

                {/* TVA Custom Slider - moved here */}
                <div className="space-y-4 pt-6 border-t border-border">
                  <div className="flex justify-between items-center">
                    <div>
                      <Label className="text-base">TVA Personnalisé</Label>
                      <p className="text-sm text-muted-foreground">Option personnalisée</p>
                    </div>
                    <span className="text-xl font-bold text-primary">{customTVA.toFixed(2)}%</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[customTVA]}
                      onValueChange={(value) => {
                        setCustomTVA(value[0]);
                        setUseCustomTVA(true);
                        setSelectedBank(null);
                      }}
                      min={1}
                      max={10}
                      step={0.1}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={customTVA}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setCustomTVA(val);
                        setUseCustomTVA(true);
                        setSelectedBank(null);
                      }}
                      min={1}
                      max={10}
                      step={0.1}
                      className="w-32"
                    />
                  </div>
                </div>
              </div>

              <Button 
                onClick={calculateLoan} 
                className="w-full h-12 text-lg font-semibold"
              >
                Valider
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Les informations saisies dans ce simulateur seront collectées à des fins de traitement 
                de votre demande et resteront strictement confidentielles.
              </p>
            </Card>

            {/* Results */}
            {showResults && results && (
              <Card id="results" className="p-6 md:p-8 bg-white/80 backdrop-blur-md border border-white/20 space-y-6">
                <h2 className="text-2xl font-bold text-center mb-6">Résultats de la Simulation</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-primary/5 rounded-xl border border-primary/20">
                    <div className="text-sm text-muted-foreground mb-2">Montant à Emprunter</div>
                    <div className="text-3xl font-bold text-primary">
                      {formatNumber(results.borrowAmount)} MAD
                    </div>
                  </div>

                  <div className="p-6 bg-primary/5 rounded-xl border border-primary/20">
                    <div className="text-sm text-muted-foreground mb-2">Mensualité Estimée</div>
                    <div className="text-3xl font-bold text-primary">
                      {formatNumber(results.monthlyPayment)} MAD
                    </div>
                  </div>

                  <div className="p-6 bg-secondary rounded-xl">
                    <div className="text-sm text-muted-foreground mb-2">Capacité d'Emprunt Mensuelle</div>
                    <div className="text-2xl font-bold">
                      {formatNumber(results.monthlyCapacity)} MAD
                    </div>
                  </div>

                  <div className="p-6 bg-secondary rounded-xl">
                    <div className="text-sm text-muted-foreground mb-2">Coût Total du Crédit</div>
                    <div className="text-2xl font-bold">
                      {formatNumber(results.totalCost)} MAD
                    </div>
                  </div>

                  <div className="p-6 bg-secondary rounded-xl">
                    <div className="text-sm text-muted-foreground mb-2">Montant Total à Rembourser</div>
                    <div className="text-2xl font-bold">
                      {formatNumber(results.totalAmount)} MAD
                    </div>
                  </div>
                </div>

                {results.exceedsCapacity ? (
                  <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-xl">
                    <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-destructive mb-1">
                        Attention : La mensualité dépasse votre capacité d'emprunt
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Ajustez le montant, la durée ou votre apport personnel
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
                    <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-green-700 mb-1">
                        Excellente nouvelle !
                      </div>
                      <div className="text-sm text-green-600">
                        Votre projet est réalisable avec vos capacités financières actuelles
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default LoanSimulator;
