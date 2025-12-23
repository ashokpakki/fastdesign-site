import Home from "./components/Home";
import About from "./components/About";
import AnonymousPage from "./components/AnonymousPage";
import Works from "./components/Works";
import Team from "./components/Team";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <AnonymousPage />
      <Works />
      <Team />
      <ContactUs />
      <Footer />
    </>
  );
}

export default App;
