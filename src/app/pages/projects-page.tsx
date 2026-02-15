import { Link } from "react-router";
import { ArrowRight, FolderOpen } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";

export function ProjectsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary py-40 lg:py-56 overflow-hidden min-h-[700px] lg:min-h-[850px]">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/80 to-secondary/80"></div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl text-primary-foreground text-center mx-auto">
            <h1 className="text-4xl lg:text-6xl mb-6">Our Projects</h1>
            <p className="text-lg lg:text-xl opacity-90 mb-8">
              Discover the innovative solutions we've built for our clients
            </p>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="rounded-full bg-primary/10 w-24 h-24 flex items-center justify-center mx-auto mb-8">
              <FolderOpen className="h-12 w-12 text-primary" />
            </div>
            <div className="inline-block bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
              Coming Soon
            </div>
            <h2 className="text-3xl lg:text-4xl mb-4">Project Showcase in Development</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              We're preparing an impressive showcase of our completed projects and case studies. You will see how we used technology and AI to transform a valet service into something much more!
            </p>
            <Button asChild size="lg">
              <Link to="/contact">
                Discuss Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 lg:p-12 text-center">
              <h2 className="text-3xl lg:text-4xl mb-4">Have a Project in Mind?</h2>
              <p className="text-lg mb-8 opacity-90">
                Let's discuss how we can bring your vision to life
              </p>
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">
                  Get in Touch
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
