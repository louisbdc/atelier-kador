// Contenu éditorial de la page d'accueil — façonné autour du métier d'atelier.

export type Fact = { label: string; emphasis: string }
export const facts: readonly Fact[] = [
  { label: 'Diamants certifiés', emphasis: 'GIA · HRD · IGI' },
  { label: 'Or recyclé', emphasis: 'exclusivement' },
  { label: 'Fabriqué à l’atelier,', emphasis: 'Strasbourg' },
  { label: 'Garantie', emphasis: 'à vie' },
]

export type Engagement = { icon: string; title: string; text: string }
export const engagements: readonly Engagement[] = [
  {
    icon: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/007.png',
    title: 'L’excellence à prix maîtrisé',
    text: 'Du choix des pierres à la fabrication, nous maîtrisons chaque étape. Sans intermédiaire, une qualité irréprochable à un prix juste.',
  },
  {
    icon: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/02.png',
    title: 'Garantie à vie',
    text: 'Maquette cire ou rendu 3D avant fabrication, garantie à vie et entretien offert tous les deux ans. Un bijou qui traverse le temps.',
  },
  {
    icon: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/06.png',
    title: 'Un showroom diamant',
    text: 'Dans notre showroom privé, nos experts vous guident avec pédagogie pour comprendre chaque critère et choisir en toute sérénité.',
  },
  {
    icon: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/987987.png',
    title: 'Une équipe d’experts',
    text: 'Diamantaires, joailliers et sertisseurs passionnés, plus de quinze ans d’expérience au service de vos envies, avec écoute et respect.',
  },
  {
    icon: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/03.png',
    title: 'Certifiés & éthiques',
    text: 'Diamants certifiés GIA, HRD, IGI et or recyclé exclusivement. Chaque pièce est travaillée en interne, pour l’authenticité et la durée.',
  },
]

export type SurMesureQa = { question: string; answer: string; open?: boolean }
export const surMesureQa: readonly SurMesureQa[] = [
  {
    question: 'Vous rêvez d’un bijou unique ?',
    answer:
      'Nous mettons tout notre savoir-faire à votre service pour concevoir une création fidèle à votre style, à partir d’une idée, d’un dessin ou d’une photo.',
    open: true,
  },
  {
    question: 'Un bijou que vous ne portez plus ?',
    answer:
      'Héritage chargé d’histoire ou bijou cassé : nous lui offrons une seconde vie, fidèle à vos souvenirs et à vos envies.',
  },
  {
    question: 'Comment être sûr du résultat ?',
    answer:
      'Nous vous accompagnons à chaque étape avec des rendus 3D et des maquettes, pour avancer en toute sérénité.',
  },
  {
    question: 'Et le prix, sera-t-il juste ?',
    answer:
      'Grâce à l’absence d’intermédiaire, nous offrons la meilleure qualité au prix le plus juste, avec une garantie à vie sur toutes nos créations.',
  },
]

export type Step = { ordinal: string; title: string; text: string }
export const steps: readonly Step[] = [
  { ordinal: 'Première étape', title: 'Écoute & croquis', text: 'Nous écoutons votre histoire et traduisons vos envies en esquisses, à partir d’une idée, d’un dessin ou d’une photo.' },
  { ordinal: 'Deuxième étape', title: 'Rendu 3D & maquette', text: 'Un rendu 3D puis une maquette en cire donnent vie au projet, pour valider chaque courbe avant la fabrication.' },
  { ordinal: 'Troisième étape', title: 'Choix des pierres', text: 'Dans notre showroom, vous sélectionnez vos diamants et pierres certifiés, accompagné par nos experts.' },
  { ordinal: 'Quatrième étape', title: 'Fonte & or recyclé', text: 'Le métal, de l’or recyclé exclusivement, est fondu et coulé dans le moule de votre pièce, en interne à l’atelier.' },
  { ordinal: 'Cinquième étape', title: 'Montage & mise en forme', text: 'Le joaillier ajuste, soude et façonne la monture à la main, jusqu’à l’équilibre parfait des proportions.' },
  { ordinal: 'Sixième étape', title: 'Sertissage', text: 'Le sertisseur fixe chaque pierre avec une précision d’orfèvre, pour libérer tout l’éclat du diamant.' },
  { ordinal: 'Septième étape', title: 'Polissage & finitions', text: 'Polissage, rhodiage et contrôle final : votre bijou est prêt à traverser le temps, garanti à vie.' },
]

export const storyLines: readonly string[] = [
  'Nous sommes des artisans passionnés,<br>des amoureux de l’établi.',
  'Ce qu’on aime, c’est <em>façonner la matière</em><br>avec exigence et précision.',
  'Un bijou, c’est bien plus qu’un objet :<br>une émotion, un symbole, un héritage.',
  'L’éclat d’une pierre, la justesse d’un sertissage,<br>la courbure d’une monture… chaque détail compte.',
  'Nous visons l’excellence non pas pour que l’atelier brille,<br>mais pour que <em>vous</em> puissiez briller.',
]

export type Service = { name: string; desc: string; img: string }
export const services: readonly Service[] = [
  { name: 'Création', desc: 'À partir d’une idée, d’un dessin ou d’une photo', img: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/atelier-kador-joailliers-et-diamantaires-strasbourg_accueil_img_8-782x1024.jpg' },
  { name: 'Réparation', desc: 'Redonner de l’éclat aux pièces abimées', img: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/atelier-kador-joailliers-et-diamantaires-strasbourg_accueil_img_10.jpg' },
  { name: 'Transformation', desc: 'Une seconde vie pour vos bijoux de famille', img: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/atelier-kador-joailliers-et-diamantaires-strasbourg_accueil_img_9-782x1024.jpg' },
  { name: 'Gravure', desc: 'Une date, un prénom, un message symbolique', img: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/atelier-kador-joailliers-et-diamantaires-strasbourg_accueil_img_12.jpg' },
  { name: 'Bague de fiançailles', desc: 'Du plus classique au plus contemporain', img: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/Bague-fiancailles-copie.jpg' },
  { name: 'Estimation & expertise', desc: 'Par un diamantaire expert judiciaire', img: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/Expertise-dans-tous-nos-services.jpg' },
]

export type Testimonial = { quote: string; who: string }
export const testimonials: readonly Testimonial[] = [
  { quote: '« Ils ont transformé le bijou de ma grand-mère en une pièce que je porte tous les jours. Émue aux larmes. »', who: 'Inès R. · Schiltigheim' },
  { quote: '« Un accompagnement d’une rare délicatesse. Notre bague de fiançailles dépasse tout ce que nous avions imaginé. »', who: 'Camille et Léo · Strasbourg' },
  { quote: '« Le showroom diamant est une expérience à part. On comprend enfin ce que l’on achète. »', who: 'Thomas B. · Colmar' },
]

export type Guide = { img: string; kicker: string; title: string }
export const guides: readonly Guide[] = [
  { img: 'https://www.atelier-kador.fr/wp-content/uploads/2025/06/choisir-bague-fiancailles-couple-1024x834.jpg', kicker: 'Bague de fiançailles', title: 'Choisir sa bague de fiançailles : seul ou à deux ?' },
  { img: 'https://www.atelier-kador.fr/wp-content/uploads/2025/06/Diamant-de-laboratoire-avantages-et-limites.png', kicker: 'Diamant', title: 'Diamant de laboratoire : avantages et limites' },
  { img: 'https://www.atelier-kador.fr/wp-content/uploads/2025/05/Gravure-bijoux-personnalises-rendez-les-uniques-copie.jpg', kicker: 'Gravure', title: 'Faites graver vos bijoux pour les rendre uniques' },
  { img: 'https://www.atelier-kador.fr/wp-content/uploads/2025/06/Or-blanc-qui-jaunit-le-role-du-rhodiage-1024x829.jpg', kicker: 'Entretien', title: 'Or blanc qui jaunit : le rôle du rhodiage' },
]
