import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Films from "./pages/Films";
import Archive from "./pages/Archive";
import Journal from "./pages/Journal";
import Impact from "./pages/Impact";
import "./styles/index.css";

export default function App() {
  return (
    <BrowserRouter>
      {/*
        Journal page has its own sidebar nav and custom footer,
        so we render Navbar & Footer only for the other pages.
      */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Films />
              <Footer />
            </>
          }
        />
        <Route
          path="/archive"
          element={
            <>
              <Navbar />
              <Archive />
              <Footer />
            </>
          }
        />
        {/* Journal has its own side-nav & footer */}
        <Route path="/journal" element={<><Navbar /><Journal /></>} />
        {/* Impact has its own footer */}
        <Route path="/impact" element={<><Navbar /><Impact /></>} />
      </Routes>
    </BrowserRouter>
  );
}
