import { Link } from "react-router";
import {
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  BarChart3,
  Users,
  Clock,
  BadgeDollarSign,
  BanknoteArrowUp,
  Sparkles,
  Wallet2,
  LayoutDashboard,
  FileText
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import clarifiproLogo from "@/assets/clarifipro-logo.png";
import clarifiproHero from "@/assets/clarifipro-hero.png";

export function ClarifiProPage() {
  const features = [
    {
      icon: LayoutDashboard,
      title: "P&L Dashboard",
      description: "Interactive profit and loss visualization with drill-down capabilities.",
    },
    {
      icon: BarChart3,
      title: "Product Analytics",
      description: "Understand which products drive your revenue and profitability.",
    },
    {
      icon: BadgeDollarSign,
      title: "Sales Insight",
      description: "Track sales performance across all channels and time periods.",
    },
    {
      icon: Wallet2,
      title: "Cash Flow Tracking",
      description: "Monitor your cash position and predict future cash needs.",
    },
    {
      icon: FileText,
      title: "A/R & A/P Management",
      description: "Stay on top of receivables and payables with smart alerts.",
    },
    {
      icon: Sparkles,
      title: "AI Recommendations",
      description: "Get personalized insights to improve your financial performance.",
    },
  ];

  const benefits = [
    "Improve data accuracy and consistency",
    "Streamline workflows and eliminate bottlenecks",
    "Scale effortlessly as your business grows",
    "Access insights from anywhere, anytime",
    "Integrate with your existing tools and systems",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary py-40 lg:py-56 overflow-hidden min-h-[700px] lg:min-h-[850px]">
        {/* Full-width background image */}
        <div className="absolute inset-0 z-0">
          <img
            src={clarifiproHero}
            alt="Clarifi Pro"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/60 to-secondary/60"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl text-primary-foreground text-center mx-auto">
            <img src={clarifiproLogo} alt="Clarifi Pro" className="h-24 lg:h-32 w-auto mx-auto mb-6" />
            <h1 className="text-4xl lg:text-6xl mb-2">Clarifi Pro Intelligence</h1>
            <p className="text-2xl lg:text-3xl mb-6 opacity-90">Financial Dashboard</p>
            <p className="text-lg lg:text-xl opacity-90 mb-8">
              Professional-grade clarity for your business data. Make better decisions faster with intelligent insights and powerful analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <a href="https://clarifipro.com" target="_blank" rel="noopener noreferrer">
                  Visit Clarifi Pro
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white text-primary border-white hover:bg-white/90">
                <Link to="/contact">
                  Request Demo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Powerful Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to transform raw data into crystal-clear insights
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardContent className="p-6">
                  <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-accent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl mb-6">Why Choose Clarifi Pro?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Clarifi Pro is designed for businesses that demand clarity and precision in their data analysis. Our platform combines cutting-edge technology with intuitive design to deliver results that matter.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-primary/5 rounded-2xl p-8 lg:p-12">
              <div className="text-center">
                <div className="text-6xl font-bold text-primary mb-2">QuickBooks & Shopify</div>
                <p className="text-lg text-muted-foreground mb-6">Dynamic Integrations</p>
                <div className="text-6xl font-bold text-primary mb-2">99.9%</div>
                <p className="text-lg text-muted-foreground mb-6">Uptime Guarantee</p>
                <div className="text-6xl font-bold text-primary mb-2">Personalized Analytics</div>
                <p className="text-lg text-muted-foreground">AI Powered</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 lg:p-12 text-center">
              <h2 className="text-3xl lg:text-4xl mb-4">Ready to Get Started?</h2>
              <p className="text-lg mb-8 opacity-90">
                Experience the power of Clarifi Pro and transform how your business handles data
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <a href="https://clarifipro.com" target="_blank" rel="noopener noreferrer">
                    Visit Clarifi Pro
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-white text-primary border-white hover:bg-white/90">
                  <Link to="/contact">
                    Contact Sales
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
