import AdvancedCalculator from "./AdvancedCalculator";
import { dropshippingConfig } from "@/lib/calculatorConfigs/dropshipping";

export default function DropshippingCalculator() {
  return <AdvancedCalculator config={dropshippingConfig} />;
}
