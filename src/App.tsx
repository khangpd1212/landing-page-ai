import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'
import { Agentation } from "agentation";

const Pricing = lazy(() => import('./components/Pricing'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const FAQ = lazy(() => import('./components/FAQ'))
const CTA = lazy(() => import('./components/CTA'))

function SectionFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center" aria-hidden="true">
      <span className="text-zinc-500 text-sm">Loading…</span>
    </div>
  )
}

export default function App() {
  return (
    <>
      <div className="bg-[#0f1211] min-h-screen text-[#e7eceb]">
        <Navbar />
        <Hero />
        <Features />
        <Suspense fallback={<SectionFallback />}>
          <Pricing />
          <Testimonials />
          <FAQ />
          <CTA />
        </Suspense>
        <Footer />
      </div>
      {import.meta.env.NODE_ENV === "development" && <Agentation />}
    </>
  )
}
