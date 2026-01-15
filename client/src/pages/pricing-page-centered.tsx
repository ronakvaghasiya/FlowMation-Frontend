import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
import { Check } from "lucide-react";

interface PricingTierProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  recommended?: boolean;
}

const PricingTier = ({
  title,
  price,
  description,
  features,
  buttonText,
  recommended = false,
}: PricingTierProps) => {
  return (
    <div className={`rounded-xl border ${recommended ? 'border-primary ring-2 ring-primary/20' : ''} bg-card p-6 shadow-sm flex flex-col h-full`}>
      {recommended && (
        <div className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded-full w-fit mb-4">
          Recommended
        </div>
      )}
      <div className="mb-4">
        <h3 className="text-lg font-bold">{title}</h3>
        <div className="mt-2 flex items-baseline">
          <span className="text-3xl font-bold">{price}</span>
          <span className="ml-1 text-muted-foreground">/month</span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </div>

      <ul className="mt-6 space-y-3 flex-grow">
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
        variant={recommended ? 'default' : 'outline'}
      >
        <Link href="/auth">{buttonText}</Link>
      </Button>
    </div>
  );
};

export default function PricingPage() {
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
            <NavLink href="/pricing" className="text-sm font-medium text-foreground hover:text-primary">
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
        {/* Pricing Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Simple, Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Choose the plan that's right for your business. All plans include a 14-day free trial.
            </p>
          </div>
        </section>

        {/* Pricing Tiers */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <PricingTier 
                title="Starter"
                price="$49"
                description="Perfect for solopreneurs and small teams"
                features={[
                  "Up to 1,000 contacts",
                  "Email campaigns",
                  "Basic templates",
                  "Campaign analytics",
                  "Email support",
                ]}
                buttonText="Start Free Trial"
              />
              
              <PricingTier 
                title="Professional"
                price="$99"
                description="Ideal for growing businesses"
                features={[
                  "Up to 2,500 contacts",
                  "Email + LinkedIn campaigns",
                  "AI template generator",
                  "Advanced analytics",
                  "Task automation",
                  "Priority support",
                ]}
                buttonText="Start Free Trial"
                recommended
              />
              
              <PricingTier 
                title="Enterprise"
                price="$249"
                description="For teams scaling their outreach"
                features={[
                  "Unlimited contacts",
                  "All channels (Email, LinkedIn, WhatsApp)",
                  "Custom AI training",
                  "Team collaboration tools",
                  "Advanced integrations",
                  "Dedicated account manager",
                  "Phone + priority support",
                ]}
                buttonText="Contact Sales"
              />
            </div>

            <div className="mt-16 text-center">
              <p className="text-muted-foreground mb-4">Need a custom plan for your team?</p>
              <Button asChild variant="outline">
                <Link href="/contact">Contact Sales</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Compare Plan Features</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                All the details you need to choose the right plan
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-4 px-6 font-medium">Feature</th>
                    <th className="text-center py-4 px-6 font-medium">Starter</th>
                    <th className="text-center py-4 px-6 font-medium">Professional</th>
                    <th className="text-center py-4 px-6 font-medium">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-4 px-6 font-medium">Contacts</td>
                    <td className="text-center py-4 px-6">1,000</td>
                    <td className="text-center py-4 px-6">2,500</td>
                    <td className="text-center py-4 px-6">Unlimited</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 px-6 font-medium">Email Campaigns</td>
                    <td className="text-center py-4 px-6"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                    <td className="text-center py-4 px-6"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                    <td className="text-center py-4 px-6"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 px-6 font-medium">LinkedIn Campaigns</td>
                    <td className="text-center py-4 px-6">-</td>
                    <td className="text-center py-4 px-6"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                    <td className="text-center py-4 px-6"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 px-6 font-medium">WhatsApp Campaigns</td>
                    <td className="text-center py-4 px-6">-</td>
                    <td className="text-center py-4 px-6">-</td>
                    <td className="text-center py-4 px-6"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 px-6 font-medium">AI Template Generator</td>
                    <td className="text-center py-4 px-6">Basic</td>
                    <td className="text-center py-4 px-6">Advanced</td>
                    <td className="text-center py-4 px-6">Custom Training</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 px-6 font-medium">Team Members</td>
                    <td className="text-center py-4 px-6">1</td>
                    <td className="text-center py-4 px-6">3</td>
                    <td className="text-center py-4 px-6">Unlimited</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 px-6 font-medium">Analytics</td>
                    <td className="text-center py-4 px-6">Basic</td>
                    <td className="text-center py-4 px-6">Advanced</td>
                    <td className="text-center py-4 px-6">Custom Reports</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Everything you need to know about our pricing
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-4">
                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-2">Can I change plans later?</h3>
                  <p className="text-muted-foreground">
                    Yes, you can upgrade or downgrade your plan at any time. When you upgrade, the new pricing and features take effect immediately. When you downgrade, the changes take effect at the start of your next billing cycle.
                  </p>
                </div>

                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-2">Is there a setup fee?</h3>
                  <p className="text-muted-foreground">
                    No, there are no setup fees on any of our plans. You only pay the advertised monthly price.
                  </p>
                </div>

                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-2">What happens after my free trial?</h3>
                  <p className="text-muted-foreground">
                    After your 14-day free trial, your account will automatically switch to the plan you selected. We'll send you a reminder email 3 days before your trial ends. You can cancel anytime during the trial period.
                  </p>
                </div>

                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-2">Do you offer discounts for annual billing?</h3>
                  <p className="text-muted-foreground">
                    Yes, you can save 20% by choosing annual billing on any of our plans. This option is available during signup or from your account settings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Start your 14-day free trial today. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link href="/auth">Start Free Trial</Link>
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
