import Calculator from "./Calculator";
import affiliateImage from "@assets/generated_images/affiliate_calculator_header_image.png";

export default function AffiliateCalculator() {
  return (
    <Calculator
      type="affiliate"
      title="Affiliate Marketing Calculator"
      description="Calculate your potential commissions from affiliate marketing"
      headerImage={affiliateImage}
    />
  );
}
