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
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="border-b sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-gradient">FlowMation</div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground">How It Works</a>
            <a href="#demo" className="text-sm font-medium text-muted-foreground hover:text-foreground">Demo</a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground">FAQ</a>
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
        <section className="py-20 md:py-28">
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
                  <a href="#demo">Watch Demo</a>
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
              {/* Feature 1 */}
              <div className="flex flex-col items-center space-y-4 rounded-lg border p-6 bg-background shadow-sm transition-all hover:shadow-md">
                <div className="rounded-full bg-primary/10 p-3">
                  <Send className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Multi-channel Campaigns</h3>
                <p className="text-muted-foreground text-center">
                  Reach your audience where they are. Create unified campaigns across email, LinkedIn, and WhatsApp.
                </p>
              </div>
              {/* Feature 2 */}
              <div className="flex flex-col items-center space-y-4 rounded-lg border p-6 bg-background shadow-sm transition-all hover:shadow-md">
                <div className="rounded-full bg-primary/10 p-3">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">AI-Powered Templates</h3>
                <p className="text-muted-foreground text-center">
                  Generate personalized outreach messages with our AI assistant for higher response rates.
                </p>
              </div>
              {/* Feature 3 */}
              <div className="flex flex-col items-center space-y-4 rounded-lg border p-6 bg-background shadow-sm transition-all hover:shadow-md">
                <div className="rounded-full bg-primary/10 p-3">
                  <BarChart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Detailed Analytics</h3>
                <p className="text-muted-foreground text-center">
                  Track performance metrics, response rates, and conversion data for all your campaigns.
                </p>
              </div>
              {/* Feature 4 */}
              <div className="flex flex-col items-center space-y-4 rounded-lg border p-6 bg-background shadow-sm transition-all hover:shadow-md">
                <div className="rounded-full bg-primary/10 p-3">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Contact Management</h3>
                <p className="text-muted-foreground text-center">
                  Organize and segment your audience for targeted campaigns that resonate with each group.
                </p>
              </div>
              {/* Feature 5 */}
              <div className="flex flex-col items-center space-y-4 rounded-lg border p-6 bg-background shadow-sm transition-all hover:shadow-md">
                <div className="rounded-full bg-primary/10 p-3">
                  <MessageSquare className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Automated Follow-ups</h3>
                <p className="text-muted-foreground text-center">
                  Set up intelligent follow-up sequences that know when and how to nudge prospects.
                </p>
              </div>
              {/* Feature 6 */}
              <div className="flex flex-col items-center space-y-4 rounded-lg border p-6 bg-background shadow-sm transition-all hover:shadow-md">
                <div className="rounded-full bg-primary/10 p-3">
                  <Check className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Task Management</h3>
                <p className="text-muted-foreground text-center">
                  Keep track of all your outreach tasks with our built-in TaskPilot system.
                </p>
              </div>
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
              {/* Step 1 */}
              <div className="relative flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="rounded-full bg-primary/10 p-4 relative z-10">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <div className="absolute -right-full top-1/2 h-1 w-full bg-primary/20 hidden lg:block"></div>
                </div>
                <div className="rounded-full bg-primary/90 text-white font-bold h-8 w-8 flex items-center justify-center">1</div>
                <h3 className="text-xl font-bold">Create Audience</h3>
                <p className="text-muted-foreground text-center">
                  Import your contacts or build targeted lists based on your ideal customer profile.
                </p>
              </div>
              {/* Step 2 */}
              <div className="relative flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="rounded-full bg-primary/10 p-4 relative z-10">
                    <MessageSquare className="h-8 w-8 text-primary" />
                  </div>
                  <div className="absolute -right-full top-1/2 h-1 w-full bg-primary/20 hidden lg:block"></div>
                </div>
                <div className="rounded-full bg-primary/90 text-white font-bold h-8 w-8 flex items-center justify-center">2</div>
                <h3 className="text-xl font-bold">Design Templates</h3>
                <p className="text-muted-foreground text-center">
                  Create personalized message templates with AI or from scratch for each channel.
                </p>
              </div>
              {/* Step 3 */}
              <div className="relative flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="rounded-full bg-primary/10 p-4 relative z-10">
                    <Send className="h-8 w-8 text-primary" />
                  </div>
                  <div className="absolute -right-full top-1/2 h-1 w-full bg-primary/20 hidden lg:block"></div>
                </div>
                <div className="rounded-full bg-primary/90 text-white font-bold h-8 w-8 flex items-center justify-center">3</div>
                <h3 className="text-xl font-bold">Launch Campaign</h3>
                <p className="text-muted-foreground text-center">
                  Schedule and execute your outreach campaign across multiple channels.
                </p>
              </div>
              {/* Step 4 */}
              <div className="relative flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="rounded-full bg-primary/10 p-4 relative z-10">
                    <BarChart className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div className="rounded-full bg-primary/90 text-white font-bold h-8 w-8 flex items-center justify-center">4</div>
                <h3 className="text-xl font-bold">Analyze Results</h3>
                <p className="text-muted-foreground text-center">
                  Track performance, optimize campaigns, and improve results over time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Demo Video Section */}
        <section id="demo" className="py-16 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">See FlowMation in Action</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Watch our demo to see how FlowMation can transform your outreach strategy
                </p>
              </div>
              <div className="mt-8 w-full max-w-4xl aspect-video rounded-xl bg-muted border overflow-hidden shadow-lg">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <Button size="lg" variant="outline" className="rounded-full bg-background/90">
                    <Play className="mr-2 h-5 w-5" /> Watch Demo
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Connect with Your Favorite Platforms</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  FlowMation integrates seamlessly with the tools you already use
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
                <div className="flex flex-col items-center justify-center p-4 bg-background rounded-lg border shadow-sm">
                  <Mail className="h-10 w-10 text-primary mb-2" />
                  <span className="text-sm font-medium">Gmail</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-background rounded-lg border shadow-sm">
                  <Linkedin className="h-10 w-10 text-primary mb-2" />
                  <span className="text-sm font-medium">LinkedIn</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-background rounded-lg border shadow-sm">
                  <Phone className="h-10 w-10 text-primary mb-2" />
                  <span className="text-sm font-medium">WhatsApp</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-background rounded-lg border shadow-sm">
                  <Send className="h-10 w-10 text-primary mb-2" />
                  <span className="text-sm font-medium">Slack</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-background rounded-lg border shadow-sm">
                  <Users className="h-10 w-10 text-primary mb-2" />
                  <span className="text-sm font-medium">Salesforce</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-background rounded-lg border shadow-sm">
                  <Zap className="h-10 w-10 text-primary mb-2" />
                  <span className="text-sm font-medium">Zapier</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-16 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Frequently Asked Questions</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Get answers to common questions about FlowMation
                </p>
              </div>
              <div className="mt-8 w-full max-w-3xl">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>What channels does FlowMation support?</AccordionTrigger>
                    <AccordionContent>
                      FlowMation currently supports Email, LinkedIn, and WhatsApp for your outreach campaigns. We're constantly working on adding more channels to help you reach your audience wherever they are.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>How does the AI template generation work?</AccordionTrigger>
                    <AccordionContent>
                      Our AI assistant analyzes your target audience, campaign goals, and previous successful messages to generate personalized templates that are likely to get responses. You can edit these templates or use them as-is for your campaigns.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>Is there a limit on the number of contacts?</AccordionTrigger>
                    <AccordionContent>
                      The number of contacts you can manage depends on your subscription plan. Our free plan includes up to 100 contacts, while our paid plans offer higher limits. Visit our pricing page for more details.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger>Can I import my existing contacts?</AccordionTrigger>
                    <AccordionContent>
                      Yes, you can import contacts from CSV files, Gmail, LinkedIn, or directly from CRM systems like Salesforce. Our platform makes it easy to bring your existing audience into FlowMation.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-5">
                    <AccordionTrigger>How do I track the performance of my campaigns?</AccordionTrigger>
                    <AccordionContent>
                      FlowMation provides comprehensive analytics for all your campaigns. You can track open rates, response rates, conversion rates, and more. Our dashboard gives you both high-level overviews and detailed performance metrics for each campaign.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border shadow-lg p-8 md:p-12">
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Ready to transform your outreach?</h2>
                  <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                    Join thousands of businesses that are improving their outreach results with FlowMation
                  </p>
                </div>
                <div className="pt-4">
                  <Button asChild size="lg" className="btn-gradient">
                    <Link href="/auth">Get Started for Free</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 md:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="text-xl font-bold text-gradient mb-3">FlowMation</div>
              <p className="text-muted-foreground text-sm">
                The all-in-one platform for creating, managing, and optimizing your outreach campaigns.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium mb-3">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="text-muted-foreground hover:text-foreground">Features</a></li>
                <li><a href="#how-it-works" className="text-muted-foreground hover:text-foreground">How It Works</a></li>
                <li><a href="#demo" className="text-muted-foreground hover:text-foreground">Demo</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium mb-3">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-foreground">About</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Careers</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Contact</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium mb-3">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Terms</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Cookies</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Licenses</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t">
            <p className="text-center text-xs text-muted-foreground">
              © {new Date().getFullYear()} FlowMation. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
