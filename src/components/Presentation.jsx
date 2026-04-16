import React from 'react'

export default function Presentation() {
  return (
    <section className="section section-presentation" id="presentation">
      <div className="section-inner">
        <div className="section-label reveal">Presentation synthetique</div>
        <h2 className="section-heading reveal reveal-delay-1">
          Le GitHub <span className="thin">de l'intelligence artificielle</span>
        </h2>
        <div className="presentation-grid">
          <div className="presentation-text">
            <p className="reveal reveal-delay-2">
              <strong>Hugging Face</strong> est une entreprise franco-americaine fondee en 2016 par
              Clement Delangue, Julien Chaumond et Thomas Wolf. Initialement concue comme une application
              de chatbot destinee aux adolescents, l'entreprise a opere un pivot strategique majeur en 2018
              pour devenir la plateforme de reference dans le domaine de l'intelligence artificielle open source.
            </p>
            <p className="reveal reveal-delay-3">
              Aujourd'hui, Hugging Face centralise plus d'un million de modeles pre-entraines, des dizaines
              de milliers de jeux de donnees et des espaces de demonstration interactifs. Son ecosysteme est
              utilise par des chercheurs academiques, des developpeurs independants, des startups et des
              grandes entreprises comme Google, Microsoft, Amazon et Meta.
            </p>
            <p className="reveal reveal-delay-4">
              L'originalite de Hugging Face tient au fait que l'entreprise ne domine ni par la puissance de
              calcul, ni par la propriete exclusive de modeles, mais par la maitrise d'une
              <strong> infrastructure ouverte des sciences des donnees</strong>. Son avantage competitif
              repose sur une combinaison de ressources techniques, communautaires et strategiques, creant
              un effet de reseau vertueux : plus il y a de modeles, plus il y a d'utilisateurs, et inversement.
            </p>
            <p className="reveal reveal-delay-5">
              Hugging Face se positionne entre les producteurs de modeles (OpenAI, Google, Meta),
              les utilisateurs industriels et les chercheurs. Cette position intermediaire lui permet de
              collaborer avec tous les acteurs sans etre percu comme un concurrent direct, et d'etre
              adopte de maniere transversale a travers l'industrie de l'IA.
            </p>
          </div>
          <div className="presentation-sidebar">
            <div className="info-card reveal reveal-delay-2">
              <div className="info-card-title">Siege social</div>
              <div className="info-card-value">New York</div>
              <div className="info-card-desc">Fondee a Paris en 2016, l'entreprise est aujourd'hui basee a New York avec une forte presence internationale.</div>
            </div>
            <div className="info-card reveal reveal-delay-3">
              <div className="info-card-title">Secteur</div>
              <div className="info-card-value">IA Open Source</div>
              <div className="info-card-desc">Infrastructure communautaire pour le partage de modeles, donnees et applications d'intelligence artificielle.</div>
            </div>
            <div className="info-card reveal reveal-delay-4">
              <div className="info-card-title">Investisseurs</div>
              <div className="info-card-value">Google, Microsoft, Amazon</div>
              <div className="info-card-desc">Depuis 2021, l'entreprise attire des investissements des plus grands acteurs tech, securisant sa croissance.</div>
            </div>
          </div>
        </div>

        {/* Advantages grid */}
        <div className="section-label reveal" style={{ marginTop: 100 }}>Avantages competitifs</div>
        <h2 className="section-heading reveal reveal-delay-1">
          Une position unique <span className="thin">dans l'ecosysteme de l'IA</span>
        </h2>
        <div className="features-grid">
          <div className="feature-card reveal reveal-delay-1">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
            </div>
            <div className="feature-title">Infrastructure de plateforme</div>
            <div className="feature-desc">Centralisation des modeles pre-entraines, jeux de donnees, espaces de demonstration (Spaces) et outils d'evaluation sur une seule plateforme.</div>
          </div>
          <div className="feature-card reveal reveal-delay-2">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <div className="feature-title">Capital communautaire</div>
            <div className="feature-desc">Contrairement a OpenAI ou Google, la strategie open source fait de la communaute mondiale un capital productif : source d'innovation et main-d'oeuvre distribuee.</div>
          </div>
          <div className="feature-card reveal reveal-delay-3">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            </div>
            <div className="feature-title">Abstraction technologique</div>
            <div className="feature-desc">La librairie Transformers rend utilisable des architectures complexes (BERT, GPT) avec quelques lignes de code, compatible PyTorch et TensorFlow.</div>
          </div>
          <div className="feature-card reveal reveal-delay-4">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg>
            </div>
            <div className="feature-title">Effet de reseau</div>
            <div className="feature-desc">Plus il y a de modeles heberges, plus la plateforme attire d'utilisateurs, et plus les utilisateurs contribuent de modeles : un cercle vertueux auto-renforçant.</div>
          </div>
          <div className="feature-card reveal reveal-delay-5">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>
            </div>
            <div className="feature-title">Positionnement intermediaire</div>
            <div className="feature-desc">Entre producteurs de modeles, utilisateurs industriels et chercheurs. Ne produit pas les modeles les plus puissants mais collabore avec tout le monde.</div>
          </div>
          <div className="feature-card reveal reveal-delay-6">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <div className="feature-title">Soutien institutionnel</div>
            <div className="feature-desc">Des investissements de Microsoft, Amazon et Google depuis 2021 securisent la croissance, credibilisent l'entreprise et renforcent sa capacite d'innovation.</div>
          </div>
        </div>
      </div>
    </section>
  )
}
