import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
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

interface FeatureCardProps {
  icon: React.ElementType;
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

const Rating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        <span 
          key={i} 
          className={`text-sm ${i < rating ? "text-yellow-400" : "text-muted-foreground"}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default function HomeLandingPage() {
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
            <NavLink href="/how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground">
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
        {/* Hero Section - Full Screen */}
        <section className="min-h-[85vh] flex items-center justify-center bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6">
                Automate your outreach, <span className="text-gradient">amplify your results</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                The all-in-one platform for creating, managing, and optimizing your outreach campaigns across email, LinkedIn, and WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild size="lg" className="btn-gradient">
                  <Link href="/auth">Get Started</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/how-it-works">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="py-12 bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-xl font-medium text-muted-foreground mb-8">Trusted by innovative teams worldwide</h2>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              <div className="text-2xl font-bold text-muted-foreground/70">Company 1</div>
              <div className="text-2xl font-bold text-muted-foreground/70">Company 2</div>
              <div className="text-2xl font-bold text-muted-foreground/70">Company 3</div>
              <div className="text-2xl font-bold text-muted-foreground/70">Company 4</div>
              <div className="text-2xl font-bold text-muted-foreground/70">Company 5</div>
            </div>
          </div>
        </section>

        {/* Key Benefits Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose AutoOutreach?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Our platform provides everything you need to create successful outreach campaigns
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-6">
                <div className="rounded-full bg-primary/10 p-4 mb-6">
                  <Zap className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Increase Efficiency</h3>
                <p className="text-muted-foreground">
                  Automate repetitive tasks and focus on building relationships. Our platform handles the heavy lifting.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6">
                <div className="rounded-full bg-primary/10 p-4 mb-6">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Personalize at Scale</h3>
                <p className="text-muted-foreground">
                  Create highly personalized messages that resonate with each recipient, even when reaching thousands.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6">
                <div className="rounded-full bg-primary/10 p-4 mb-6">
                  <BarChart className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Data-Driven Results</h3>
                <p className="text-muted-foreground">
                  Make informed decisions with comprehensive analytics and continuously improve your outreach strategy.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Feature Highlights */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Everything you need for effective outreach in one platform
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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

            <div className="text-center mt-12">
              <Button asChild size="lg" className="btn-gradient">
                <Link href="/features">Explore All Features</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* How It Works Preview */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">How It Works</h2>
                <p className="text-xl text-muted-foreground mb-6">
                  AutoOutreach streamlines your outreach process in four simple steps that guide you from audience creation to results analysis.
                </p>
                
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <div className="rounded-full bg-primary/90 text-white font-bold h-8 w-8 flex items-center justify-center mr-4 mt-1 flex-shrink-0">1</div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Create Your Audience</h3>
                      <p className="text-muted-foreground">Import contacts, build lists, and segment your audience based on specific criteria.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="rounded-full bg-primary/90 text-white font-bold h-8 w-8 flex items-center justify-center mr-4 mt-1 flex-shrink-0">2</div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Design Message Templates</h3>
                      <p className="text-muted-foreground">Create or use AI to generate personalized templates for each channel.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="rounded-full bg-primary/90 text-white font-bold h-8 w-8 flex items-center justify-center mr-4 mt-1 flex-shrink-0">3</div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Launch Your Campaign</h3>
                      <p className="text-muted-foreground">Schedule messages, set up sequences, and automate follow-ups across channels.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="rounded-full bg-primary/90 text-white font-bold h-8 w-8 flex items-center justify-center mr-4 mt-1 flex-shrink-0">4</div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Analyze and Optimize</h3>
                      <p className="text-muted-foreground">Track performance, gather insights, and continuously improve your strategy.</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8">
                  <Button asChild variant="outline" className="flex items-center">
                    <Link href="/how-it-works">
                      Learn More <MoveRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              
              <div className="bg-muted/30 rounded-xl p-8 border">
                <div className="aspect-video bg-background rounded-lg flex items-center justify-center shadow-md">
                  <div className="text-center">
                    <div className="rounded-full bg-primary/10 p-5 inline-flex mb-4">
                      <Play className="h-10 w-10 text-primary" />
                    </div>
                    <p className="text-muted-foreground">Watch how AutoOutreach works</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Choose the plan that's right for your business
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 mb-12">
              <div className="rounded-xl border bg-card p-6 shadow-sm flex flex-col text-left max-w-sm">
                <div className="mb-4">
                  <h3 className="text-lg font-bold">Professional</h3>
                  <div className="mt-2 flex items-baseline">
                    <span className="text-3xl font-bold">$99</span>
                    <span className="ml-1 text-muted-foreground">/month</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Ideal for growing businesses</p>
                </div>

                <ul className="mt-6 space-y-3 flex-grow">
                  <li className="flex">
                    <Check className="mr-2 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">Up to 2,500 contacts</span>
                  </li>
                  <li className="flex">
                    <Check className="mr-2 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">Email + LinkedIn campaigns</span>
                  </li>
                  <li className="flex">
                    <Check className="mr-2 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">AI template generator</span>
                  </li>
                </ul>

                <Button asChild className="mt-8 w-full btn-gradient">
                  <Link href="/pricing">View Pricing</Link>
                </Button>
              </div>
            </div>

            <p className="text-muted-foreground mb-6">All plans include a 14-day free trial. No credit card required.</p>

            <Button asChild variant="outline">
              <Link href="/pricing">Compare All Plans</Link>
            </Button>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              Hear from businesses that have transformed their outreach with AutoOutreach
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="rounded-xl border bg-card p-6 shadow-sm text-left">
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0 mr-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">JD</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">John Doe</h3>
                    <p className="text-xs text-muted-foreground">Marketing Director, TechCorp</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-3">
                  "AutoOutreach has revolutionized our sales outreach. We've seen a 40% increase in response rates and saved countless hours on manual follow-ups."
                </p>
                <Rating rating={5} />
              </div>

              <div className="rounded-xl border bg-card p-6 shadow-sm text-left">
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0 mr-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">JS</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">Jane Smith</h3>
                    <p className="text-xs text-muted-foreground">Sales Manager, GrowthCo</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-3">
                  "The multi-channel capabilities have been a game-changer for our team. We can now run coordinated campaigns across email and LinkedIn with ease."
                </p>
                <Rating rating={5} />
              </div>

              <div className="rounded-xl border bg-card p-6 shadow-sm text-left">
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0 mr-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">RJ</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">Robert Johnson</h3>
                    <p className="text-xs text-muted-foreground">Founder, StartupX</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-3">
                  "The analytics and insights have helped us refine our messaging and timing. Our campaigns are now more effective than ever before."
                </p>
                <Rating rating={5} />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to transform your outreach?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses using AutoOutreach to connect with their audience and drive results.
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
              &copy; {new Date().getFullYear()} AutoOutreach. All rights reserved.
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
