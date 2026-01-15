import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Icons
import {
  Mail,
  MessageSquare,
  Send,
  BarChart,
  Zap,
  Users,
  Check,
  Play,
  Linkedin,
  Phone,
  MoveRight,
  Globe,
  HeartHandshake,
  Trophy,
  LucideIcon,
  CreditCard,
  PiggyBank,
  Lightbulb,
  BarChart3,
  ShieldCheck,
  Clock,
} from "lucide-react";

interface PricingTierProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
  buttonText: string;
  buttonVariant?: "default" | "outline" | "secondary" | "ghost" | "link";
}

const PricingTier = ({
  title,
  price,
  description,
  features,
  recommended = false,
  buttonText,
  buttonVariant = "default",
}: PricingTierProps) => {
  return (
    <div className={`rounded-xl border bg-card p-6 shadow-sm ${recommended ? 'ring-2 ring-primary' : ''}`}>
      {recommended && (
        <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary inline-block mb-4">
          Recommended
        </div>
      )}
      <h3 className="text-lg font-bold">{title}</h3>
      <div className="mt-4 flex items-baseline">
        <span className="text-3xl font-bold">{price}</span>
        {price !== "Custom" && (
          <span className="ml-1 text-muted-foreground">/month</span>
        )}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      <ul className="mt-6 space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex">
            <Check className="mr-2 h-5 w-5 flex-shrink-0 text-primary" />
            <span className="text-sm text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        asChild
        className={`mt-8 w-full ${recommended ? 'btn-gradient' : ''}`}
        variant={buttonVariant}
      >
        <Link href="/auth">{buttonText}</Link>
      </Button>
    </div>
  );
};

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <div className="flex flex-col items-center space-y-4 rounded-lg border p-6 bg-background shadow-sm transition-all hover:shadow-md">
      <div className="rounded-full bg-primary/10 p-3">
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-muted-foreground text-center">
        {description}
      </p>
    </div>
  );
};

interface StepCardProps {
  icon: LucideIcon;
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

const CompanyFAQs = [
  {
    question: "What is FlowMation?",
    answer: "FlowMation is a comprehensive outreach platform that helps businesses and individuals create, manage, and optimize their outreach campaigns across multiple channels including email, LinkedIn, and WhatsApp."
  },
  {
    question: "How does FlowMation work?",
    answer: "FlowMation streamlines your outreach process in four simple steps: 1) Create your target audience, 2) Design personalized templates, 3) Launch your campaign across multiple channels, and 4) Track and analyze results to continuously improve your outreach strategy."
  },
  {
    question: "What makes FlowMation different from other platforms?",
    answer: "FlowMation stands out with its multi-channel approach, AI-powered templates, and TaskPilot system for comprehensive task management. We provide an all-in-one solution that integrates with your existing tools while offering powerful analytics to improve campaign performance."
  },
  {
    question: "Who is FlowMation for?",
    answer: "FlowMation is designed for sales teams, marketers, recruiters, and anyone who needs to reach out to prospects efficiently. Whether you're a small business, startup, or enterprise, our platform scales to meet your outreach needs."
  },
  {
    question: "Does FlowMation offer customer support?",
    answer: "Yes, we provide comprehensive customer support through email, chat, and scheduled calls. Our team is dedicated to helping you succeed with your outreach campaigns and is available to assist with any questions or issues you may encounter."
  }
];

export default function NewLandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="border-b sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-gradient">FlowMation</div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#home" className="text-sm font-medium text-muted-foreground hover:text-foreground">Home</a>
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground">How It Works</a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground">Pricing</a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground">About</a>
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
        <section id="home" className="py-20 md:py-28">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                  Automate your outreach, <span className="text-gradient">amplify your results</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  The all-in-one platform for creating, managing, and optimizing your outreach campaigns across email, LinkedIn, and WhatsApp.
                </p>
              </div>
              <div className="space-x-4">
                <Button asChild size="lg" className="btn-gradient">
                  <Link href="/auth">Get Started</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="#how-it-works">Learn More</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Powerful Features</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Everything you need to create successful outreach campaigns that convert
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              <FeatureCard 
                icon={Send} 
                title="Multi-channel Campaigns" 
                description="Reach your audience where they are. Create unified campaigns across email, LinkedIn, and WhatsApp."
              />
              <FeatureCard 
                icon={Zap} 
                title="AI-Powered Templates" 
                description="Generate personalized outreach messages with our AI assistant for higher response rates."
              />
              <FeatureCard 
                icon={BarChart} 
                title="Detailed Analytics" 
                description="Track performance metrics, response rates, and conversion data for all your campaigns."
              />
              <FeatureCard 
                icon={Users} 
                title="Contact Management" 
                description="Organize and segment your audience for targeted campaigns that resonate with each group."
              />
              <FeatureCard 
                icon={MessageSquare} 
                title="Automated Follow-ups" 
                description="Set up intelligent follow-up sequences that know when and how to nudge prospects."
              />
              <FeatureCard 
                icon={Check} 
                title="Task Management" 
                description="Keep track of all your outreach tasks with our built-in TaskPilot system."
              />
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-16">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">How It Works</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Our simple 4-step process to outreach success
                </p>
              </div>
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

        {/* Pricing Section */}
        <section id="pricing" className="py-16 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Simple, Transparent Pricing</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Choose the plan that's right for your business
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <PricingTier 
                title="Starter" 
                price="$49" 
                description="Perfect for individuals and small teams getting started with outreach." 
                features={[
                  "Up to 500 contacts",
                  "Email campaigns",
                  "Basic templates",
                  "Campaign analytics",
                  "Email support"
                ]} 
                buttonText="Get Started" 
                buttonVariant="outline"
              />
              <PricingTier 
                title="Professional" 
                price="$99" 
                description="Ideal for growing businesses that need advanced features and more capacity." 
                features={[
                  "Up to 2,500 contacts",
                  "Email + LinkedIn campaigns",
                  "AI template generator",
                  "Advanced analytics",
                  "Priority support"
                ]} 
                buttonText="Get Started" 
                recommended={true}
              />
              <PricingTier 
                title="Enterprise" 
                price="Custom" 
                description="For large organizations requiring custom solutions and dedicated support." 
                features={[
                  "Unlimited contacts",
                  "All channels supported",
                  "Custom integrations",
                  "Dedicated account manager",
                  "SLA & premium support"
                ]} 
                buttonText="Contact Sales" 
                buttonVariant="outline"
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl mb-4">About FlowMation</h2>
                <p className="text-muted-foreground mb-6">
                  FlowMation was founded with a simple mission: to make professional outreach more effective, efficient, and personal. We believe that successful business relationships begin with meaningful connections.
                </p>
                <p className="text-muted-foreground mb-6">
                  Our team of outreach specialists, AI experts, and software engineers have created a platform that combines the best of automation technology with the human touch that's essential for building relationships.
                </p>
                <p className="text-muted-foreground">
                  Today, FlowMation helps thousands of businesses around the world connect with their prospects, partners, and customers in more meaningful ways.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">5000+</div>
                    <div className="text-sm text-muted-foreground">Customers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">150M+</div>
                    <div className="text-sm text-muted-foreground">Messages Sent</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">30%</div>
                    <div className="text-sm text-muted-foreground">Avg. Response Rate</div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Frequently Asked Questions</h3>
                <Accordion type="single" collapsible className="w-full">
                  {CompanyFAQs.map((faq, index) => (
                    <AccordionItem key={index} value={`faq-${index}`}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to transform your outreach strategy?</h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Join thousands of businesses using FlowMation to connect with their audience and drive results.
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/auth">Get Started Today</Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 mt-auto">
        <div className="container px-4 md:px-6">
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
                <li><a href="#features" className="text-muted-foreground hover:text-foreground">Features</a></li>
                <li><a href="#how-it-works" className="text-muted-foreground hover:text-foreground">How It Works</a></li>
                <li><a href="#pricing" className="text-muted-foreground hover:text-foreground">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#about" className="text-muted-foreground hover:text-foreground">About Us</a></li>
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
              &copy; {new Date().getFullYear()} FlowMation. All rights reserved.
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
