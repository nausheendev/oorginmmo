import AdvancedCalculator from "./AdvancedCalculator";
import { twitchConfig } from "@/lib/calculatorConfigs/twitch";
import twitchImage from "@assets/generated_images/dropshipping_calculator_header.png";

export default function TwitchCalculator() {
  return (
    <AdvancedCalculator
      config={{
        ...twitchConfig,
        headerImage: twitchImage,
      }}
    />
  );
}
