import AdvancedCalculator from "./AdvancedCalculator";
import { dropservicingConfig } from "@/lib/calculatorConfigs/dropservicing";
import dropservicingImage from "@assets/generated_images/dropshipping_calculator_header.png";

export default function DropServicingCalculator() {
  return (
    <AdvancedCalculator
      config={{
        ...dropservicingConfig,
        headerImage: dropservicingImage,
      }}
    />
  );
}
