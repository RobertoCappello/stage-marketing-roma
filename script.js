// Carica la mappa e disegna i marker
const canvas = document.getElementById('mapCanvas');
const ctx = canvas.getContext('2d');
const mapImg = new Image();
mapImg.src = 'rome_map.png';

// Definizione delle opportunità di stage con coordinate sul canvas (900x900)
const internships = [
  {
    title: 'NATO Defence College – Ufficio Pubbliche relazioni',
    // Via Giorgio Pelosi 1 è situata nella zona sud‑ovest della città. Il marker viene
    // posizionato verso l’angolo inferiore sinistro della mappa.
    x: 220,
    y: 550,
    description: 'Stage di 5 mesi presso il Collegio NATO nell’ufficio comunicazione. Supporto alla comunicazione istituzionale e organizzazione di eventi.',
    stipend: '€1 138,52/mese',
    contact: 'www.ndc.nato.int',
    address: 'Via Giorgio Pelosi 1'
  },
  {
    title: 'La Sapienza – Ufficio Stampa e Comunicazione',
    // La Sapienza si trova nel quartiere San Lorenzo/Policlinico a nord‑est del centro
    x: 470,
    y: 350,
    description: 'Stage curricolare di 6 mesi nell’ufficio stampa della rettrice. Attività di redazione, media relations e supporto agli eventi universitari.',
    stipend: '€800/mese',
    contact: 'stage@uniroma1.it',
    address: 'Piazzale Aldo Moro 5'
  },
  {
    title: 'PagoPA – Area Mercato & Comunicazione',
    // Sede centrale PagoPA (Via Sardegna, zona Ludovisi)
    x: 430,
    y: 400,
    description: 'Supporto alle campagne di marketing e alla promozione dei servizi; organizzazione di eventi e creazione di contenuti.',
    stipend: 'Rimborso spese',
    contact: 'careers@pagopa.it',
    address: 'Via Sardegna 38'
  },
  {
    title: 'PagoPA – Affari Istituzionali',
    // Stessa sede di PagoPA – Area Mercato & Comunicazione
    x: 430,
    y: 400,
    description: 'Stage curricolare per supportare le relazioni istituzionali, il monitoraggio normativo e la redazione di materiali informativi.',
    stipend: 'Rimborso spese',
    contact: 'careers@pagopa.it',
    address: 'Via Sardegna 38'
  },
  {
    title: 'Greenpeace – Unità Comunicazione',
    // Sede in Via della Cordonata, nel cuore del centro storico
    x: 450,
    y: 420,
    description: 'Stage di 3–6 mesi con formazione in ufficio stampa, social media, redazione di comunicati e monitoraggio media.',
    stipend: 'Indennità variabile',
    contact: 'selezioni.it@greenpeace.org',
    address: 'Via della Cordonata 7'
  },
  {
    title: 'Save the Children – Digital Marketing',
    // Via Piemonte nel quartiere Sallustiano
    x: 480,
    y: 410,
    description: 'Tirocinio di 6 mesi in modalità ibrida. Gestione campagne Facebook e Google Ads, creazione di video e analisi dati.',
    stipend: 'Rimborso spese',
    contact: 'italia@savethechildren.org',
    address: 'Via Piemonte 32'
  },
  {
    title: 'Camera dei Deputati – Comunicazione istituzionale',
    // Palazzo Montecitorio nel centro storico
    x: 450,
    y: 390,
    description: 'Tirocinio CRUI di 6 mesi per affiancare gli uffici comunicazione del Parlamento, relazioni pubbliche e iniziative culturali.',
    stipend: '€800/mese (fuori sede) / €200/mese (residenti)',
    contact: 'tirocini.crui.it',
    address: 'Palazzo Montecitorio'
  },
  {
    title: 'CNEL – Comunicazione e studi',
    // CNEL a Villa Lubin nei pressi di Villa Borghese
    x: 440,
    y: 360,
    description: 'Stage post lauream di 6 mesi con supporto alle attività di comunicazione istituzionale e redazione di studi e rapporti.',
    stipend: '€800/mese',
    contact: 'tirocini.crui.it',
    address: 'Viale David Lubin 2'
  },
  {
    title: 'Cinecittà – Area commerciale e comunicazione',
    // Cinecittà si trova lungo Via Tuscolana, a sud‑est della città
    x: 600,
    y: 620,
    description: 'Tirocinio di 6 mesi nell’area commerciale/post‑produzione con focus su marketing e promozione di prodotti audiovisivi.',
    stipend: '€800/mese + ticket restaurant',
    contact: 'avvisodiselezionestage@cinecitta.it',
    address: 'Via Tuscolana 1055'
  },
  {
    title: 'FAO – Comunicazione & Social Media',
    // Terme di Caracalla, quartiere Aventino
    x: 460,
    y: 500,
    description: 'Stage da 3 a 11 mesi presso la FAO con attività di social media management e comunicazione digitale.',
    stipend: 'Indennità universitaria o FAO',
    contact: 'careers@fao.org',
    address: 'Viale delle Terme di Caracalla'
  },
  {
    title: 'WFP – Stakeholder Engagement Intern',
    // WFP Magliana
    x: 350,
    y: 560,
    description: 'Stage per supportare le relazioni con gli stakeholder e le campagne di marketing digitale, compresi social media e influencer.',
    stipend: 'Fino a 1 000 USD/mese',
    contact: 'jobs.wfp.org',
    address: 'Via Cesare Giulio Viola 68/70'
  },
  {
    title: 'WFP – Communication Intern (Staff Wellness)',
    // stessa sede del precedente stage WFP
    x: 350,
    y: 560,
    description: 'Tirocinio nella divisione Staff Wellness per sviluppare strategie e contenuti di comunicazione interna e organizzare eventi.',
    stipend: 'Fino a 1 000 USD/mese',
    contact: 'jobs.wfp.org',
    address: 'Via Cesare Giulio Viola 68/70'
  },
  {
    title: 'MAECI – Comunicazione istituzionale',
    // Farnesina nel quartiere Della Vittoria
    x: 420,
    y: 330,
    description: 'Tirocinio curricolare presso la Farnesina con attività di comunicazione, organizzazione eventi e relazioni istituzionali.',
    stipend: '≥300 €/mese',
    contact: 'stage.farnesina@esteri.it',
    address: 'Piazzale della Farnesina 1'
  },
  {
    title: 'Senato – Comunicazione istituzionale',
    // Piazza Madama vicino a Piazza Navona
    x: 450,
    y: 385,
    description: '6 mesi per neolaureati Sapienza presso il Senato; supporto alle commissioni e agli uffici stampa.',
    stipend: '€1 000/mese',
    contact: 'stage@senato.it',
    address: 'Piazza Madama'
  },
  {
    title: 'Toyota Financial Services – Marketing Data Analyst',
    // Via Kiichiro Toyoda in zona Fiumicino/Muratella
    x: 200,
    y: 700,
    description: 'Stage di 6 mesi con focus su analisi dati marketing e supporto alle strategie commerciali; include mensa e navetta.',
    stipend: '€800/mese + benefit',
    contact: 'hr@toyotafinance.it',
    address: 'Via Kiiichiro Toyoda 2'
  },
  {
    title: 'Agenzia ICE – Marketing & Comunicazione',
    // ICE in zona EUR (Via Liszt)
    x: 380,
    y: 560,
    description: 'Tirocinio di 6 mesi in ricerca di mercato, promozione digitale e gestione dei social media per il commercio estero.',
    stipend: '€800/mese',
    contact: 'tirocini@ice.it',
    address: 'Via Liszt 21'
  },
  {
    title: 'Telethon – Business Intelligence & Marketing',
    // Telethon via Varese, zona Castro Pretorio
    x: 460,
    y: 370,
    description: 'Stage di 6 mesi con analisi dati, supporto al marketing e gestione del CRM per la fondazione Telethon.',
    stipend: '€800/mese',
    contact: 'recruiting@telethon.it',
    address: 'Via Varese 16 B'
  },
  {
    title: 'CoopCulture – Marketing e comunicazione culturale',
    // CoopCulture via Guattani, quartiere Nomentano
    x: 480,
    y: 340,
    description: 'Programma di 6 mesi in ambito culturale, con attività di marketing digitale, comunicazione museale ed eventi.',
    stipend: 'Percorso retribuito',
    contact: 'stage@coopculture.it',
    address: 'Via Guattani 41'
  },
  {
    title: 'EyeBio – Comunicazione scientifica',
    // Sede generica EyeBio: posizionata nel centro città
    x: 470,
    y: 365,
    description: 'Stage ibrido di 12 mesi con focus sulla comunicazione scientifica: briefing, campagne, social media e comunicati stampa.',
    stipend: '€800/mese',
    contact: 'info@eyebio.com',
    address: 'Roma (sede EyeBio)'
  },
  {
    title: 'IFAD – Knowledge Management & Communications',
    // IFAD in Via Paolo di Dono, quartiere EUR
    x: 380,
    y: 580,
    description: 'Stage di 6 mesi presso IFAD per aggiornare contenuti web, gestire podcast e organizzare eventi.',
    stipend: 'Remunerazione UN',
    contact: 'internship@ifad.org',
    address: 'Via Paolo di Dono 44'
  },
  {
    title: 'Orienta – Communication & Marketing',
    // Orienta via Labicana vicino al Colosseo
    x: 490,
    y: 420,
    description: 'Stage di 6 mesi presso azienda cosmetica: gestione sito e social network, organizzazione eventi e analisi concorrenza.',
    stipend: '€800/mese',
    contact: 'roma@orienta.net',
    address: 'Via Labicana 26'
  },
  {
    title: 'UNINT – Area comunicazione',
    // UNINT si trova su via Cristoforo Colombo a sud della città
    x: 430,
    y: 560,
    description: 'Tirocinio extracurricolare di 6 mesi per laureati magistrali; supporto alla comunicazione istituzionale e creazione di contenuti.',
    stipend: '€800/mese',
    contact: 'placement@unint.eu',
    address: 'Via Cristoforo Colombo 200'
  }
];

// Disegna i marker sulla mappa una volta caricata l’immagine
mapImg.onload = () => {
  draw();
};

// Funzione per ridisegnare la mappa e i marker
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(mapImg, 0, 0, canvas.width, canvas.height);
  internships.forEach(item => {
    ctx.beginPath();
    ctx.arc(item.x, item.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#e63946';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
  });
}

// Gestione click su canvas per mostrare/nascondere tooltip
canvas.addEventListener('click', event => {
  const rect = canvas.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const clickY = event.clientY - rect.top;
  let selected = null;
  internships.forEach(item => {
    const dx = clickX - item.x;
    const dy = clickY - item.y;
    if (Math.sqrt(dx * dx + dy * dy) <= 8) {
      selected = item;
    }
  });
  const tooltip = document.getElementById('tooltip');
  if (selected) {
    // Costruisce il contenuto HTML per il tooltip
    tooltip.innerHTML = `<strong>${selected.title}</strong><em>${selected.address}</em><p>${selected.description}</p><p><strong>Rimborso:</strong> ${selected.stipend}</p><p><strong>Contatti:</strong> ${selected.contact}</p>`;
    // Posiziona il tooltip vicino al marker
    // Calcola offset rispetto alla pagina
    const offsetX = rect.left + window.pageXOffset;
    const offsetY = rect.top + window.pageYOffset;
    tooltip.style.left = (offsetX + selected.x + 15) + 'px';
    tooltip.style.top = (offsetY + selected.y + 15) + 'px';
    tooltip.classList.remove('hidden');
  } else {
    tooltip.classList.add('hidden');
  }
});

// Nasconde il tooltip quando si clicca fuori dalla canvas
window.addEventListener('click', event => {
  if (event.target.id !== 'mapCanvas') {
    document.getElementById('tooltip').classList.add('hidden');
  }
});
