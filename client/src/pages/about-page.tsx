import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Icons
import {
  BarChart,
  Heart,
  Star,
  Award,
  Users,
  Target,
  CheckCircle2,
  Sparkles,
  Lightbulb,
  Rocket,
} from "lucide-react";

const TeamMember = ({ name, role, bio, imageSrc }: { name: string; role: string; bio: string; imageSrc?: string }) => {
  return (
    <Card className="overflow-hidden h-full">
      <CardContent className="p-0">
        <div className="aspect-square bg-muted w-full flex items-center justify-center">
          {imageSrc ? (
            <img 
              src={imageSrc} 
              alt={name} 
              className="w-full h-full object-cover" 
            />
          ) : (
            <Users className="h-24 w-24 text-muted-foreground/40" />
          )}
        </div>
        <div className="p-6">
          <h3 className="text-lg font-bold">{name}</h3>
          <p className="text-sm text-muted-foreground mb-3">{role}</p>
          <p className="text-muted-foreground text-sm">{bio}</p>
        </div>
      </CardContent>
    </Card>
  );
};

const ValueCard = ({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description: string }) => {
  return (
    <div className="flex flex-col items-start space-y-3">
      <div className="rounded-full bg-primary/10 p-3">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

const CompanyFAQs = [
  {
    question: "What is AutoOutreach?",
    answer: "AutoOutreach is a comprehensive outreach platform that helps businesses and individuals create, manage, and optimize their outreach campaigns across multiple channels including email, LinkedIn, and WhatsApp."
  },
  {
    question: "How was AutoOutreach founded?",
    answer: "AutoOutreach was founded in 2020 by a team of sales and marketing professionals who were frustrated with the limitations of existing outreach tools. They set out to create a more effective, multichannel solution that would help businesses connect with their prospects more efficiently."
  },
  {
    question: "Where is AutoOutreach headquartered?",
    answer: "AutoOutreach is headquartered in San Francisco, California, with additional offices in New York, London, and Singapore to serve our global customer base."
  },
  {
    question: "How many employees does AutoOutreach have?",
    answer: "We currently have a team of over 150 employees worldwide, including engineers, data scientists, sales professionals, customer success managers, and marketing experts."
  },
  {
    question: "Is AutoOutreach hiring?",
    answer: "Yes! We're always looking for talented individuals to join our team. Check out our Careers page for current openings or reach out to us directly if you're passionate about revolutionizing outreach."
  }
];

export default function AboutPage() {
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
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground">Pricing</a>
            </Link>
            <Link href="/about">
              <a className="text-sm font-medium text-foreground hover:text-primary">About</a>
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
        {/* About Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Mission</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              We're on a mission to transform how businesses connect with their audiences through intelligent, 
              multichannel outreach that drives meaningful conversations and results.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                  Our Story
                </div>
                <h2 className="text-3xl font-bold mb-6">How AutoOutreach Began</h2>
                <p className="text-muted-foreground mb-6">
                  AutoOutreach was founded in 2020 by a team of sales and marketing professionals who were frustrated with 
                  the limitations and fragmentation of existing outreach tools. They envisioned a platform that would 
                  unify all outreach channels, leverage AI for personalization, and provide meaningful analytics to 
                  continuously improve results.
                </p>
                <p className="text-muted-foreground mb-6">
                  What started as a small team working out of a co-working space has grown into a global company serving 
                  thousands of businesses from startups to enterprises. Our platform has evolved based on feedback from 
                  our users, but our core mission remains the same: to help businesses connect with their audiences in 
                  more meaningful and effective ways.
                </p>
                <p className="text-muted-foreground">
                  Today, AutoOutreach is trusted by over 5,000 companies worldwide and has helped facilitate millions of 
                  meaningful conversations between businesses and their prospects.
                </p>
              </div>
              <div className="bg-muted/30 rounded-xl p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-background p-6 border text-center">
                    <div className="text-3xl font-bold text-primary mb-2">2020</div>
                    <p className="text-sm text-muted-foreground">Year Founded</p>
                  </div>
                  <div className="rounded-lg bg-background p-6 border text-center">
                    <div className="text-3xl font-bold text-primary mb-2">5,000+</div>
                    <p className="text-sm text-muted-foreground">Customers</p>
                  </div>
                  <div className="rounded-lg bg-background p-6 border text-center">
                    <div className="text-3xl font-bold text-primary mb-2">150+</div>
                    <p className="text-sm text-muted-foreground">Team Members</p>
                  </div>
                  <div className="rounded-lg bg-background p-6 border text-center">
                    <div className="text-3xl font-bold text-primary mb-2">4</div>
                    <p className="text-sm text-muted-foreground">Global Offices</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-16 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                Our Values
              </div>
              <h2 className="text-3xl font-bold mb-4">What We Stand For</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                These core values guide everything we do at AutoOutreach
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <ValueCard 
                icon={Heart} 
                title="Customer Obsession" 
                description="We put our customers at the center of everything we do, constantly seeking to understand and solve their problems."
              />
              <ValueCard 
                icon={Lightbulb} 
                title="Innovation" 
                description="We're not satisfied with the status quo. We continuously push boundaries to create better solutions."
              />
              <ValueCard 
                icon={CheckCircle2} 
                title="Quality" 
                description="We're committed to excellence in our product, our support, and our interactions with customers and each other."
              />
              <ValueCard 
                icon={Target} 
                title="Results Driven" 
                description="We measure our success by the tangible results we deliver for our customers and hold ourselves accountable."
              />
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                Our Team
              </div>
              <h2 className="text-3xl font-bold mb-4">Meet the Leadership</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The passionate people behind AutoOutreach
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <TeamMember 
                name="Sarah Johnson" 
                role="Co-Founder & CEO" 
                bio="Former VP of Sales at a Fortune 500 company, Sarah brings 15+ years of experience in sales leadership and strategy."
              />
              <TeamMember 
                name="Michael Chen" 
                role="Co-Founder & CTO" 
                bio="A software engineer with 10+ years at leading tech companies, Michael leads our product development and technical strategy."
              />
              <TeamMember 
                name="David Rodriguez" 
                role="Chief Product Officer" 
                bio="With a background in UX design and product management, David ensures our platform delivers an exceptional user experience."
              />
              <TeamMember 
                name="Aisha Patel" 
                role="Chief Marketing Officer" 
                bio="A digital marketing expert who has scaled multiple SaaS businesses, Aisha leads our global marketing efforts."
              />
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                  FAQ
                </div>
                <h2 className="text-3xl font-bold mb-4">Common Questions</h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Learn more about AutoOutreach
                </p>
              </div>
              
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
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Join the AutoOutreach family</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Thousands of businesses trust AutoOutreach to power their outreach campaigns. Start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link href="/auth">Get Started Free</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                <Link href="/pricing">View Pricing</Link>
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
