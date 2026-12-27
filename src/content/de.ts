import { site } from '../config/site'

export const scenes = [
  { id: 'auftakt', index: '01', label: 'Auftakt', place: 'Hügelkette' },
  { id: 'haltung', index: '02', label: 'Haltung', place: 'Streuobstwiese' },
  { id: 'leistung', index: '03', label: 'Leistung', place: 'Bach im Tal' },
  { id: 'ablauf', index: '04', label: 'Ablauf', place: 'Nebel zieht auf' },
  { id: 'beispiele', index: '05', label: 'Beispiele', place: 'Nebel im Tal' },
  { id: 'kontakt', index: '06', label: 'Kontakt', place: 'Weg zum Turm' },
] as const

export const nav = [
  { href: '#haltung', label: 'Haltung' },
  { href: '#leistung', label: 'Leistung' },
  { href: '#ablauf', label: 'Ablauf' },
  { href: '#beispiele', label: 'Beispiele' },
  { href: '#kontakt', label: 'Kontakt' },
] as const

export const copy = {
  skip: 'Zum Inhalt springen',
  menuOpen: 'Menü öffnen',
  menuClose: 'Menü schließen',
  heroKicker: 'Arbeitsname · KI-Agentur',
  heroTitle: site.name,
  heroLead: site.tagline,
  heroBody:
    'Für Unternehmen, die KI gründen oder ausbauen. Wir klären den Schnitt, bauen eigene Agenten und bringen die Umsetzung in den Alltag — mit Datenlage, Freigaben und klaren Verantwortlichkeiten.',
  heroPrimary: 'Gespräch beginnen',
  heroSecondary: 'Leistungen ansehen',
  stanceKicker: 'Haltung',
  stanceTitle: 'Zuerst der Schnitt. Dann das Modell.',
  stanceBody:
    'Wir starten nicht mit einem Werkzeug, sondern mit der Arbeit, die heute stockt: Übergaben, Nachfragen, Freigaben, wiederkehrende Prüfung. Was sich nicht sauber beschreiben lässt, automatisieren wir nicht.',
  stancePoints: [
    {
      title: 'Ein Vorhaben, kein Programmheft',
      text: 'Jedes Mandat beginnt mit einem Anwendungsfall, der im Alltag prüfbar ist.',
      icon: '/illustrationen/icons/icon-huegel.png',
    },
    {
      title: 'Menschen bleiben in der Freigabe',
      text: 'Agenten bereiten vor. Entscheidung und Verantwortung bleiben bei Ihrem Team.',
      icon: '/illustrationen/icons/icon-streuobst.png',
    },
    {
      title: 'Quellen vor Behauptung',
      text: 'Antworten und Entwürfe hängen an Ihren Unterlagen, nicht an allgemeinem Modellwissen.',
      icon: '/illustrationen/icons/icon-tanne.png',
    },
  ],
  serviceKicker: 'Leistung',
  serviceTitle: 'Vier Arbeiten. Ein durchgängiger Faden.',
  serviceIntro:
    'Strategie ohne Umsetzung bleibt Folie. Umsetzung ohne Schnitt erzeugt neue Nebenarbeit. Wir halten beides zusammen.',
  services: [
    {
      index: '01',
      title: 'Strategie',
      text: 'Anwendungsfälle ordnen, Datenlage prüfen, entscheiden, was bleibt, was wartet und was gebaut wird.',
      icon: '/illustrationen/icons/icon-huegel.png',
    },
    {
      index: '02',
      title: 'Eigene Agenten',
      text: 'Assistenten mit Zugriff auf Ihre Quellen, Ihre Sprache und Ihre Freigaberegeln — nicht auf ein offenes Chatfenster.',
      icon: '/illustrationen/icons/icon-dorf.png',
    },
    {
      index: '03',
      title: 'Automatisierung',
      text: 'Abläufe zwischen Postfach, Fachsystem und Tabelle, die heute von Hand laufen und dabei Zeit und Fehler erzeugen.',
      icon: '/illustrationen/icons/icon-bach.png',
    },
    {
      index: '04',
      title: 'Umsetzung',
      text: 'Schnittstellen, Tests, Übergabe und ein Betrieb, den Ihr Team versteht und weiterführen kann.',
      icon: '/illustrationen/icons/icon-aussichtsturm.png',
    },
  ],
  processKicker: 'Ablauf',
  processTitle: 'Ein Projekt in vier klaren Akten.',
  processIntro:
    'Kein offenes Labor. Jede Phase hat ein Ergebnis, das Sie ansehen und stoppen können.',
  steps: [
    {
      index: '01',
      title: 'Lagebild',
      text: 'Prozesse, Systeme, Engpässe und Risiken. Wir hören zu, lesen mit und halten fest, wo Arbeit wirklich hängt.',
    },
    {
      index: '02',
      title: 'Schnitt',
      text: 'Ein Vorhaben mit klarem Anfang und klarem Ende. Was nicht zum Schnitt gehört, bleibt draußen.',
    },
    {
      index: '03',
      title: 'Bau',
      text: 'Agent, Anbindung und Prüfpfad. Sie sehen Zwischenstände an echten Vorgängen, nicht an Demos.',
    },
    {
      index: '04',
      title: 'Betrieb',
      text: 'Schulung, Messung im Alltag, Nachschärfen. Übergabe erst, wenn Ihr Team den Ablauf tragen kann.',
    },
  ],
  proofKicker: 'Beispiele',
  proofTitle: 'Szenen, keine Referenzen.',
  proofIntro:
    'Die folgenden Blöcke sind illustrativ. Sie zeigen, wie ein Schnitt aussehen kann — ohne Kundennamen, ohne Logos, ohne Kennzahlen, die als Tatsache gelten sollen.',
  proofBadge: 'Illustratives Beispiel',
  proofs: [
    {
      index: 'A',
      title: 'Angebotsteams',
      cut: 'Der Schnitt',
      cutText:
        'Angebote entstehen aus alten Dateien, Rückfragen und Bauchgefühl. Der Agent schlägt Entwürfe aus vorhandenen Unterlagen vor.',
      build: 'Was gebaut würde',
      buildText:
        'Ein interner Assistent mit Zugriff auf freigegebene Angebote, Preisregeln und Leistungsbeschreibungen. Versand bleibt beim Menschen.',
      stay: 'Was bleibt',
      stayText: 'Preis, Zusage und Kundenstimme. Der Agent schreibt vor, er schließt nicht ab.',
    },
    {
      index: 'B',
      title: 'Rechnungseingang',
      cut: 'Der Schnitt',
      cutText:
        'Eingehende Rechnungen werden vorsortiert, Abweichungen markiert, Standardfälle für die Buchung vorbereitet.',
      build: 'Was gebaut würde',
      buildText:
        'Eine Automatisierung zwischen Postfach und Fachsystem mit klaren Ausnahmen: unleserlich, abweichend, unbekannt.',
      stay: 'Was bleibt',
      stayText: 'Jede Ausnahme und jede Buchung über einem festgelegten Rahmen geht an eine Person.',
    },
    {
      index: 'C',
      title: 'Internes Onboarding',
      cut: 'Der Schnitt',
      cutText:
        'Neue Kolleginnen und Kollegen stellen dieselben Fragen zu Zugängen, Abläufen und Zuständigkeiten.',
      build: 'Was gebaut würde',
      buildText:
        'Ein Frage-Antwort-Agent auf internen Leitfäden, mit Quellenangabe zu jedem Absatz.',
      stay: 'Was bleibt',
      stayText: 'Personalentscheidungen, Rechtevergabe und alles, was nicht in den Leitfäden steht.',
    },
  ],
  contactKicker: 'Kontakt',
  contactTitle: 'Der nächste Schnitt beginnt mit einem Gespräch.',
  contactBody:
    'Schreiben Sie, wo KI-Arbeit bei Ihnen entstehen oder wachsen soll. Wir antworten mit einem ersten Lagebild, nicht mit einem Paketpreis.',
  contactPending:
    'Eine öffentliche Kontaktadresse ist noch nicht hinterlegt. Bis dahin können Sie die Nachricht kopieren und intern weitergeben.',
  formName: 'Name',
  formCompany: 'Unternehmen',
  formEmail: 'E-Mail',
  formIntent: 'Vorhaben',
  formIntentFound: 'KI-Arbeit gründen',
  formIntentScale: 'Bestehende KI-Arbeit skalieren',
  formIntentUnsure: 'Noch offen',
  formMessage: 'Worum es geht',
  formSubmit: 'Nachricht vorbereiten',
  formCopy: 'Nachricht kopieren',
  formCopied: 'Nachricht kopiert.',
  formCopyFailed: 'Kopieren hat nicht geklappt. Der Text steht unten zum Markieren.',
  formMailOpened: 'Ihr E-Mail-Programm sollte sich mit der Nachricht öffnen.',
  formRequired: 'Bitte füllen Sie die Pflichtfelder aus.',
  formInvalidEmail: 'Bitte eine gültige E-Mail-Adresse angeben.',
  footerNote: 'Arbeitsname, bis der endgültige Name feststeht.',
  footerRights: `© ${new Date().getFullYear()} ${site.name}`,
} as const
