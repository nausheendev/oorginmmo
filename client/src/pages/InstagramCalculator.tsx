import AdvancedCalculator from "./AdvancedCalculator";
import { instagramConfig } from "@/lib/calculatorConfigs/instagram";
import instagramImage from "@assets/generated_images/affiliate_calculator_header_image.png";

export default function InstagramCalculator() {
  return (
    <AdvancedCalculator
      config={{
        ...instagramConfig,
        headerImage: instagramImage,
      }}
    />
  );
}
