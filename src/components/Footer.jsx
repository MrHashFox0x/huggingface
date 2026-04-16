import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: 16 }}>
        <div className="footer-left">
          <div className="footer-dot" />
          <span className="footer-brand">Hugging Face</span>
        </div>
        <div className="footer-center">
          Alexis Jatiere, Clara Nguyen-Phuoc, Clara Rosier
        </div>
        <div className="footer-right">
          Monographie - Sciences du Numerique 2026
        </div>
      </div>
    </footer>
  )
}
