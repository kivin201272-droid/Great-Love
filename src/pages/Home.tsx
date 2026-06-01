import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import About from '@/components/About'
import Services from '@/components/Services'
import Projects from '@/components/Projects'

import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { Toaster } from 'react-hot-toast'
import { I18nProvider } from '@/lib/i18n'

function Home() {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-[#F5F1EA] text-[#2B1F18]">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Services />
          <Projects />

          <Contact />
        </main>
        <Footer />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#2B1F18',
              color: '#F5F1EA',
              borderRadius: '0',
              fontSize: '14px',
              padding: '14px 20px',
              border: '1px solid #B8893E',
            },
          }}
        />
      </div>
    </I18nProvider>
  )
}

export default Home
