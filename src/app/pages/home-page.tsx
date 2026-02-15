import { Link } from "react-router";
import { 
  Lightbulb, 
  BarChart3, 
  PackageOpen, 
  Shield, 
  Globe, 
  TrendingUp, 
  Users, 
  Zap, 
  Cpu,
  ArrowRight,
  Star
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import heroImage from "figma:asset/3014f0eb882b9a8529731979c089619e09130656.png";
import productDevImage from "figma:asset/d4e48b61593226b0d3b33ada6fab4e428d38016d.png";
import digitalInnovationsImage from "figma:asset/2238bf16ee5bbc77ebd0366c2dd36b42b4770a99.png";

export function HomePage() {
  const featuredServices = [
    {
      title: "Digital Innovations",
      description: "Transform your business with cutting-edge digital solutions that drive growth and efficiency.",
      icon: Lightbulb,
      image: digitalInnovationsImage,
    },
    {
      title: "Data Analytics",
      description: "Unlock insights from your data with advanced analytics and business intelligence solutions.",
      icon: BarChart3,
      image: "https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3Njk4NzQzNDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Product Development",
      description: "From concept to launch, we build innovative products that delight users and exceed expectations.",
      icon: PackageOpen,
      image: productDevImage,
    },
  ];

  const whyChooseUs = [
    {
      title: "Proven Security",
      description: "Enterprise-grade security measures to protect your data and maintain compliance.",
      icon: Shield,
    },
    {
      title: "Global Reach",
      description: "Serving clients worldwide with 24/7 support and multilingual capabilities.",
      icon: Globe,
    },
    {
      title: "Growth",
      description: "Scalable solutions designed to grow with your business needs.",
      icon: TrendingUp,
    },
    {
      title: "Collaboration",
      description: "Work seamlessly with our team through agile methodologies and transparent communication.",
      icon: Users,
    },
    {
      title: "Innovation Focus",
      description: "Stay ahead of the curve with the latest technologies and industry best practices.",
      icon: Zap,
    },
    {
      title: "Technology",
      description: "Leverage cutting-edge tools and platforms for optimal performance.",
      icon: Cpu,
    },
  ];

  const testimonials = [
    {
      name: "Tim Milbourne",
      role: "CEO, TMG Consulting Engineers",
      content: "GDI Digital Solutions transformed our business processes completely. Their expertise helped us automate multiple workflows and gain insights into increased productivity opportunities.",
      image: "https://images.unsplash.com/photo-1567849859756-79bf6a9d62f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwZXhlY3V0aXZlfGVufDF8fHx8MTc2OTg4NDIyMnww&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 5,
    },
    {
      name: "Kelvin Staley",
      role: "President, CoolBreeze HVAC",
      content: "Outstanding technology delivery services. This team helped us with our website and internal scheduling needs. Looking forward to continuing to take their help with by incorporating AI into our business processes.",
      image: "https://images.unsplash.com/photo-1737574821698-862e77f044c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2OTg0ODcwNHww&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 5,
    },
    {
      name: "Joshua McMillan",
      role: "President, Impericom, LLC",
      content: "Working with GDI Digital Solutions has completely transformed my bookkeeping operations. Their custom development work has saved me countless hours every week, and their communication throughout the entire process has been exceptional. I won’t trust any other company with my digital needs—GDI Digital Solutions is the only partner I’ll ever use. I highly recommend them to anyone looking for reliable, innovative, and truly supportive digital solutions.",
      image: "https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlcnNvbnxlbnwxfHx8fDE3Njk4MDEyNzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 5,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary py-40 lg:py-56 overflow-hidden min-h-[700px] lg:min-h-[850px]">
        {/* Full-width background image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Digital Technology"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/60 to-secondary/60"></div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl text-primary-foreground">
            <h1 className="text-4xl lg:text-6xl mb-6">
              Transforming Ideas Into <span className="text-cyan-300">Digital Excellence</span>
            </h1>
            <p className="text-lg lg:text-xl mb-8 opacity-90">
              GDI Digital Solutions delivers innovative technology services that transform businesses and drive sustainable growth in the digital age.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link to="/services">
                  Explore Our Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl mb-4">Advance Your Business</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <Card key={service.title} className="group hover:shadow-lg transition-shadow overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <service.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Button asChild variant="link" className="p-0 h-auto">
                    <Link to="/services" className="text-primary">
                      Learn More <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-accent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We combine expertise, innovation, and dedication to deliver exceptional results
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <item.icon className="h-10 w-10 text-secondary mb-4" />
                <h3 className="mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => {
              // Get initials from name
              const initials = testimonial.name
                .split(' ')
                .map(word => word[0])
                .join('')
                .toUpperCase();
              
              return (
                <Card key={testimonial.name} className="bg-card">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 italic">"{testimonial.content}"</p>
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-medium">{initials}</span>
                      </div>
                      <div>
                        <p className="font-medium">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl mb-6">Ready to Transform Your Business?</h2>
          <p className="text-lg mb-8 opacity-90">
            Let's discuss how we can help you achieve your digital goals
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}