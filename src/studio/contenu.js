export const contact = { email: 'talhahally974@gmail.com', tel: '06 48 98 67 32', telHref: '+33648986732' }
export const liens = {
  youtube: 'https://www.youtube.com/@nout_pei',
  instagram: 'https://www.instagram.com/nout_pei/',
  tiktok: 'https://www.tiktok.com/@noutpeilareunion',
  facebook: 'https://www.facebook.com/profile.php?id=1468155326373647',
  linkedin: 'https://www.linkedin.com/in/talhah-ally-75b0b1175/',
  site: 'https://nout-pei.app',
  iphone: 'https://apps.apple.com/fr/app/id6818108089',
  android: 'https://play.google.com/store/apps/details?id=com.reunionapp.decouvrir',
}
const yt = (id) => `https://www.youtube.com/watch?v=${id}`

// Vues relevées sur YouTube le 14/12/2026.
export const films = [
  { img: 'cyclones', titre: 'Cyclones, les géants de l’océan Indien', genre: 'Documentaire, 20 min', vues: '58 600', href: yt('e2fFGSdoLco') },
  { img: 'cyclones-puissants', titre: 'Les 7 cyclones les plus puissants', genre: 'Documentaire, 18 min', vues: '18 400', href: yt('5qDSeQi4Oao') },
  { img: 'naissance-ile', titre: 'Naissance d’une île', genre: 'Documentaire, 20 min', vues: '12 300', href: yt('Rsgc-duVM4A') },
  { img: 'papangue', titre: 'Le papangue', genre: 'Documentaire, 20 min', vues: '9 100', href: yt('aBF4D9ws-r8') },
]
export const courts = [
  { img: 'trente', titre: 'Trente, un café, trente fruits', genre: 'Motion design 3D, marque inventée, 26 s', href: '/studio/trente.mp4' },
  { img: 'histoire-cafe', titre: 'L’histoire du café', genre: 'Dessin animé, 1 min 10', href: '/studio/histoire-cafe.mp4' },
  { img: 'cafe-temoin', titre: 'Dans ton café, il y a trente fruits', genre: 'Exemple pour une marque inventée, 40 s', href: '/studio/cafe-temoin.mp4' },
  { img: 'annonce-appli', titre: 'Annonce d’une appli', genre: 'Promo, 27 s' },
  { img: '1810', titre: 'Pourquoi La Réunion est française et Maurice anglaise ?', genre: 'Histoire sur carte', vues: '13 400', href: yt('uB8TwlJn8Hs') },
  { img: 'bertrand', titre: 'Et si le cyclone Bertrand passait sur l’île ?', genre: 'Actualité', vues: '9 900', href: yt('oqWR6Wu3xxM') },
]

// Le déroulé d'une vidéo d'une minute (sert d'illustration dans l'en-tête).
export const deroule = [
  { de: 0, a: 4, nom: 'L’accroche', texte: 'La phrase qui arrête le pouce.', img: 'bertrand', vertical: true },
  { de: 4, a: 18, nom: 'L’histoire', texte: 'Le besoin, le lieu, la personne.', img: 'cyclones' },
  { de: 18, a: 46, nom: 'Votre produit', texte: 'Ce qu’il fait, montré en images.', img: 'annonce-appli', vertical: true },
  { de: 46, a: 60, nom: 'La suite', texte: 'Où aller, quoi faire.', img: 'naissance-ile' },
]

export const offres = [
  { id: 'courte', nom: 'La vidéo courte', prix: 300, duree: '30 à 45 secondes', pour: 'Pour présenter un produit, une offre ou un événement.', points: ['Montée avec vos photos et vos vidéos', 'Textes animés et musique', 'Voix off si vous en voulez une', 'Format vertical, prêt à publier'] },
  { id: 'histoire', nom: 'La vidéo histoire', prix: 600, duree: '1 min à 1 min 30', pour: 'Pour raconter votre marque, votre métier ou votre lieu.', points: ['Recherches et écriture du scénario', 'Voix off, musique et bruitages', 'Animations, cartes et sous-titres', 'Formats vertical et horizontal'], phare: true },
  { id: 'pack', nom: 'Le pack de trois', prix: 1500, duree: '3 vidéos de 1 min à 1 min 30', pour: 'Pour une vraie série, publiée sur plusieurs semaines.', points: ['Trois vidéos histoire', 'Une même ligne visuelle pour les trois', 'Un calendrier de publication proposé', '500 € la vidéo au lieu de 600 €'] },
]
export const etapes = [
  ['On en parle', 'Vous m’expliquez le produit, le public et ce que vous attendez. Je vous confirme le prix et la date par écrit.'],
  ['J’écris', 'Vous recevez le texte de la vidéo. Rien n’est monté tant que vous ne l’avez pas validé.'],
  ['Je monte', 'Images, voix, musique, sous-titres. Vous voyez la vidéo avant la livraison et vous me dites ce qu’il faut corriger.'],
  ['Vous publiez', 'Vous recevez les fichiers en pleine qualité, prêts pour Instagram, TikTok, YouTube ou votre site.'],
]
export const questions = [
  ['Utilisez-vous l’intelligence artificielle ?', 'Oui, comme un outil. Elle m’aide à monter plus vite et à créer la voix off. Les images, elles, sont réelles : les vôtres, ou des images libres de droits. C’est ce qui me permet de proposer ces prix. Si vous préférez votre propre voix, c’est possible.'],
  ['Faut-il un tournage ?', 'Non. Vos photos, vos vidéos de téléphone et votre site suffisent souvent. S’il manque des images, je vous dis lesquelles prendre et comment.'],
  ['Comment marche l’abonnement ?', 'Chaque mois, on choisit un produit ou un sujet, et vous recevez une vidéo d’une minute au maximum. Il coûte 199 € par mois, TTC, avec un engagement d’un an. Vous recevez douze vidéos. Si vous payez l’année en une fois, c’est 1 999 € au lieu de 2 388 €.'],
  ['Travaillez-vous partout en France ?', 'Oui. Tout se fait à distance : un appel, vos photos, vos vidéos, et des échanges par e-mail. Il n’y a pas de frais de déplacement.'],
  ['À qui appartiennent les vidéos ?', 'Vous pouvez les utiliser librement sur vos réseaux, votre site et vos écrans. Les images et les musiques sont choisies pour un usage commercial.'],
]
