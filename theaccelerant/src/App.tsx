import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import Aura from './components/Aura'
import BootSequence from './components/BootSequence'
import Footer from './components/Footer'
import Header from './components/Header'
import ScrollToTop from './components/ScrollToTop'
import ArchivePage from './pages/ArchivePage'
import BroadcastPage from './pages/BroadcastPage'
import DiscoursePage from './pages/DiscoursePage'
import DossierPage from './pages/DossierPage'
import IndexPage from './pages/IndexPage'
import NexusPage from './pages/NexusPage'
import NotFoundPage from './pages/NotFoundPage'
import PostPage from './pages/PostPage'

export default function App() {
  const location = useLocation()

  return (
    <>
      <Aura />
      <BootSequence />
      <Header />
      <main className="relative z-10 mx-auto max-w-shell px-6 md:px-10 pt-16 pb-32">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<IndexPage />} />
            <Route path="/writings" element={<ArchivePage />} />
            <Route path="/writings/:slug" element={<PostPage />} />
            <Route path="/broadcast" element={<BroadcastPage />} />
            <Route path="/discourse" element={<DiscoursePage />} />
            <Route path="/nexus" element={<NexusPage />} />
            <Route path="/dossier" element={<DossierPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
