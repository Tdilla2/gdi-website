import { Link } from "react-router";
import { ArrowRight, BarChart3, Users, Zap, DollarSign, Baby, ClipboardCheck, Camera, School, FileText, UtensilsCrossed, Building2, UserCog, Monitor, Link2 } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import { useEffect } from "react";

export function KidTrackerPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-40 lg:py-56 overflow-hidden min-h-[700px] lg:min-h-[850px]">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1920&h=1080&fit=crop&q=80')"
          }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/80 to-secondary/85"></div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl text-primary-foreground text-center mx-auto">
            <h1 className="text-4xl lg:text-6xl mb-6 font-bold drop-shadow-lg">KidTrackerApp™</h1>
            <p className="text-lg lg:text-xl opacity-95 mb-8 drop-shadow-md">
              Your Complete Daycare Management Solution
            </p>
            <Button asChild size="lg" variant="secondary" className="text-xl px-12 py-6 h-auto">
              <Link to="/contact">
                Start a Free Trial
                <ArrowRight className="ml-2 h-6 w-6" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 bg-accent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Key Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage your daycare efficiently
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Baby className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Managing Children</h4>
                <p className="text-muted-foreground text-sm">
                  Add and manage children enrolled in your daycare with comprehensive profiles including photos, parent information, emergency contacts, and recurring charges.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <ClipboardCheck className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Attendance Tracking</h4>
                <p className="text-muted-foreground text-sm">
                  Track daily check-ins and check-outs for all children. View real-time attendance statistics and export attendance data for any date range.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Camera className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Daily Activities & Photos</h4>
                <p className="text-muted-foreground text-sm">
                  Document bathroom times, nap schedules, moods, and behaviors. Upload daily photos with captions that parents can view in their portal.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <School className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Classrooms Management</h4>
                <p className="text-muted-foreground text-sm">
                  Organize children into classrooms with assigned teachers, age ranges, and capacity limits. Monitor classroom occupancy at a glance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Financial Management</h4>
                <p className="text-muted-foreground text-sm">
                  Monitor total revenue, expenses, net income, and pending payments. Track month-over-month trends and revenue by child.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Invoicing System</h4>
                <p className="text-muted-foreground text-sm">
                  Create single or multi-child invoices with automatic recurring charges. Track invoice status, due dates, and payment history.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Reports & Analytics</h4>
                <p className="text-muted-foreground text-sm">
                  Generate detailed attendance and financial reports. Customize date ranges, filter data, and export to PDF, CSV, or Excel.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <UtensilsCrossed className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Meal Menu Management</h4>
                <p className="text-muted-foreground text-sm">
                  Plan weekly menus for breakfast, lunch, and snacks. Copy previous week menu and print for posting.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Company Information</h4>
                <p className="text-muted-foreground text-sm">
                  Manage your daycare business information, operating hours, license details, and upload your company logo for branding.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <UserCog className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">User Management</h4>
                <p className="text-muted-foreground text-sm">
                  Create and manage staff and parent accounts with role-based access. Auto-generate mobile app codes for parent accounts.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Monitor className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Parent Portal</h4>
                <p className="text-muted-foreground text-sm">
                  Parents can view their children's attendance, daily activities, photos, invoices, and classroom assignments from dedicated portal.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Link2 className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-2">QuickBooks Integration</h4>
                <p className="text-muted-foreground text-sm">
                  Seamlessly sync your financial data with QuickBooks for streamlined accounting. Automatically export invoices, payments, and expenses.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 lg:p-12 text-center">
              <Button asChild size="lg" variant="secondary" className="text-xl px-12 py-6 h-auto">
                <Link to="/contact">
                  Start a Free Trial
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
