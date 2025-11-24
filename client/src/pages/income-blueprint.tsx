import PageContainer from "@/components/PageContainer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Rocket, Target } from "lucide-react";

export default function IncomeBlueprint() {
  return (
    <PageContainer maxWidth="xl">
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold" data-testid="text-blueprint-title">
            AI Make Money Online Planner
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get a personalized 30/60/90-day roadmap to start earning money online
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Rocket className="w-10 h-10 text-primary mb-2" />
              <CardTitle>Find Your Niche</CardTitle>
              <CardDescription>
                Discover the perfect online income method based on your skills, interests, and goals
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Target className="w-10 h-10 text-primary mb-2" />
              <CardTitle>Actionable Roadmap</CardTitle>
              <CardDescription>
                Get step-by-step guidance with realistic milestones for your first 90 days
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <TrendingUp className="w-10 h-10 text-primary mb-2" />
              <CardTitle>Earning Estimates</CardTitle>
              <CardDescription>
                See honest income projections based on your time commitment and budget
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Coming Soon!</CardTitle>
            <CardDescription>
              Our AI-powered income planner is being fine-tuned to provide you with the best personalized guidance.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              The Income Blueprint feature will analyze your profile and generate:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Recommended niches based on your location and interests</li>
              <li>Beginner-friendly income methods tailored to your skills</li>
              <li>Detailed 30/60/90-day action plans</li>
              <li>Realistic earnings estimates for each phase</li>
              <li>Recommended tools and resources (free and paid options)</li>
            </ul>
            <div className="flex gap-4 pt-4">
              <Button data-testid="button-notify-me">
                Notify Me When It's Ready
              </Button>
              <Button variant="outline" data-testid="button-explore-tools">
                Explore Tools & Services
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
