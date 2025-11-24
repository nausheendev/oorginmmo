import AdvancedCalculator from "./AdvancedCalculator";
import { freelanceConfig } from "@/lib/calculatorConfigs/freelance";
import freelanceImage from "@assets/generated_images/blogging_calculator_header_image.png";

export default function FreelanceCalculator() {
  return (
    <AdvancedCalculator
      config={{
        ...freelanceConfig,
        headerImage: freelanceImage,
      }}
    />
  );
}
