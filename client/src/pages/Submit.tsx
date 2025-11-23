import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Upload } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Submit() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    type: "",
    name: "",
    shortDescription: "",
    longDescription: "",
    howItHelps: "",
    websiteUrl: "",
    submitterEmail: "",
    pricingPublic: "",
  });

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("POST", "/api/listings/submit", data);
    },
    onSuccess: () => {
      toast({
        title: "Listing Submitted!",
        description: "Your listing has been submitted for review. We'll notify you once it's approved.",
      });
      setFormData({
        type: "",
        name: "",
        shortDescription: "",
        longDescription: "",
        howItHelps: "",
        websiteUrl: "",
        submitterEmail: "",
        pricingPublic: "",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit listing. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-3" data-testid="text-submit-heading">
              Submit a Listing
            </h1>
            <p className="text-lg text-muted-foreground">
              Share a tool, service, or mentor that helps people earn online
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Listing Information</CardTitle>
              <CardDescription>
                Fill out the details below. Your submission will be reviewed before publishing.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="type">Listing Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value })}
                    required
                  >
                    <SelectTrigger id="type" data-testid="select-listing-type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tool">Tool</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="mentor">Mentor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    placeholder="E.g., Notion, Shopify, John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    data-testid="input-listing-name"
                  />
                </div>

                <div>
                  <Label htmlFor="short-desc">Short Description *</Label>
                  <Textarea
                    id="short-desc"
                    placeholder="A brief 1-2 sentence description"
                    value={formData.shortDescription}
                    onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                    required
                    className="min-h-20"
                    data-testid="textarea-short-description"
                  />
                </div>

                <div>
                  <Label htmlFor="long-desc">Full Description *</Label>
                  <Textarea
                    id="long-desc"
                    placeholder="Detailed description of what this offers"
                    value={formData.longDescription}
                    onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
                    required
                    className="min-h-32"
                    data-testid="textarea-long-description"
                  />
                </div>

                <div>
                  <Label htmlFor="how-helps">How It Helps People Earn Money</Label>
                  <Textarea
                    id="how-helps"
                    placeholder="Explain how this helps people make money online"
                    value={formData.howItHelps}
                    onChange={(e) => setFormData({ ...formData, howItHelps: e.target.value })}
                    className="min-h-24"
                    data-testid="textarea-how-helps"
                  />
                </div>

                <div>
                  <Label htmlFor="website">Website URL *</Label>
                  <Input
                    id="website"
                    type="url"
                    placeholder="https://example.com"
                    value={formData.websiteUrl}
                    onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                    required
                    data-testid="input-website-url"
                  />
                </div>

                <div>
                  <Label htmlFor="pricing">Pricing</Label>
                  <Input
                    id="pricing"
                    placeholder="E.g., Free, $29/month, Custom pricing"
                    value={formData.pricingPublic}
                    onChange={(e) => setFormData({ ...formData, pricingPublic: e.target.value })}
                    data-testid="input-pricing"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Your Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.submitterEmail}
                    onChange={(e) => setFormData({ ...formData, submitterEmail: e.target.value })}
                    required
                    data-testid="input-submitter-email"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    We'll send you updates about your submission
                  </p>
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={submitMutation.isPending}
                    data-testid="button-submit-listing"
                  >
                    {submitMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit for Review"
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="mt-6 p-4 bg-muted rounded-lg text-sm text-muted-foreground">
            <p className="font-semibold mb-2">What happens next?</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Our team will review your submission</li>
              <li>We may reach out if we need additional information</li>
              <li>Once approved, your listing will be published</li>
              <li>You'll receive a confirmation email</li>
            </ol>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
