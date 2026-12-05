/**
 * Lightweight UI localisation. Home Assistant's document language is preferred; browser language
 * is the fallback. A user override can be set with localStorage key `flatwhite-language` (fr/en/auto).
 */
const FR: Record<string, string> = {
  'Unavailable':'Indisponible','Off':'Éteint','On':'Allumé','Home':'Accueil','Home Assistant':'Home Assistant',
  'Rooms':'Pièces','Room':'Pièce','Lights':'Éclairage','Listening':'Audio','Coffee':'Café','TV':'TV',
  'Dishwasher':'Lave-vaisselle','Tesla':'Tesla','Robot vacuum':'Robot aspirateur','Vacuum':'Aspirateur',
  'Printer':'Imprimante 3D','Network':'Réseau','Electricity':'Électricité','Energy':'Énergie','Weather':'Météo',
  'Happening now':'En cours','All quiet':'Tout est calme','All lights are off':'Toutes les lumières sont éteintes',
  'All lights on':'Toutes les lumières allumées','No lights on':'Aucune lumière allumée','Customise':'Personnaliser',
  'Customising':'Personnalisation','Done':'Terminé','Cancel':'Annuler','Close':'Fermer','Confirm':'Confirmer',
  'Discard':'Abandonner','Discard changes?':'Abandonner les modifications ?','Keep editing':'Continuer les modifications',
  'Appearance':'Apparence','Change appearance':'Modifier l’apparence','Close appearance settings':'Fermer les paramètres d’apparence',
  'Automatic (Home Assistant)':'Automatique (Home Assistant)','Auto':'Auto','Name':'Nom','Icon':'Icône','Hide':'Masquer',
  'Show':'Afficher','Copy':'Copier','Copied':'Copié','Download':'Télécharger','Earlier':'Précédent','Later':'Suivant',
  'Day':'Jour','Week':'Semaine','Month':'Mois','Night':'Nuit','Live':'En direct','NOW':'MAINTENANT',
  'Next hours':'Prochaines heures','Next days':'Prochains jours','Hour by hour':'Heure par heure','Day by day':'Jour par jour',
  'Battery':'Batterie','Charging':'En charge','Charge port':'Prise de recharge','Climate':'Climatisation',
  'Climate on':'Climatisation activée','Lock':'Verrouillage','Locked':'Verrouillé','Away':'Absent',
  'Asleep':'En veille','Awake':'Actif','Ready':'Prêt','Finished':'Terminé','Finish':'Fin','Cleaning':'Nettoyage',
  'Cleaning mode':'Mode de nettoyage','Clean all':'Tout nettoyer','Dock':'Retour à la base','Docked':'À la base',
  'Map not available yet':'Carte pas encore disponible','Cleaning map':'Carte de nettoyage',
  'Dishwasher running':'Lave-vaisselle en marche','Dishwasher paused':'Lave-vaisselle en pause',
  'Dishwasher finished':'Lave-vaisselle terminé','Delayed start':'Départ différé','Refill needed':'Recharge nécessaire',
  'Coffee on':'Machine à café allumée','Coffee boiler ready':'Chaudière à café prête','Coffee target':'Température cible du café',
  'Good morning':'Bonjour','Good afternoon':'Bon après-midi','Good evening':'Bonsoir',
  'Clear':'Dégagé','Clear night':'Nuit dégagée','Cloudy':'Nuageux','Fog':'Brouillard','Heavy rain':'Forte pluie',
  'Hail':'Grêle','Humidity':'Humidité','Internet down':'Internet indisponible','Ad blocking':'Blocage des publicités',
  'Ad blocking on':'Blocage des publicités activé','Ad blocking paused':'Blocage des publicités suspendu',
  'Run test':'Lancer le test','Disconnected':'Déconnecté','Error':'Erreur','Failed':'Échec','Checking…':'Vérification…',
  'Testing…':'Test en cours…','Check the Home Assistant connection':'Vérifiez la connexion à Home Assistant',
  'Home Assistant is disconnected. Controls are unavailable.':'Home Assistant est déconnecté. Les commandes sont indisponibles.',
  'Could not read the energy statistics.':'Impossible de lire les statistiques énergétiques.',
  'Could not update the machine. Try again.':'Impossible de mettre à jour la machine. Réessayez.',
  'No readings for this day.':'Aucune mesure pour cette journée.','No readings for this period.':'Aucune mesure pour cette période.',
  'Drag to reorder':'Faire glisser pour réorganiser','Edit, or hold and drag to reorder':'Modifier, ou maintenir et faire glisser pour réorganiser',
  'Liquid Glass':'Liquid Glass','Appearance saves on this browser. Configure the power entity in the card editor.':'L’apparence est enregistrée dans ce navigateur. Configurez l’entité d’alimentation dans l’éditeur de carte.'
};
let override: 'fr'|'en'|'auto' = 'auto';
function storedOverride(): 'fr'|'en'|'auto' {
  try { const v=localStorage.getItem('flatwhite-language'); if(v==='fr'||v==='en') return v; } catch {}
  return 'auto';
}
export function language(): 'fr'|'en' {
  const o=storedOverride();
  if(o!=='auto') return o;
  const lang=(document.documentElement.lang || navigator.language || 'en').toLowerCase();
  return lang.startsWith('fr') ? 'fr' : 'en';
}
export function t(value: string): string { return language()==='fr' ? (FR[value] ?? value) : value; }
export function installLanguageControl() {
  (window as any).flatwhiteSetLanguage = (lang: 'fr'|'en'|'auto') => {
    try { if(lang==='auto') localStorage.removeItem('flatwhite-language'); else localStorage.setItem('flatwhite-language',lang); } catch {}
    window.location.reload();
  };
}
