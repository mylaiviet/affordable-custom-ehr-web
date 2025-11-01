import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle2, ArrowRight, FileText, Calendar, DollarSign, Video, Mic, BarChart } from "lucide-react";
import heroImage from "@/assets/hero-doctor.jpg";
import dashboardPreview from "@/assets/dashboard-preview.jpg";

const Index = () => {
  const benefits = [
    {
      icon: FileText,
      title: "Integrated Platform",
      description: "EHR, scheduling, billing, and telehealth in one seamless system.",
    },
    {
      icon: Video,
      title: "Telehealth & AI Dictation",
      description: "Built-in video visits and voice-to-text documentation.",
    },
    {
      icon: CheckCircle2,
      title: "Rock-Solid Support",
      description: "Same-hour response times with dedicated account managers.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Plan",
      description: "Free 15-min consultation to understand your practice needs and workflow.",
    },
    {
      number: "02",
      title: "Build",
      description: "We customize the platform to match your exact requirements.",
    },
    {
      number: "03",
      title: "Go Live",
      description: "Full training, data migration, and ongoing support included.",
    },
  ];

  const testimonials = [
    {
      quote: "Switching to Affordable CustomEHR was the best decision for our practice. The customization options are incredible, and support is always there when we need them.",
      author: "Dr. Sarah Martinez",
      role: "Family Medicine, Solo Practice",
    },
    {
      quote: "We've cut our administrative time by 40% and improved patient satisfaction. The telehealth integration is seamless and our patients love it.",
      author: "Dr. James Chen",
      role: "Internal Medicine, Group Practice",
    },
    {
      quote: "Finally, an EHR that actually works the way we do. The AI dictation alone saves me hours every week.",
      author: "Dr. Emily Rodriguez",
      role: "Pediatrics, Multi-Location",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background -z-10" />
          
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                    All-in-One EHR & Billing for
                    <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Growing Clinics</span>
                  </h1>
                  <p className="text-xl text-muted-foreground">
                    Customised. Affordable. Built for you. Get an integrated EHR, practice management, telehealth, 
                    and AI dictation—all in one powerful platform.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent text-lg h-14 px-8">
                    <Link to="/contact">
                      Book Your 15-Min Consultation
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent text-lg h-14 px-8">
                    <Link to="/features">Explore Features</Link>
                  </Button>
                </div>

                <div className="flex flex-wrap gap-6 pt-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span className="text-sm">Free Setup</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span className="text-sm">No Long-Term Contract</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span className="text-sm">HIPAA Compliant</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-border">
                  <img 
                    src={heroImage} 
                    alt="Doctor using EHR system" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 px-4 bg-secondary/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Clinics Choose Us</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Everything you need to run your practice efficiently, all in one place.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div 
                    key={index}
                    className="p-8 rounded-2xl border border-border bg-background hover:shadow-lg transition-shadow"
                  >
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                      <Icon className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Dashboard Preview */}
        <section className="py-20 px-4">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Intuitive. Powerful. Customised.</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A modern interface designed for speed and efficiency.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-2xl border border-border">
              <img 
                src={dashboardPreview} 
                alt="EHR Dashboard" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                From consultation to go-live in just a few simple steps.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="p-8 rounded-2xl border border-border bg-background">
                    <div className="text-5xl font-bold text-accent/20 mb-4">{step.number}</div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-4">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by Healthcare Professionals</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                See what doctors are saying about our platform.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className="p-8 rounded-2xl border border-border bg-card"
                >
                  <div className="mb-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-accent text-xl">★</span>
                      ))}
                    </div>
                    <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="py-20 px-4 bg-secondary/30">
          <div className="container text-center">
            <p className="text-sm text-muted-foreground mb-8">TRUSTED BY 500+ CLINICS NATIONWIDE</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { label: "HIPAA Compliant", desc: "Full Compliance" },
                { label: "SOC 2 Certified", desc: "Enterprise Security" },
                { label: "99.9% Uptime", desc: "AWS Infrastructure" },
                { label: "24/7 Support", desc: "Always Available" },
              ].map((badge, index) => (
                <div key={index} className="p-6 rounded-xl border border-border bg-background">
                  <p className="font-bold text-lg mb-1">{badge.label}</p>
                  <p className="text-sm text-muted-foreground">{badge.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-4">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center p-12 rounded-3xl bg-gradient-to-br from-primary to-accent text-white">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Ready to Transform Your Practice?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Book a free 15-minute consultation and see how we can customize our platform for your needs.
              </p>
              <Button asChild size="lg" variant="secondary" className="text-lg h-14 px-8">
                <Link to="/contact">
                  Book Your Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <p className="mt-6 text-sm opacity-75">No credit card required • Free setup • Cancel anytime</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
