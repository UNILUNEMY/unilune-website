import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Globe } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/contexts/LanguageContext";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { label: t("nav.about"), href: "#about" },
    { label: t("nav.philosophy"), href: "#philosophy" },
    { label: t("nav.services"), href: "#services" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/10">
        <div className="container flex items-center justify-between h-20">
          {/* Logo Placeholder */}
          <div 
            className="text-2xl font-medium tracking-tighter cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            UNILUNE
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-sm font-light tracking-wide hover:text-primary transition-colors uppercase"
              >
                {item.label}
              </button>
            ))}
            <Button 
              variant="outline" 
              className="ml-4 rounded-none border-primary/50 hover:bg-primary hover:text-primary-foreground transition-all"
              onClick={() => scrollToSection("#contact")}
            >
              {t("nav.getInTouch")}
            </Button>
            
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="ml-2">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem 
                  onClick={() => setLanguage("en")}
                  className={language === "en" ? "bg-accent" : ""}
                >
                  English
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setLanguage("ja")}
                  className={language === "ja" ? "bg-accent" : ""}
                >
                  日本語
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Mobile Nav */}
          <div className="md:hidden flex items-center gap-2">
            {/* Language Switcher Mobile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem 
                  onClick={() => setLanguage("en")}
                  className={language === "en" ? "bg-accent" : ""}
                >
                  English
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setLanguage("ja")}
                  className={language === "ja" ? "bg-accent" : ""}
                >
                  日本語
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background border-l border-border/10">
                <nav className="flex flex-col gap-8 mt-12">
                  {navItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => scrollToSection(item.href)}
                      className="text-2xl font-light text-left hover:text-primary transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-20 border-t border-white/10">
        <div className="container grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-medium mb-6 tracking-tight">UNILUNE</h2>
            <p className="text-white/60 font-light max-w-md">
              {t("hero.subtitle2")}
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium uppercase tracking-widest mb-6 text-white/40">Sitemap</h3>
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.label}>
                  <button 
                    onClick={() => scrollToSection(item.href)}
                    className="text-white/80 hover:text-white transition-colors font-light"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-widest mb-6 text-white/40">{t("nav.contact")}</h3>
            <address className="not-italic text-white/80 font-light space-y-2">
              <p>WISMA UOA 2, UNITE NO: 15-13A</p>
              <p>JALAN PINANG 50450 KUALA LUMPUR</p>
              <p>MALAYSIA</p>
              <p className="mt-4 block text-white">info@unilune.com</p>
            </address>
          </div>
        </div>
        <div className="container mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 font-light">
          <p>&copy; 2025 UNILUNE Sdn Bhd. {t("footer.rights")}</p>
        </div>
      </footer>
    </div>
  );
}
