import React, { useEffect, useState } from 'react'
import { BlobsScene, EmojiScene } from './components/HeroScene'
import Navbar from './components/Navbar'
import Presentation from './components/Presentation'
import History from './components/History'
import Founders from './components/Founders'
import Timeline from './components/Timeline'
import Products from './components/Products'
import Numbers from './components/Numbers'
import Lessons from './components/Lessons'
import Bibliography from './components/Bibliography'
import Footer from './components/Footer'
import useScrollReveal from './hooks/useScrollReveal'

export default function App() {
  const [navScrolled, setNavScrolled] = useState(false)
  const [animIn, setAnimIn] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimIn(true)))

    const onScroll = () => setNavScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useScrollReveal()

  return (
    <>
      <Navbar scrolled={navScrolled} animIn={animIn} />

      {/* HERO */}
      <div className="hero-wrapper">
        {/* LEFT: yellow blobs + text */}
        <div className="hero-left">
          <div className={`hero-blobs-bg${animIn ? ' visible' : ''}`}>
            <BlobsScene />
          </div>
          <div className="hero-fade" />
          <div className="hero-fade-top" />
          <div className="hero-fade-right" />
          <div className="hero-overlay">
            <h1 className={`hero-h1${animIn ? ' anim-in' : ''}`}>
              Hugging Face<br /><span className="thin">Democratiser l'IA</span>
            </h1>
            <div className="hero-row">
              <p className={`hero-sub${animIn ? ' anim-in' : ''}`}>
                Monographie d'une entreprise qui a transforme l'ecosysteme de l'intelligence artificielle
                en construisant la plateforme communautaire open source de reference pour les modeles,
                les donnees et les applications d'IA.
              </p>
            </div>
            <div className={`hero-stats-bar${animIn ? ' anim-in' : ''}`}>
              <div className="hero-stat">
                <span className="hero-stat-val">2016</span>
                <span className="hero-stat-label">Fondation</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-val">1M+</span>
                <span className="hero-stat-label">Modeles</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-val">$4.5Mds</span>
                <span className="hero-stat-label">Valorisation</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-val">3</span>
                <span className="hero-stat-label">Fondateurs</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: interactive 3D emoji */}
        <div className={`hero-right${animIn ? ' anim-in' : ''}`}>
          <p className="hero-emoji-hint" role="note">
            move me!
          </p>
          <EmojiScene />
        </div>

      </div>

      {/* SECTIONS */}
      <Presentation />
      <History />
      <Founders />
      <Timeline />
      <Products />
      <Numbers />
      <Lessons />
      <Bibliography />
      <Footer />
    </>
  )
}
