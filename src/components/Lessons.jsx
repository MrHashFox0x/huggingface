import React from 'react'

export default function Lessons() {
  return (
    <section className="section section-lessons">
      <div className="section-inner">
        <div className="section-label reveal">Leçons a retenir</div>
        <h2 className="section-heading reveal reveal-delay-1">
          Succes et limites <span className="thin">du modele Hugging Face</span>
        </h2>
        <div className="lessons-grid">
          <div className="lesson-block reveal reveal-delay-2">
            <h3>Facteurs de succes</h3>
            <ul>
              <li>
                <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Positionnement strategique original :</strong> au lieu de concurrencer directement Google, OpenAI ou Microsoft, Hugging Face developpe une infrastructure utilisee par tous, devenant un acteur central sans etre un concurrent direct.
              </li>
              <li>
                <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Choix de l'open source :</strong> le partage des modeles et outils attire une large communaute de chercheurs et developpeurs, creant un effet de reseau et favorisant une croissance rapide.
              </li>
              <li>
                <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Contexte historique favorable :</strong> l'essor du deep learning et des modeles Transformer a partir de 2017 cree un besoin d'outils communs. Hugging Face s'impose comme le standard.
              </li>
              <li>
                <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Croissance organique :</strong> fondee sur l'ecosysteme et la communaute plutot que sur les acquisitions, ce qui renforce la stabilite de l'entreprise.
              </li>
            </ul>
          </div>
          <div className="lesson-block reveal reveal-delay-3">
            <h3>Limites et risques</h3>
            <ul>
              <li>
                <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Dependance aux geants :</strong> l'entreprise reste dependante des infrastructures d'Amazon (AWS), Microsoft (Azure) et Google (GCP) qui controlent les ressources de calcul indispensables.
              </li>
              <li>
                <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Tension open source / commercial :</strong> le developpement de modeles de plus en plus couteux cree une tension entre la logique open source et les imperatifs commerciaux.
              </li>
              <li>
                <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Competition croissante :</strong> les grands acteurs pourraient developper leurs propres plateformes de partage, reduisant la position intermediaire de Hugging Face.
              </li>
            </ul>
            <p style={{ marginTop: 20 }}>
              Le cas Hugging Face montre que, dans les sciences du numerique contemporaines,
              l'avantage competitif ne vient plus seulement des machines ou des algorithmes,
              mais de la capacite a organiser un ecosysteme de donnees, de modeles et d'utilisateurs.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
