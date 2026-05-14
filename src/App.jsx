import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ISBNPage from "./pages/ISBNPage";
import CipherPage from "./pages/CipherPage";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>

      <div className="layout">

        <Sidebar />

        <div className="main-content">

          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/isbn"
              element={<ISBNPage />}
            />

            <Route
              path="/cipher"
              element={<CipherPage />}
            />

            <Route
              path="/about"
              element={<About />}
            />

          </Routes>

          <Footer />

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;