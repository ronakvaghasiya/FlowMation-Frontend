import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
import {
  Play,
  Check,
  Zap,
  Users,
  BarChart,
  MessageSquare,
  Send,
  Clock,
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
    <div className="flex flex-col items-center md:items-start md:flex-row gap-6">
      <div className="flex flex-col items-center">
        <div className="rounded-full bg-primary/10 p-4 relative z-10">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        {!isLast && <div className="w-px h-16 bg-border mt-4 md:h-full"></div>}
      </div>
      <div className="flex-1">
        <div className="rounded-full bg-primary/90 text-white font-bold h-8 w-8 flex items-center justify-center mb-3">{stepNumber}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background w-full">
      {/* Navigation */}
      <header className="border-b sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/">
              <div className="text-2xl font-bold text-gradient cursor-pointer">FlowMation</div>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="/features" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Features
            </NavLink>
            <NavLink href="/how-it-works" className="text-sm font-medium text-foreground hover:text-primary">
              How It Works
            </NavLink>
            <NavLink href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Pricing
            </NavLink>
            <NavLink href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              About
            </NavLink>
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
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">How FlowMation Works</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Our streamlined process makes it easy to create and manage outreach campaigns that deliver results.
            </p>
            <Button asChild size="lg" className="btn-gradient">
              <Link href="/auth">Get Started Free</Link>
            </Button>
          </div>
        </section>

        {/* Steps Overview Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">A Simple, Powerful Process</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                FlowMation guides you through each step of creating effective outreach campaigns
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-16">
                <StepCard 
                  icon={Users} 
                  stepNumber={1} 
                  title="Create Your Audience" 
                  description="Import contacts, build lists, and segment your audience based on specific criteria to ensure your message reaches the right people."
                />
                <StepCard 
                  icon={MessageSquare} 
                  stepNumber={2} 
                  title="Design Message Templates" 
                  description="Create or use AI to generate personalized templates for each channel. Our AI assistant helps craft messages that resonate with your audience."
                />
                <StepCard 
                  icon={Send} 
                  stepNumber={3} 
                  title="Launch Your Campaign" 
                  description="Schedule messages, set up sequences, and automate follow-ups across channels. Our platform handles the timing and delivery for optimal results."
                />
                <StepCard 
                  icon={BarChart} 
                  stepNumber={4} 
                  title="Analyze and Optimize" 
                  description="Track performance, gather insights, and continuously improve your strategy. Detailed analytics help you understand what's working and where to adjust."
                  isLast
                />
              </div>
              <div className="bg-muted/30 rounded-xl p-8 border hidden md:block">
                <div className="aspect-video bg-background rounded-lg flex items-center justify-center shadow-md">
                  <div className="text-center">
                    <div className="rounded-full bg-primary/10 p-5 inline-flex mb-4">
                      <Play className="h-10 w-10 text-primary" />
                    </div>
                    <p className="text-muted-foreground">Watch how FlowMation works</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Benefits Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Why Our Approach Works</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Our platform is designed with your success in mind
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-6">
                <div className="rounded-full bg-primary/10 p-4 mb-6">
                  <Zap className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Automation That Works</h3>
                <p className="text-muted-foreground">
                  Our intelligent automation handles the repetitive tasks while keeping your outreach feeling personal and authentic.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6">
                <div className="rounded-full bg-primary/10 p-4 mb-6">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Built for Relationships</h3>
                <p className="text-muted-foreground">
                  We focus on helping you build genuine connections, not just sending messages. Our platform helps you nurture leads into lasting relationships.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6">
                <div className="rounded-full bg-primary/10 p-4 mb-6">
                  <Clock className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Save Time, Get Results</h3>
                <p className="text-muted-foreground">
                  Our customers report saving up to 15 hours per week on outreach activities while seeing better response rates and conversions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Everything you need to know about our platform
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-4">
                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-2">How does FlowMation personalize messages?</h3>
                  <p className="text-muted-foreground">
                    Our AI personalization engine analyzes your contact data and creates dynamic content that feels personal to each recipient. It can customize messaging based on industry, role, company size, and other variables you provide.
                  </p>
                </div>

                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-2">Can I use my existing email and LinkedIn accounts?</h3>
                  <p className="text-muted-foreground">
                    Yes, FlowMation integrates with your existing email accounts (Gmail, Outlook, etc.) and LinkedIn profile. We use secure API connections and follow all platform policies to ensure compliance.
                  </p>
                </div>

                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-2">How do I know if my campaigns are working?</h3>
                  <p className="text-muted-foreground">
                    Our comprehensive analytics dashboard shows you open rates, response rates, meeting bookings, and other key metrics. You can see what's working and what needs adjustment to continuously improve your results.
                  </p>
                </div>

                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-2">Is there a limit to how many contacts I can add?</h3>
                  <p className="text-muted-foreground">
                    Our plans have different contact limits to match businesses of all sizes. The Professional plan includes up to 2,500 contacts, while our Enterprise plan can accommodate unlimited contacts. Check our pricing page for more details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to transform your outreach?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses using FlowMation to connect with their audience and drive results.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link href="/auth">Get Started Free</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                <Link href="/demo">Request Demo</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold text-gradient mb-4">FlowMation</div>
              <p className="text-muted-foreground max-w-xs">
                Automate your outreach campaigns and connect with your audience more effectively.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-4">Product</h3>
              <ul className="space-y-2">
                <li><NavLink href="/features" className="text-muted-foreground hover:text-foreground">Features</NavLink></li>
                <li><NavLink href="/how-it-works" className="text-muted-foreground hover:text-foreground">How It Works</NavLink></li>
                <li><NavLink href="/pricing" className="text-muted-foreground hover:text-foreground">Pricing</NavLink></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Company</h3>
              <ul className="space-y-2">
                <li><NavLink href="/about" className="text-muted-foreground hover:text-foreground">About Us</NavLink></li>
                <li><span className="text-muted-foreground hover:text-foreground cursor-pointer">Careers</span></li>
                <li><span className="text-muted-foreground hover:text-foreground cursor-pointer">Blog</span></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><span className="text-muted-foreground hover:text-foreground cursor-pointer">Privacy Policy</span></li>
                <li><span className="text-muted-foreground hover:text-foreground cursor-pointer">Terms of Service</span></li>
                <li><span className="text-muted-foreground hover:text-foreground cursor-pointer">Cookie Policy</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} FlowMation. All rights reserved.
            </div>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <span className="text-muted-foreground hover:text-foreground cursor-pointer">
                <span className="sr-only">Twitter</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </span>
              <span className="text-muted-foreground hover:text-foreground cursor-pointer">
                <span className="sr-only">LinkedIn</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </span>
              <span className="text-muted-foreground hover:text-foreground cursor-pointer">
                <span className="sr-only">GitHub</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
