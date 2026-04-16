import React from 'react'

const products = [
  {
    tag: 'Librairie',
    name: 'Transformers',
    desc: 'Bibliotheque Python open source qui fournit des milliers de modeles pre-entraines pour le traitement du langage naturel, la vision par ordinateur et l\'audio. Compatible PyTorch, TensorFlow et JAX, elle permet de telecharger, entrainer et deployer des modeles d\'IA avec quelques lignes de code.',
  },
  {
    tag: 'Plateforme',
    name: 'Hugging Face Hub',
    desc: 'Plateforme collaborative hebergeant plus d\'un million de modeles, des dizaines de milliers de datasets et des Spaces de demonstration. C\'est le point central de l\'ecosysteme, le "GitHub de l\'IA" ou la communaute partage, decouvre et collabore sur des projets d\'intelligence artificielle.',
  },
  {
    tag: 'Outil',
    name: 'Spaces',
    desc: 'Environnements de demonstration interactifs permettant de deployer et tester des applications d\'IA directement dans le navigateur. Les Spaces supportent Gradio et Streamlit, rendant accessible la demonstration de modeles sans infrastructure complexe.',
  },
  {
    tag: 'Outil',
    name: 'Gradio',
    desc: 'Librairie acquise par Hugging Face permettant de creer rapidement des interfaces web pour tester des modeles de machine learning. Gradio rend la demonstration et le partage de modeles accessibles a tous, meme sans expertise en developpement web.',
  },
  {
    tag: 'Librairie',
    name: 'Datasets',
    desc: 'Bibliotheque fournissant un acces rapide et efficace a des dizaines de milliers de jeux de donnees pour l\'entrainement de modeles. Elle inclut des outils de chargement, de traitement et de formatage standardises pour faciliter la recherche en IA.',
  },
  {
    tag: 'Service',
    name: 'Inference API',
    desc: 'API permettant d\'executer des modeles heberges sur le Hub directement via des appels HTTP, sans avoir a gerer l\'infrastructure. Utilisee par des entreprises pour integrer des capacites d\'IA dans leurs applications en production.',
  },
]

export default function Products() {
  return (
    <section className="section section-products" id="produits">
      <div className="section-inner">
        <div className="section-label reveal">Principaux produits</div>
        <h2 className="section-heading reveal reveal-delay-1">
          Un ecosysteme <span className="thin">complet pour l'IA</span>
        </h2>
        <div className="products-grid">
          {products.map((p, i) => (
            <div className={`product-card reveal`} key={i} style={{ transitionDelay: `${0.1 + i * 0.08}s` }}>
              <div className="product-tag">{p.tag}</div>
              <div className="product-name">{p.name}</div>
              <div className="product-desc">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
