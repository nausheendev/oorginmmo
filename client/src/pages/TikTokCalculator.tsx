import AdvancedCalculator from "./AdvancedCalculator";
import { tiktokConfig } from "@/lib/calculatorConfigs/tiktok";
import tiktokImage from "@assets/generated_images/youtube_calculator_header_image.png";

export default function TikTokCalculator() {
  return (
    <AdvancedCalculator
      config={{
        ...tiktokConfig,
        headerImage: tiktokImage,
      }}
    />
  );
}
