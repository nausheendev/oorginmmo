import AdvancedCalculator from "./AdvancedCalculator";
import { affiliateConfig } from "@/lib/calculatorConfigs/affiliate";

export default function AffiliateCalculator() {
  return <AdvancedCalculator config={affiliateConfig} />;
}
