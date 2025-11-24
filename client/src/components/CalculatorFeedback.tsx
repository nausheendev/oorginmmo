import { useState } from "react";
import { ThumbsUp, ThumbsDown, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface CalculatorFeedbackProps {
  calculatorType: string;
}

export function CalculatorFeedback({ calculatorType }: CalculatorFeedbackProps) {
  const [feedbackType, setFeedbackType] = useState<"thumbs_up" | "thumbs_down" | null>(null);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const submitFeedbackMutation = useMutation({
    mutationFn: async (data: { calculatorType: string; feedbackType: string; comment?: string }) => {
      return await apiRequest("POST", "/api/calculator-feedback", data);
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({
        title: "Thank you for your feedback!",
        description: "Your input helps us improve our calculators.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit feedback. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleThumbClick = (type: "thumbs_up" | "thumbs_down") => {
    setFeedbackType(type);
  };

  const handleSubmit = () => {
    if (!feedbackType) return;
    
    submitFeedbackMutation.mutate({
      calculatorType,
      feedbackType,
      comment: comment.trim() || undefined,
    });
  };

  if (submitted) {
    return (
      <Card className="mt-8">
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-lg font-medium text-foreground">Thank you for your feedback!</p>
            <p className="text-sm text-muted-foreground mt-2">
              We appreciate you taking the time to help us improve.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (feedbackType) {
    return (
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-lg">
            {feedbackType === "thumbs_up" ? "Glad you found it helpful!" : "We'd love to improve"}
          </CardTitle>
          <CardDescription>
            {feedbackType === "thumbs_up"
              ? "What did you find most useful about this calculator?"
              : "What could we do better? Your feedback helps us improve."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              placeholder={
                feedbackType === "thumbs_up"
                  ? "The country-based CPM rates were really accurate..."
                  : "I wish it had more detailed breakdown options..."
              }
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              className="resize-none"
              data-testid="textarea-feedback-comment"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleSubmit}
                disabled={submitFeedbackMutation.isPending}
                data-testid="button-submit-feedback"
              >
                <Send className="w-4 h-4 mr-2" />
                {submitFeedbackMutation.isPending ? "Submitting..." : "Submit Feedback"}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setFeedbackType(null);
                  setComment("");
                }}
                disabled={submitFeedbackMutation.isPending}
                data-testid="button-cancel-feedback"
              >
                Cancel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="text-lg">Was this calculator helpful?</CardTitle>
        <CardDescription>
          Your feedback helps us improve our tools for everyone
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4">
          <Button
            variant="outline"
            size="lg"
            onClick={() => handleThumbClick("thumbs_up")}
            className="flex-1"
            data-testid="button-thumbs-up"
          >
            <ThumbsUp className="w-5 h-5 mr-2" />
            Helpful
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => handleThumbClick("thumbs_down")}
            className="flex-1"
            data-testid="button-thumbs-down"
          >
            <ThumbsDown className="w-5 h-5 mr-2" />
            Not Helpful
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
