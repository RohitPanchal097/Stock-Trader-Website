import NavBar from "./components/common/NavBar";
import Footer from "./components/common/Footer";
import SocialLinks from "./pages/Home/SocialLinks";
import { Outlet } from "react-router";
import "./App.css";
import Achievements from "./components/common/Achievements";
<<<<<<< Updated upstream
import Home from "./pages/home/Home";
=======

>>>>>>> Stashed changes

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
<<<<<<< Updated upstream
      <NavBar />
      <div className="flex-fill mt-[80px] pt-5">
=======
      {/* <NavBar /> */}
      
      <div className="flex-fill">
        
>>>>>>> Stashed changes
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default App;
