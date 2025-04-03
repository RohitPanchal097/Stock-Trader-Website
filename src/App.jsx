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
      <main className="flex-fill">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
