import HeroSection from "../components/home/HeroSection";
import StepsSection from "../components/home/StepsSection";
import UnitOptionSection from "../components/home/UnitOptionSection";
import WhyChooseSection from "../components/home/WhyChooseSection";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";

export default function HomePage() {
    return (
        <main className="font-sans">
            <Navbar />
            <HeroSection />
            <WhyChooseSection />
            <StepsSection />
            <UnitOptionSection />
            <Footer />
        </main>
    );
}
