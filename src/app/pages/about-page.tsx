import { Target, Eye, Award, Users, Heart, Rocket } from "lucide-react";
import { Card, CardContent } from "@/app/components/ui/card";
import aboutHeroImage from "figma:asset/f06c37e526fd9982642ca8a3256f80e52ecd87ed.png";
import ceoImage from "figma:asset/58643080d166bf3493e73f3cfc017939b1e13708.png";
import ctoImage from "figma:asset/672975b6c1d086614f03c08d9bf6c7460187bc33.png";
import cfoImage from "figma:asset/35b04517175a306032e80f68f078bc7b8211090a.png";
import cooImage from "figma:asset/9696011d9359a64171fe7c6232e2cf8e6c7ca9d9.png";

export function AboutPage() {
  const values = [
    {
      title: "Innovation",
      description: "We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.",
      icon: Rocket,
    },
    {
      title: "Excellence",
      description: "We maintain the highest standards in everything we do, from code quality to customer service.",
      icon: Award,
    },
    {
      title: "Collaboration",
      description: "We believe in working closely with our clients as partners to achieve shared success.",
      icon: Users,
    },
    {
      title: "Integrity",
      description: "We operate with transparency, honesty, and ethical practices in all our engagements.",
      icon: Heart,
    },
  ];

  const stats = [
    { label: "Years of Experience", value: "15+" },
    { label: "Projects Completed", value: "500+" },
    { label: "Happy Clients", value: "200+" },
    { label: "Team Members", value: "50+" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary py-40 lg:py-56 overflow-hidden min-h-[700px] lg:min-h-[850px]">
        {/* Full-width background image */}
        <div className="absolute inset-0 z-0">
          <img
            src={aboutHeroImage}
            alt="About Us"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/60 to-secondary/60"></div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl text-primary-foreground text-center mx-auto">
            <h1 className="text-4xl lg:text-6xl mb-6">About GDI Digital Solutions</h1>
            <p className="text-lg lg:text-xl opacity-90">
              Pioneering digital transformation through innovation, expertise, and dedication to excellence
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Originally founded in 2015 as LisiProta Technology Solutions, GDI Digital Solutions has been at the forefront of digital innovation, helping businesses across industries transform their operations and achieve desired growth. What started was an agile team of passionate technologists that thrive on collaborating with clients as a digital solutions partner.
                </p>
                <p>
                  We believe that technology should empower businesses, not complicate them. Our approach combines cutting-edge technical expertise with deep business understanding to deliver solutions that drive real results.
                </p>
                <p>
                  Our team has worked with small businesses, startups, and Fortune 500 companies, helping them navigate the digital landscape and achieve their business objectives through innovative technology solutions.
                </p>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1769600495243-a59eb5688a63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbG93aW5nJTIwbGlnaHRidWxiJTIwaW5ub3ZhdGlvbiUyMGlkZWF8ZW58MXx8fHwxNzY5ODkxMzA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Innovation and Ideas"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-accent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-card">
              <CardContent className="p-8">
                <Target className="h-12 w-12 text-primary mb-4" />
                <h2 className="text-2xl mb-4">Our Mission</h2>
                <p className="text-muted-foreground">
                  To empower businesses with innovative digital solutions that drive growth, efficiency, and competitive advantage. We strive to be more than a service provider—we aim to be a strategic partner in our clients' success.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-8">
                <Eye className="h-12 w-12 text-secondary mb-4" />
                <h2 className="text-2xl mb-4">Our Vision</h2>
                <p className="text-muted-foreground">
                  To be the leading global provider of transformative digital solutions, recognized for our innovation, expertise, and unwavering commitment to client success. We envision a future where technology seamlessly enhances every aspect of business.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent mb-4">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Leadership Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Meet the experienced leaders driving innovation and excellence
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Leader 1 */}
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <img
                  src={ceoImage}
                  alt="CEO"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl mb-1">Anthony Gripper</h3>
              <p className="text-primary mb-2">Chief Executive Officer</p>
              <p className="text-sm text-muted-foreground">
                Leads the firm in aligning strategy, AI innovation and client results to fuel growth.
              </p>
            </div>

            {/* Leader 2 */}
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <img
                  src={ctoImage}
                  alt="CTO"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl mb-1">Kenneth Isham</h3>
              <p className="text-primary mb-2">Chief Technology Officer</p>
              <p className="text-sm text-muted-foreground">
                Directs AI, cloud architecture, and emerging technology solution implementations.
              </p>
            </div>

            {/* Leader 3 */}
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <img
                  src={cfoImage}
                  alt="CFO"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl mb-1">Thomas Dillahunt</h3>
              <p className="text-primary mb-2">Head of Professional Services</p>
              <p className="text-sm text-muted-foreground">
                Oversees client relationships, project delivery, and change management.
              </p>
            </div>

            {/* Leader 4 */}
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                <img
                  src={cooImage}
                  alt="COO"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl mb-1">Darrell Dillahunt</h3>
              <p className="text-primary mb-2">Head of Operations</p>
              <p className="text-sm text-muted-foreground">
                Responsible for operational efficiency and client support.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}