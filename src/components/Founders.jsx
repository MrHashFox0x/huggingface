import React from 'react'

const founders = [
  {
    name: 'Clement Delangue',
    role: 'CEO & Co-fondateur',
    img: '/assets/clement-delangue.jpg',
    bio: "Ne en 1990 a Paris. Diplome de l'Ecole Polytechnique et de HEC Paris. Il a travaille en innovation chez eBay France/UK, fonde VideoNot.es en 2010, puis rejoint Moodstocks en 2011 (plateforme mobile pour Auchan, Volkswagen, Gaumont). Il a ensuite travaille chez Microsoft sur Cortana, puis rejoint Wit.ai (NLP), rachetee par Facebook en 2015, avant de co-fonder Hugging Face en 2016.",
  },
  {
    name: 'Julien Chaumond',
    role: 'CTO & Co-fondateur',
    img: '/assets/Julien Chaumond.jpg',
    bio: "Diplome d'ingenieur en mathematiques appliquees a l'Ecole Polytechnique, puis diplome de Stanford en genie electrique et informatique. Stage chez Infosys, assistant de recherche a Stanford, co-fondateur de Glose en 2013, ingenieur logiciel chez Stupeflix, puis conseiller au ministere de l'Economie et des Finances pendant 7 mois juste avant de co-creer Hugging Face.",
  },
  {
    name: 'Thomas Wolf',
    role: 'CSO & Co-fondateur',
    img: '/assets/Thomas Wolf.jpg',
    bio: "Ecole Polytechnique, Universite Pierre et Marie Curie, licence de droit a la Sorbonne et doctorat en management a l'Ecole des Ponts. Recherche au Lawrence Berkeley National Laboratory sur les rayons X, statisticien a l'UPMC, puis avocat europeen en brevets au Cabinet Plasseraud ou il a developpe des strategies de propriete intellectuelle pour des startups en deep learning.",
  },
]

export default function Founders() {
  return (
    <section className="section section-founders" id="fondateurs">
      <div className="section-inner">
        <div className="section-label reveal">Principaux acteurs</div>
        <h2 className="section-heading reveal reveal-delay-1">
          Trois parcours <span className="thin">au service de l'IA ouverte</span>
        </h2>
        <div className="founders-grid">
          {founders.map((f, i) => (
            <div className={`founder-card reveal reveal-delay-${i + 2}`} key={f.name}>
              <img
                className="founder-img"
                src={f.img}
                alt={f.name}
                loading="lazy"
              />
              <div className="founder-info">
                <div className="founder-name">{f.name}</div>
                <div className="founder-role">{f.role}</div>
                <div className="founder-bio">{f.bio}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
