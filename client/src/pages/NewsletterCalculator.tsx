import AdvancedCalculator from "./AdvancedCalculator";
import { newsletterConfig } from "@/lib/calculatorConfigs/newsletter";
import newsletterImage from "@assets/generated_images/affiliate_calculator_header_image.png";

export default function NewsletterCalculator() {
  return (
    <AdvancedCalculator
      config={{
        ...newsletterConfig,
        headerImage: newsletterImage,
      }}
    />
  );
}
