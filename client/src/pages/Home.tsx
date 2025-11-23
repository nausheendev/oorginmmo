import { useState } from "react";
import { Link } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  ArrowRight, 
  TrendingUp, 
  Users, 
  Wrench, 
  Target, 
  DollarSign, 
  Globe, 
  Calendar, 
  Lightbulb,
  CheckCircle2,
  Rocket,
  Brain,
  Sparkles
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    email: "",
    incomeGoal: "",
    monthlyBudget: "",
    country: "",
    age: "",
    targetCountry: "",
    experienceLevel: "",
    interests: [] as string[],
    skills: "",
    timeCommitment: "",
    goals: "",
  });

  const createBlueprintMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("POST", "/api/blueprints/generate", {
        ...data,
        incomeGoal: parseInt(data.incomeGoal),
        monthlyBudget: parseInt(data.monthlyBudget),
        age: parseInt(data.age),
        skills: data.skills.split(",").map((s) => s.trim()).filter(Boolean),
      });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your personalized plan is being generated. Check your email in a few minutes!",
      });
      setFormData({
        email: "",
        incomeGoal: "",
        monthlyBudget: "",
        country: "",
        age: "",
        targetCountry: "",
        experienceLevel: "",
        interests: [],
        skills: "",
        timeCommitment: "",
        goals: "",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to generate your plan. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.incomeGoal || !formData.experienceLevel) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields (email, income goal, and experience level).",
        variant: "destructive",
      });
      return;
    }

    createBlueprintMutation.mutate(formData);
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const interestOptions = [
    "Content Creation", "E-commerce", "Freelancing", "Affiliate Marketing",
    "SaaS", "Consulting", "Digital Products", "Teaching/Courses",
    "Social Media", "Crypto/Web3", "App Development", "Design"
  ];

  const countries = [
    "United States", "United Kingdom", "Canada", "Australia", "Germany",
    "France", "India", "Brazil", "Mexico", "Spain", "Italy", "Netherlands",
    "Singapore", "UAE", "South Africa", "Other"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with Planner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="text-center mb-12">
            <Badge className="mb-4" variant="secondary" data-testid="badge-tool-name">
              <Sparkles className="h-3 w-3 mr-1" />
              AI-Powered Planning Tool
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70" data-testid="text-hero-heading">
              AI Make Money Online Planner
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto" data-testid="text-hero-subheading">
              Not sure where to start? Let our AI guide you to the perfect online income strategy.
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Answer a few questions and get a personalized 30/60/90-day roadmap with niche recommendations, step-by-step strategies, and curated tools—even if you're a complete beginner.
            </p>
          </div>

          {/* Main Planner Form */}
          <Card className="max-w-4xl mx-auto shadow-lg" data-testid="card-planner-form">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Brain className="h-6 w-6 text-primary" />
                Create Your Personalized Plan
              </CardTitle>
              <CardDescription>
                Fill in the details below. Don't worry if you're unsure about some answers—our AI will help you figure it out!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    data-testid="input-email"
                  />
                  <p className="text-sm text-muted-foreground">We'll send your personalized plan here</p>
                </div>

                {/* Income Goal */}
                <div className="space-y-2">
                  <Label htmlFor="incomeGoal" className="text-base">
                    Monthly Income Goal (USD) <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="incomeGoal"
                    type="number"
                    placeholder="e.g., 2000"
                    value={formData.incomeGoal}
                    onChange={(e) => setFormData({ ...formData, incomeGoal: e.target.value })}
                    required
                    data-testid="input-income-goal"
                  />
                  <p className="text-sm text-muted-foreground">How much do you want to earn per month? Be realistic for your first goal.</p>
                </div>

                {/* Monthly Budget */}
                <div className="space-y-2">
                  <Label htmlFor="monthlyBudget" className="text-base">
                    Monthly Budget (USD)
                  </Label>
                  <Input
                    id="monthlyBudget"
                    type="number"
                    placeholder="e.g., 100"
                    value={formData.monthlyBudget}
                    onChange={(e) => setFormData({ ...formData, monthlyBudget: e.target.value })}
                    data-testid="input-monthly-budget"
                  />
                  <p className="text-sm text-muted-foreground">How much can you invest monthly in tools and services? $0 is okay—we'll suggest free options!</p>
                </div>

                {/* Two Column Layout */}
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Country */}
                  <div className="space-y-2">
                    <Label htmlFor="country" className="text-base">
                      Your Country
                    </Label>
                    <Select value={formData.country} onValueChange={(value) => setFormData({ ...formData, country: value })}>
                      <SelectTrigger data-testid="select-country">
                        <SelectValue placeholder="Select your country" />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((country) => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Age */}
                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-base">
                      Your Age
                    </Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="e.g., 25"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      data-testid="input-age"
                    />
                  </div>
                </div>

                {/* Target Country */}
                <div className="space-y-2">
                  <Label htmlFor="targetCountry" className="text-base">
                    Target Audience Country
                  </Label>
                  <Select value={formData.targetCountry} onValueChange={(value) => setFormData({ ...formData, targetCountry: value })}>
                    <SelectTrigger data-testid="select-target-country">
                      <SelectValue placeholder="Who do you want to serve?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="same">Same as my country</SelectItem>
                      <SelectItem value="global">Global audience</SelectItem>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">This helps us recommend region-specific strategies</p>
                </div>

                {/* Experience Level */}
                <div className="space-y-2">
                  <Label htmlFor="experienceLevel" className="text-base">
                    Experience Level <span className="text-destructive">*</span>
                  </Label>
                  <Select value={formData.experienceLevel} onValueChange={(value) => setFormData({ ...formData, experienceLevel: value })} required>
                    <SelectTrigger data-testid="select-experience-level">
                      <SelectValue placeholder="Select your level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner - I'm just starting out</SelectItem>
                      <SelectItem value="intermediate">Intermediate - I have some experience</SelectItem>
                      <SelectItem value="advanced">Advanced - I know what I'm doing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Interests */}
                <div className="space-y-3">
                  <Label className="text-base">What interests you? (Select all that apply)</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {interestOptions.map((interest) => (
                      <div key={interest} className="flex items-center space-x-2">
                        <Checkbox
                          id={interest}
                          checked={formData.interests.includes(interest)}
                          onCheckedChange={() => toggleInterest(interest)}
                          data-testid={`checkbox-interest-${interest.toLowerCase().replace(/\s/g, "-")}`}
                        />
                        <label
                          htmlFor={interest}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {interest}
                        </label>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">Select what excites you—we'll suggest the best niches and methods</p>
                </div>

                {/* Skills */}
                <div className="space-y-2">
                  <Label htmlFor="skills" className="text-base">
                    Your Skills (Optional)
                  </Label>
                  <Input
                    id="skills"
                    type="text"
                    placeholder="e.g., writing, video editing, graphic design, coding"
                    value={formData.skills}
                    onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                    data-testid="input-skills"
                  />
                  <p className="text-sm text-muted-foreground">Separate skills with commas. No skills yet? That's okay!</p>
                </div>

                {/* Time Commitment */}
                <div className="space-y-2">
                  <Label htmlFor="timeCommitment" className="text-base">
                    Time Commitment
                  </Label>
                  <Select value={formData.timeCommitment} onValueChange={(value) => setFormData({ ...formData, timeCommitment: value })}>
                    <SelectTrigger data-testid="select-time-commitment">
                      <SelectValue placeholder="How much time can you dedicate?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-5">1-5 hours per week</SelectItem>
                      <SelectItem value="5-10">5-10 hours per week</SelectItem>
                      <SelectItem value="10-20">10-20 hours per week</SelectItem>
                      <SelectItem value="20-40">20-40 hours per week (Part-time)</SelectItem>
                      <SelectItem value="40+">40+ hours per week (Full-time)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Goals */}
                <div className="space-y-2">
                  <Label htmlFor="goals" className="text-base">
                    What's Your Main Goal?
                  </Label>
                  <Textarea
                    id="goals"
                    placeholder="e.g., I want to quit my 9-5 job, build passive income, become location independent..."
                    value={formData.goals}
                    onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                    rows={3}
                    data-testid="textarea-goals"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full gap-2" 
                  disabled={createBlueprintMutation.isPending}
                  data-testid="button-generate-plan"
                >
                  {createBlueprintMutation.isPending ? (
                    "Generating Your Plan..."
                  ) : (
                    <>
                      <Rocket className="h-5 w-5" />
                      Generate My Personalized Plan
                    </>
                  )}
                </Button>

                <p className="text-sm text-center text-muted-foreground">
                  🔒 Your information is private and secure. We'll never share it.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-how-it-works-heading">
            How the AI Make Money Online Planner Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our intelligent system analyzes your profile and creates a custom roadmap in minutes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">1. Share Your Profile</h3>
            <p className="text-muted-foreground">
              Tell us about your goals, budget, interests, and experience level. No technical knowledge required!
            </p>
          </div>

          <div className="text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">2. AI Analyzes & Matches</h3>
            <p className="text-muted-foreground">
              Our AI finds the perfect niche and income method for your unique situation, even if you're a complete beginner.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Rocket className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">3. Get Your Roadmap</h3>
            <p className="text-muted-foreground">
              Receive a detailed 30/60/90-day plan with actionable steps, recommended tools, and earning projections.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Our AI Make Money Online Planner?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Lightbulb,
                title: "Perfect for Beginners",
                description: "No prior experience needed. Our AI explains everything in simple terms and suggests beginner-friendly niches."
              },
              {
                icon: Target,
                title: "Niche Discovery Included",
                description: "Don't know which niche to choose? The AI analyzes your interests and suggests the best match for you."
              },
              {
                icon: DollarSign,
                title: "Budget-Friendly Options",
                description: "Whether you have $0 or $1000, we recommend tools and strategies that fit your budget."
              },
              {
                icon: Globe,
                title: "Location-Optimized",
                description: "Get recommendations tailored to your country and target audience for maximum relevance."
              },
              {
                icon: TrendingUp,
                title: "Realistic Projections",
                description: "Honest earning estimates based on your time commitment and experience level—no hype, just facts."
              },
              {
                icon: CheckCircle2,
                title: "Actionable Steps",
                description: "Every plan includes clear, step-by-step tasks you can start implementing immediately."
              }
            ].map((benefit, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-md flex items-center justify-center mb-3">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  <CardDescription>{benefit.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs - SEO Optimized */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-faq-heading">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about our AI Make Money Online Planner
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="faq-1" data-testid="accordion-faq-1">
              <AccordionTrigger className="text-left">
                What is an AI Make Money Online Planner and how does it work?
              </AccordionTrigger>
              <AccordionContent>
                An AI Make Money Online Planner is an intelligent tool that creates personalized income strategies based on your unique profile. After you answer questions about your goals, budget, interests, and experience level, our artificial intelligence analyzes thousands of successful online earning patterns and generates a custom 30/60/90-day roadmap specifically for you. It recommends the best niche, income method, tools, and step-by-step actions to help you start earning online, even if you're a complete beginner with no prior experience.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-2" data-testid="accordion-faq-2">
              <AccordionTrigger className="text-left">
                Can I use this planner if I'm a complete beginner with no skills?
              </AccordionTrigger>
              <AccordionContent>
                Absolutely! The AI Make Money Online Planner is specifically designed for beginners. When you indicate you're new to online earning, the AI suggests beginner-friendly niches and methods that don't require technical skills or previous experience. The roadmap includes learning resources, free tools, and step-by-step guidance that anyone can follow. Whether you want to start freelance writing, sell digital products, create content, or explore affiliate marketing, the planner will find a path that matches your current skill level and helps you grow systematically.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-3" data-testid="accordion-faq-3">
              <AccordionTrigger className="text-left">
                How does the AI help me choose the right niche and method?
              </AccordionTrigger>
              <AccordionContent>
                The AI analyzes multiple factors including your interests, available time, budget, location, and experience level to recommend the most suitable niche and income method. For example, if you're interested in content creation with limited budget but have 10-20 hours weekly, it might suggest starting a YouTube channel or blog in a specific niche where demand is high but competition is manageable. The AI considers market trends, earning potential, time to first income, and your personal preferences to ensure the recommendation aligns with both your capabilities and goals. This personalized matching eliminates guesswork and helps you avoid wasting time on methods that won't work for your situation.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-4" data-testid="accordion-faq-4">
              <AccordionTrigger className="text-left">
                What if I have zero budget to invest in tools or services?
              </AccordionTrigger>
              <AccordionContent>
                No problem! Our AI Make Money Online Planner specifically accommodates users with zero budget. When you indicate $0 monthly budget, the system exclusively recommends free tools, platforms, and methods to start earning online. This includes options like freelancing on free platforms, content creation using free software, affiliate marketing without upfront costs, or starting a service business with just your time and skills. The 30/60/90-day roadmap will focus on strategies that require sweat equity rather than financial investment, helping you bootstrap your way to your first earnings before reinvesting in paid tools.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-5" data-testid="accordion-faq-5">
              <AccordionTrigger className="text-left">
                How realistic are the income projections in my personalized plan?
              </AccordionTrigger>
              <AccordionContent>
                The income projections are based on real-world data from thousands of online earners at similar experience levels, with similar time commitments and budgets. Our AI doesn't promise unrealistic "get rich quick" schemes. Instead, it provides conservative estimates that account for learning curves, market conditions, and typical growth patterns. For instance, a beginner dedicating 10 hours weekly might see projections of $200-500 in month one, $500-1000 in month two, and $1000-2000 in month three—realistic milestones backed by actual case studies. The plan also clearly states assumptions and variables that could affect your earnings, ensuring you have transparent expectations.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-6" data-testid="accordion-faq-6">
              <AccordionTrigger className="text-left">
                What makes this different from generic make money online advice?
              </AccordionTrigger>
              <AccordionContent>
                Unlike generic advice that suggests the same methods to everyone, our AI Make Money Online Planner creates a unique strategy tailored specifically to your situation. It considers your age, location, target audience, cultural context, budget constraints, time availability, existing skills, and personal interests. For example, strategies for a 25-year-old in India with 5 hours weekly will differ dramatically from a 45-year-old in the US with 40 hours weekly. The AI also updates recommendations based on current market trends and removes outdated tactics. You get a living roadmap that evolves with you, not a one-size-fits-all template copied from outdated guides.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-7" data-testid="accordion-faq-7">
              <AccordionTrigger className="text-left">
                How long does it take to receive my personalized income blueprint?
              </AccordionTrigger>
              <AccordionContent>
                After you complete the questionnaire and submit your information, our AI begins generating your personalized make money online plan immediately. The entire process typically takes 3-5 minutes. You'll receive your comprehensive 30/60/90-day income roadmap via email, including your suggested niche, recommended method, actionable steps for each phase, curated tool recommendations, and realistic earning projections. The plan is delivered as an easy-to-read document that you can reference anytime as you implement your online earning strategy.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-8" data-testid="accordion-faq-8">
              <AccordionTrigger className="text-left">
                Can I get a new plan if my situation changes or I want to try a different niche?
              </AccordionTrigger>
              <AccordionContent>
                Yes! Your circumstances and interests may evolve over time. If you want to explore a different niche, have more time available, or your goals change, you can generate a new personalized plan anytime. Simply fill out the questionnaire again with your updated information, and the AI will create a fresh roadmap tailored to your new situation. Many users generate multiple plans to explore different income streams or to update their strategy as they gain experience and their priorities shift.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Directories Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Explore Curated Resources
          </h2>
          <p className="text-lg text-muted-foreground">
            Browse our directories of vetted tools, services, and mentors
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Wrench,
              title: "Tools",
              description: "Discover vetted tools to streamline your online business",
              href: "/tools",
              count: "100+",
            },
            {
              icon: Users,
              title: "Services",
              description: "Find professional services to help you grow faster",
              href: "/services",
              count: "50+",
            },
            {
              icon: Users,
              title: "Mentors",
              description: "Connect with experts who've walked the path before you",
              href: "/mentors",
              count: "30+",
            },
          ].map((feature) => {
            const Icon = feature.icon;
            return (
              <Link key={feature.href} href={feature.href}>
                <Card className="hover-elevate active-elevate-2 h-full cursor-pointer" data-testid={`card-feature-${feature.title.toLowerCase()}`}>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="bg-primary/10 p-2 rounded-md">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <Badge variant="secondary">{feature.count}</Badge>
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="gap-2" data-testid={`button-view-${feature.title.toLowerCase()}`}>
                      View All
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
