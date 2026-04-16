import React from 'react'

const references = [
  'Vaswani, A. et al. (2017). "Attention Is All You Need". Advances in Neural Information Processing Systems (NeurIPS).',
  'Devlin, J. et al. (2018). "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding". Google AI Language.',
  'Wolf, T. et al. (2020). "Transformers: State-of-the-Art Natural Language Processing". Proceedings of EMNLP 2020, Association for Computational Linguistics.',
  'Hugging Face (2023). Documentation officielle. huggingface.co/docs',
  'Crunchbase (2023). Profil Hugging Face - Historique des levees de fonds et valorisation.',
  'TechCrunch (2023). "Hugging Face is now valued at $4.5 billion". Article de presse.',
  'LinkedIn. Profils de Clement Delangue, Julien Chaumond et Thomas Wolf.',
  'GitHub. Repository huggingface/transformers - Historique des contributions et releases.',
]

export default function Bibliography() {
  return (
    <section className="section section-bibliography" id="bibliographie">
      <div className="section-inner">
        <div className="section-label reveal">Bibliographie</div>
        <h2 className="section-heading reveal reveal-delay-1">
          Sources <span className="thin">et references</span>
        </h2>
        <div className="bib-list">
          {references.map((r, i) => (
            <div className="bib-item reveal" key={i} style={{ transitionDelay: `${0.05 + i * 0.05}s` }}>
              {r}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
