import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  // Contact form state
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key:
            import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
            "4f0821dd-e2c8-4e22-bdb6-949b27de835a",
          subject: "UNILUNE Website - New Contact Inquiry",
          from_name: "UNILUNE Website",
          name: formData.name,
          company: formData.company,
          email: formData.email,
          message: formData.message,
        }),
      });
      const data = await response.json();
      if (data.success) {
        toast.success(t("contact.form.successMessage"));
        setFormData({ name: "", company: "", email: "", message: "" });
      } else {
        toast.error(t("contact.form.errorMessage"));
      }
    } catch {
      toast.error(t("contact.form.errorMessage"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Night Sky" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background"></div>
        </div>

        <div className="container relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tighter text-white mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {t("hero.title")}
          </h1>
          <p className="text-xl md:text-2xl font-light text-white/80 tracking-wide max-w-2xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            {t("hero.subtitle")} <br/>
            {t("hero.subtitle2")}
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <Button 
              size="lg" 
              className="rounded-none bg-white text-black hover:bg-white/90 px-8 py-6 text-lg font-light tracking-widest"
              onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t("hero.cta")}
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative overflow-hidden">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
            <h2 className="text-sm font-medium text-primary uppercase tracking-widest mb-4">{t("about.title")}</h2>
            <h3 className="text-4xl md:text-5xl font-medium mb-8 leading-tight">
              {t("about.heading")}
            </h3>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">
              {t("about.description")}
            </p>
          </div>
          
          <div className="relative h-[600px] w-full">
            <div className="absolute inset-0 bg-primary/5 z-0"></div>
            <img 
              src="/images/about-bg.jpg" 
              alt="City Lights" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-out"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
              <p className="font-light tracking-wide">Kuala Lumpur — Tokyo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-32 bg-black text-white relative">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-20 mix-blend-screen"></div>
        <div className="container relative z-10 text-center">
          <h2 className="text-sm font-medium text-white/60 uppercase tracking-widest mb-8">{t("philosophy.title")}</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-3xl md:text-5xl font-light leading-tight mb-16">
              {t("philosophy.heading")}
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto text-center">
            {[
              t("values.quietIntegrity"),
              t("values.clearCommunication"),
              t("values.crossCultural"),
              t("values.practicalExecution"),
              t("values.steadyPartnership")
            ].map((val) => (
              <div key={val} className="flex flex-col items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/60 transition-colors">
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                </div>
                <p className="text-sm font-light tracking-wide text-white/80">{val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <h2 className="text-sm font-medium text-primary uppercase tracking-widest mb-4">{t("services.title")}</h2>
              <h3 className="text-4xl font-medium">{t("services.heading")}</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-primary/10 border border-primary/10">
            {[
              {
                title: t("services.consulting.title"),
                desc: t("services.consulting.description"),
                image: "/images/service-consulting.jpg"
              },
              {
                title: t("services.marketEntry.title"),
                subtitle: t("services.marketEntry.subtitle"),
                desc: t("services.marketEntry.description"),
                image: null
              },
              {
                title: t("services.marketing.title"),
                desc: t("services.marketing.description"),
                image: "/images/service-marketing.jpg"
              },
              {
                title: t("services.social.title"),
                desc: t("services.social.description"),
                image: null
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-background p-12 group hover:bg-primary/5 transition-colors relative overflow-hidden min-h-[400px] flex flex-col justify-between">
                {service.image && (
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700">
                    <img src={service.image} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="relative z-10">
                  <h4 className="text-2xl font-medium mb-2">{service.title}</h4>
                  {service.subtitle && <p className="text-lg text-primary mb-2">{service.subtitle}</p>}
                  <div className="w-12 h-px bg-primary/30 my-6 group-hover:w-24 transition-all duration-500"></div>
                </div>
                <p className="text-muted-foreground font-light relative z-10 text-lg leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="py-32 bg-secondary/30">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-sm font-medium text-primary uppercase tracking-widest mb-4">{t("strengths.title")}</h2>
              <h3 className="text-4xl font-medium mb-8">{t("strengths.title")}</h3>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: t("strengths.crossCultural.title"), desc: t("strengths.crossCultural.description") },
                { title: t("strengths.niche.title"), desc: t("strengths.niche.description") },
                { title: t("strengths.boutique.title"), desc: t("strengths.boutique.description") },
                { title: t("strengths.multilingual.title"), desc: t("strengths.multilingual.description") }
              ].map((item, i) => (
                <div key={i} className="bg-background p-8 border border-border hover:border-primary/50 transition-colors">
                  <Check className="w-6 h-6 text-primary mb-4" />
                  <h4 className="text-xl font-medium mb-3">{item.title}</h4>
                  <p className="text-muted-foreground font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Target Market */}
      <section className="py-32">
        <div className="container text-center mb-20">
          <h2 className="text-sm font-medium text-primary uppercase tracking-widest mb-4">{t("target.title")}</h2>
          <h3 className="text-4xl font-medium">{t("target.heading")}</h3>
        </div>
        
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: t("target.japan.title"), desc: t("target.japan.description") },
            { title: t("target.malaysia.title"), desc: t("target.malaysia.description") },
            { title: t("target.niche.title"), desc: t("target.niche.description") }
          ].map((market, i) => (
            <div key={i} className="text-center group">
              <div className="w-full h-px bg-primary/20 mb-8 group-hover:bg-primary transition-colors"></div>
              <h4 className="text-2xl font-medium mb-4">{market.title}</h4>
              <p className="text-muted-foreground font-light text-lg">{market.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-black text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary/5 skew-x-12 transform origin-top-right"></div>
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-sm font-medium text-white/60 uppercase tracking-widest mb-4">{t("contact.title")}</h2>
              <h3 className="text-5xl font-medium mb-8">{t("contact.heading")}</h3>
              <p className="text-xl text-white/60 font-light mb-12">
                {t("contact.description")}
              </p>
              
              <div className="space-y-8">
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-widest mb-2">{t("contact.company.email")}</p>
                  <a href="mailto:info@unilune.com" className="text-2xl font-light hover:text-primary-foreground transition-colors">info@unilune.com</a>
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-widest mb-2">{t("contact.company.address")}</p>
                  <p className="text-lg font-light text-white/80 leading-relaxed">
                    WISMA UOA 2, UNITE NO: 15-13A<br/>
                    UOA BUSINESS CENTRE, JALAN PINANG<br/>
                    50450 KUALA LUMPUR, MALAYSIA
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 p-10 backdrop-blur-sm border border-white/10">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-light text-white/60">{t("contact.form.name")} {t("contact.form.required")}</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-b border-white/20 py-2 focus:outline-none focus:border-white transition-colors text-white" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-light text-white/60">{t("contact.form.company")}</label>
                    <input 
                      type="text" 
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-transparent border-b border-white/20 py-2 focus:outline-none focus:border-white transition-colors text-white" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-light text-white/60">{t("contact.form.email")} {t("contact.form.required")}</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-transparent border-b border-white/20 py-2 focus:outline-none focus:border-white transition-colors text-white" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-light text-white/60">{t("contact.form.message")} {t("contact.form.required")}</label>
                  <textarea 
                    rows={4} 
                    required
                    minLength={10}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border-b border-white/20 py-2 focus:outline-none focus:border-white transition-colors resize-none text-white"
                  ></textarea>
                </div>
                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-none bg-white text-black hover:bg-white/90 py-6 text-lg font-light tracking-widest mt-8"
                >
                  {isSubmitting ? t("contact.form.sending") : t("contact.form.send")} <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
