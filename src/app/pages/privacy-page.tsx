import { Shield, Lock, Eye, UserCheck, FileText, Mail } from "lucide-react";

export function PrivacyPage() {
  const sections = [
    {
      icon: FileText,
      title: "Information We Collect",
      content: `We collect information that you provide directly to us, including:
      
• Personal identification information (name, email address, phone number)
• Company information and job title
• Information about your project requirements
• Payment and billing information
• Technical information about your use of our services
• Communications between you and GDI Digital Solutions

We collect this information when you fill out forms, communicate with us, or use our services.`,
    },
    {
      icon: Lock,
      title: "How We Use Your Information",
      content: `We use the information we collect to:
      
• Provide, maintain, and improve our services
• Process transactions and send related information
• Send technical notices, updates, and support messages
• Respond to your comments, questions, and requests
• Communicate about products, services, and events
• Monitor and analyze trends, usage, and activities
• Detect, prevent, and address technical issues
• Comply with legal obligations

We will never sell your personal information to third parties.`,
    },
    {
      icon: Shield,
      title: "Data Security",
      content: `We take the security of your information seriously and implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.

Our security measures include:
• Encryption of data in transit and at rest
• Regular security assessments and audits
• Access controls and authentication measures
• Employee training on data protection
• Secure data centers and infrastructure
• Regular backups and disaster recovery procedures

While we strive to protect your information, no method of transmission over the internet is 100% secure.`,
    },
    {
      icon: Eye,
      title: "Information Sharing",
      content: `We may share your information only in the following circumstances:
      
• With your consent
• With service providers who assist in our operations
• To comply with legal obligations
• To protect rights, property, or safety
• In connection with a merger, sale, or business transfer

All third parties we work with are required to maintain the confidentiality and security of your information and are prohibited from using it for any purpose other than providing services to us.`,
    },
    {
      icon: UserCheck,
      title: "Your Rights",
      content: `You have the right to:
      
• Access your personal information
• Correct inaccurate information
• Request deletion of your information
• Object to processing of your information
• Request restriction of processing
• Data portability
• Withdraw consent at any time

To exercise these rights, please contact us using the information provided below.`,
    },
    {
      icon: Mail,
      title: "Contact Us",
      content: `If you have any questions about this Privacy Policy or our data practices, please contact us at:

Email: privacy@gdidigitalsolutions.com
Phone: +1 (555) 123-4567
Address: 123 Innovation Drive, Tech Valley, CA 94000

We will respond to your inquiry within 30 days.`,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary py-40 lg:py-56 overflow-hidden min-h-[700px] lg:min-h-[850px]">
        {/* Full-width background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1767972464040-8bfee42d7bed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcml2YWN5JTIwc2VjdXJpdHklMjBkaWdpdGFsJTIwbG9ja3xlbnwxfHx8fDE3Njk4ODkxMjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Privacy Policy"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/60 to-secondary/60"></div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl text-primary-foreground text-center mx-auto">
            <h1 className="text-4xl lg:text-6xl mb-6">Privacy Policy</h1>
            <p className="text-lg lg:text-xl opacity-90">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
            <p className="mt-4 opacity-75">Last Updated: January 31, 2026</p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground">
              At GDI Digital Solutions, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you use our services or visit our website.
            </p>
            <p className="text-muted-foreground">
              By using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {sections.map((section, index) => (
              <div key={section.title} className={index !== 0 ? "pt-12 border-t border-border" : ""}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="rounded-full bg-accent p-3 flex-shrink-0">
                    <section.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl">{section.title}</h2>
                </div>
                <div className="ml-16">
                  <p className="text-muted-foreground whitespace-pre-line">{section.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Updates Notice */}
      <section className="py-12 bg-accent">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-lg p-8">
            <h2 className="text-2xl mb-4">Changes to This Privacy Policy</h2>
            <p className="text-muted-foreground">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top of this policy. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
            </p>
          </div>
        </div>
      </section>

      {/* GDPR/CCPA Notice */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-lg p-8">
            <h2 className="text-2xl mb-4">Compliance</h2>
            <p className="opacity-90">
              GDI Digital Solutions is committed to complying with the General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA), and other applicable data protection laws. We regularly review and update our practices to ensure ongoing compliance with these regulations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}