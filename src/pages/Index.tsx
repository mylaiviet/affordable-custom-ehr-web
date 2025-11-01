import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle2, ArrowRight, FileText, Calendar, DollarSign, Video, Mic, BarChart, Star } from "lucide-react";
import heroImage from "@/assets/hero-doctor.jpg";
import dashboardPreview from "@/assets/dashboard-preview.jpg";
import teamImage from "@/assets/team-collaboration.jpg";
import telehealthImage from "@/assets/telehealth.jpg";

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
          {/* Background Image - Transparent/Subtle */}
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src={telehealthImage} 
              alt="Doctor and patient consultation" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background -z-10" />
          
          <div className="container relative z-10">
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

        {/* Featured Trustpilot Review */}
        <section className="py-12 px-4 bg-gradient-to-b from-background to-secondary/30">
          <div className="container max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Left Column - Review Content */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 fill-[#00B67A] text-[#00B67A]" />
                  <span className="text-xl font-semibold text-foreground">Trustpilot</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                  Affordable, Custom EHR/PM for Solo & Group Practices
                </h2>
                
                <div>
                  <h3 className="text-xl font-bold mb-3 underline">Rock solid support!</h3>
                  <div className="space-y-3 text-muted-foreground leading-relaxed text-sm">
                    <p>
                      I recently switched to Affordable Custom EHR, and I'm genuinely impressed with the level of service. 
                      Sherwin and his team have been absolutely outstanding throughout the entire process.
                    </p>
                    <p>
                      From the initial consultation to the implementation and beyond, they've been knowledgeable, resourceful, 
                      and incredibly responsive. They really take the time to understand your practice's unique needs and work 
                      with you to customize the system accordingly.
                    </p>
                    <p>
                      The platform itself is intuitive and powerful, but what really sets them apart is their commitment to 
                      customer success. Any questions or issues are addressed promptly, and they're always willing to go the 
                      extra mile to ensure you're satisfied.
                    </p>
                    <p>
                      I would highly recommend Affordable Custom EHR to any practice looking for a comprehensive EHR solution 
                      with exceptional support. You won't be disappointed!
                    </p>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground">Date of experience: October 30, 2024</p>
                
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-white font-semibold text-sm shrink-0">
                    PW
                  </div>
                  <div>
                    <p className="font-bold text-sm text-foreground">Poppy Walker</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-muted-foreground">1 review</span>
                      <span className="text-muted-foreground text-xs">•</span>
                      <span className="text-xs text-muted-foreground">US</span>
                      <div className="flex gap-0.5 ml-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-[#00B67A] text-[#00B67A]" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <p className="text-2xl md:text-3xl font-bold text-foreground">833-693-1972</p>
                </div>
              </div>
              
              {/* Right Column - Image */}
              <div className="relative">
                <div className="rounded-xl overflow-hidden shadow-xl">
                  <img 
                    src={teamImage} 
                    alt="Poppy Walker - Trustpilot Reviewer" 
                    className="w-full h-[400px] object-cover object-center"
                  />
                </div>
              </div>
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

        {/* Some Clients Section */}
        <section className="py-20 px-4">
          <div className="container max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Some Clients</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
              {/* Serenity Counseling Services Hawaii */}
              <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                <svg className="w-16 h-16 mb-3" viewBox="0 0 48 48">
                  <rect x="6" y="8" width="36" height="32" fill="#BBDEFB" rx="2"/>
                  <rect x="6" y="8" width="18" height="32" fill="#90CAF9"/>
                  <circle cx="12" cy="24" r="4" fill="#FFC107"/>
                  <path d="M10 22 L12 24 L14 22" stroke="#FFC107" strokeWidth="2" fill="none"/>
                </svg>
                <h3 className="text-sm font-bold text-[#1976D2] mb-1" style={{ fontFamily: 'Georgia, serif' }}>Serenity</h3>
                <p className="text-xs text-[#1976D2] text-center">Counseling Services Hawaii</p>
                <p className="text-[10px] text-[#1976D2] mt-1">Peace Through Knowledge</p>
              </div>

              {/* Deborah Heart and Lung Center */}
              <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-[#DC2626] rounded flex items-center justify-center shrink-0">
                    <span className="text-white text-2xl font-bold">D</span>
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-base text-[#1976D2]">Deborah</h3>
                    <p className="text-xs text-[#1976D2]">Heart and Lung Center</p>
                  </div>
                </div>
              </div>

              {/* Joseph's House */}
              <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                <svg className="w-20 h-20 mb-3" viewBox="0 0 48 48">
                  <path d="M24 10 L18 20 L24 24 L30 20 Z" fill="#1976D2"/>
                  <path d="M18 20 L12 28 L18 32 L24 28 Z" fill="#1976D2"/>
                  <path d="M30 20 L36 28 L30 32 L24 28 Z" fill="#1976D2"/>
                  <path d="M12 28 L18 36 L24 32 L30 36 L36 28" fill="#FF9800"/>
                  <circle cx="24" cy="26" r="12" fill="#9E9E9E" opacity="0.3"/>
                </svg>
                <h3 className="text-sm font-bold text-[#1565C0] lowercase">joseph's house</h3>
                <p className="text-xs text-[#64B5F6] font-semibold">HEALING TOGETHER</p>
              </div>

              {/* Strengthening Within */}
              <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                <svg className="w-20 h-20 mb-3" viewBox="0 0 48 48">
                  <circle cx="24" cy="24" r="22" fill="#FF9800"/>
                  <circle cx="24" cy="24" r="22" fill="#9E9E9E" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)' }}/>
                  <path d="M16 20 L20 24 L16 28 M28 20 L32 24 L28 28" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M20 24 Q24 24, 28 24" stroke="white" strokeWidth="2" fill="none"/>
                </svg>
                <h3 className="text-sm font-bold text-[#FF9800] lowercase" style={{ fontFamily: 'Georgia, serif' }}>Strengthening within</h3>
              </div>

              {/* MED BOSS Consulting */}
              <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                <div className="mb-3">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <span className="text-4xl font-black text-[#1565C0]">M</span>
                    <span className="text-4xl font-black text-[#64B5F6]" style={{ transform: 'translateY(-3px)' }}>B</span>
                  </div>
                  <p className="text-xs font-bold text-[#1565C0] tracking-wider">MED BOSS</p>
                  <p className="text-xs font-bold text-[#1565C0] tracking-wider">CONSULTING</p>
                </div>
              </div>

              {/* Wellspring Child & Family Counseling Center */}
              <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-12 h-12" viewBox="0 0 40 40">
                    <path d="M20 8 Q8 20, 20 32 Q32 20, 20 8" fill="#81C784"/>
                    <path d="M20 12 Q12 20, 20 28 Q28 20, 20 12" fill="#4CAF50"/>
                  </svg>
                  <div className="text-left">
                    <h3 className="text-sm font-bold text-[#2E7D32] lowercase" style={{ fontFamily: 'Georgia, serif' }}>wellspring</h3>
                    <p className="text-[10px] text-[#2E7D32] font-bold uppercase">CHILD & FAMILY COUNSELING CENTER</p>
                  </div>
                </div>
              </div>

              {/* Reencuentro */}
              <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                <svg className="w-16 h-16 mb-3" viewBox="0 0 48 48">
                  <path d="M24 18 C20 18, 18 22, 18 26 C18 30, 24 34, 24 34 C24 34, 30 30, 30 26 C30 22, 28 18, 24 18 Z" fill="#DC2626"/>
                  <path d="M20 22 L22 26 M26 22 L28 26" stroke="#FFE0B2" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
                <h3 className="text-sm font-bold text-[#7B1FA2]">Reencuentro</h3>
                <p className="text-[10px] text-gray-700">A Safe Place To Be...</p>
              </div>

              {/* Moden Medical Group */}
              <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                <div className="bg-[#8B0000] rounded-lg px-4 py-3 flex items-center gap-3">
                  <div className="w-14 h-14 bg-[#008080] rounded-full flex items-center justify-center">
                    <svg className="w-10 h-10" viewBox="0 0 32 32">
                      <path d="M6 18 L10 16 L14 20 L18 16 L22 18 L26 16" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                      <circle cx="10" cy="12" r="2" fill="white"/>
                    </svg>
                  </div>
                  <div className="text-white">
                    <h3 className="text-sm font-bold">MODEN</h3>
                    <p className="text-[10px] text-gray-300">MEDICAL GROUP</p>
                  </div>
                </div>
              </div>

              {/* Health Brigade */}
              <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm">
                <div className="bg-gray-900 rounded-lg px-4 py-3 flex items-center gap-3">
                  <div className="w-14 h-14 bg-white rounded p-1.5">
                    <div className="grid grid-cols-3 gap-1 h-full">
                      <div className="bg-red-500 rounded-sm"></div>
                      <div className="bg-green-500 rounded-sm"></div>
                      <div className="bg-blue-500 rounded-sm"></div>
                      <div className="bg-yellow-500 rounded-sm"></div>
                      <div className="bg-cyan-500 rounded-sm"></div>
                      <div className="bg-orange-500 rounded-sm"></div>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-white lowercase">health brigade</h3>
                </div>
              </div>
            </div>
            <div className="text-center mt-8">
              <p className="text-base font-medium text-gray-700">Tel: 833-693-1972</p>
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

        {/* Blog Section */}
        <section className="py-20 px-4">
          <div className="container max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest from Our Blog</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Stay updated with insights, best practices, and healthcare technology trends.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: "Why Custom EHR Systems Are Transforming Healthcare",
                  excerpt: "Healthcare is evolving rapidly, and technology plays a crucial role in this transformation. One of the most significant advancements is the rise of customized EHR systems.",
                  author: "Sherwin Gaddis",
                  date: "1 day ago",
                  readTime: "3 min read",
                  category: "Patient Engagement Solutions",
                },
                {
                  title: "Custom EMR Solutions: Tailored for Your Practice",
                  excerpt: "In today's fast-paced healthcare environment, managing patient information efficiently is crucial. Electronic Medical Records (EMR) systems have revolutionized how medical practices operate.",
                  author: "Sherwin Gaddis",
                  date: "3 days ago",
                  readTime: "4 min read",
                  category: "Clinic Startup",
                },
                {
                  title: "Revolutionizing Writing: Grammarly AI in Healthcare",
                  excerpt: "In the fast-paced world of healthcare, clear and accurate communication is essential. Medical professionals must document patient information, write reports, and communicate effectively.",
                  author: "Sherwin Gaddis",
                  date: "5 days ago",
                  readTime: "3 min read",
                  category: "Emerging Tech",
                },
              ].map((post, index) => (
                <article
                  key={index}
                  className="group rounded-xl border border-border bg-background hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="px-2 py-1 bg-accent/10 text-accent rounded text-xs font-medium">
                        {post.category}
                      </span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold group-hover:text-accent transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-muted-foreground line-clamp-3 text-sm">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div>
                        <p className="text-sm font-medium">{post.author}</p>
                        <p className="text-xs text-muted-foreground">{post.readTime}</p>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link to="/blog" className="group-hover:text-accent">
                          Read More
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center">
              <Button asChild size="lg" variant="outline" className="text-lg">
                <Link to="/blog">
                  View All Blog Posts
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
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
