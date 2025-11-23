import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, Loader2, TrendingUp, Target, Clock } from "lucide-react";
import blueprintHero from "@assets/generated_images/income_blueprint_generator_hero.png";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function BlueprintGenerator() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    goals: "",
    currentSituation: "",
    skills: [] as string[],
    budget: "",
    timeCommitment: "",
    email: "",
  });

  const { toast } = useToast();
  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  const generateMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("POST", "/api/blueprints/generate", data);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your Income Blueprint is being generated and will be sent to your email shortly.",
      });
      setStep(6);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate blueprint. Please try again.",
        variant: "destructive",
      });
    },
  });

  const skillOptions = [
    "Writing", "Design", "Programming", "Marketing", "Sales",
    "Video Editing", "Social Media", "Photography", "Teaching", "Consulting"
  ];

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    generateMutation.mutate(formData);
  };

  const toggleSkill = (skill: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.includes(skill)
        ? formData.skills.filter(s => s !== skill)
        : [...formData.skills, skill]
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <div className="relative overflow-hidden bg-card">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 z-10" />
        <img
          src={blueprintHero}
          alt="Income planning"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" data-testid="text-blueprint-heading">
            Generate Your Income Blueprint
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Answer a few questions and get a personalized 30/60/90-day roadmap to earning online
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {step <= totalSteps && (
            <>
              <div className="mb-8">
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>Step {step} of {totalSteps}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" data-testid="progress-blueprint" />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle data-testid="text-step-title">
                    {step === 1 && "What are your earning goals?"}
                    {step === 2 && "What's your current situation?"}
                    {step === 3 && "What skills do you have?"}
                    {step === 4 && "What's your budget and time?"}
                    {step === 5 && "Where should we send your blueprint?"}
                  </CardTitle>
                  <CardDescription>
                    {step === 1 && "Tell us what you want to achieve"}
                    {step === 2 && "Help us understand where you're starting from"}
                    {step === 3 && "Select all skills you're comfortable with"}
                    {step === 4 && "We'll tailor recommendations to your resources"}
                    {step === 5 && "We'll generate your personalized roadmap"}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {step === 1 && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="goals">Your Goals</Label>
                        <Textarea
                          id="goals"
                          placeholder="E.g., I want to earn $2,000/month from freelancing within 6 months..."
                          value={formData.goals}
                          onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                          className="min-h-32"
                          data-testid="textarea-goals"
                        />
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="current">Current Situation</Label>
                        <Textarea
                          id="current"
                          placeholder="E.g., I'm currently working full-time but want to transition to online income..."
                          value={formData.currentSituation}
                          onChange={(e) => setFormData({ ...formData, currentSituation: e.target.value })}
                          className="min-h-32"
                          data-testid="textarea-current-situation"
                        />
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        {skillOptions.map((skill) => (
                          <div key={skill} className="flex items-center gap-2">
                            <Checkbox
                              id={`skill-${skill}`}
                              checked={formData.skills.includes(skill)}
                              onCheckedChange={() => toggleSkill(skill)}
                              data-testid={`checkbox-skill-${skill.toLowerCase()}`}
                            />
                            <Label htmlFor={`skill-${skill}`} className="cursor-pointer">
                              {skill}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-6">
                      <div>
                        <Label className="mb-3 block">Monthly Budget for Tools/Services</Label>
                        <RadioGroup
                          value={formData.budget}
                          onValueChange={(value) => setFormData({ ...formData, budget: value })}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="0-50" id="budget-1" data-testid="radio-budget-0-50" />
                            <Label htmlFor="budget-1" className="cursor-pointer">$0 - $50</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="50-200" id="budget-2" data-testid="radio-budget-50-200" />
                            <Label htmlFor="budget-2" className="cursor-pointer">$50 - $200</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="200-500" id="budget-3" data-testid="radio-budget-200-500" />
                            <Label htmlFor="budget-3" className="cursor-pointer">$200 - $500</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="500+" id="budget-4" data-testid="radio-budget-500-plus" />
                            <Label htmlFor="budget-4" className="cursor-pointer">$500+</Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div>
                        <Label className="mb-3 block">Hours per Week Available</Label>
                        <RadioGroup
                          value={formData.timeCommitment}
                          onValueChange={(value) => setFormData({ ...formData, timeCommitment: value })}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="5-10" id="time-1" data-testid="radio-time-5-10" />
                            <Label htmlFor="time-1" className="cursor-pointer">5-10 hours</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="10-20" id="time-2" data-testid="radio-time-10-20" />
                            <Label htmlFor="time-2" className="cursor-pointer">10-20 hours</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="20-40" id="time-3" data-testid="radio-time-20-40" />
                            <Label htmlFor="time-3" className="cursor-pointer">20-40 hours</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="40+" id="time-4" data-testid="radio-time-40-plus" />
                            <Label htmlFor="time-4" className="cursor-pointer">40+ hours (Full-time)</Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>
                  )}

                  {step === 5 && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          data-testid="input-blueprint-email"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          We'll send your detailed blueprint to this email
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="flex justify-between mt-6">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={step === 1}
                  data-testid="button-back"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>

                {step < totalSteps ? (
                  <Button onClick={handleNext} data-testid="button-next">
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!formData.email || generateMutation.isPending}
                    data-testid="button-generate"
                  >
                    {generateMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        Generate Blueprint
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </Button>
                )}
              </div>
            </>
          )}

          {step === 6 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-center">Blueprint Generated!</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="bg-green-50 dark:bg-green-950 text-green-800 dark:text-green-200 p-4 rounded-lg">
                  <p className="font-semibold">Check your email!</p>
                  <p className="text-sm">We've sent your personalized Income Blueprint to {formData.email}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mt-8">
                  <div className="p-4 border rounded-lg">
                    <Target className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="font-semibold">30-Day Plan</div>
                    <div className="text-sm text-muted-foreground">Foundation & setup</div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="font-semibold">60-Day Plan</div>
                    <div className="text-sm text-muted-foreground">Growth & scaling</div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="font-semibold">90-Day Plan</div>
                    <div className="text-sm text-muted-foreground">Optimization & momentum</div>
                  </div>
                </div>

                <Button onClick={() => window.location.href = "/"} className="mt-6" data-testid="button-back-home">
                  Back to Home
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
