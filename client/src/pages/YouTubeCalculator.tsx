import AdvancedCalculator from "./AdvancedCalculator";
import { youtubeConfig } from "@/lib/calculatorConfigs/youtube";

export default function YouTubeCalculator() {
  return <AdvancedCalculator config={youtubeConfig} />;
}
