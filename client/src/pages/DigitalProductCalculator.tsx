import AdvancedCalculator from "./AdvancedCalculator";
import { digitalProductConfig } from "@/lib/calculatorConfigs/digitalProduct";
import digitalImage from "@assets/generated_images/youtube_calculator_header_image.png";

export default function DigitalProductCalculator() {
  return (
    <AdvancedCalculator
      config={{
        ...digitalProductConfig,
        headerImage: digitalImage,
      }}
    />
  );
}
