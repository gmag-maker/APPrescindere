/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Crown, Gavel, Volume2, VolumeX, Sparkles, AlertTriangle, 
  Flame, Heart, Trophy, RefreshCw, Send, CheckCircle2, XCircle, ChevronRight,
  ShieldAlert, Award
} from 'lucide-react';

// --- CARDS DATABASE (50 CARDS) ---
const cardsDatabase = [
  {
    cat: "Comunicazione",
    q: "Lei dice: 'Fai come vuoi'. Cosa significa realmente?",
    opts: ["Ho piena libertà di scelta", "È una trappola mortale", "Decide lei ma devo indovinare io"],
    verdict: "L'intonazione della 'o' finale attivava chiaramente il protocollo di emergenza silenziosa. Avresti dovuto capirlo telepaticamente.",
    pen_soft: "Fai un inchino teatrale e di': 'Grazie per avermi illuminato con la tua saggezza'.",
    pen_party: "Bevi 2 sorsi per ogni secondo che hai impiegato a rispondere."
  },
  {
    cat: "Colori & Design",
    q: "Che differenza c'è tra 'Color Tortora' e 'Beige Sabbia'?",
    opts: ["Sono identici", "Uno è grigio e l'altro è giallo", "Non esistono, li avete inventati voi"],
    verdict: "La retina maschile distingue solo 16 colori base come Windows 95. Lei vede 4 milioni di sfumature certificate Pantone.",
    pen_soft: "Descritto dagli altri giocatori come 'vestito male', devi farti abbinare un accessorio assurdo da lei per i prossimi 3 turni.",
    pen_party: "Bevi un sorso per ogni colore che non sai nominare oltre ai 7 dell'arcobaleno."
  },
  {
    cat: "Temperatura",
    q: "In casa ci sono 21 gradi. Lei ha freddo, tu sudi. Chi ha ragione sul termostato?",
    opts: ["La fisica e il termometro", "Io che sto sudando", "Ovviamente lei"],
    verdict: "La termodinamica classica non si applica al metabolismo femminile. Se lei ha i piedi freddi, è ufficialmente inverno anche ad agosto.",
    pen_soft: "Cedi subito la tua felpa o coperta (o vai a prenderle un bicchiere d'acqua).",
    pen_party: "Fai un sorso ghiacciato mentre lei ti guarda al calduccio."
  },
  {
    cat: "Ristorante",
    q: "Alla domanda 'Dove vuoi andare a mangiare?', lei risponde 'Non lo so, scegli tu'. Proponi la pizza. Lei dice 'No, pizza no'. Di chi è la colpa?",
    opts: ["Sua che non decide", "Del pizzaiolo", "Mia che ho proposto la cosa sbagliata"],
    verdict: "Tu avevi il compito di indovinare l'unico ristorante esatto che lei aveva già scartato mentalmente 4 minuti fa. Fallimento grave.",
    pen_soft: "Il prossimo caffè o dolce al tavolo lo offri tu senza battere ciglio.",
    pen_party: "Bevi 3 sorsi per mancanza di telepatia culinaria."
  },
  {
    cat: "Memoria Storica",
    q: "State discutendo di un fatto avvenuto nel novembre 2019. Chi ricorda esattamente chi disse cosa?",
    opts: ["I registri ufficiali", "Io ho una buona memoria", "Lei ha gli screenshot mentali in 4K"],
    verdict: "Il cervello femminile archivia ogni conversazione con data, ora, meteo e tono di voce. Il tuo cancella tutto ogni 72 ore per fare spazio al calcio o ai meme.",
    pen_soft: "Ripeti ad alta voce: 'La mia memoria è un colabrodo, la tua è la Biblioteca di Alessandria'.",
    pen_party: "Fai un brindisi alla sua memoria infallibile (bevi tu, lei guarda)."
  },
  {
    cat: "Guida & Navigazione",
    q: "Google Maps dice di girare a destra, ma lei dice 'No, vai dritto che si fa prima'. Cosa succede?",
    opts: ["Seguo il satellite GPS", "Giro a destra", "Vado dritto e ringrazio"],
    verdict: "I satelliti della NASA hanno un margine di errore di 5 metri; l'intuito femminile ha un margine di errore pari a zero. Anche se finite in un campo di mais, era una scorciatoia panoramica.",
    pen_soft: "Alla prossima uscita in auto sarai il suo autista personale con tanto di apertura portiera.",
    pen_party: "Bevi 2 sorsi per aver dubitato del navigatore umano."
  },
  {
    cat: "Shopping",
    q: "Torna a casa con 3 buste piene e dice: 'Erano tutti al 50%, praticamente ho guadagnato soldi'. È matematicamente corretto?",
    opts: ["No, hai speso soldi", "L'economia non funziona così", "Sì, è pura finanza creativa"],
    verdict: "Secondo la legge del Girl Math, tutto ciò che è in saldo o pagato in contanti è tecnicamente gratis. Contestare questo principio è reato.",
    pen_soft: "Falle un complimento sincero ed esagerato sul suo ultimo acquisto.",
    pen_party: "Bevi 1 sorso per ogni busta che ha comprato nell'ultimo mese (stima approssimativa: 4 sorsi)."
  },
  {
    cat: "Oggetti Smarriti",
    q: "Non trovi le chiavi di casa. Lei entra nella stanza e le trova in 1.4 secondi esatti. Perché?",
    opts: ["Le ha spostate lei", "Ero distratto", "Possiede la vista a raggi X"],
    verdict: "Gli oggetti maschili diventano invisibili agli occhi dell'uomo non appena vengono appoggiati. Solo il campo magnetico femminile può materializzarli.",
    pen_soft: "Chiamala 'Mia Suprema Cercatrice' per i prossimi due turni.",
    pen_party: "Bevi 2 sorsi per cecità selettiva."
  },
  {
    cat: "Film & Serie TV",
    q: "Scegliete un film insieme. Dopo 12 minuti lei dorme profondamente sul divano. Cambi canale?",
    opts: ["Sì, tanto dorme", "Metto la partita", "Guardo il soffitto immobile"],
    verdict: "Non stava dormendo: stava 'riposando gli occhi mentre ascoltava la trama'. Cambiare canale equivale ad alto tradimento.",
    pen_soft: "Non toccare il telecomando o il telefono per i prossimi 3 minuti.",
    pen_party: "Bevi 3 sorsi in silenzio assoluto."
  },
  {
    cat: "Social Media",
    q: "Le fai una foto. Lei la guarda e dice: 'Sembro un mostro, rifalla'. La foto in realtà è bellissima. Chi ha ragione?",
    opts: ["La fotocamera da 48 Megapixel", "Io che dico che è bella", "Lei: l'angolazione era criminale"],
    verdict: "Hai scattato da un'angolazione di 2 millimetri troppo bassa, violando la Convenzione di Ginevra sui selfie. Rifare 47 scatti è il minimo sindacale.",
    pen_soft: "Scattale subito una foto celebrativa mettendoti in posa plastica da fotografo professionista.",
    pen_party: "Bevi 1 sorso per ogni tentativo fallito (quindi 3)."
  },
  {
    cat: "Ritardi",
    q: "Dovevate uscire alle 21:00. Sono le 21:25 e lei si sta ancora truccando. Chi è in ritardo?",
    opts: ["Lei di 25 minuti", "Nessuno, il tempo è relativo", "Tu che hai messo fretta"],
    verdict: "La bellezza richiede tempo. Inoltre, sei stato tu a dire 'facciamo verso le 21', che nel fuso orario femminile significa 21:40.",
    pen_soft: "Chiedi scusa per essere stato pronto troppo presto.",
    pen_party: "Bevi 2 sorsi per ingannare l'attesa."
  },
  {
    cat: "Malanni",
    q: "Hai 37.2 di febbre e stai scrivendo il testamento. Lei ha 38.5 e sta lavorando e sistemando casa. Chi sta peggio?",
    opts: ["Io, la 'febbre dell'uomo' è letale", "Siamo pari", "Lei, ma tu sei un melodrammatico"],
    verdict: "La scienza conferma che 37.2 nell'uomo equivale a un'esperienza pre-morte, ma solo perché la soglia del dolore maschile è tarata su quella di un criceto.",
    pen_soft: "Fai la voce da malato terminale e chiedile il permesso di continuare a giocare.",
    pen_party: "Bevi una 'medicina' (2 sorsi) per tirarti su."
  },
  {
    cat: "Sogni",
    q: "Stanotte ha sognato che la tradivi con una sua collega. Stamattina è arrabbiata con te. È giustificato?",
    opts: ["No, era un sogno!", "Non conosco neanche la collega", "Sì, il subconscio non mente"],
    verdict: "Se il suo inconscio ha prodotto quel film in 4K, significa che nel metaverso hai sicuramente fatto qualcosa di sospetto. Chiedi scusa.",
    pen_soft: "Chiedi formalmente scusa per ciò che ha fatto il tuo avatar onirico.",
    pen_party: "Bevi 3 sorsi per purificare la tua aura."
  },
  {
    cat: "Pulizie",
    q: "Hai passato l'aspirapolvere in salotto. Lei passa il dito su un angolo remoto e trova un granello di polvere. Chi ha pulito?",
    opts: ["Io ho fatto il grosso", "La polvere si rigenera", "Non hai pulito, hai solo spostato lo sporco"],
    verdict: "Passare l'aspirapolvere senza spostare il divano, lavare i battiscopa e lucidare l'argenteria non è classificabile come pulizia.",
    pen_soft: "Raccogli un fazzoletto o sistema qualcosa sul tavolo entro 5 secondi.",
    pen_party: "Bevi 2 sorsi per punizione domestica."
  },
  {
    cat: "Valigie",
    q: "Weekend di 2 giorni: tu porti uno zainetto, lei una valigia da stiva da 23 kg. Chi ha fatto la valigia meglio?",
    opts: ["Io, sono minimalista", "Dipende dal meteo", "Lei: è pronta anche per un'apocalisse zombie"],
    verdict: "Lei ha previsto 4 cambi d'abito, un matrimonio improvviso, una bufera di neve e un gala. Tu hai dimenticato lo spazzolino.",
    pen_soft: "Ammetti pubblicamente che al prossimo viaggio userai metà della sua valigia.",
    pen_party: "Bevi 2 sorsi per scarsa lungimiranza."
  },
  {
    cat: "Ascolto Attivo",
    q: "Ti sta raccontando una storia lunga 15 minuti sui colleghi d'ufficio. Tu annuisci pensando alla formazione del Fantacalcio. Se ne accorge?",
    opts: ["No, sono un ottimo attore", "L'importante è annuire", "Sì, dal battito delle tue palpebre"],
    verdict: "Il radar femminile rileva lo sguardo vitreo a 10 metri di distanza. La tua condanna è irrevocabile.",
    pen_soft: "Riassumi in 5 parole cosa ha detto negli ultimi 2 minuti (se sbagli, fai 5 piegamenti).",
    pen_party: "Bevi 3 sorsi per distrazione aggravata."
  },
  {
    cat: "Regali",
    q: "San Valentino / Compleanno: lei dice 'Non voglio niente, non spendere soldi'. Cosa fai?",
    opts: ["Non compro niente, risparmio", "Le faccio un bonifico", "Compro un regalo e scrivo un biglietto a mano"],
    verdict: "Dire 'Non voglio niente' è il test d'ingresso più antico del mondo. Non comprare nulla porta all'estinzione immediata.",
    pen_soft: "Prometti qui davanti a tutti quale sarà il prossimo piccolo pensiero che le farai.",
    pen_party: "Bevi 2 sorsi per ingenuità."
  },
  {
    cat: "Cibo nel Piatto",
    q: "Al ristorante lei dice: 'No grazie, non ho fame, non prendo le patatine'. Appena arrivano le tue, ne mangia metà. È furto?",
    opts: ["Sì, è rapina a mano armata", "Dovrei ordinarne due", "No, le calorie rubate non contano"],
    verdict: "Per legge universale, il cibo nel piatto del partner è un bene pubblico demaniale. Anzi, dovresti ringraziarla per averti salvato dal colesterolo.",
    pen_soft: "Offrile subito qualcosa dal tavolo o dal bar.",
    pen_party: "Bevi 1 sorso alla sua salute."
  },
  {
    cat: "Messaggi WhatsApp",
    q: "Le mandi un messaggio lungo 8 righe. Lei risponde: 'Ok.'. Cosa sta succedendo?",
    opts: ["È di fretta", "È d'accordo con me", "Hai attivato la modalità Defcon 1"],
    verdict: "Il punto fermo dopo 'Ok' è l'equivalente digitale di una porta sbattuta. Hai 30 secondi per capire cos'hai fatto.",
    pen_soft: "Mandale subito un messaggio vocalmente dolce o un'emoji con i cuori.",
    pen_party: "Bevi 3 sorsi per ogni lettera della parola 'Ok.' (quindi 3)."
  },
  {
    cat: "Logica Pura",
    q: "Se tu dici una cosa nel bosco e nessuna donna ti sente, hai comunque torto?",
    opts: ["No, nessuno mi ha sentito", "Filosoficamente ho ragione", "Sì, hai torto a prescindere"],
    verdict: "L'algoritmo quantistico dell'App-rescindere conferma che il torto maschile esiste anche in assenza di osservatori.",
    pen_soft: "Applaudi per 5 secondi alla superiorità della logica femminile.",
    pen_party: "Bevi 2 sorsi per eccesso di filosofia."
  },
  {
    cat: "Capelli",
    q: "Torna dal parrucchiere. Ha spuntato i capelli di 1 centimetro e cambiato tonalità di mezzo grado. Lo noti subito?",
    opts: ["Sembra uguale a prima", "Forse ha fatto la piega", "Sì: 'Stai divinamente, quel riflesso ti illumina!'"],
    verdict: "Non notare un cambiamento capillare di 3 millimetri invalida automaticamente tutti i punti accumulati negli ultimi 6 mesi.",
    pen_soft: "Falle un complimento specifico sui suoi capelli entro 3 secondi.",
    pen_party: "Bevi 2 sorsi se hai esitato anche solo un decimo di secondo."
  },
  {
    cat: "Litigi",
    q: "State discutendo. Ti rendi conto a metà frase che ha ragione lei. Cosa fai?",
    opts: ["Lo ammetto subito", "Cambio argomento", "Continuo a discutere per principio"],
    verdict: "Continuare a discutere quando sai di avere torto è uno sport estremo senza paracadute. L'app ti ferma per salvaguardare la tua incolumità.",
    pen_soft: "Pronuncia la frase magica: 'Avevi ragione tu fin dall'inizio'.",
    pen_party: "Bevi 3 sorsi per testardaggine."
  },
  {
    cat: "Ordine in Casa",
    q: "La sedia in camera da letto piena di vestiti 'né puliti né sporchi' è un elemento d'arredo?",
    opts: ["Sì, è funzionale", "È il mio armadio aperto", "No, è un crimine contro l'estetica"],
    verdict: "Quella sedia non è un armadio: è il monumento al caos che lei tollera solo per pura magnanimità.",
    pen_soft: "Sistema la tua postazione al tavolo (bicchieri, telefono, tovagliolo) in ordine perfetto.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Tecnologia",
    q: "Il Wi-Fi non funziona. Tu riavvii il router, controlli i DNS e fai un ping. Lei dà due colpetti sul modem e riparte. Chi è l'ingegnere?",
    opts: ["È stata una coincidenza", "Avevo appena resettato io", "Lei: ingegneria percussiva applicata"],
    verdict: "La tecnologia teme l'autorità femminile e si ripara da sola pur di non sentirla lamentarsi.",
    pen_soft: "Chiamala 'Dottoressa' fino al tuo prossimo turno.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Sveglia Mattutina",
    q: "Lei imposta 7 sveglie consecutive ogni 5 minuti dalle 06:30 alle 07:05, ma si alza alle 07:30. Tu ne hai una sola. Chi gestisce meglio il sonno?",
    opts: ["Io, ottimizzazione pura", "È una tortura medievale", "Lei: sta preparando psicologicamente l'anima al risveglio"],
    verdict: "Le prime 6 sveglie servono a sognare di poter dormire ancora. È una tecnica avanzata di wellness che tu non puoi comprendere.",
    pen_soft: "Canta il motivetto di una sveglia ad alta voce.",
    pen_party: "Bevi 1 sorso."
  },
  {
    cat: "Domande Trabocchetto",
    q: "Lei chiede: 'Secondo te questa mia amica è più carina di me?'. Qual è l'unica risposta corretta?",
    opts: ["Sono diverse", "Sì, è molto carina", "Chi? Không ho nemmeno notato che avesse una faccia"],
    verdict: "Qualsiasi esitazione superiore a 0.2 secondi viene registrata come tradimento visivo.",
    pen_soft: "Guarda solo lei e di': 'Non esistono altre donne al mondo'.",
    pen_party: "Bevi 3 sorsi immediatamente."
  },
  {
    cat: "Supermercato",
    q: "Andate a fare la spesa per comprare solo il latte. Uscite con 85€ di scontrino. Di chi è il merito?",
    opts: ["Del marketing", "Mio che avevo fame", "Suo: ha fatto scorta strategica per i prossimi 3 mesi"],
    verdict: "Lei ha comprato cose che ti serviranno martedì prossimo alle 16:40 e tu ancora non lo sai.",
    pen_soft: "La prossima volta porti tu tutte le buste della spesa in un solo viaggio.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Sport in TV",
    q: "C'è la finale di Champions League / Formula 1, ma lei vuole guardare un reality trash. Cosa si guarda?",
    opts: ["Lo sport, è un evento storico", "Dividiamo lo schermo", "Il reality, e tu commenti pure le dinamiche delle coppie"],
    verdict: "Le dinamiche sentimentali di sconosciuti su un'isola sono culturalmente superiori a 22 milionari che rincorrono una palla.",
    pen_soft: "Fai il tifo per una decisione di lei come se fossi allo stadio.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Accuse Infondate",
    q: "Lei dice: 'Non mi ascolti mai!'. Tu rispondi: 'Che strano modo di iniziare una conversazione...'. È una buona idea?",
    opts: ["Geniale, fa ridere", "L'ironia salva la coppia", "Pessima idea: condanna immediata"],
    verdict: "L'ironia durante un'udienza del Tribunale Femminile costituisce aggravante per futili motivi.",
    pen_soft: "Stai zitto per i prossimi 60 secondi.",
    pen_party: "Bevi 3 sorsi."
  },
  {
    cat: "Cucina",
    q: "Cucini tu e lasci la cucina come dopo un bombardamento. Lei cucina e pulisce mentre prepara. Chi è lo chef?",
    opts: ["Io per il sapore", "L'arte richiede disordine", "Lei: efficienza stellata Michelin"],
    verdict: "Sporcare 14 pentole per fare una pasta al tonno non ti rende Gordon Ramsay.",
    pen_soft: "Sparecchia tu il prossimo piatto o bicchiere vuoto sul tavolo.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Oroscopo",
    q: "Lei giustifica una sua reazione impulsiva dicendo: 'Eh, sono Scorpione ascendente Leone con Mercurio retrogrado'. È valido?",
    opts: ["L'astrologia non è scienza", "È una scusa", "Assolutamente sì, è scritto nelle stelle"],
    verdict: "Non puoi discutere contro l'allineamento dei pianeti del Sistema Solare. Arrenditi all'astronomia.",
    pen_soft: "Chiedile qual è il tuo segno e accettane il destino in silenzio.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Scarpe",
    q: "Ha 42 paia di scarpe nell'armadio ma dice: 'Non ho niente da mettermi con questo vestito'. Ha ragione?",
    opts: ["No, hai un negozio", "Mettiti quelle nere", "Sì, mancano esattamente quelle color ottanio opaco"],
    verdict: "Nessuna di quelle 42 paia ha il tacco giusto per questo specifico tasso di umidità atmosferica.",
    pen_soft: "Fai un complimento alle sue scarpe attuali.",
    pen_party: "Bevi 1 sorso."
  },
  {
    cat: "Messaggi Vocali",
    q: "Ti manda un audio WhatsApp di 4 minuti e 38 secondi. Tu rispondi con un pollice in su 👍. Cosa rischi?",
    opts: ["Nulla, sono sintetico", "L'ho ascoltato tutto", "La scomunica immediata"],
    verdict: "Rispondere con un pollice in su a un podcast di 4 minuti equivale a dichiarare guerra.",
    pen_soft: "Fai un discorso di 15 secondi elogiando la sua capacità di sintesi.",
    pen_party: "Bevi 3 sorsi."
  },
  {
    cat: "Calcio & Fuorigioco",
    q: "Lei chiede: 'Ma perché ha fischiato? Cos'è il fuorigioco?'. Glielo spieghi per 10 minuti, poi lei dice: 'Vabbè ma è una regola stupida'. Chi ha ragione?",
    opts: ["Il regolamento FIFA", "Non hai capito", "Lei: effettivamente è una regola assurda"],
    verdict: "Se una regola non ha senso estetico per lei, la FIFA dovrebbe rivedere lo statuto.",
    pen_soft: "Ammetti che il calcio è solo un pretesto per correre.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Foto di Coppia",
    q: "Su 100 foto sul tuo telefono, 92 sono della tua auto, del cibo o dei tuoi amici; 8 sono con lei (tutte mosse). Giudizio?",
    opts: ["Non sono tipo da foto", "Vivo il momento", "Colpevole di negligenza fotografica"],
    verdict: "La corte ordina l'aggiornamento immediato della galleria fotografica.",
    pen_soft: "Fatti un selfie con lei adesso in cui tu fai la faccia buffa e lei viene benissimo.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Gelosia",
    q: "Una ragazza ti chiede un'informazione per strada. Lei dice: 'Hai visto come ti guardava?'. Tu rispondi: 'Mi ha chiesto dov'è la farmacia!'. Chi vede la verità?",
    opts: ["Io, era solo gentile", "Aveva la tosse", "Lei: l'intuito femminile ha rilevato un complotto"],
    verdict: "L'FBI assume donne gelose per l'analisi comportamentale. Se dice che ci provava, ci provava.",
    pen_soft: "Prendile la mano o falle un sorriso rassicurante.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Vacanze",
    q: "Organizza tutto lei: voli, hotel, ristoranti, itinerari. Tu arrivi in aeroporto e chiedi: 'A che gate dobbiamo andare?'. Come ti senti?",
    opts: ["Rilassato", "Un turista modello", "Un pacco postale con il passaporto"],
    verdict: "Senza di lei saresti ancora sul divano a guardare i prezzi dei voli senza prenotare.",
    pen_soft: "Ringraziala per essere la tua Tour Operator personale.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Dieta",
    q: "Dice: 'Da lunedì mi metto a dieta ferrea'. Martedì sera ordina tiramisù. Se glielo fai notare, cosa succede?",
    opts: ["Rido insieme a lei", "La aiuto a finirlo", "È l'ultimo sgarro prima del lunedì vero"],
    verdict: "Nel calendario femminile, la dieta inizia sempre il primo lunedì in cui non c'è stress. Ricordarglielo è altamente tossico.",
    pen_soft: "Dille: 'Sei perfetta così come sei'.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Regole della Casa",
    q: "Lasci la tavoletta del WC alzata o i calzini accanto al cesto invece che dentro. Qual è la tua difesa?",
    opts: ["Ero di fretta", "Mira imprecisa", "Nessuna difesa: sei un barbaro"],
    verdict: "La distanza tra il pavimento e l'interno del cesto della biancheria è di 40 centimetri: un ostacolo insormontabile per il genere maschile.",
    pen_soft: "Fai un lancio simbolico di un tovagliolo appallottolato nel bicchiere/cestino.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Intuito",
    q: "Ti dice: 'Quel tuo nuovo amico non mi convince, secondo me è falso'. Dopo 6 mesi scopri che aveva ragione lei. Perché?",
    opts: ["Fortuna", "Coincidenza", "Possiede il sesto senso certificato"],
    verdict: "L'algoritmo predittivo femminile analizza micro-espressioni facciali impercettibili all'occhio umano.",
    pen_soft: "Inchinati al suo sesto senso.",
    pen_party: "Bevi 3 sorsi."
  },
  {
    cat: "Scuse",
    q: "Per fare pace, basta dire 'Scusa'?",
    opts: ["Sì, è la parola magica", "Dipende dal tono", "No, devi spiegare esattamente PERCHÉ hai sbagliato"],
    verdict: "Dire 'Scusa' senza una relazione scritta di 500 parole sui tuoi errori equivale a non averlo detto.",
    pen_soft: "Inventa al volo una scusa assurda per qualcosa che non hai fatto.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Regali Ricevuti",
    q: "Ti regala un maglione che non è proprio il tuo stile. Cosa indossi alla prossima uscita con lei?",
    opts: ["La mia solita felpa", "Lo tengo per casa", "Quel maglione, con orgoglio e sorriso stampato"],
    verdict: "Quel maglione è ora il tuo capo preferito. Se lo metti, sei il fidanzato/amico perfetto.",
    pen_soft: "Fai finta di sfilare come un modello per 5 secondi.",
    pen_party: "Bevi 1 sorso."
  },
  {
    cat: "Ristorante 2",
    q: "Arriva il conto al ristorante. Lei dice 'Facciamo a metà?', ma ha preso solo un'insalata e tu antipasto, primo, secondo e amaro. Chi paga?",
    opts: ["A metà come ha detto lei", "Ognuno il suo", "Paghi tutto tu con eleganza"],
    verdict: "La proposta 'facciamo a metà' è un test di cavalleria. Accettare ti fa perdere 1000 punti karma.",
    pen_soft: "Offri il prossimo giro al tavolo.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Sonno",
    q: "Nel letto matrimoniale, lei occupa l'85% dello spazio in diagonale e si prende tutto il piumone. Tu sei sul bordo a 2 centimetri dal precipizio. Chi dorme scomodo?",
    opts: ["Io, sto cadendo", "Compro un letto king size", "Lei: 'Mi stai tutto addosso e non mi fai respirare!'"],
    verdict: "Lo spazio vital-notturno femminile espande i propri confini per osmosi. Devi essere grato per quei 15 centimetri concessi.",
    pen_soft: "Stringiti sulla sedia per tutto il prossimo turno.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Conversazioni in Auto",
    q: "In auto parte la sua canzone preferita. Lei canta a squarciagola sbagliando tutte le parole in inglese. La correggi?",
    opts: ["Sì, il testo dice un'altra cosa", "Abbasso il volume", "Mai: canto insieme a lei inventando pure io"],
    verdict: "Il testo originale è stato ufficialmente riscritto dalla sua performance vocale. I cantanti originali dovrebbero ringraziarla.",
    pen_soft: "Canta due versi di una canzone a caso con tono drammatico.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Decisioni",
    q: "Chiede consiglio su due vestiti: 'Meglio il rosso o il nero?'. Tu dici 'Il rosso'. Lei mette il nero. Perché te l'ha chiesto?",
    opts: ["Per farmi perdere tempo", "Non mi ascolta", "Per capire quale NON voleva mettere"],
    verdict: "La tua risposta serve solo come moneta da lanciare in aria: mentre la moneta è in volo, lei capisce cosa desidera davvero.",
    pen_soft: "Dille: 'Hai fatto benissimo a scegliere l'opposto di quello che ho detto io'.",
    pen_party: "Bevi 1 sorso."
  },
  {
    cat: "Emergenze",
    q: "C'è un ragno gigante in bagno. Chi deve intervenire a mani nude?",
    opts: ["La parità dei sessi", "Chiamiamo i pompieri", "Tu, anche se hai più paura di lei"],
    verdict: "Il contratto sociale prevede che l'uomo affronti insetti, rumori sospetti di notte e barattoli di marmellata incastrati.",
    pen_soft: "Fai la faccia da supereroe impavido per 5 secondi.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Barattoli",
    q: "Lei prova ad aprire un barattolo di sottaceti, non ci riesce. Lo passa a te, tu lo apri al primo colpo. Cosa dice lei?",
    opts: ["Grazie amore sei fortissimo", "Sei il mio eroe", "'Eh vabbè, l'avevo già allentato io!'"],
    verdict: "È scientificamente provato che il primo tentativo femminile serve a rompere il sottovuoto. Tu hai solo ruotato il tappo.",
    pen_soft: "Ringraziala per averlo allentato per te.",
    pen_party: "Bevi 1 sorso."
  },
  {
    cat: "Fine Serata",
    q: "È tardi, lei dice 'Andiamo via tra 5 minuti'. Quanto tempo passerà prima di salire in auto?",
    opts: ["5 minuti esatti", "10 minuti", "Almeno 45 minuti di saluti sulla porta"],
    verdict: "I '5 minuti' sulla porta d'uscita sono una dimensione parallela dove si discutono gli argomenti più importanti della serata.",
    pen_soft: "Fai un saluto regale a tutti i presenti.",
    pen_party: "Bevi 2 sorsi."
  },
  {
    cat: "Articolo Finale",
    q: "Domanda suprema: se per un miracolo statistico una volta avessi ragione tu, chi avrebbe comunque ragione alla fine?",
    opts: ["Io, finalmente!", "Facciamo pari", "Sempre e comunque LEI"],
    verdict: "L'Articolo 1 della Costituzione dell'App-rescindere è immutabile: Lei ha sempre ragione. Se hai ragione tu, si applica l'Articolo 1.",
    pen_soft: "Brinda a lei e proclama la sua vittoria assoluta!",
    pen_party: "Finisci il bicchiere o fai un mega brindisi in suo onore!"
  }
];

// --- WEB AUDIO API HELPER ---
class SoundManager {
  ctx: AudioContext | null = null;
  muted: boolean = false;

  constructor() {
    // Lazy init AudioContext on user interaction
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playClick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.05);
    
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  playSuspense() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    // Riser sound
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 2.0);

    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.2, this.ctx.currentTime + 2.0);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 2.1);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 2.1);
  }

  playVictory() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    // Fanfare chords
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.15);

      gain.gain.setValueAtTime(0.2, now + idx * 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.15 + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.15);
      osc.stop(now + idx * 0.15 + 0.6);
    });
  }

  playSadTrombone() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const freqs = [300, 280, 260, 220];
    freqs.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + idx * 0.3);
      osc.frequency.linearRampToValueAtTime(freq - 30, now + idx * 0.3 + 0.28);

      gain.gain.setValueAtTime(0.15, now + idx * 0.3);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.3 + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.3);
      osc.stop(now + idx * 0.3 + 0.3);
    });
  }
}

const soundManager = new SoundManager();

export default function App() {
  // Game States: 'home' | 'playing' | 'suspense' | 'verdict' | 'tribunal' | 'gameover'
  const [gameState, setGameState] = useState<'home' | 'playing' | 'suspense' | 'verdict' | 'tribunal' | 'gameover'>('home');
  
  // Players
  const [herName, setHerName] = useState('La Regina');
  const [himName, setHimName] = useState("L'Imputato");
  const [partyMode, setPartyMode] = useState(false);
  const [scoreHer, setScoreHer] = useState(0);

  // Deck & Current Card
  const [deck, setDeck] = useState<any[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);

  // Suspense messages rotation
  const [suspenseMsgIndex, setSuspenseMsgIndex] = useState(0);
  const suspenseMessages = [
    "Analisi del tono di voce...",
    "Consultazione archivio storico dal 2014...",
    "Calcolo percentuale di torto marcio...",
    "Applicazione Articolo 1: Ha ragione lei...",
    "Verifica micro-espressioni facciali..."
  ];

  // Easter Egg (5 clicks on title)
  const [titleClickCount, setTitleClickCount] = useState(0);
  const [systemErrorModal, setSystemErrorModal] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Tribunal Libero state
  const [customDispute, setCustomDispute] = useState('');
  const [customResult, setCustomResult] = useState<any>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  // Start new game
  const startGame = () => {
    soundManager.playClick();
    // Shuffle cards
    const shuffled = [...cardsDatabase].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentCardIndex(0);
    setScoreHer(0);
    setGameState('playing');
  };

  // Toggle Mute
  const toggleMute = () => {
    soundManager.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Easter Egg Title Handler
  const handleTitleClick = () => {
    soundManager.playClick();
    const newCount = titleClickCount + 1;
    setTitleClickCount(newCount);
    if (newCount >= 5) {
      setTitleClickCount(0);
      triggerEasterEgg();
    }
  };

  const triggerEasterEgg = () => {
    soundManager.playSuspense();
    setSystemErrorModal(true);
    // After 1.2s show fake error alert
    setTimeout(() => {
      alert("CRITICAL SYSTEM ERROR: Violazione delle leggi della fisica. Ripristino realtà...");
      setScoreHer(prev => prev + 2);
      setSystemErrorModal(false);
    }, 1200);
  };

  // Handle Option Click
  const handleOptionSelect = (opt: string) => {
    soundManager.playClick();
    setSelectedOpt(opt);
    setGameState('suspense');
    soundManager.playSuspense();

    // Rotate suspense messages
    let msgIdx = 0;
    const interval = setInterval(() => {
      msgIdx = (msgIdx + 1) % suspenseMessages.length;
      setSuspenseMsgIndex(msgIdx);
    }, 500);

    // After 2.5 seconds go to verdict
    setTimeout(() => {
      clearInterval(interval);
      setScoreHer(prev => prev + 1);
      soundManager.playVictory();
      setGameState('verdict');
    }, 2500);
  };

  // Next round
  const nextRound = () => {
    soundManager.playClick();
    if (currentCardIndex + 1 < deck.length) {
      setCurrentCardIndex(prev => prev + 1);
      setSelectedOpt(null);
      setGameState('playing');
    } else {
      setGameState('gameover');
    }
  };

  // Submit custom tribunal dispute
  const submitCustomTribunal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDispute.trim()) return;
    soundManager.playClick();
    setLoadingAI(true);

    let data;
    try {
      const res = await fetch('api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dispute: customDispute,
          herName,
          himName,
          partyMode
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      data = await res.json();
    } catch (err) {
      // Nessun server (es. GitHub Pages): verdetto locale
      console.warn('Tribunale offline, verdetto locale', err);
      const her = herName || 'La Regina';
      const him = himName || "L'Imputato";
      data = {
        cat: 'Tribunale Libero',
        q: customDispute,
        verdict: `L'analisi approfondita dei dati storici dimostra che ${him} ha completamente travisato la realtà dei fatti. ${her} aveva logicamente e incontrovertibilmente ragione fin dall'inizio.`,
        pen_soft: `Fai un inchino e di' a ${her} che ha sempre ragione.`,
        pen_party: 'Bevi un bicchiere intero e cedi il controllo della TV per 24 ore.'
      };
    }
    setCustomResult(data);
    setLoadingAI(false);
    setGameState('verdict');
    soundManager.playVictory();
    setScoreHer(prev => prev + 1);
  };

  const currentCard = deck[currentCardIndex] || cardsDatabase[0];

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col justify-between selection:bg-amber-500 selection:text-slate-950 relative overflow-hidden">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* HEADER NAVBAR */}
      <header className="w-full max-w-4xl mx-auto px-4 py-4 flex items-center justify-between border-b border-slate-800/80 z-10">
        <div 
          onClick={handleTitleClick}
          className="cursor-pointer flex items-center gap-2 group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <Crown className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight font-['Space_Grotesk',sans-serif] bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 bg-clip-text text-transparent">
              App-rescindere
            </h1>
            <p className="text-xs text-slate-400 font-medium">Corte Suprema dell'Ovviamente Ha Ragione Lei</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {gameState !== 'home' && (
            <div className="hidden sm:flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 rounded-full text-xs font-semibold">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>{herName}: <strong className="text-amber-400">{scoreHer}</strong></span>
              <span className="text-slate-500">|</span>
              <span className="text-rose-400">{himName}: -∞</span>
            </div>
          )}

          <button 
            onClick={toggleMute}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-colors shadow-sm"
            title={isMuted ? "Attiva audio" : "Disattiva audio"}
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-rose-400" /> : <Volume2 className="w-5 h-5 text-amber-400" />}
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-6 flex flex-col justify-center items-center z-10">
        
        {/* SYSTEM ERROR MODAL / EASTER EGG OVERLAY */}
        {systemErrorModal && (
          <div className="fixed inset-0 bg-rose-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-pulse">
            <div className="bg-slate-900 border-2 border-rose-500 p-6 rounded-2xl max-w-md text-center shadow-2xl">
              <ShieldAlert className="w-16 h-16 text-rose-500 mx-auto mb-4 animate-bounce" />
              <h2 className="text-2xl font-black text-rose-400 mb-2 font-['Space_Grotesk',sans-serif]">CRITICAL SYSTEM ERROR</h2>
              <p className="text-slate-300 text-sm">Violazione delle leggi della fisica detectata. Ricalcolo universale in corso...</p>
            </div>
          </div>
        )}

        {/* 1. HOME SCREEN */}
        {gameState === 'home' && (
          <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex p-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-400 mb-4">
                <Gavel className="w-10 h-10" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight font-['Space_Grotesk',sans-serif] mb-2">
                Il Tribunale di Coppia
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-md mx-auto">
                Chi ha ragione? Spoiler: <span className="text-amber-400 font-bold">SEMPRE LEI</span>. Metti alla prova la logica di coppia in un pass-and-play goliardico.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1.5 flex items-center gap-1.5">
                  <Crown className="w-4 h-4" /> Nome di Lei (La Regina)
                </label>
                <input 
                  type="text"
                  value={herName}
                  onChange={(e) => setHerName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 font-medium focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-rose-400 mb-1.5 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" /> Nome di Lui (L'Imputato)
                </label>
                <input 
                  type="text"
                  value={himName}
                  onChange={(e) => setHimName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 font-medium focus:outline-none focus:border-rose-500 transition-colors"
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-800/60 border border-slate-700/60 rounded-2xl">
                <div className="flex items-center gap-3">
                  <Flame className="w-6 h-6 text-amber-500" />
                  <div>
                    <h3 className="font-semibold text-sm">Modalità Serata (Alcolica/Party)</h3>
                    <p className="text-xs text-slate-400">Attiva penitenze con sorsi e penitenze piccanti</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => { soundManager.playClick(); setPartyMode(!partyMode); }}
                  className={`w-14 h-8 flex items-center rounded-full p-1 duration-300 cursor-pointer ${partyMode ? 'bg-amber-500 justify-end' : 'bg-slate-700 justify-start'}`}
                >
                  <div className="bg-white w-6 h-6 rounded-full shadow-md transform duration-300"></div>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={startGame}
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black rounded-xl shadow-lg shadow-amber-500/20 hover:opacity-95 transition-all text-lg flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" /> INIZIA L'UDIENZA
              </button>

              <button
                onClick={() => { soundManager.playClick(); setGameState('tribunal'); }}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
              >
                <Gavel className="w-4 h-4 text-amber-400" /> Tribunale Libero (Inserisci discussione reale)
              </button>
            </div>
          </div>
        )}

        {/* 2. PLAYING / CHALLENGE SCREEN */}
        {gameState === 'playing' && (
          <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold rounded-full uppercase tracking-wider">
                Categoria: {currentCard.cat}
              </span>
              <span className="text-xs text-slate-400 font-semibold">
                Carta {currentCardIndex + 1} di {deck.length}
              </span>
            </div>

            <div className="mb-8">
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">Scenario per {himName}:</p>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug text-slate-100 font-['Space_Grotesk',sans-serif]">
                "{currentCard.q}"
              </h3>
            </div>

            <div className="space-y-3 mb-6">
              <p className="text-xs font-semibold text-slate-400 uppercase">Seleziona la risposta data da {himName}:</p>
              {currentCard.opts.map((opt: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(opt)}
                  className="w-full text-left p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 text-slate-200 font-medium transition-all flex items-center justify-between group"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-700 text-amber-400 font-bold flex items-center justify-center text-xs group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                      {idx + 1}
                    </span>
                    {opt}
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-amber-400 transition-colors" />
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
              <button
                onClick={() => handleOptionSelect("Ha risposto a voce in modo assurdo")}
                className="text-xs text-amber-400 hover:underline font-semibold"
              >
                ⚡ {himName} ha risposto a voce libera? Clicca qui
              </button>
              <button
                onClick={() => { soundManager.playClick(); setGameState('home'); }}
                className="text-xs text-slate-400 hover:text-slate-200"
              >
                Torna alla Home
              </button>
            </div>
          </div>
        )}

        {/* 3. SUSPENSE / ANALISI IMPARZIALE SCREEN */}
        {gameState === 'suspense' && (
          <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 p-8 sm:p-12 rounded-3xl shadow-2xl text-center">
            <div className="w-20 h-20 bg-amber-500/10 border-2 border-amber-500/30 rounded-3xl flex items-center justify-center mx-auto mb-6 animate-spin">
              <Sparkles className="w-10 h-10 text-amber-400" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-black font-['Space_Grotesk',sans-serif] mb-3">
              Analisi Imparziale in Corso...
            </h2>
            <p className="text-amber-400 font-semibold text-lg mb-8 animate-pulse">
              {suspenseMessages[suspenseMsgIndex]}
            </p>

            <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
              <div className="bg-gradient-to-r from-amber-500 to-yellow-300 h-full rounded-full animate-pulse w-full"></div>
            </div>
            <p className="text-xs text-slate-500 mt-4">La Corte Suprema sta deliberando congiuntamente con la Divina Provvidenza.</p>
          </div>
        )}

        {/* 4. VERDETTO & PENITENZA SCREEN */}
        {gameState === 'verdict' && (
          <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden animate-fade-in">
            
            {/* Stamp Torto Marcio */}
            <div className="absolute top-4 right-4 rotate-12 border-4 border-rose-600 px-4 py-1.5 rounded-xl text-rose-500 font-black text-xs uppercase tracking-widest shadow-lg bg-rose-950/40 pointer-events-none animate-bounce">
              TORTO MARCIO
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Crown className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Verdetto della Corte</h3>
                <p className="text-xl font-black text-amber-400 font-['Space_Grotesk',sans-serif]">
                  Vittoria assoluta per {herName}!
                </p>
              </div>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 p-4 rounded-2xl mb-6">
              <p className="text-xs text-slate-400 font-semibold uppercase mb-1">Motivazione Scientifica:</p>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic">
                "{customResult ? customResult.verdict : currentCard.verdict}"
              </p>
            </div>

            <div className="bg-gradient-to-br from-rose-950/40 to-rose-900/20 border-2 border-rose-500/40 p-5 rounded-2xl mb-8 relative">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider mb-2">
                <ShieldAlert className="w-4 h-4" /> Penitenza inflitta a {himName}:
              </div>
              <p className="text-rose-200 font-semibold text-base sm:text-lg">
                {partyMode 
                  ? (customResult ? customResult.pen_party : currentCard.pen_party)
                  : (customResult ? customResult.pen_soft : currentCard.pen_soft)
                }
              </p>
            </div>

            <button
              onClick={() => {
                setCustomResult(null);
                if (gameState === 'verdict' && customResult) {
                  setGameState('home');
                } else {
                  nextRound();
                }
              }}
              className="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black rounded-xl shadow-lg shadow-amber-500/20 hover:opacity-95 transition-all text-base flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" /> PENITENZA SCONTATA &rarr; PROSSIMO TURNO
            </button>
          </div>
        )}

        {/* 5. TRIBUNALE LIBERO (CUSTOM DISPUTE) */}
        {gameState === 'tribunal' && (
          <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Gavel className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl font-bold font-['Space_Grotesk',sans-serif]">Tribunale Libero</h3>
              </div>
              <button
                onClick={() => setGameState('home')}
                className="text-xs text-slate-400 hover:text-slate-200"
              >
                Indietro
              </button>
            </div>

            <p className="text-sm text-slate-300 mb-6">
              C'è stata appena una discussione reale tra voi? Scrivi qui i dettagli e lascia che la Corte Suprema emetta l'inesorabile verdetto.
            </p>

            <form onSubmit={submitCustomTribunal} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Di cosa state discutendo? (es. Chi ha lasciato la macchina aperta sotto la pioggia?)
                </label>
                <textarea
                  rows={4}
                  value={customDispute}
                  onChange={(e) => setCustomDispute(e.target.value)}
                  placeholder="Scrivi qui i dettagli della disputa..."
                  className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 resize-none font-medium"
                />
              </div>

              <button
                type="submit"
                disabled={loadingAI || !customDispute.trim()}
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black rounded-xl shadow-lg shadow-amber-500/20 hover:opacity-95 transition-all text-base flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loadingAI ? (
                  <>Analisi suprema in corso...</>
                ) : (
                  <>
                    <Send className="w-5 h-5" /> EMETTI VERDETTO SUPREMO
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* 6. GAME OVER / FINISHED DECK */}
        {gameState === 'gameover' && (
          <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 p-8 sm:p-12 rounded-3xl shadow-2xl text-center">
            <div className="w-20 h-20 bg-amber-500/10 border-2 border-amber-500/30 rounded-3xl flex items-center justify-center mx-auto mb-6 text-amber-400">
              <Trophy className="w-10 h-10" />
            </div>

            <h2 className="text-3xl font-black font-['Space_Grotesk',sans-serif] mb-2">
              Processo Concluso!
            </h2>
            <p className="text-slate-400 mb-6">
              Avete esaurito tutte le carte del mazzo. Come ampiamente previsto, {herName} ha vinto con <span className="text-amber-400 font-bold">{scoreHer} punti</span>, mentre {himName} ha totalizzato ufficialmente <span className="text-rose-400 font-bold">-∞ punti</span> di torto marcio.
            </p>

            <button
              onClick={startGame}
              className="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black rounded-xl shadow-lg shadow-amber-500/20 hover:opacity-95 transition-all text-base flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> GIOCA UN'ALTRA PARTITA
            </button>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="w-full max-w-4xl mx-auto px-4 py-4 text-center border-t border-slate-800/80 text-xs text-slate-500 z-10">
        App-rescindere • Nessun fidanzato è stato maltrattato durante la creazione di questa app (forse).
      </footer>

    </div>
  );
}
