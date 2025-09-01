import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Pricing from './pages/Pricing'
import IntakeForm from './pages/IntakeForm'
import EINForm from './pages/EINForm'
import Navbar from './components/Navbar'

function ErrorBoundary({children}) {
  return (
    <div id="app-root">
      <Navbar />
      <Suspense fallback={<div className="p-6">Loading…</div>}>
        {children}
      </Suspense>
    </div>
  )
}

export default function App(){
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/services" element={<Services/>} />
        <Route path="/pricing" element={<Pricing/>} />
        <Route path="/intake" element={<IntakeForm/>} />
        <Route path="/ein" element={<EINForm/>} />
      </Routes>
    </ErrorBoundary>
  )
}
