import React from 'react'

const phases = [
  {
    period: '2016 - 2018',
    label: 'Phase 1',
    title: 'Startup orientee produit',
    paragraphs: [
      "En 2016, Clement Delangue, Julien Chaumond et Thomas Wolf fondent Hugging Face a Paris. L'objectif initial est de developper un chatbot destine au grand public, plus particulierement aux adolescents. L'application repose sur des modeles de Traitement du Langage Naturel (NLP) conçus en interne, capables de comprendre non seulement le texte mais aussi le ton et les emotions des utilisateurs.",
      "L'entreprise se situe alors sur le marche des applications conversationnelles, domine par des geants comme Google (Assistant), Amazon (Alexa) et Facebook (M). Face a cette concurrence ecrasante, l'application peine a maintenir l'engagement des utilisateurs. Les fondateurs comprennent rapidement que leur valeur ne reside pas dans le produit grand public, mais dans la technologie sous-jacente.",
    ],
  },
  {
    period: '2018 - 2020',
    label: 'Phase 2',
    title: 'Pivot vers les outils d\'IA',
    paragraphs: [
      "En 2017, des chercheurs de Google publient l'article fondateur \"Attention Is All You Need\", introduisant l'architecture Transformer. En 2018, Google cree le modele BERT, code en TensorFlow. Thomas Wolf et son equipe souhaitent utiliser BERT dans PyTorch : ils convertissent le code et le publient en open source. Le succes est immediat et massif dans la communaute des developpeurs.",
      "C'est le declic : l'equipe comprend que la vraie valeur de Hugging Face reside dans la creation d'outils simplifiant l'acces aux architectures Transformer. Ils creent la bibliotheque Transformers, compatible PyTorch et TensorFlow, permettant de telecharger, entrainer et utiliser des modeles d'IA complexes avec quelques lignes de code. Le marche vise devient la recherche academique, la data science et les entreprises technologiques.",
    ],
  },
  {
    period: '2020 - 2022',
    label: 'Phase 3',
    title: 'Expansion comme plateforme mondiale',
    paragraphs: [
      "Hugging Face developpe le Hub, une plateforme centralisee de partage de modeles et de donnees, et devient une infrastructure incontournable pour l'IA. La croissance repose sur l'effet de reseau : plus il y a d'utilisateurs, plus la plateforme devient indispensable. L'entreprise attire des investissements majeurs de Microsoft, Amazon et Google.",
      "Le Hub heberge desormais plus d'un million de modeles, des dizaines de milliers de datasets et des Spaces (environnements de demonstration interactifs). Hugging Face s'impose comme le \"GitHub de l'IA\", une reference mondiale pour la communaute des developpeurs et chercheurs en intelligence artificielle.",
    ],
  },
  {
    period: '2022 - Aujourd\'hui',
    label: 'Phase 4',
    title: 'Consolidation et acquisitions',
    paragraphs: [
      "La croissance reste majoritairement organique, mais l'entreprise realise des acquisitions ciblees pour renforcer son ecosysteme. L'acquisition de Gradio, un outil permettant de creer facilement des interfaces pour tester des modeles, est emblematique de cette strategie : completer la plateforme plutot qu'eliminer des concurrents.",
      "Hugging Face atteint une valorisation de 4,5 milliards de dollars et s'impose comme un acteur central de l'ecosysteme mondial de l'IA, utilise aussi bien par des chercheurs academiques que par les plus grandes entreprises technologiques au monde.",
    ],
  },
]

export default function History() {
  return (
    <section className="section section-history" id="histoire">
      <div className="section-inner">
        <div className="section-label reveal">Developpement historique</div>
        <h2 className="section-heading reveal reveal-delay-1">
          De chatbot <span className="thin">a infrastructure mondiale de l'IA</span>
        </h2>
        <div className="history-phases">
          {phases.map((phase, i) => (
            <div className="history-phase reveal" key={i} style={{ transitionDelay: `${0.1 + i * 0.1}s` }}>
              <div>
                <div className="phase-period">{phase.period}</div>
                <div className="phase-label">{phase.label}</div>
              </div>
              <div className="phase-content">
                <h3>{phase.title}</h3>
                {phase.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
