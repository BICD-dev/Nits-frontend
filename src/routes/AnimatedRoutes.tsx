import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import { AnimatePresence } from "framer-motion";
import Download from "../pages/Download";
import ContactPage from "../pages/Contact";
const AnimatedRoutes = () => {
  return (
    <>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/download" element={<Download/>} />
          <Route path="/contact" element={<ContactPage/>} />

        </Routes>
      </AnimatePresence>
    </>
  );
};

export default AnimatedRoutes;
