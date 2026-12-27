// Les figures du ciel du jeu : 22 constellations et 3 grands dessins (triangle d'hiver, hexagone d'hiver, triangle d'été).
// Chaque trait relie deux étoiles, nommées par leur lettre grecque dans la constellation (« Tau:β » = bêta du Taureau).
// L'ORDRE DES TRAITS EST L'ORDRE DU TRACÉ : l'enfant relie les étoiles dans cet ordre ; un trait entre deux étoiles déjà allumées se dessine tout seul.
// `plus` : des étoiles montrées autour de la figure sans faire partie du tracé.
export const FIGURES = {
  'triangle-hiver': { n: 'le Triangle d’hiver', con: 'CMa', traits: 'Ori:α-CMi:α CMi:α-α α-Ori:α' },
  orion: { n: 'Orion', con: 'Ori', traits: 'α-γ γ-δ δ-ε ε-ζ ζ-κ κ-β β-δ ζ-α' },
  taureau: { n: 'le Taureau', con: 'Tau', traits: 'β-ε ε-δ¹ δ¹-γ γ-θ² θ²-α α-ζ' },
  'grand-chien': { n: 'le Grand Chien', con: 'CMa', traits: 'β-α α-ο² ο²-δ δ-η δ-ε' },
  gemeaux: { n: 'les Gémeaux', con: 'Gem', traits: 'μ-ε ε-α α-β β-δ δ-ζ ζ-γ' },
  cocher: { n: 'le Cocher', con: 'Aur', traits: 'α-β β-θ θ-Tau:β Tau:β-ι ι-α', plus: 'ε ζ η' },
  hexagone: { n: 'le Grand Hexagone d’hiver', con: 'CMa', traits: 'α-CMi:α CMi:α-Gem:β Gem:β-Aur:α Aur:α-Tau:α Tau:α-Ori:β Ori:β-α' },
  lion: { n: 'le Lion', con: 'Leo', traits: 'ε-μ μ-ζ ζ-γ¹ γ¹-η η-α α-θ θ-β β-δ δ-γ¹' },
  crabe: { n: 'le Crabe', con: 'Cnc', traits: 'ι-γ γ-δ δ-α δ-β' },
  'grande-ourse': { n: 'la Grande Ourse', con: 'UMa', traits: 'η-ζ ζ-ε ε-δ δ-γ γ-β β-α α-δ' },
  'petite-ourse': { n: 'la Petite Ourse', con: 'UMi', traits: 'α-δ δ-ε ε-ζ ζ-β β-γ γ-η η-ζ' },
  cassiopee: { n: 'Cassiopée', con: 'Cas', traits: 'β-α α-γ γ-δ δ-ε' },
  bouvier: { n: 'le Bouvier', con: 'Boo', traits: 'η-α α-ε ε-δ δ-β β-γ γ-ρ ρ-α' },
  couronne: { n: 'la Couronne boréale', con: 'CrB', traits: 'θ-β β-α α-γ γ-δ δ-ε ε-ι' },
  chevelure: { n: 'la Chevelure de Bérénice', con: 'Com', traits: 'HR4968-β β-γ' },
  chiens: { n: 'les Chiens de chasse', con: 'CVn', traits: 'α²-β' },
  vierge: { n: 'la Vierge', con: 'Vir', traits: 'α-γ γ-δ δ-ε γ-η η-β' },
  hercule: { n: 'Hercule', con: 'Her', traits: 'β-ζ ζ-η η-π π-ε ε-δ ε-ζ' },
  lyre: { n: 'la Lyre', con: 'Lyr', traits: 'α-ζ¹ ζ¹-δ² δ²-γ γ-β β-ζ¹' },
  dragon: { n: 'le Dragon', con: 'Dra', traits: 'γ-β β-ν² ν²-ξ ξ-γ ξ-δ δ-ζ ζ-η η-ι ι-α α-κ κ-λ' },
  scorpion: { n: 'le Scorpion', con: 'Sco', traits: 'β¹-δ δ-π δ-σ σ-α α-τ τ-ε ε-μ¹ μ¹-ζ² ζ²-η η-θ θ-κ κ-λ' },
  serpentaire: { n: 'le Serpentaire', con: 'Oph', traits: 'α-β β-η η-ζ ζ-δ δ-κ κ-α' },
  cygne: { n: 'le Cygne', con: 'Cyg', traits: 'α-γ γ-β δ-γ γ-ε' },
  sagittaire: { n: 'le Sagittaire', con: 'Sgr', traits: 'γ²-δ δ-ε ε-γ² ε-ζ ζ-φ φ-δ δ-λ λ-φ φ-σ σ-τ τ-ζ' },
  'triangle-ete': { n: 'le Triangle d’été', con: 'Lyr', traits: 'α-Cyg:α Cyg:α-Aql:α Aql:α-α' },
};
// Les noms français des étoiles qu'on montre ou qu'on cite.
export const NOMS = {
  'CMa:α': 'Sirius', 'CMi:α': 'Procyon', 'Ori:α': 'Bételgeuse', 'Ori:β': 'Rigel', 'Ori:γ': 'Bellatrix', 'Ori:δ': 'Mintaka', 'Ori:ε': 'Alnilam', 'Ori:ζ': 'Alnitak', 'Ori:κ': 'Saïph',
  'Tau:α': 'Aldébaran', 'Tau:β': 'Elnath', 'Aur:α': 'Capella', 'Gem:α': 'Castor', 'Gem:β': 'Pollux', 'Leo:α': 'Régulus', 'Leo:β': 'Dénébola', 'Leo:γ¹': 'Algieba',
  'UMa:α': 'Dubhé', 'UMa:β': 'Mérak', 'UMa:ζ': 'Mizar', 'UMa:η': 'Alkaïd', 'UMi:α': 'l’étoile Polaire', 'UMi:β': 'Kochab', 'Cas:α': 'Schedar', 'Cas:β': 'Caph',
  'Boo:α': 'Arcturus', 'CrB:α': 'la Perle', 'CVn:α²': 'Cor Caroli', 'Vir:α': 'Spica', 'Her:α¹': 'Ras Algethi', 'Lyr:α': 'Véga', 'Dra:α': 'Thuban', 'Dra:γ': 'Etamin',
  'Sco:α': 'Antarès', 'Sco:λ': 'Shaula', 'Oph:α': 'Ras Alhague', 'Cyg:α': 'Deneb', 'Cyg:β': 'Albiréo', 'Aql:α': 'Altaïr', 'Sgr:σ': 'Nunki', 'PsA:α': 'Fomalhaut',
  'And:α': 'Alphératz', 'Per:α': 'Mirfak', 'Per:β': 'Algol', 'Hya:α': 'Alphard', 'Ari:α': 'Hamal', 'Peg:ε': 'Enif', 'Cet:ο': 'Mira', 'Car:α': 'Canopus',
};
// Amas et nébuleuses montrés comme une petite tache floue (ascension droite et déclinaison en degrés, J2000).
export const TACHES = {
  pleiades: { n: 'les Pléiades', ad: 56.87, dec: 24.12 },
  ruche: { n: 'la Ruche', ad: 130.05, dec: 19.67 },
  'nebuleuse-orion': { n: 'la nébuleuse d’Orion', ad: 83.82, dec: -5.39 },
  pelote: { n: 'l’amas d’Hercule', ad: 250.42, dec: 36.46 },
  tourbillon: { n: 'la galaxie du Tourbillon', ad: 202.47, dec: 47.2 },
  andromede: { n: 'la galaxie d’Andromède', ad: 10.68, dec: 41.27 },
};
