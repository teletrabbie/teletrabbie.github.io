const siteSentences = [
  "Catch your D! Catch your D! Catch your D!",
  "Positioniere dich als Dump möglichst im 45° Winkel mit klaren Cuts in 90° nach vorn oder auf Bruchsseite.",
  "Geniesse jeden Moment auf und neben dem Feld.",
  "Aktive Körperspannung und Angriffsposition bis in die Fingerspitzen.",
  "Denke und handle wie ein Elite-Spieler.",
  "Ultimate ist und bleibt ein Teamsport.",
  "Mein Handeln oder Unterlassen hat Einfluss auf das Team. Das gilt im positiven und/oder negativen Sinne.",
  "Sei aktiv auf dem Feld, aber nicht unnötig aktivistisch, sonst störst Du die guten Aktionen deiner Mitspieler.",
  "Orientierung auf dem Feld: wo ist Disc? Wo ist Gegenspieler? Was machen Mitspieler?",
  "Ich bin noch nicht an meine Grenzen angekommen. Denke dabei langfristig und riskiere keine Verletzungen.",
  "Sinnvolle, aktive Unterstützung an Sideline.",
  "In D: bleibt hart am Gegner dran. Du musst immer Doppelt so viel arbeiten, wie die Angreifer.",
  "In D: ich kann die ersten 2-3 Sekunden etwas poachy stehen (beim Dump), aber danach wieder enger, um einfachen Reset zu verhindern.",
  "In D: dauerhaftes und SEHR aktives Orbitting, um proaktiv den gefährdeten Raum zu schützen.",
  "In D: ich muss immer agieren statt nur reagieren und den Gegner nach und nach nerven/zermürben.",
  "in D: achte darauf, dass du die tiefen Angebote nicht ermöglichst. Lieber den Under erlauben, statt einen einfachen Punkt zu kassieren.",
  "in D: bei tiefen Angeboten des Gegner und gutem Werfer wirklich mit 100% Vollgas hinterher gehen und den einfachen Under-Cut durch gute Positionierung verhindern.",
  "In O: wo werden sich demnächst gute Räume zum angreifen ergeben?",
  "In O: bereite einen Cut vor (z.B. mit leichtem Shiften oder auf den Gegner zulaufen).",
  "In O: verzögere den Lauf oder ändere mal die Geschwindigkeit.",
  "Handling: wo möchte Runner die Scheibe gern hin haben?",
  "Handling: Speedcheck und Fokus auf Runner.",
  "Handling: Fakes und Ausfallschritte sind extrem wichtig.",
  "Handling: schneller Snapp/Release der Disc.",
  "Handling: flexibel bleiben.",
  "Handling: bei BEdarf wegfaken und Dump auslösen.",
  "Handling: verarsche den Mark, denn er sieht den Runner und dessen Laufrichtung nicht.",
  "Nutze die Lefties als Superpower.",
  "Trau dich die Insides auf Bruchseite, denn du kannst das.",
  "Give and go mit gleichgesinnten durchziehen.",
  "Deine Motivation und Spirit ist wichtig fürs ganze Team und kann dies hochziehen.",
  "Fast Breaks nutzen, wenn es sinnvoll erscheint und mind. ein anderer Spieler mitmacht.",
  "Positionierung im O-Luftkampf: boxe den Gegner so aus, dass du die Disc vor dir fangen kannst.",
  "Positionierung im D-Luftkampf: positioniere dich so, dass du mit Anlauf von hinten/seite zur Disc springen kannst.",
  "Jedes Mal ein klein wenig besser trainieren und spielen erhöht langfristig die Gesamtleistung",
  "Mentaler Fokus: sei immer konzentriert.",
  "Schaue die Disc ganz genau an, bis sie sicher in der eigenen Hand ist.",
  "Selbst wenn etwas schiefgeht: nicht ärgern, sondern cool bleiben und/oder harte D spielen.",
  "Spiele den ersten sicheren Pass.",
  "Wenn ich bereits Backhand stehe, dann mache einen grösseren Ausfallschritt und/oder variiere die Höhe des Abwurfes.",
  "Als Alternative zum Inside/Around kommt noch der High-Release in Frage (Achtung: Vorhand ist nicht leicht).",
  "Kurzer 4 Schritt Anlauf beim Pull und 90% Power ist meist besser als ein unkontrollierter Wurf.",
  "Für den Pull die Hand leicht mehr anwinkeln.",
  "Zum Fangen des Pulls (oder zum Festhalten auf dem Boden) schnell aufstellen/positionieren.",
  "Ab- und zu mal kurz warten und beobachten.",
  "Nimm Blickkontakt zum Werfer oder Fänger auf und halte ihn.",
  "Ab einem gewissen Level ist leichter Körpereinsatz recht normal, denn ich muss meinen Raum/Position verteidigen."
];

function getRandomSentence() {
  const randomIndex = Math.floor(Math.random() * siteSentences.length);
  return siteSentences[randomIndex];
}

document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("random-sentence");

  if (target) {
    target.textContent = getRandomSentence();
  }
});
