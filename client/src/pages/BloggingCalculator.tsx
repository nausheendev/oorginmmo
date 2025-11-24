import AdvancedCalculator from "./AdvancedCalculator";
import { bloggingConfig } from "@/lib/calculatorConfigs/blogging";

export default function BloggingCalculator() {
  return <AdvancedCalculator config={bloggingConfig} />;
}
