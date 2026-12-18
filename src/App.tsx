
import { BrowserRouter, Routes, Route } from "react-router-dom"

import { HeroSection } from "@/components/hero-section"
import { LoginForm } from "@/components/login-form"
import { SignupForm } from "@/components/signup-form"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
