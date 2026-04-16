import React from 'react'

const events = [
  {
    year: '2016',
    title: 'Fondation de Hugging Face',
    desc: 'Clement Delangue, Julien Chaumond et Thomas Wolf fondent Hugging Face a Paris. L\'entreprise developpe un chatbot conversationnel destine aux adolescents, base sur des modeles de traitement du langage naturel (NLP).',
  },
  {
    year: '2017',
    title: '"Attention Is All You Need"',
    desc: 'Des chercheurs de Google publient l\'article fondateur introduisant l\'architecture Transformer, une nouvelle methode revolutionnaire pour traiter le langage par l\'IA, qui surpasse les approches existantes.',
  },
  {
    year: '2018',
    title: 'Sortie de BERT par Google',
    desc: 'Google cree BERT (Bidirectional Encoder Representations from Transformers) en TensorFlow. Thomas Wolf et son equipe convertissent BERT en PyTorch et le publient en open source : le succes est immediat.',
  },
  {
    year: '2019',
    title: 'Lancement de la librairie Transformers',
    desc: 'Hugging Face publie la bibliotheque Transformers, permettant de telecharger, entrainer et utiliser des modeles d\'IA complexes avec quelques lignes de code. C\'est le pivot strategique definitif de l\'entreprise.',
  },
  {
    year: '2020',
    title: 'Lancement du Hub',
    desc: 'La plateforme Hugging Face Hub est lancee, centralisant modeles, datasets et Spaces. L\'effet de reseau s\'installe : la plateforme devient le point de reference de la communaute IA mondiale.',
  },
  {
    year: '2021',
    title: 'Premieres levees de fonds majeures',
    desc: 'Hugging Face attire des investissements de Microsoft, Amazon et Google, credibilisant son modele et securisant sa croissance. L\'entreprise s\'impose comme un intermediaire indispensable.',
  },
  {
    year: '2022',
    title: 'Acquisition de Gradio',
    desc: 'Rachat de Gradio, outil de creation d\'interfaces pour tester des modeles. L\'acquisition illustre la strategie de Hugging Face : completer l\'ecosysteme plutot qu\'eliminer des concurrents.',
  },
  {
    year: '2023',
    title: 'Valorisation a 4,5 milliards de dollars',
    desc: 'Hugging Face atteint une valorisation de 4,5 milliards de dollars lors d\'une levee de fonds de 235 millions. Le Hub heberge plus d\'un million de modeles et est utilise par les plus grandes entreprises tech mondiales.',
  },
]

export default function Timeline() {
  return (
    <section className="section section-timeline" id="frise">
      <div className="section-inner">
        <div className="section-label reveal">Frise chronologique</div>
        <h2 className="section-heading reveal reveal-delay-1">
          Les jalons cles <span className="thin">du developpement</span>
        </h2>
        <div className="timeline">
          {events.map((e, i) => (
            <div className="timeline-item reveal" key={i} style={{ transitionDelay: `${0.05 + i * 0.08}s` }}>
              <div className="timeline-dot" />
              <div className="timeline-year">{e.year}</div>
              <div className="timeline-title">{e.title}</div>
              <div className="timeline-desc">{e.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
