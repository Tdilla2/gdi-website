import { Link } from "react-router";
import { 
  PackageOpen, 
  Lightbulb, 
  Briefcase, 
  Brain, 
  BarChart3, 
  Cloud,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import productDevImage from "figma:asset/d4e48b61593226b0d3b33ada6fab4e428d38016d.png";
import servicesHeroImage from "figma:asset/4c9b274b06f666113aa6a28760d870bcf34845e9.png";
import digitalInnovationsImage from "figma:asset/d2470084321b5d6497c02a1ff54317deba088c84.png";
import professionalServicesImage from "figma:asset/0c9108f0457ac072f129029ac6c52583dc1b0774.png";
import aiConsultingImage from "figma:asset/2238bf16ee5bbc77ebd0366c2dd36b42b4770a99.png";
import dataAnalyticsImage from "figma:asset/c8b71b44499a9e164250d5231c92c0d667ec8fec.png";
import cloudServicesImage from "figma:asset/6ae40089700df08dcb981522f80f0f3cd444939d.png";

export function ServicesPage() {
  const services = [
    {
      title: "Product Development",
      description: "Transform your ideas into market-ready products with our comprehensive development services. We guide you through every stage from concept to launch.",
      icon: PackageOpen,
      image: productDevImage,
      features: [
        "Agile development methodology",
        "User-centric design approach",
        "Cross-platform compatibility",
        "Quality assurance and testing",
        "Post-launch support and maintenance",
      ],
    },
    {
      title: "Digital Innovations",
      description: "Stay ahead of the competition with cutting-edge digital solutions that revolutionize how you do business and engage with customers.",
      icon: Lightbulb,
      image: digitalInnovationsImage,
      features: [
        "Digital transformation strategy",
        "Process automation",
        "IoT and smart solutions",
        "Blockchain integration",
        "Innovation workshops",
      ],
    },
    {
      title: "Professional Services",
      description: "Access expert consulting and professional services to optimize your technology investments and business operations.",
      icon: Briefcase,
      image: professionalServicesImage,
      features: [
        "IT consulting and strategy",
        "Project management",
        "Technical architecture design",
        "Staff augmentation",
        "Training and enablement",
      ],
    },
    {
      title: "AI Consulting",
      description: "Harness the power of artificial intelligence to automate processes, gain insights, and create intelligent applications.",
      icon: Brain,
      image: aiConsultingImage,
      features: [
        "Machine learning model development",
        "Natural language processing",
        "Computer vision solutions",
        "AI strategy and roadmap",
        "Ethical AI implementation",
      ],
    },
    {
      title: "Data Analytics",
      description: "Turn raw data into actionable insights with advanced analytics, visualization, and business intelligence solutions.",
      icon: BarChart3,
      image: dataAnalyticsImage,
      features: [
        "Data warehousing and ETL",
        "Business intelligence dashboards",
        "Predictive analytics",
        "Real-time data processing",
        "Data governance and quality",
      ],
    },
    {
      title: "Cloud Services",
      description: "Modernize your infrastructure with scalable, secure cloud solutions that reduce costs and improve agility.",
      icon: Cloud,
      image: cloudServicesImage,
      features: [
        "Cloud migration services",
        "Multi-cloud strategy",
        "Infrastructure as Code",
        "DevOps and CI/CD",
        "Cloud security and compliance",
      ],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary py-40 lg:py-56 overflow-hidden min-h-[700px] lg:min-h-[850px]">
        {/* Full-width background image */}
        <div className="absolute inset-0 z-0">
          <img
            src={servicesHeroImage}
            alt="Our Services"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/60 to-secondary/60"></div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl text-primary-foreground text-center mx-auto">
            <h1 className="text-4xl lg:text-6xl mb-6">Our Services</h1>
            <p className="text-lg lg:text-xl opacity-90">
              Comprehensive digital solutions designed to transform your business and drive sustainable growth
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-lg shadow-lg w-full h-96 object-contain"
                  />
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <service.icon className="h-14 w-14 text-primary mb-4" />
                  <h2 className="text-3xl mb-4">{service.title}</h2>
                  <p className="text-muted-foreground mb-6 text-lg">{service.description}</p>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild>
                    <Link to="/contact">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 lg:p-12 text-center">
              <h2 className="text-3xl lg:text-4xl mb-4">Need a Custom Solution?</h2>
              <p className="text-lg mb-8 opacity-90">
                We specialize in creating tailored solutions that perfectly fit your unique business requirements
              </p>
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">
                  Discuss Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}