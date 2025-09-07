import Certifications from "../components/Certifications";
import CustomerFeedback from "../components/CustomerFeedback";
import Difference from "../components/Difference";
import FAQ from "../components/FAQ";
import Hero from "../components/Hero";
import IFPD from "../components/IFPD";
import IndustriesWeServe from "../components/IndustriesWeServe";
import IndustryWeServe from "../components/IndustryWeServe";
import OurServicesDark from "../components/OurServices";
import ProductCategory from "../components/ProductCategory";
import RangeOfSoftwares from "../components/RangeOfSoftwares";
import RewardRecognitionSlider from "../components/RewardRecognition";
import StillHaveQuestions from "../components/StillHaveQuestions";
import TrustedBy from "../components/TrustedBy";

function Home() {
  return (
    <>
      <Hero />
      <OurServicesDark />
      <TrustedBy />
      <Difference />
      <IndustryWeServe />
      <RangeOfSoftwares />
      <ProductCategory />
      <IFPD />
      <IndustriesWeServe />
      <RewardRecognitionSlider />
      <Certifications />
      <CustomerFeedback />
      <FAQ />
      <StillHaveQuestions />
    </>
  );
}

export default Home;
