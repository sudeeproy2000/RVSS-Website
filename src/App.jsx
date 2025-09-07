import { BrowserRouter, Routes, Route } from "react-router-dom";
import Body from "./components/Body";
import AboutUs from "./pages/AboutUs";
import Home from "./pages/Home";
import Interactivedisplay from "./pages/Interactivedisplay";
import Podiums from "./pages/Podiums";
import Digitalprojector from "./pages/Digitalprojector";
import Interectivewhiteboard from "./pages/Interectivewhiteboard";
import Visualiser from "./pages/Visualiser";
import Studentresponsesystem from "./pages/Studentresponsesystem";
import Digitallanguagelab from "./pages/Digitallanguagelab";
import Digitalboardsolution from "./pages/Digitalboardsolution";
import Digitalteachingsolution from "./pages/Digitalteachingsolution";
import Recordingandstreamingstudio from "./pages/Recordingandstreamingstudio";
import Virtualclassroomwithlms from "./pages/Virtualclassroomwithlms";
import Softwarea from "./pages/Softwarea";
import Softwareb from "./pages/Softwareb";
import Softwarec from "./pages/Softwarec";
import Softwared from "./pages/Softwared";
import ContactPage from "./pages/ContactPage";
import EWasteSolutions from "./pages/EWasteSolutions";
import PrivacyPolicyPage from "./pages/PrivacyPolicy";
import TermsAndConditionsPage from "./pages/TermsAndConditions";
import Career from "./pages/Career";
import CookiePolicy from "./pages/CookiePolicy";
import LifeAtRVSS from "./pages/LifeAtRVSS";
import Support from "./pages/Support";
import PartnerWithUs from "./pages/PartnerWithUs";
import DirectorsMessage from "./pages/DirectorsMessage";
import RequestQuote from "./pages/RequestQuote";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <>
      <BrowserRouter basename="/">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="/" element={<Home />} />
            <Route
              path="/interactivedisplay"
              element={<Interactivedisplay />}
            />
            <Route path="/podiums" element={<Podiums />} />
            <Route path="/digitalprojector" element={<Digitalprojector />} />
            <Route
              path="/interectivewhiteboard"
              element={<Interectivewhiteboard />}
            />
            <Route path="/visualiser" element={<Visualiser />} />
            <Route
              path="/studentresponsesystem"
              element={<Studentresponsesystem />}
            />
            <Route
              path="/digitallanguagelab"
              element={<Digitallanguagelab />}
            />
            <Route
              path="/digitalboardsolution"
              element={<Digitalboardsolution />}
            />
            <Route
              path="/digitalteachingsolution"
              element={<Digitalteachingsolution />}
            />
            <Route
              path="/recordingandstreamingstudio"
              element={<Recordingandstreamingstudio />}
            />
            <Route
              path="/virtualclassroomwithlms"
              element={<Virtualclassroomwithlms />}
            />
            <Route path="/softwarea" element={<Softwarea />} />
            <Route path="/softwareb" element={<Softwareb />} />
            <Route path="/softwarec" element={<Softwarec />} />
            <Route path="/softwared" element={<Softwared />} />
            <Route path="/support" element={<Support />} />
            <Route path="/partnerwithus" element={<PartnerWithUs />} />
            <Route path="/directorsmessage" element={<DirectorsMessage />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/ewastesolution" element={<EWasteSolutions />} />
            <Route path="/career" element={<Career />} />
            <Route path="/lifeatrvss" element={<LifeAtRVSS />} />
            <Route path="/privacypolicy" element={<PrivacyPolicyPage />} />
            <Route
              path="/termsandconditions"
              element={<TermsAndConditionsPage />}
            />
            <Route path="/cookiepolicy" element={<CookiePolicy />} />
            <Route path="/request-a-quote" element={<RequestQuote />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
