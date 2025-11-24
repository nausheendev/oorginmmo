import AdvancedCalculator from "./AdvancedCalculator";
import { youtubeShortsConfig } from "@/lib/calculatorConfigs/youtubeshorts";

export default function YouTubeShortsCalculator() {
  return <AdvancedCalculator config={youtubeShortsConfig} />;
}
