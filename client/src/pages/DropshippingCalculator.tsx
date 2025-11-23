import Calculator from "./Calculator";
import dropshippingImage from "@assets/generated_images/dropshipping_calculator_header.png";

export default function DropshippingCalculator() {
  return (
    <Calculator
      type="dropshipping"
      title="Dropshipping Profit Calculator"
      description="Estimate your profit margins and monthly earnings"
      headerImage={dropshippingImage}
    />
  );
}
