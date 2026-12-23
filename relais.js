/* Ancienne adresse du jeu : on passe la partie du téléphone à la nouvelle, sans l'effacer ici. La partie après # n'est envoyée à aucun serveur. */
(()=>{const lire=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}};
 let f=[];try{f=JSON.parse(lire('fleurs-de-resistance-v1')).fleurs}catch(e){}
 const fleurs=(Array.isArray(f)?f:[]).slice(0,200).map(x=>Math.min(3,Math.max(0,Math.floor(Number(x)||0)))).join(''),vote=lire('fleurs-de-resistance-vote'),refus=lire('xlndr-n1-fleurs-de-resistance')==='non'?'non':'';
 const va=document.querySelector('#va');va.href+='#partie='+fleurs+'.'+(/^[a-z-]{0,40}$/.test(vote)?vote:'')+'.'+refus;
 // Icône de l'écran d'accueil sur iPhone : la nouvelle adresse s'ouvrirait dans une fenêtre à part. On explique, la personne appuie.
 if(navigator.standalone)document.querySelector('#iphone').hidden=false;else location.replace(va.href)})();
