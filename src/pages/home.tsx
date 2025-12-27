import Hero from "../components/sections/Hero";
import Faq from "../components/sections/Faq";
// import Services from "../components/sections/Services"
import Strength from "../components/sections/Strength";
import Social from "../components/sections/Social";
function home() {
  return (
    <>
      <Hero />
      <Strength />
      <Faq />
      {/* <Services /> */}
      <Social />
    </>
  );
}

export default home;
