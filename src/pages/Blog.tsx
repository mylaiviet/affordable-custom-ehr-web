import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, ChevronDown, Heart, MessageCircle, Eye, Play } from "lucide-react";
import dashboardPreview from "@/assets/dashboard-preview.jpg";
import teamImage from "@/assets/team-collaboration.jpg";
import telehealthImage from "@/assets/telehealth.jpg";
import heroImage from "@/assets/hero-doctor.jpg";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Posts");

  const categories = [
    "All Posts",
    "Patient Engagement Solutions",
    "Emerging Tech",
    "Clinic Startup",
    "Case Studies",
    "Engineering",
    "Affordable Custom EHR",
  ];

  const blogPosts = [
    {
      title: "Why Custom EHR Systems Are Transforming Healthcare",
      excerpt: "Healthcare is evolving rapidly, and technology plays a crucial role in this transformation. One of the most significant advancements is the rise of customized EHR systems. These tailored electronic health record solutions are changing how medical professionals manage patient data, streamline workflows, and improve care quality. Unlike generic software, customized EHRs are designed to meet the specific needs of healthcare providers, making them more efficient and user-friendly.",
      author: "Sherwin Gaddis",
      date: "1 day ago",
      readTime: "3 min read",
      category: "Patient Engagement Solutions",
      image: teamImage,
      views: 1,
      comments: 0,
      type: "image",
    },
    {
      title: "Custom EMR Solutions: Tailored for Your Practice",
      excerpt: "In today's fast-paced healthcare environment, managing patient information efficiently is crucial. Electronic Medical Records (EMR) systems have revolutionized how medical practices operate, but not all EMR solutions fit every practice perfectly. This is where custom electronic records come into play. Tailored specifically to your practice's unique needs, these systems can enhance workflow, improve patient care, and streamline administrative tasks.",
      author: "Sherwin Gaddis",
      date: "3 days ago",
      readTime: "4 min read",
      category: "Clinic Startup",
      image: dashboardPreview,
      views: 15,
      comments: 2,
      type: "image",
    },
    {
      title: "Emerging Technologies in Healthcare: A Deep Dive",
      excerpt: "Explore the latest emerging technologies transforming healthcare delivery. From AI-powered diagnostics to telemedicine innovations, discover how cutting-edge technology is revolutionizing patient care and medical practices. Join us for an in-depth look at the future of healthcare technology.",
      author: "Sherwin Gaddis",
      date: "5 days ago",
      readTime: "10 min watch",
      category: "Emerging Tech",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with actual video URL
      image: telehealthImage,
      views: 12,
      comments: 3,
      type: "video",
    },
    {
      title: "The Perils of Overcomplicating: A Wound Care Software Case Study",
      excerpt: "When simplicity is the goal, even the best ideas can get lost in a sea of features. In our two-year journey with a doctor who approached us with a clear-cut concept, we witnessed firsthand how a straightforward idea can gradually become a complex beast. Learn how feature creep transformed a simple, efficient tool into an overcomplicated system.",
      author: "Sherwin Gaddis",
      date: "Feb 22",
      readTime: "2 min read",
      category: "Case Studies",
      videoUrl: "https://www.youtube.com/embed/Ji8N-2jmpKE",
      image: dashboardPreview,
      views: 18,
      comments: 4,
      type: "video",
    },
    {
      title: "Crafting Tailored EHR Systems for Better Patient Outcomes",
      excerpt: "One of the primary advantages is flexibility. Healthcare providers can choose features that cater to their particular specialty or patient population. For example, a pediatric clinic may require different functionalities compared to a geriatric practice. Custom solutions ensure that essential workflows are streamlined, reducing the time spent on unnecessary tasks.",
      author: "Sherwin Gaddis",
      date: "Oct 24",
      readTime: "4 min read",
      category: "Engineering",
      image: heroImage,
      views: 23,
      comments: 5,
      type: "image",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Categories Navigation */}
        <section className="py-4 px-4 border-b border-border bg-background sticky top-[65px] z-40">
          <div className="container max-w-6xl">
            <div className="flex flex-wrap items-center gap-3">
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {category}
                </button>
              ))}
              <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground flex items-center gap-1">
                More
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-12 px-4">
          <div className="container max-w-5xl">
            <div className="space-y-8">
              {blogPosts
                .filter(post => selectedCategory === "All Posts" || post.category === selectedCategory)
                .map((post, index) => (
                <article
                  key={index}
                  className="group flex flex-col md:flex-row gap-6 border-b border-border pb-8 last:border-b-0 hover:opacity-90 transition-opacity"
                >
                  {/* Image or Video */}
                  <div className="md:w-2/5 flex-shrink-0">
                    <div className="relative w-full h-64 md:h-56 rounded-lg overflow-hidden bg-gray-200">
                      {post.type === "video" && post.videoUrl ? (
                        <div className="relative w-full h-full">
                          <iframe
                            src={post.videoUrl}
                            title={post.title}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            loading="lazy"
                          />
                          <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                            <Play className="w-3 h-3" />
                            Video
                          </div>
                        </div>
                      ) : post.type === "video" && post.image ? (
                        <div className="relative w-full h-full group">
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors cursor-pointer">
                              <Play className="w-8 h-8 text-primary ml-1" fill="currentColor" />
                            </div>
                          </div>
                          <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                            <Play className="w-3 h-3" />
                            Video Available
                          </div>
                        </div>
                      ) : (
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:w-3/5 flex flex-col justify-between">
                    <div>
                      {/* Author Info */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center overflow-hidden">
                          <span className="text-white text-sm font-semibold">SG</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">Sherwin Gaddis</span>
                          <span>•</span>
                          <span>{post.date}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h2 className="text-2xl md:text-3xl font-bold mb-3 leading-tight group-hover:text-accent transition-colors">
                        {post.title}
                      </h2>

                      {/* Excerpt */}
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Metrics */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span>{post.views} {post.views === 1 ? 'view' : 'views'}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments} {post.comments === 1 ? 'comment' : 'comments'}</span>
                      </div>
                      <button className="flex items-center gap-1 hover:text-accent transition-colors">
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/30">
          <div className="container max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Practice?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Book a 15-minute consultation to see how we can customize our platform for your needs.
            </p>
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent">
              <Link to="/contact">
                Book Your Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;

