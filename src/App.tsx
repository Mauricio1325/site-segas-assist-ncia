/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Differentials from "./components/Differentials";
import Testimonials from "./components/Testimonials";
import Location from "./components/Location";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="font-sans antialiased text-slate-700">
      <Header />

      <main>
        <Hero />
        <Services />
        <About />
        <Differentials />
        <Testimonials />
        <Location />
        <FAQ />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
