/* Fleurs de Résistance : tout ce qui se règle sans toucher au moteur (plantes, Nazes, textes, niveaux).
 * Règles d'écriture : répliques inventées, jamais un vrai slogan ; aucune personne ni aucun parti réel. */
'use strict';
const PLANTES={
 pissenlit:{nom:'Pissenlit',prix:50,pv:6,idee:"L'accueil",role:'Tire ses graines droit devant.',dit:[
  "Mes graines n'ont pas de frontières. Et regarde comme le pré est beau !",
  "Venir d'ailleurs, c'est mon métier. Fleurir ici, c'est mon plaisir.",
  "Compte-nous si tu veux. Il en arrive toujours une de plus à la fête !"]},
 bouton:{nom:"Bouton d'or",prix:50,pv:6,idee:'Le partage',role:'Donne de la rosée. Ramasse les gouttes !',dit:[
  "La rosée, ça se partage. Personne ne pousse tout seul.",
  "Un peu pour toi, un peu pour moi, et assez pour tout le potager.",
  "Partager l'eau, c'est pour les mauvaises herbes ? Alors vive l'arrosoir !"]},
 chataigne:{nom:'Châtaigne',prix:75,pv:34,idee:'La solidarité',role:'Encaisse les coups. Mets-la devant.',dit:[
  "Je prends les coups pour les petites pousses. C'est ça, être solides.",
  "La terre est à qui l'arrose. Et on l'arrose ensemble.",
  "Touche à une feuille, et tu as toute la haie sur le dos."]},
 ortie:{nom:'Ortie',prix:100,pv:12,idee:"L'union",role:'Boxe tout ce qui passe tout près.',dit:[
  "Toute seule, je pique. Ensemble, on tient le potager.",
  "Tu cries plus fort ? Nous, on est plus nombreuses.",
  "Mauvaise herbe ? Merci, on y travaille toutes ensemble."]}};
// bouclier : pot du Terreux, pupitre du Crieur. Il casse avant que le Naze ne perde ses points.
const NAZES={
 compteur:{nom:'Le Compteur',pv:6,v:4.6,ruse:'Il fait peur avec des chiffres inventés.',dit:["Un pissenlit, deux pissenlits… Au secours, ma pelouse a disparu !","J'ai compté trois tulipes. Enfin, deux. Mais elles avancent !","C'est mathématique, et je suis nul en maths !"]},
 critique:{nom:'Le Critique',pv:8,v:5.4,ruse:'Il colle une étiquette pour ne pas avoir à répondre.',dit:["C'est de la botanique de mauvaise herbe !","Cette tulipe est beaucoup trop moderne !","Je n'ai pas regardé, mais je déteste !"]},
 terreux:{nom:'Le Terreux',pv:7,bouclier:8,v:3.8,ruse:"Il croit que la terre choisit ses fleurs. Casse d'abord son pot !",dit:["Ce terreau est à nous ! Les racines d'ailleurs, dehors !","Ma famille est dans ce pot depuis toujours !","Je ne suis pas contre les orties, j'ai même un ami ortie, mais…"]},
 crieur:{nom:'Le Crieur',pv:8,bouclier:9,v:3.6,ruse:"Il répète, très fort. Tant que son pupitre tient, les autres accélèrent.",dit:["La gazette du potager ment ! Sauf quand elle parle de moi !","On ne peut plus rien dire ! Je le répète douze heures par jour à l'antenne !","Ici Potager News : aucune preuve, mais très fort !"]}};
const REPONSE={compteur:'pissenlit',critique:'bouton',terreux:'chataigne',crieur:'ortie'};
const MEME=["Pas dans ma cuisine !","Dring dring ! Le journal est servi !","J'ai vu pire que toi, mon petit. Et j'avais déjà ce vélo."];
/* ordre : c = Compteur, q = Critique, t = Terreux, r = Crieur. rythme : plus petit = plus serré.
 * nouveau : la plante ou le Naze présenté avant le niveau. */
const NIVEAUX=[
 {nom:'La friche',plantes:['pissenlit','bouton'],ordre:'cccccccc',rosee:150,rythme:1.25,nouveau:'compteur'},
 {nom:'Le carré de salades',plantes:['pissenlit','bouton'],ordre:'ccqccqcqcq',rosee:150,rythme:1.15,nouveau:'critique'},
 {nom:'Le vieux mur',plantes:['pissenlit','bouton','chataigne'],ordre:'cqccqqccqcqq',rosee:150,rythme:1,nouveau:'chataigne'},
 {nom:'Le composteur',plantes:['pissenlit','bouton','chataigne'],ordre:'cctcqctcqtct',rosee:175,rythme:1.1,nouveau:'terreux'},
 {nom:'La serre',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctqccttqcqtq',rosee:150,rythme:.85,nouveau:'ortie'},
 {nom:'Le plateau télé',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'ccqrctcqrcqtrcqc',rosee:150,rythme:.8,nouveau:'crieur'},
 {nom:'Sous la pluie',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'ccqctqcrtqcqtrcqtcrq',rosee:150,rythme:.68},
 {nom:'La grande parade ratée',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctqcrtqqctrcqtrqctrqtcrq',rosee:150,rythme:.58}];
const CODE={c:'compteur',q:'critique',t:'terreux',r:'crieur'};
