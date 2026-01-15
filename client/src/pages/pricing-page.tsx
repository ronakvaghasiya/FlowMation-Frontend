import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

// Icons
import {
  Check,
  HelpCircle,
  Mail,
  Linkedin,
  Phone,
  Users,
  BarChart,
  Zap,
} from "lucide-react";

interface PricingTierProps {
  title: string;
  price: {
    monthly: string;
    annually: string;
  };
  description: string;
  features: string[];
  limitations?: string[];
  recommended?: boolean;
  buttonText: string;
  buttonVariant?: "default" | "outline" | "secondary" | "ghost" | "link";
}

const PricingTier = ({
  title,
  price,
  description,
  features,
  limitations,
  recommended = false,
  buttonText,
  buttonVariant = "default",
}: PricingTierProps) => {
  return (
    <Card className={`h-full ${recommended ? 'ring-2 ring-primary' : ''}`}>
      {recommended && (
        <div className="absolute -top-3 left-0 right-0 flex justify-center">
          <div className="rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-white inline-block">
            Most Popular
          </div>
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription className="text-sm">{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="">
          <div className="text-3xl font-bold" data-price>{price.monthly}</div>
          <div className="text-muted-foreground mt-1 text-sm">per month, billed monthly</div>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-medium">What's included:</div>
          <ul className="space-y-2.5">
            {features.map((feature, index) => (
              <li key={index} className="flex">
                <Check className="mr-2 h-5 w-5 flex-shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">{feature}</span>
              </li>
            ))}

            {limitations && limitations.length > 0 && (
              <>
                <div className="pt-1"></div>
                {limitations.map((limitation, index) => (
                  <li key={`limitation-${index}`} className="flex">
                    <span className="mr-2 h-5 w-5 flex-shrink-0 text-muted-foreground">-</span>
                    <span className="text-sm text-muted-foreground">{limitation}</span>
                  </li>
                ))}
              </>
            )}
          </ul>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          asChild
          className={`w-full ${recommended ? 'btn-gradient' : ''}`}
          variant={buttonVariant}
        >
          <Link href="/auth">{buttonText}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default function PricingPage() {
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
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground">How It Works</a>
            </Link>
            <Link href="/pricing">
              <a className="text-sm font-medium text-foreground hover:text-primary">Pricing</a>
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
        {/* Pricing Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Simple, Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Choose the plan that's right for your business. All plans include a 14-day free trial.
            </p>
          </div>
        </section>

        {/* Pricing Table Section */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <Tabs defaultValue="monthly" className="mb-12">
              <div className="flex justify-center">
                <TabsList className="grid w-full max-w-xs grid-cols-2">
                  <TabsTrigger value="monthly">Monthly</TabsTrigger>
                  <TabsTrigger value="annually">Annually (Save 20%)</TabsTrigger>
                </TabsList>
              </div>
              
              <TabsContent value="monthly" className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <PricingTier 
                    title="Starter" 
                    price={{ monthly: "$49", annually: "$39" }} 
                    description="Perfect for individuals and small teams getting started with outreach." 
                    features={[
                      "Up to 500 contacts",
                      "Email campaigns",
                      "Basic templates",
                      "Campaign analytics",
                      "Email support"
                    ]}
                    limitations={[
                      "Limited to 1 user",
                      "Only email channel"
                    ]}
                    buttonText="Get Started" 
                    buttonVariant="outline"
                  />
                  <PricingTier 
                    title="Professional" 
                    price={{ monthly: "$99", annually: "$79" }} 
                    description="Ideal for growing businesses that need advanced features and more capacity." 
                    features={[
                      "Up to 2,500 contacts",
                      "Email + LinkedIn campaigns",
                      "AI template generator",
                      "Advanced analytics",
                      "Priority support",
                      "Up to 5 team members",
                      "Team collaboration tools"
                    ]}
                    buttonText="Get Started" 
                    recommended={true}
                  />
                  <PricingTier 
                    title="Enterprise" 
                    price={{ monthly: "Custom", annually: "Custom" }} 
                    description="For large organizations requiring custom solutions and dedicated support." 
                    features={[
                      "Unlimited contacts",
                      "All channels supported",
                      "Custom integrations",
                      "Dedicated account manager",
                      "SLA & premium support",
                      "Unlimited team members",
                      "Advanced security features",
                      "Custom reporting"
                    ]}
                    buttonText="Contact Sales" 
                    buttonVariant="outline"
                  />
                </div>
              </TabsContent>
              
              <TabsContent value="annually" className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <PricingTier 
                    title="Starter" 
                    price={{ monthly: "$49", annually: "$39" }} 
                    description="Perfect for individuals and small teams getting started with outreach." 
                    features={[
                      "Up to 500 contacts",
                      "Email campaigns",
                      "Basic templates",
                      "Campaign analytics",
                      "Email support"
                    ]}
                    limitations={[
                      "Limited to 1 user",
                      "Only email channel"
                    ]}
                    buttonText="Get Started" 
                    buttonVariant="outline"
                  />
                  <PricingTier 
                    title="Professional" 
                    price={{ monthly: "$99", annually: "$79" }} 
                    description="Ideal for growing businesses that need advanced features and more capacity." 
                    features={[
                      "Up to 2,500 contacts",
                      "Email + LinkedIn campaigns",
                      "AI template generator",
                      "Advanced analytics",
                      "Priority support",
                      "Up to 5 team members",
                      "Team collaboration tools"
                    ]}
                    buttonText="Get Started" 
                    recommended={true}
                  />
                  <PricingTier 
                    title="Enterprise" 
                    price={{ monthly: "Custom", annually: "Custom" }} 
                    description="For large organizations requiring custom solutions and dedicated support." 
                    features={[
                      "Unlimited contacts",
                      "All channels supported",
                      "Custom integrations",
                      "Dedicated account manager",
                      "SLA & premium support",
                      "Unlimited team members",
                      "Advanced security features",
                      "Custom reporting"
                    ]}
                    buttonText="Contact Sales" 
                    buttonVariant="outline"
                  />
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="text-center mt-12">
              <div className="inline-flex items-center rounded-full bg-muted/50 px-4 py-2 text-sm text-muted-foreground mb-8">
                <HelpCircle className="h-4 w-4 mr-2" />
                All plans include a 14-day free trial - no credit card required
              </div>
              
              <div className="max-w-3xl mx-auto">
                <h3 className="text-2xl font-bold mb-6">Compare All Features</h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-4 pr-4">Feature</th>
                        <th className="text-center py-4 px-4">Starter</th>
                        <th className="text-center py-4 px-4">Professional</th>
                        <th className="text-center py-4 px-4">Enterprise</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="text-left py-4 pr-4 font-medium">Number of Contacts</td>
                        <td className="text-center py-4 px-4">Up to 500</td>
                        <td className="text-center py-4 px-4">Up to 2,500</td>
                        <td className="text-center py-4 px-4">Unlimited</td>
                      </tr>
                      <tr className="border-b">
                        <td className="text-left py-4 pr-4 font-medium">Supported Channels</td>
                        <td className="text-center py-4 px-4">
                          <div className="flex justify-center items-center">
                            <Mail className="h-5 w-5 text-primary" />
                          </div>
                        </td>
                        <td className="text-center py-4 px-4">
                          <div className="flex justify-center items-center space-x-2">
                            <Mail className="h-5 w-5 text-primary" />
                            <Linkedin className="h-5 w-5 text-primary" />
                          </div>
                        </td>
                        <td className="text-center py-4 px-4">
                          <div className="flex justify-center items-center space-x-2">
                            <Mail className="h-5 w-5 text-primary" />
                            <Linkedin className="h-5 w-5 text-primary" />
                            <Phone className="h-5 w-5 text-primary" />
                          </div>
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="text-left py-4 pr-4 font-medium">Team Members</td>
                        <td className="text-center py-4 px-4">1</td>
                        <td className="text-center py-4 px-4">Up to 5</td>
                        <td className="text-center py-4 px-4">Unlimited</td>
                      </tr>
                      <tr className="border-b">
                        <td className="text-left py-4 pr-4 font-medium">Templates</td>
                        <td className="text-center py-4 px-4">Basic</td>
                        <td className="text-center py-4 px-4">AI-powered</td>
                        <td className="text-center py-4 px-4">Advanced AI & Custom</td>
                      </tr>
                      <tr className="border-b">
                        <td className="text-left py-4 pr-4 font-medium">Analytics</td>
                        <td className="text-center py-4 px-4">Basic</td>
                        <td className="text-center py-4 px-4">Advanced</td>
                        <td className="text-center py-4 px-4">Custom & Exports</td>
                      </tr>
                      <tr className="border-b">
                        <td className="text-left py-4 pr-4 font-medium">Support</td>
                        <td className="text-center py-4 px-4">Email</td>
                        <td className="text-center py-4 px-4">Priority</td>
                        <td className="text-center py-4 px-4">Dedicated Manager</td>
                      </tr>
                      <tr>
                        <td className="text-left py-4 pr-4 font-medium">Custom Integrations</td>
                        <td className="text-center py-4 px-4"><Check className="mx-auto h-5 w-5 text-muted-foreground opacity-30" /></td>
                        <td className="text-center py-4 px-4"><Check className="mx-auto h-5 w-5 text-muted-foreground opacity-30" /></td>
                        <td className="text-center py-4 px-4"><Check className="mx-auto h-5 w-5 text-primary" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* FAQ Section */}
        <section className="py-16 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground mt-3">Have questions about our pricing? We've got answers.</p>
            </div>
            
            <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Can I change plans later?</h3>
                <p className="text-muted-foreground">Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.</p>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Do you offer discounts?</h3>
                <p className="text-muted-foreground">We offer a 20% discount for annual billing. For nonprofits and educational institutions, please contact our sales team for special pricing.</p>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-medium">What happens after my trial ends?</h3>
                <p className="text-muted-foreground">After your 14-day trial, you'll be asked to select a plan to continue using AutoOutreach. We'll never automatically charge you.</p>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Can I cancel my subscription?</h3>
                <p className="text-muted-foreground">You can cancel your subscription at any time. You'll continue to have access until the end of your current billing period.</p>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Do I need to provide a credit card for the trial?</h3>
                <p className="text-muted-foreground">No, you can start your 14-day free trial without providing payment information. We'll ask for it when you choose to continue with a paid plan.</p>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-medium">What is your refund policy?</h3>
                <p className="text-muted-foreground">We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, contact our support team for a full refund.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to supercharge your outreach?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Start your 14-day free trial today. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link href="/auth">Get Started Free</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                <a href="#" className="flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  Schedule a Demo
                </a>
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
