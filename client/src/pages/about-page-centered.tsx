import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
import {
  Globe,
  HeartHandshake,
  Trophy,
  Users,
} from "lucide-react";

export default function AboutPage() {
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
            <NavLink href="/about" className="text-sm font-medium text-foreground hover:text-primary">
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
        {/* About Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About FlowMation</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              We're on a mission to make outreach more effective, efficient, and human.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  FlowMation was founded in 2023 by a team of sales and marketing professionals who were frustrated with the fragmented and inefficient tools available for outreach campaigns.
                </p>
                <p className="text-lg text-muted-foreground mb-6">
                  We noticed that teams were juggling between multiple platforms, copying and pasting content, and losing valuable data in the process. The existing solutions were either too simple or too complex, with nothing in between that balanced power with usability.
                </p>
                <p className="text-lg text-muted-foreground">
                  Our platform was built to solve these challenges by providing a unified, intelligent system that makes outreach more effective while saving valuable time for growth-focused teams.
                </p>
              </div>
              <div className="bg-muted/30 rounded-xl p-8 border h-[400px] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold text-gradient mb-4">2023</div>
                  <p className="text-xl text-muted-foreground">Founded in San Francisco</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="flex flex-col items-center text-center p-6">
                <div className="rounded-full bg-primary/10 p-4 mb-6">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Human-Centered</h3>
                <p className="text-muted-foreground">
                  We believe in technology that enhances human connections, not replaces them. Our tools are designed to help you build genuine relationships at scale.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6">
                <div className="rounded-full bg-primary/10 p-4 mb-6">
                  <HeartHandshake className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Trust & Transparency</h3>
                <p className="text-muted-foreground">
                  We're committed to being honest and open in everything we do. From our pricing to our practices, we believe in full transparency.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6">
                <div className="rounded-full bg-primary/10 p-4 mb-6">
                  <Trophy className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Excellence</h3>
                <p className="text-muted-foreground">
                  We hold ourselves to the highest standards in product quality, customer service, and ethical practices. We're always striving to be better.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6">
                <div className="rounded-full bg-primary/10 p-4 mb-6">
                  <Globe className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Impact</h3>
                <p className="text-muted-foreground">
                  We measure our success by the positive impact we have on our customers' businesses and the meaningful connections we help them create.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The passionate people behind FlowMation
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Team Member 1 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-40 h-40 rounded-full bg-muted mb-6"></div>
                <h3 className="text-xl font-bold">Sarah Johnson</h3>
                <p className="text-primary font-medium mb-2">CEO & Co-Founder</p>
                <p className="text-muted-foreground">Former VP of Sales at GrowthCo with 15+ years of experience in B2B sales and marketing.</p>
              </div>

              {/* Team Member 2 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-40 h-40 rounded-full bg-muted mb-6"></div>
                <h3 className="text-xl font-bold">Michael Chen</h3>
                <p className="text-primary font-medium mb-2">CTO & Co-Founder</p>
                <p className="text-muted-foreground">Former Lead Engineer at Tech Giants with expertise in AI and automation systems.</p>
              </div>

              {/* Team Member 3 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-40 h-40 rounded-full bg-muted mb-6"></div>
                <h3 className="text-xl font-bold">David Rodriguez</h3>
                <p className="text-primary font-medium mb-2">Head of Product</p>
                <p className="text-muted-foreground">Product leader with experience building SaaS platforms for sales and marketing teams.</p>
              </div>

              {/* Team Member 4 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-40 h-40 rounded-full bg-muted mb-6"></div>
                <h3 className="text-xl font-bold">Emily Patel</h3>
                <p className="text-primary font-medium mb-2">Head of Customer Success</p>
                <p className="text-muted-foreground">Customer experience expert focused on helping clients achieve their outreach goals.</p>
              </div>

              {/* Team Member 5 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-40 h-40 rounded-full bg-muted mb-6"></div>
                <h3 className="text-xl font-bold">James Wilson</h3>
                <p className="text-primary font-medium mb-2">VP of Marketing</p>
                <p className="text-muted-foreground">Marketing strategist with a background in growth marketing for B2B SaaS companies.</p>
              </div>

              {/* Team Member 6 */}
              <div className="flex flex-col items-center text-center">
                <div className="w-40 h-40 rounded-full bg-muted mb-6"></div>
                <h3 className="text-xl font-bold">Olivia Kim</h3>
                <p className="text-primary font-medium mb-2">Lead AI Engineer</p>
                <p className="text-muted-foreground">AI specialist focused on natural language processing and personalization algorithms.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Join Our Team Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              We're always looking for talented people to join us on our mission. Check out our open positions and apply today.
            </p>
            <Button asChild size="lg" className="btn-gradient">
              <Link href="/careers">View Open Positions</Link>
            </Button>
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
