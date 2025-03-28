import NavBar from "./components/common/NavBar";
import Footer from "./components/common/Footer";
import { Outlet } from "react-router";
import "./App.css";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <NavBar />
      <div className="flex-fill">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default App;
