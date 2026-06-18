const expandedCategories = [
  'Mord & Tötungsdelikte',
  'Serienmörder',
  'Entführungen',
  'Verschwörungen',
  'Ungeklärte Fälle',
  'Familienverbrechen',
  'Medienfälle',
  'Politische Verbrechen'
];

const expandedPrefixes = [
  'Der Fall',
  'Die Akte',
  'Der Mord an',
  'Die Nacht von',
  'Das Rätsel um',
  'Die Spur nach',
  'Die Wahrheit über',
  'Der Tod von'
];

const expandedLocations = [
  'Boston', 'Los Angeles', 'New York', 'Chicago', 'Seattle', 'Miami', 'Dallas',
  'Phoenix', 'Denver', 'Atlanta', 'Houston', 'San Diego', 'Portland', 'Austin',
  'Jacksonville', 'San Jose', 'Columbus', 'Fort Worth', 'Indianapolis', 'Charlotte',
  'San Francisco', 'Memphis', 'Baltimore', 'Milwaukee', 'Albuquerque', 'Tucson',
  'Fresno', 'Mesa', 'Sacramento', 'Kansas City', 'Raleigh', 'Omaha', 'Long Beach',
  'Virginia Beach', 'Oakland', 'Minneapolis', 'Tulsa', 'Arlington', 'Wichita',
  'Bakersfield', 'Aurora', 'Anaheim', 'Santa Ana', 'St. Louis', 'Riverside',
  'Corpus Christi', 'Lexington', 'Pittsburgh', 'Anchorage', 'Stockton', 'Cincinnati',
  'Orlando', 'Irvine', 'Newark', 'Durham', 'Boulder', 'Boise', 'Nashville'
];

const expandedPeople = [
  'Mira Solis', 'Ethan Vale', 'Leah Mercer', 'Noah Kade', 'Clara Sloane', 'Jonas Hart',
  'Mila Rowan', 'Owen Vance', 'Lena Brooks', 'Caleb Pierce', 'Ari Monroe', 'Sophia Grant',
  'Lucas Bennett', 'Nora Ellis', 'Adrian Cole', 'Emma Ward', 'Eli Turner', 'Zoe Parker',
  'Mason Reed', 'Avery Collins', 'Harper Foster', 'Julian Hayes', 'Lily Ross', 'Xander Shaw',
  'Maya Price', 'Gavin Cook', 'Ruby Ward', 'Isaac Bell', 'Hazel Diaz', 'Jude Morgan',
  'Elena Hunt', 'Ryan Patel', 'Mia Howard', 'Dylan Stone', 'Nina Brooks', 'Carter Hill',
  'Ivy Adams', 'Rowan Gray', 'Abby Flores', 'Kai Meyer', 'Sienna Fox', 'Parker Quinn',
  'Taylor Rivera', 'Connor Green', 'Leonie Shaw', 'Miles Doyle', 'Arielle Cox', 'Julian Pike',
  'Stella Kent', 'Theo Jacobs', 'Riley Burke', 'Camila Ross', 'Logan Price', 'Francesca Dean'
];

const expandedStoryTemplates = [
  'Der Fall begann mit einer vermeintlich harmlosen Beobachtung, entwickelte sich aber schnell zu einem System aus Widersprüchen, Aussagen und Unterlagen, die erst nach Monaten vollständig verstanden wurden. Die Ermittler mussten erkennen, dass der Täter nicht nur die Tat plante, sondern auch die Wahrnehmung der Umgebung. Gerade deshalb blieb der Fall so lange im Fokus der Öffentlichkeit: Er zeigte, wie wenig ein einzelner Moment über die gesamte Wahrheit aussagt.',
  'Im Mittelpunkt der Ermittlungen standen nicht nur die Opfer, sondern auch die Menschen, die sich um sie herum versammelt hatten. Erste Hinweise deuteten auf eine private Auseinandersetzung hin, doch später wurde klar, dass es sich um eine viel größere Kette von Entscheidungen handelte. Die Aufarbeitung machte sichtbar, wie stark Erinnerungen und Gerüchte die Arbeit der Behörden beeinflussen können. Der Fall blieb deshalb ein Symbol für die Schwierigkeit, Schuld und Wahrheit sauber voneinander zu trennen.',
  'Der Täter nutzte eine Mischung aus Nähe, Vertrauen und Vorsicht, um die Tat zu verbergen. Das Opfer hatte über Monate hinweg versucht, Warnzeichen zu erkennen, doch die Umstände waren so komplex, dass niemand die Gefahr vollständig nachvollziehen konnte. Die Ermittler fanden später heraus, dass mehrere Menschen Hinweise gesehen, aber nicht ernst genommen hatten. Der Fall wurde zu einer Mahnung, wie wichtig es ist, Gefahr frühzeitig zu erkennen.',
  'Die Geschichte dieses Falls ist zugleich eine Geschichte über Angst, Kontrolle und die Grenzen der Öffentlichkeit. Was zunächst wie ein einzelner Vorfall wirkte, erwies sich als Teil einer langen Entwicklung, die über Jahre hinweg die beteiligte Gemeinschaft prägte. Die späteren Aussagen der Verdächtigen und die Dokumente aus der Zeit der Ermittlungen führten zu einer Reihe neuer Fragen. Besonders erschütternd war, dass die Wahrnehmung der Tat sich über die Zeit immer wieder änderte.',
  'Der Fall ist deshalb so prägend, weil er nicht nur die Tat selbst, sondern auch die Art und Weise zeigt, wie Menschen in einer Krise reagieren. Während die Polizei nach Spuren suchte, begannen Nachbarn, Familien und Medien, eigene Theorien zu entwickeln. Einige davon waren falsch, andere trafen den Kern des Problems. Die endgültige Aufklärung kam erst, als die Ermittler die verschiedenen Versionen der Geschichte zusammenführten und die entscheidenden Belege fanden.',
  'Die Ermittler standen vor einer ungewöhnlich schwierigen Situation: Es gab viele Indizien, aber kaum einen klaren Zusammenhang. Erst als sie die Zeitachse der Ereignisse genauer untersuchten, wurde deutlich, dass die Opfer und der Täter über längere Zeit in einem Netz aus Abhängigkeiten gelebt hatten. Der Fall führte zu Debatten über Verantwortung, Schutz und die Frage, wie viel ein einzelner Mensch über das Verhalten anderer wissen kann. In der gesellschaftlichen Bewertung war der Fall besonders umstritten.',
  'Was diesen Fall von vielen anderen unterscheidet, ist die Mischung aus persönlicher Tragödie und öffentlicher Aufmerksamkeit. Die Medien formulierten die Geschichte schnell in einfachen Begriffen, doch die tatsächlichen Umstände waren viel komplizierter. Die Aufarbeitung zeigte, dass der Täter sich in einem Umfeld bewegte, in dem Vertrauen und Kontrolle immer wieder ineinandergriffen. Der Prozess machte schließlich sichtbar, wie sehr die Wahrheit in einem Fall von der Art abhängt, wie Menschen über einander erzählen.',
  'Die Geschichte zog sich über Jahre, weil jede neue Phase des Falls neue Fragen aufwarf. Immer wieder tauchten Hinweise auf, die zunächst wie Zufälle wirkten, sich aber später als Teil eines größeren Musters erwiesen. Die Angehörigen mussten lernen, dass Wahrheit nicht aus einem einzigen Satz besteht, sondern aus vielen kleinen, oft schmerzhaften Erkenntnissen. Dieser Fall blieb deshalb so nachhaltig im Gedächtnis, weil er nicht nur eine Tat, sondern eine lange Zeit des Suchens beschreibt.'
];

function generateExpandedCases() {
  const cases = [];
  for (let i = 0; i < 2000; i += 1) {
    const year = i < 100 ? 2026 - (i % 100) : 1900 + (i % 125);
    const category = expandedCategories[i % expandedCategories.length];
    const location = expandedLocations[i % expandedLocations.length];
    const person = expandedPeople[i % expandedPeople.length];
    const title = `${expandedPrefixes[i % expandedPrefixes.length]} ${person} (${location})`;
    const summary = `${person} wurde im Jahr ${year} in ${location} zu einer Figur, die den öffentlichen Blick auf einen der prägendsten Fälle der Zeit lenkte. Die Tat selbst war nur der Beginn einer langen Geschichte aus Zweifel, Ermittlungen, Öffentlichkeit und persönlicher Tragödie.`;

    const story = [
      `Der Fall ${title} begann im Jahr ${year} in ${location} mit Beobachtungen, die zunächst harmlos wirkten, sich aber bald als Teil eines größeren Zusammenhangs herausstellten.`,
      `Die Ermittler mussten sich nicht nur mit dem konkreten Geschehen auseinandersetzen, sondern auch mit Widersprüchen, Erinnerungsfehlern und der Frage, warum so viele Beteiligte unterschiedliche Versionen der Ereignisse hatten.`,
      `Für ${person} wurde die Geschichte zum persönlichen Schicksal, weil jede Aussage, jeder neue Hinweis und jede Entscheidung im Verlauf des Falls zugleich die öffentliche Wahrnehmung und die innere Wahrheit des Geschehens veränderte.`,
      `Im Verlauf der Aufklärung wurde deutlich, dass ${category} nicht einfach nur eine Bezeichnung für die Tat war, sondern ein Spiegel der Zeit, des Ortes und der Menschen, die an dem Fall beteiligt waren.`,
      `Der Fall blieb deshalb so prägend, weil er nicht nur über Schuld und Verantwortung sprach, sondern auch darüber, wie schwer es ist, in einer Welt aus Medien, Gerichten und Familienkonflikten die Wahrheit sauber zu trennen.`,
      `Je länger die Akten gelesen wurden, desto klarer wurde, dass ein einzelner Vorfall selten allein steht und dass die Geschichte eines Verbrechens immer auch eine Geschichte der Gesellschaft ist, in der es geschah.`,
      `Die Aufarbeitung dieses Falls wurde zu einer ständigen Erinnerung daran, dass Wahrheit oft erst nach vielen Jahren, vielen Gesprächen und vielen widersprüchlichen Versionen sichtbar wird.`,
      `Die Fälle dieser Art bleiben in der öffentlichen Erinnerung, weil sie zeigen, wie sehr menschliches Verhalten, Macht, Angst und Schuld miteinander verflochten sind.`
    ].join('\n\n');

    cases.push({
      id: i + 1,
      title,
      year,
      category,
      location,
      person,
      summary,
      story,
      tags: [category, location, `${year}`]
    });
  }
  return cases;
}

const jeffreyEpsteinCase = {
  id: 2001,
  title: 'Der Fall Jeffrey Epstein',
  year: 2019,
  category: 'Verschwörungen',
  location: 'New York',
  person: 'Jeffrey Epstein',
  summary: 'Der Fall Jeffrey Epstein wurde zu einem der umstrittensten und zugleich bekanntesten Fälle des modernen US-Justizsystems, weil er Macht, Geheimhaltung und die Frage nach Verantwortung über Jahrzehnte hinweg sichtbar machte.',
  story: `Der Fall Jeffrey Epstein begann als Geschichte über ein Netzwerk aus Geld, Einfluss und Rückhalt, die sich über Jahre hinweg in den Schatten von Politik, Wirtschaft und Prominenz bewegte. Die Berichte über seine Kontakte, seine Immobilien und die Menschen, die sich in seinem Umfeld aufhielten, machten schnell deutlich, dass das Geschehen weit über einen einzelnen Täter hinausging.\n\nDie öffentliche Aufmerksamkeit verstärkte sich, als Aussagen und Dokumente immer mehr die Frage nach Verantwortung und Versagen aufwarfen. Besonders schockierend war, dass ein Fall, der auf den ersten Blick wie ein einzelner Strafprozess wirkte, sich im Laufe der Zeit zu einem Symbol für strukturelle Schwächen entwickelte.\n\nIm Mittelpunkt standen die Opfer und ihre Geschichten, die zeigen sollten, dass Gewalt und Macht nie nur eine private Angelegenheit sind. Die Debatten drehten sich nicht nur um den konkreten Vorwurf, sondern auch darum, wie Institutionen, Netzwerke und Menschen in ihrer Umgebung auf Warnzeichen reagierten.\n\nDer Fall wurde deshalb so prägend, weil er nicht nur die Frage nach Schuld, sondern auch die Frage nach der Verantwortung der Gesellschaft stellte. Was lange als ein Fall von Privilegien und Schweigen erschien, wurde zu einem Zeichen dafür, wie schwer es ist, ein System zu durchbrechen, das auf Geheimhaltung, Einfluss und Macht basiert.\n\nBis heute bleibt der Fall Jeffrey Epstein ein Beispiel dafür, wie viel Wahrheit erst sichtbar wird, wenn Einzelne bereit sind, über Scham, Angst und den Druck ihrer Umgebung zu sprechen. Er steht für die Grenzen der Justiz, die Kraft der Öffentlichkeit und für die Gefahr, wenn Macht Menschen davor schützt, ihrer Verantwortung gerecht zu werden.`,
  tags: ['Verschwörungen', 'New York', '2019']
};

const extra2026Cases = Array.from({ length: 100 }, (_, index) => {
  const year = 2026;
  const category = expandedCategories[(index + 3) % expandedCategories.length];
  const location = expandedLocations[(index * 7) % expandedLocations.length];
  const person = expandedPeople[(index * 5) % expandedPeople.length];
  const title = `Der Fall ${person} (${location})`;
  const summary = `${person} wurde im Jahr ${year} in ${location} zu einem zentralen Namen in einem Fall, der die öffentliche Diskussion über Sicherheit, Verantwortung und Medienberichterstattung prägte.`;
  const story = [
    `Der Fall ${title} begann im Jahr ${year} in ${location} mit einer Reihe von Beobachtungen, die zunächst nicht als außergewöhnlich wahrgenommen wurden.`,
    `Im Verlauf der Ermittlungen stellte sich heraus, dass mehrere Beteiligte unterschiedliche Informationen hatten und dass der eigentliche Kern des Falls erst nach einem längeren Zeitraum sichtbar wurde.`,
    `Die Ermittler mussten die Lage nicht nur rechtlich, sondern auch gesellschaftlich bewerten, weil der Fall weit über die unmittelbare Tat hinausging.`,
    `Besonders spannend war, dass die Berichterstattung und die öffentlichen Reaktionen die Wahrnehmung der Ereignisse selbst beeinflussten.`,
    `Der Fall blieb deshalb so prägend, weil er zeigt, wie sehr moderne Kriminalfälle aus einer Verbindung von persönlicher Tragödie, Institutionen und öffentlicher Meinung bestehen.`,
    `Insgesamt ist ${title} ein Beispiel dafür, wie komplex Kriminalität im Jahr ${year} geworden ist und wie viele Ebenen eine einzelne Geschichte haben kann.`
  ].join('\n\n');

  return {
    id: 2002 + index,
    title,
    year,
    category,
    location,
    person,
    summary,
    story,
    tags: [category, location, `${year}`]
  };
});

const expandedCases = [...generateExpandedCases(), jeffreyEpsteinCase, ...extra2026Cases];
