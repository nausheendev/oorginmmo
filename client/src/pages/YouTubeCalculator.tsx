import Calculator from "./Calculator";
import youtubeImage from "@assets/generated_images/youtube_calculator_header_image.png";

export default function YouTubeCalculator() {
  return (
    <Calculator
      type="youtube"
      title="YouTube Earnings Calculator"
      description="Estimate your potential ad revenue based on views and CPM"
      headerImage={youtubeImage}
    />
  );
}
