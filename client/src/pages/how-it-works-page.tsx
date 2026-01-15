import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Icons
import {
  Send,
  BarChart,
  Zap,
  Users,
  MessageSquare,
  Play,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

interface StepCardProps {
  icon: React.ElementType;
  stepNumber: number;
  title: string;
  description: string;
  isLast?: boolean;
}

const StepCard = ({ icon: Icon, stepNumber, title, description, isLast = false }: StepCardProps) => {
  return (
    <div className="relative flex flex-col items-center space-y-4">
      <div className="relative">
        <div className="rounded-full bg-primary/10 p-4 relative z-10">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        {!isLast && <div className="absolute -right-full top-1/2 h-1 w-full bg-primary/20 hidden lg:block"></div>}
      </div>
      <div className="rounded-full bg-primary/90 text-white font-bold h-8 w-8 flex items-center justify-center">{stepNumber}</div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-muted-foreground text-center">
        {description}
      </p>
    </div>
  );
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation - Will be replaced by common navbar component */}
      <header className="border-b sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/">
              <div className="text-2xl font-bold text-gradient cursor-pointer">AutoOutreach</div>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/features">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground">Features</a>
            </Link>
            <Link href="/how-it-works">
              <a className="text-sm font-medium text-foreground hover:text-primary">How It Works</a>
            </Link>
            <Link href="/pricing">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground">Pricing</a>
            </Link>
            <Link href="/about">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground">About</a>
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="sm">
              <Link href="/auth">Log In</Link>
            </Button>
            <Button asChild className="btn-gradient">
              <Link href="/auth">Sign Up Free</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* How It Works Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">How AutoOutreach Works</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Our simple 4-step process helps you create successful outreach campaigns
            </p>
            <Button asChild size="lg" className="btn-gradient">
              <Link href="/auth">Get Started Free</Link>
            </Button>
          </div>
        </section>

        {/* Process Overview Section */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">The AutoOutreach Process</h2>
              <p className="text-xl text-muted-foreground mt-3">Four simple steps to outreach success</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              <StepCard 
                icon={Users} 
                stepNumber={1} 
                title="Create Audience" 
                description="Import your contacts or build targeted lists based on your ideal customer profile."
              />
              <StepCard 
                icon={MessageSquare} 
                stepNumber={2} 
                title="Design Templates" 
                description="Create personalized message templates with AI or from scratch for each channel."
              />
              <StepCard 
                icon={Send} 
                stepNumber={3} 
                title="Launch Campaign" 
                description="Schedule and execute your outreach campaign across multiple channels."
              />
              <StepCard 
                icon={BarChart} 
                stepNumber={4} 
                title="Analyze Results" 
                description="Track performance, optimize campaigns, and improve results over time."
                isLast
              />
            </div>
          </div>
        </section>

        {/* Detailed Steps Section */}
        <section className="py-16 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Detailed Process</h2>
              <p className="text-xl text-muted-foreground mt-3">A closer look at each step of the AutoOutreach workflow</p>
            </div>

            {/* Step 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                  Step 1
                </div>
                <h3 className="text-2xl font-bold mb-4">Create Your Audience</h3>
                <p className="text-muted-foreground mb-6">
                  Start by defining who you want to reach. AutoOutreach makes it easy to import existing contacts 
                  from your CRM, upload CSV files, or build targeted lists based on specific criteria.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Import contacts from popular CRMs like Salesforce, HubSpot, or Pipedrive</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Upload CSV files with your contact lists</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Create segments based on job title, industry, company size, and more</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Clean and validate contact data to ensure deliverability</span>
                  </li>
                </ul>
              </div>
              <div className="bg-background rounded-xl p-6 border shadow-sm">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="rounded-full bg-primary/10 p-4 inline-flex mb-4">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <p className="text-muted-foreground">Audience creation interface preview</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              <div className="order-2 lg:order-1 bg-background rounded-xl p-6 border shadow-sm">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="rounded-full bg-primary/10 p-4 inline-flex mb-4">
                      <MessageSquare className="h-8 w-8 text-primary" />
                    </div>
                    <p className="text-muted-foreground">Template editor interface preview</p>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                  Step 2
                </div>
                <h3 className="text-2xl font-bold mb-4">Design Message Templates</h3>
                <p className="text-muted-foreground mb-6">
                  Create compelling message templates that grab attention and drive responses. Our AI-powered template 
                  generator helps you craft personalized messages that resonate with your audience.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Use AI to generate templates tailored to your target audience</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Customize templates with personalization variables</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Create channel-specific versions for email, LinkedIn, and WhatsApp</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Save and share templates across your team</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                  Step 3
                </div>
                <h3 className="text-2xl font-bold mb-4">Launch Your Campaign</h3>
                <p className="text-muted-foreground mb-6">
                  Set up your campaign sequence, schedule your messages, and let AutoOutreach handle the execution.
                  Our platform ensures your messages are delivered at the optimal time for maximum engagement.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Create multi-step sequences with follow-ups</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Set conditions for follow-up messages based on recipient actions</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Schedule messages for optimal delivery times</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Monitor campaign progress in real-time</span>
                  </li>
                </ul>
              </div>
              <div className="bg-background rounded-xl p-6 border shadow-sm">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="rounded-full bg-primary/10 p-4 inline-flex mb-4">
                      <Send className="h-8 w-8 text-primary" />
                    </div>
                    <p className="text-muted-foreground">Campaign launch interface preview</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-background rounded-xl p-6 border shadow-sm">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="rounded-full bg-primary/10 p-4 inline-flex mb-4">
                      <BarChart className="h-8 w-8 text-primary" />
                    </div>
                    <p className="text-muted-foreground">Analytics dashboard preview</p>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                  Step 4
                </div>
                <h3 className="text-2xl font-bold mb-4">Analyze and Optimize</h3>
                <p className="text-muted-foreground mb-6">
                  Track the performance of your campaigns with comprehensive analytics. Identify what's working, 
                  what needs improvement, and make data-driven decisions to optimize your outreach strategy.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Monitor open rates, response rates, and conversion rates</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Compare performance across different channels and segments</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>Receive AI-powered suggestions for improvement</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span>A/B test different approaches to refine your strategy</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Demo Video Section */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">See AutoOutreach in Action</h2>
              <p className="text-xl text-muted-foreground mt-3">Watch our platform demo to see how it all comes together</p>
            </div>
            
            <div className="max-w-4xl mx-auto aspect-video rounded-xl bg-muted border overflow-hidden shadow-lg">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Button size="lg" variant="outline" className="rounded-full bg-background/90">
                  <Play className="mr-2 h-5 w-5" /> Watch Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Create your free account today and start building your first outreach campaign in minutes.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link href="/auth">Create Free Account</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                <Link href="/demo">Schedule Demo</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold text-gradient mb-4">AutoOutreach</div>
              <p className="text-muted-foreground max-w-xs">
                Automate your outreach campaigns and connect with your audience more effectively.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-4">Product</h3>
              <ul className="space-y-2">
                <li><Link href="/features"><a className="text-muted-foreground hover:text-foreground">Features</a></Link></li>
                <li><Link href="/how-it-works"><a className="text-muted-foreground hover:text-foreground">How It Works</a></Link></li>
                <li><Link href="/pricing"><a className="text-muted-foreground hover:text-foreground">Pricing</a></Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link href="/about"><a className="text-muted-foreground hover:text-foreground">About Us</a></Link></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Careers</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} AutoOutreach. All rights reserved.
            </div>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <span className="sr-only">Twitter</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <span className="sr-only">LinkedIn</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <span className="sr-only">GitHub</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
