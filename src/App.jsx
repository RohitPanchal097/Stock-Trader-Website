import NavBar from "./components/common/NavBar";
import Footer from "./components/common/Footer";
import { Outlet } from "react-router";
import "./App.css";
import Topbar from "./components/common/Topbar";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Topbar />
      <NavBar />
<<<<<<< Updated upstream
      <main className="flex-fill">
=======
      <div className="flex-fill mt-[80px] pt-5 bg-black-500">
>>>>>>> Stashed changes
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
