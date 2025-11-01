import { Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Pricing = () => {
  const plans = [
    {
      name: "Solo Practice",
      price: "$299",
      description: "Perfect for individual practitioners",
      features: [
        "1 Provider",
        "Unlimited Patients",
        "EHR & Charting",
        "Appointment Scheduling",
        "Basic Billing",
        "Telehealth (50 visits/mo)",
        "AI Dictation (100 notes/mo)",
        "Email Support",
        "Standard Reports",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Group Practice",
      price: "$799",
      description: "Ideal for growing clinics",
      features: [
        "Up to 5 Providers",
        "Unlimited Patients",
        "Full EHR Suite",
        "Advanced Scheduling",
        "Integrated Billing & Claims",
        "Unlimited Telehealth",
        "Unlimited AI Dictation",
        "Priority Support",
        "Advanced Analytics",
        "Custom Workflows",
        "Lab & Pharmacy Integrations",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large practices and hospitals",
      features: [
        "Unlimited Providers",
        "Unlimited Patients",
        "Enterprise EHR",
        "Multi-Location Support",
        "Advanced Billing Suite",
        "White-Label Options",
        "Unlimited Everything",
        "Dedicated Account Manager",
        "Custom Integrations",
        "On-Premise Deployment Option",
        "SLA Guarantee",
        "Training & Onboarding",
      ],
      cta: "Contact Sales",
      popular: false,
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
              Transparent Pricing,
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> No Surprises</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Choose the plan that fits your practice. All plans include free setup, training, and ongoing support.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20 px-4">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`rounded-2xl border p-8 flex flex-col ${
                    plan.popular
                      ? "border-accent shadow-lg scale-105 bg-card"
                      : "border-border bg-card"
                  }`}
                >
                  {plan.popular && (
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-accent text-accent-foreground">
                        MOST POPULAR
                      </span>
                    </div>
                  )}
                  
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.price !== "Custom" && (
                      <span className="text-muted-foreground">/month</span>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    asChild 
                    size="lg"
                    className={plan.popular ? "bg-gradient-to-r from-primary to-accent" : ""}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    <Link to="/contact">{plan.cta}</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-20 px-4 bg-secondary/30">
          <div className="container max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What's Included in Every Plan</h2>
              <p className="text-xl text-muted-foreground">
                No matter which plan you choose, you get our full commitment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Free setup and implementation",
                "Comprehensive staff training",
                "Data migration assistance",
                "HIPAA compliance included",
                "Regular software updates",
                "99.9% uptime guarantee",
                "Secure cloud backups",
                "Same-hour support response",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-background border border-border">
                  <Check className="w-5 h-5 text-accent flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-4">
          <div className="container max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-6">
              <div className="p-6 rounded-xl border border-border bg-card">
                <h3 className="font-semibold text-lg mb-2">Can I switch plans later?</h3>
                <p className="text-muted-foreground">
                  Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect at your next billing cycle.
                </p>
              </div>
              
              <div className="p-6 rounded-xl border border-border bg-card">
                <h3 className="font-semibold text-lg mb-2">Is there a long-term contract?</h3>
                <p className="text-muted-foreground">
                  No. All plans are month-to-month with no long-term commitment. Cancel anytime with 30 days notice.
                </p>
              </div>
              
              <div className="p-6 rounded-xl border border-border bg-card">
                <h3 className="font-semibold text-lg mb-2">What about data migration?</h3>
                <p className="text-muted-foreground">
                  We handle all data migration from your existing system at no extra cost. Our team ensures a smooth transition.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-card">
                <h3 className="font-semibold text-lg mb-2">Do you offer a free trial?</h3>
                <p className="text-muted-foreground">
                  Yes! We offer a 14-day free trial on Solo and Group Practice plans with full access to all features.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/30">
          <div className="container max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Book a free consultation to discuss your practice needs and get a custom quote.
            </p>
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent">
              <Link to="/contact">Book Your Free Consultation</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;
