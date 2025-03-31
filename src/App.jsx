import NavBar from "./components/common/NavBar";
import Footer from "./components/common/Footer";
import SocialLinks from "./pages/Home/SocialLinks";
import { Outlet } from "react-router";
import "./App.css";
import Achievements from "./components/common/Achievements"
import Home from "./pages/home/Home";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <NavBar />
      {/* <HeroSection /> */}
      <div className="flex-fill">
        <Outlet />
        {/* <Achievements />
        <SocialLinks /> */}
        {/* <Home /> */}
      </div>
      <Footer />
    </div>
  );
}

export default App; 
