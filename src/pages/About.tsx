import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, Users, Heart, Zap } from "lucide-react";
import teamImage from "@/assets/team-collaboration.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Patient-Centered",
      description: "Everything we build puts patient care first. Better tools for clinicians mean better outcomes for patients.",
    },
    {
      icon: Users,
      title: "Built by Practitioners",
      description: "Our team includes physicians and healthcare administrators who understand your daily challenges.",
    },
    {
      icon: Shield,
      title: "Security First",
      description: "HIPAA compliance isn't an afterthought—it's built into every feature from the ground up.",
    },
    {
      icon: Zap,
      title: "Continuous Innovation",
      description: "We're constantly improving based on user feedback, adding new features monthly.",
    },
  ];

  const stats = [
    { number: "10,000+", label: "Healthcare Providers" },
    { number: "500+", label: "Clinics Nationwide" },
    { number: "99.9%", label: "Uptime Guarantee" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-secondary/50 to-background">
          <div className="container max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Built by Healthcare Professionals,
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> For Healthcare Professionals</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              We understand the challenges of modern medical practice because we've lived them.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 px-4">
          <div className="container max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                To empower healthcare providers with affordable, customizable technology that eliminates administrative burden 
                and lets them focus on what matters most: delivering exceptional patient care.
              </p>
            </div>

            <div className="rounded-xl overflow-hidden shadow-xl border border-border">
              <img 
                src={teamImage} 
                alt="Our Team" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-4 bg-secondary/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                These principles guide every decision we make and every feature we build.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div 
                    key={index}
                    className="p-6 rounded-xl border border-border bg-background"
                  >
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 px-4">
          <div className="container">
            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 px-4 bg-secondary/30">
          <div className="container max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Affordable CustomEHR?</h2>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-xl border border-border bg-background">
                <h3 className="text-xl font-semibold mb-3">Truly Customizable</h3>
                <p className="text-muted-foreground">
                  Unlike one-size-fits-all solutions, we customize our platform to match your exact workflow. Every specialty, 
                  every practice style, every preference—we adapt to you, not the other way around.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-background">
                <h3 className="text-xl font-semibold mb-3">Affordable Without Compromise</h3>
                <p className="text-muted-foreground">
                  We believe cost shouldn't be a barrier to excellent technology. Our pricing is transparent and designed 
                  for practices of all sizes, with no hidden fees or surprise charges.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-background">
                <h3 className="text-xl font-semibold mb-3">Rock-Solid Support</h3>
                <p className="text-muted-foreground">
                  When you need help, you'll talk to real people who know healthcare IT inside and out. Same-hour response 
                  times and a dedicated account manager for every practice.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-background">
                <h3 className="text-xl font-semibold mb-3">Security You Can Trust</h3>
                <p className="text-muted-foreground">
                  Built on AWS infrastructure with 99.9% uptime, bank-level encryption, and full HIPAA compliance. 
                  Regular security audits and automatic backups give you peace of mind.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join Thousands of Satisfied Practitioners
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Experience the difference a truly customized EHR can make in your practice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent">
                <Link to="/contact">Schedule a Demo</Link>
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

export default About;
