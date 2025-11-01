import { FileText, Calendar, DollarSign, Video, Mic, BarChart, Link as LinkIcon, Shield } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import dashboardPreview from "@/assets/dashboard-preview.jpg";
import telehealthImage from "@/assets/telehealth.jpg";

const Features = () => {
  const features = [
    {
      icon: FileText,
      title: "Patient Records",
      description: "Comprehensive EHR with customizable templates, easy charting, and secure patient data management.",
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Intuitive appointment booking, automated reminders, and waitlist management to optimize your clinic flow.",
    },
    {
      icon: DollarSign,
      title: "Integrated Billing",
      description: "Seamless billing and claims management with insurance verification and automated invoicing.",
    },
    {
      icon: Video,
      title: "Telehealth",
      description: "HIPAA-compliant video consultations built right into your workflow, no third-party apps needed.",
    },
    {
      icon: Mic,
      title: "AI Dictation",
      description: "Voice-to-text documentation powered by advanced AI, saving you hours of typing each week.",
    },
    {
      icon: BarChart,
      title: "Analytics & Reporting",
      description: "Real-time insights into practice performance, revenue metrics, and patient outcomes.",
    },
    {
      icon: LinkIcon,
      title: "Integrations",
      description: "Connect with labs, pharmacies, imaging centers, and your existing practice tools seamlessly.",
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Bank-level encryption, HIPAA compliance, and automatic backups to keep your data safe.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-secondary/50 to-background">
          <div className="container max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Everything Your Practice Needs,
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> All in One Place</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              A complete EHR and practice management platform designed specifically for modern medical practices.
            </p>
          </div>
        </section>

        {/* Dashboard Preview */}
        <section className="py-16 px-4 bg-background">
          <div className="container">
            <div className="rounded-xl overflow-hidden shadow-lg border border-border">
              <img 
                src={dashboardPreview} 
                alt="EHR Dashboard Preview" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-4">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Built by healthcare professionals, for healthcare professionals.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div 
                    key={index}
                    className="p-6 rounded-xl border border-border bg-card hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Telehealth Highlight */}
        <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/30">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Telehealth Built for Your Practice
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Provide seamless virtual care with our integrated telehealth solution. No complicated setup, no separate platforms—just secure, HIPAA-compliant video visits that work right within your EHR.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-accent text-sm">✓</span>
                    </div>
                    <span className="text-muted-foreground">HD video and audio quality</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-accent text-sm">✓</span>
                    </div>
                    <span className="text-muted-foreground">Automatic documentation in patient chart</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-accent text-sm">✓</span>
                    </div>
                    <span className="text-muted-foreground">Virtual waiting room for patients</span>
                  </li>
                </ul>
                <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent">
                  <Link to="/contact">Learn More</Link>
                </Button>
              </div>
              <div className="rounded-xl overflow-hidden shadow-xl border border-border">
                <img 
                  src={telehealthImage} 
                  alt="Telehealth Consultation" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Practice?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Book a 15-minute consultation to see how we can customize our platform for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent">
                <Link to="/contact">Book Your Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Features;
