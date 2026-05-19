/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { VfxGallery } from "./pages/VfxGallery";
import { VideoGallery } from "./pages/VideoGallery";

export default function App() {
  return (
    <BrowserRouter>
      <main className="bg-black text-white min-h-screen selection:bg-sky-500/30 font-sans antialiased overflow-x-hidden">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vfx" element={<VfxGallery />} />
          <Route path="/video" element={<VideoGallery />} />
        </Routes>
        <Footer />
      </main>
    </BrowserRouter>
  );
}
