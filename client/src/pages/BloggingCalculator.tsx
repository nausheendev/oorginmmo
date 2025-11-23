import Calculator from "./Calculator";
import bloggingImage from "@assets/generated_images/blogging_calculator_header_image.png";

export default function BloggingCalculator() {
  return (
    <Calculator
      type="blogging"
      title="Blogging Revenue Calculator"
      description="Project your blog income based on traffic and monetization"
      headerImage={bloggingImage}
    />
  );
}
