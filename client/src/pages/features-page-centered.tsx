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
  Send,
  BarChart,
  Zap,
  Users,
  Check,
  MessageSquare,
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

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background w-full">
      {/* Navigation - Will be replaced by common navbar component */}
      <header className="border-b sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/">
              <div className="text-2xl font-bold text-gradient cursor-pointer">FlowMation</div>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="/features" className="text-sm font-medium text-foreground hover:text-primary">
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
        {/* Features Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Powerful Features for Your Outreach</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Everything you need to create, manage, and optimize successful outreach campaigns
            </p>
            <Button asChild size="lg" className="btn-gradient">
              <Link href="/auth">Get Started Free</Link>
            </Button>
          </div>
        </section>

        {/* Core Features Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Core Features</h2>
              <p className="text-xl text-muted-foreground mt-3">Our platform offers everything you need for effective outreach</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

        {/* Advanced Features Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Advanced Capabilities</h2>
              <p className="text-xl text-muted-foreground mt-3">Go beyond basic outreach with these powerful tools</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Advanced Feature 1 */}
              <div className="flex flex-col lg:flex-row gap-6 items-start">
                <div className="rounded-full bg-primary/10 p-4 flex-shrink-0">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">Personalization Engine</h3>
                  <p className="text-muted-foreground mb-4">
                    Our advanced AI personalization engine analyzes your contacts and creates custom messaging that resonates with each recipient. Increase response rates by up to 40% with hyper-personalized outreach.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Dynamic content insertion based on contact data</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Industry-specific language customization</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Sentiment analysis to match tone and style</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Advanced Feature 2 */}
              <div className="flex flex-col lg:flex-row gap-6 items-start">
                <div className="rounded-full bg-primary/10 p-4 flex-shrink-0">
                  <BarChart className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">Performance Optimization</h3>
                  <p className="text-muted-foreground mb-4">
                    Our platform continuously learns from your campaign performance and provides actionable insights to improve your results over time. Get recommendations based on real data.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>A/B testing with statistical analysis</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Send time optimization for maximum engagement</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Content suggestions based on response patterns</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Advanced Feature 3 */}
              <div className="flex flex-col lg:flex-row gap-6 items-start">
                <div className="rounded-full bg-primary/10 p-4 flex-shrink-0">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">Team Collaboration</h3>
                  <p className="text-muted-foreground mb-4">
                    Designed for teams of all sizes, our platform makes it easy to collaborate on campaigns, share templates, and coordinate outreach efforts without stepping on each other's toes.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Role-based permissions and access controls</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Shared template library with version history</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Activity tracking and team performance metrics</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Advanced Feature 4 */}
              <div className="flex flex-col lg:flex-row gap-6 items-start">
                <div className="rounded-full bg-primary/10 p-4 flex-shrink-0">
                  <Send className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">Integration Ecosystem</h3>
                  <p className="text-muted-foreground mb-4">
                    Connect FlowMation with your existing tech stack. Our platform integrates seamlessly with CRMs, email providers, and other tools you already use in your workflow.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Native integrations with popular CRMs and tools</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Two-way data synchronization</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>Open API for custom integrations</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to supercharge your outreach?</h2>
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
