// Content audited from https://www.gorow.gr/ on 2026-08-23.
// Every string below is sourced verbatim from the live site — no invented
// business data, services, numbers, or claims. Where the source page has no
// content (e.g. Payment/Shipping methods), that is recorded explicitly
// rather than filled in.

export const brand = {
  name: "GoRow",
  fullName: "Gorow – Sport Studio Βόλος",
  location: "Βόλος",
  copyright: "Copyright 2019 Gorow",
  metaDescription:
    "Σε εμάς θα βρείτε σε προγράμματα ότι τελευταίο κυκλοφορεί στο χώρο του fitness. Indoor Rowing, Indoor Cycling, ErgAthlon, Crossfit, Functional, TRX, Let's Band's Glute and Core Bootcamp, Sprint, Pilates, Gymnastics",
};

export const bookingUrl = "https://booking.gorow.gr/index.php";
export const bookingPilatesUrl = "https://booking.gorow.gr/";

export const contact = {
  addressLine1: "Χατζηαργύρη 70 (όπισθεν δικαστηρίων)",
  addressLine2: "Βόλος, 38221",
  addressShort: "Χατζηαργύρη 70, Βόλος, 38221",
  phone: "2421 025032",
  phoneCompact: "2421025032",
  phoneHref: "tel:+3024210025032",
  email: "info@gorow.gr",
  emailHref: "mailto:info@gorow.gr",
};

export const social = {
  facebook: "https://www.facebook.com/GoRowperformance/",
  // The live site's Twitter/Pinterest/Instagram icons link to the generic
  // platform homepages, not GoRow-specific profiles — preserved as-is.
  twitter: "https://twitter.com/",
  pinterest: "https://www.pinterest.com/",
  instagram: "https://www.instagram.com/",
};

export type NavLink = { label: string; href: string };

export const navItems: NavLink[] = [
  { label: "Αρχική", href: "/" },
  { label: "Παροχές", href: "/paroxes" },
  { label: "Πρόγραμμα", href: "/programma" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Επικοινωνία", href: "/epikoinonia" },
];

// Preserved exactly as on the live site: a legacy CMS login/account link,
// not rebuilt as part of this redesign (see project notes).
export const accountLink = {
  label: "Είσοδος - Εγγραφή",
  href: "https://www.gorow.gr/login.php",
};

export const legalLinks: NavLink[] = [
  { label: "Όροι Χρήσης", href: "/oroi-xrisis" },
  { label: "Τρόποι Πληρωμής", href: "/tropoi-pliromis" },
  { label: "Τρόποι Αποστολής", href: "/tropoi-apostolis" },
  { label: "Πολιτική Απορρήτου και Cookies", href: "/politiki-aporritou-kai-cookies" },
];

export const usefulLinks: NavLink[] = [
  { label: "Εγγραφή", href: "/eggrafi" },
  { label: "Site Map", href: "/site-map" },
];

export const infoLinks: NavLink[] = [
  { label: "Workout of the day", href: "/workout-of-the-day" },
  { label: "Ημερολόγιο Μαθημάτων", href: bookingUrl },
  ...legalLinks,
];

// ---------------------------------------------------------------------------
// Homepage hero — the live site runs a 3-slide carousel with these exact
// slides (headline, hashtag, tagline, CTA).
// ---------------------------------------------------------------------------

export type HeroSlide = {
  id: string;
  headline: string;
  hashtag: string;
  tagline: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "hyrox",
    headline: "Hyrox",
    hashtag: "#HYROX",
    tagline: "Χτίσε δύναμη και αντοχή με τον πιο αποτελεσματικό τρόπο Hybrid προπόνησης.",
    ctaLabel: "Book your seat",
    ctaHref: bookingUrl,
    image: "/images/hero1.jpg",
  },
  {
    id: "wod",
    headline: "WOD",
    hashtag: "#JOINTHETEAM",
    tagline:
      "Πέτυχε το στόχο σου, βελτίωσε την υγεία σου, χάσε βάρος με τον πιο πολύπλευρο τρόπο γυμναστικής που θα σου αλλάξει τη ποιότητα ζωής σου",
    ctaLabel: "Book your seat",
    ctaHref: bookingUrl,
    image: "/images/hero2.jpg",
  },
  {
    id: "glute-core",
    headline: "Glute and Core Bootcamp",
    hashtag: "#JOINTHECREW",
    tagline:
      "Θέλεις σμιλεμένους γλουτούς και κοιλιακούς; Το Glute and Core Bootcamp της Let's Bands είναι αυτό που πραγματικά ζητάς",
    ctaLabel: "Book your seat",
    ctaHref: bookingPilatesUrl,
    image: "/images/hero3.jpg",
  },
];

// Icon strip shown on the homepage under the hero — exactly the 7 items
// present there (a different, overlapping set from the full Παροχές list).
export type HomeServiceIcon = { title: string; icon: string };

export const homeServiceIcons: HomeServiceIcon[] = [
  { title: "Pilates Reformer (Personal)", icon: "/images/icon-pilates.png" },
  { title: "HYROX", icon: "/images/icon-hyrox.jpg" },
  { title: "Rowing", icon: "/images/icon-rowing.png" },
  { title: "Boxing", icon: "/images/icon-boxing.png" },
  { title: "TRX", icon: "/images/icon-trx.png" },
  { title: "Functional", icon: "/images/icon-functional.png" },
  { title: "H.i.i.t", icon: "/images/icon-hiit.png" },
];

export type ValueProp = { title: string; description: string; ctaLabel: string };

export const valueProps: ValueProp[] = [
  {
    title: "Innovation",
    description:
      "Η προσέγγισή μας στην άσκηση, με βάση το επίπεδο του κάθε ασκούμενου και μέσω των πιο καινοτόμων προγραμμάτων, θα επιτρέψει να αυξήσετε τη φυσική σας κατάσταση σταδιακά μέχρι και σε υψηλά επίπεδα.",
    ctaLabel: "Book your seat",
  },
  {
    title: "Motivation",
    description:
      "Στη καρδιά του Βόλου ανακαλύψτε το πιο εξοπλισμένο sport studio, δίνοντας σας κίνητρο ώστε να απολαύσετε πλήρως τη συνεδρία σας.",
    ctaLabel: "Book you seat",
  },
  {
    title: "Results",
    description:
      "Μέσω της προπονητικής μεθόδου που χρησιμοποιούμε, με στοχευμένο προγραμματισμό, συνέπεια και έναν υγιεινό τρόπο ζωής θα βελτιώσετε την υγεία σας και την εμφάνισή σας απο τις πρώτες κιόλας εβδομάδες.",
    ctaLabel: "Book you seat",
  },
];

// ---------------------------------------------------------------------------
// Services (Παροχές) — 9 services listed on the live /paroxes-w-11011.html
// page, each with its own detail page.
// ---------------------------------------------------------------------------

export type Service = {
  id: string;
  slug: string;
  title: string;
  eyebrow?: string;
  description: string[];
  ctaLabel?: string;
  ctaHref?: string;
  icon?: string;
};

export const services: Service[] = [
  {
    id: "engine-room-virtual",
    slug: "engine-room-virtual",
    title: "Engine Room Virtual",
    eyebrow: "Build your engine",
    description: [
      "(Cycling, Rowing, ErgAthlon): Οτι πιο ακριβές και πλήρες υπάρχει αυτή τη στιγμή στο χωρο του fitness επάνω στην αερόβια άσκηση, με τα κορυφαία μηχανήματα της Concept2 και της Keiser.",
      "Ride vs Row, Indoor Rowing, Indoor cycling, ErgAthlon με μέτρηση watts για απόλυτη ακρίβεια στην καύση του λίπους και το χτίσιμο της αντοχής. Διατίθεται με τη μορφή virtual reality για έμπνευση και διασκέδαση.",
    ],
    ctaLabel: "Book your seat",
    ctaHref: "https://www.gorow.gr/imerologio-mathimaton-w-71696.html?mathima=8&topothesia=0&ekpedevtis=0",
    icon: "/images/icon-rowing.png",
  },
  {
    id: "wod",
    slug: "wod",
    title: "WOD",
    eyebrow: "Join the team",
    description: [
      "Το Wod θα μπορούσε να θεωρηθεί ένα πρόγραμμα lifestyle, που χαρακτηρίζεται απο ασφαλή, αποτελεσματική άσκηση και υγιή διατροφή. Με το Wod μπορείτε να πετύχετε οποιονδήποτε στόχο, να βελτιώσετε την υγεία σας, να χάσετε βάρος και να έχετε γενικά μια καλύτερη απόδοση παντού. Το πρόγραμμα απευθύνεται σε όλους, άτομα που ξεκινάνε την άσκηση τώρα και άτομα που θεωρούνται έμπειρα στο χώρο της άσκησης.",
    ],
    ctaLabel: "Book your seat",
    ctaHref: bookingUrl,
    icon: "/images/icon-hiit.png",
  },
  {
    id: "functional",
    slug: "functional",
    title: "Functional",
    description: [
      "Το functional training είναι είδος γυμναστικής χωρίς πληθώρα μηχανημάτων και εξοπλισμού. Παλαιότερα αυτού του είδους η άσκηση χρήσιμοποιούνταν για αποκατάσταση τραυματισμών αλλά πλέον έχει γίνει τρόπος ζωής σε πολλούς αθλητές και σε άτομα που θέλουν να βελτιώσουν την κίνηση στην καθημερινότητα τους. Περιλαμβάνει εξοπλισμό όπως TRX, kettlebells, μπάλες γυμναστικής, ασκήσεις με το βάρος του σώματος, έλκηθρο ταχύτητας και πολλά αλλα. Συνοπτικά θα λέγαμε οτι το functional training είναι απο τα πιο αξιόπιστα προγράμματα άσκησης και μπορεί να χρησιμοποιηθεί απο τον καθένα ανεξαρτήτως ηλικίας, βάρους, φύλου χωρίς να διατρέχει κίνδυνο τραυματισμού.",
    ],
    ctaLabel: "Book your seat",
    ctaHref: bookingUrl,
    icon: "/images/icon-functional.png",
  },
  {
    id: "trx",
    slug: "trx",
    title: "TRX",
    description: [
      "Πρόγραμμα με ιμάντες αιώρησης που χρησιμοποιούν του βάρος του σώματος για ενδυνάμωση χωρίς τραυματισμούς. Μάθε να ελέγχεις πλήρως το σώμα σου και ιδιαίτερα τον κορμό σου χρησιμοποιώντας απο απλές έως και ιδιαίτερα απαιτητικές ασκήσεις με τη βοήθεια των ιμαντων TRX.",
    ],
    ctaLabel: "Book your seat",
    ctaHref: bookingUrl,
    icon: "/images/icon-trx.png",
  },
  {
    id: "glute-core-bootcamp",
    slug: "lets-bands-glute-and-core-bootcamp",
    title: "Let's bands Glute and core Bootcamp",
    description: [
      "Άσκηση με ελαστικές αντιστάσεις απο την πλέον κορυφαία let's bands σε αποκλειστικότητα στο GoRow. Σύσφιξη, γράμμωση και ενδυνάμωση γλουτών, κοιλιακών και μηρών με συγκεκριμένα προγράμματα απο την εταιρεία για το επιθυμητό αποτέλεσμα κάθε γυναίκας.",
    ],
    ctaLabel: "Book your seat",
    ctaHref: bookingUrl,
  },
  {
    id: "boxing",
    slug: "boxing",
    title: "Boxing",
    description: [
      "Χτίσε το μυαλό ενός μποξέρ μέσω της εκπαίδευσης που βασίζεται στις βασικές αρχές του μποξ. Φτιάξε την τέλεια φυσική κατάσταση μαθαίνοντας αυτοάμυνα και αυξάνοντας τις αντοχές σου.",
    ],
    ctaLabel: "Book your seat",
    ctaHref: bookingUrl,
    icon: "/images/icon-boxing.png",
  },
  {
    id: "weightlifting",
    slug: "weightlifting",
    title: "Weightlifting",
    description: [
      "Μάθε τα πάντα επάνω στην άρση βαρών με την σωστή εκτέλεση της τεχνικής υπό την καθοδήγηση των έμπειρων προπονητών μας. Ελάττωσε την πιθανότητα τραυματισμού, αύξησε την απόδοση σου, πετυχαίνοντας μεγάλες επιδόσεις που θα σε βοηθήσουν να γίνεις καλύτερος στα workouts.",
    ],
    ctaLabel: "Book your seat",
    ctaHref: bookingUrl,
  },
  {
    id: "pilates",
    slug: "pilates",
    title: "Pilates",
    description: [
      "Το Pilates είναι ένα σύστημα φυσικής κατάστασης που αναπτύχθηκε στις αρχές του 20ου αιώνα απο τον Joseph Pilates απο όπου και πήρε το όνομα του. Εφαρμόζεται παγκοσμίως απο χιλιάδες εκπαιδευτές και εκατομμύρια ασκούμενους και υποστηρίζεται οτι η συγκεκριμένη μέθοδος βελτιώνει την ισορροπία και ανακουφίζει απο τους πόνους στη πλάτη και στη μέση. Η τακτική άσκηση με το pilates μπορεί να βοηθήσει στη μυική ρύθμιση σε υγιείς ενήλικες σε σύγκριση με μη υγιή άτομα.",
    ],
    ctaLabel: "Book your seat",
    ctaHref: bookingPilatesUrl,
    icon: "/images/icon-pilates.png",
  },
  {
    id: "yoga",
    slug: "yoga-soon",
    title: "Yoga (soon)",
    description: [],
  },
];

// ---------------------------------------------------------------------------
// FAQ — verbatim Q&A from /faq-w-90383.html
// ---------------------------------------------------------------------------

export type FaqItem = { question: string; answer: string };

export const faqItems: FaqItem[] = [
  {
    question: "Τι χρειάζεται να έχω μαζί μου;",
    answer:
      "Θα χρειαστεί να έχετε μαζί σας πάντοτε μια πετσέτα για λόγους υγιεινής, όπως επίσης θα προτιμούσαμε να έχετε ένα ζευγάρι καθαρά παπούτσια μόνο για τον χώρο του γυμναστηρίου.",
  },
  {
    question: "Τι είδους γυμναστικής προσφέρετε;",
    answer:
      "Σε εμάς θα βρείτε σε προγράμματα ότι τελευταίο κυκλοφορεί στο χώρο του fitness. Crossfit, Functional, H.I.I.T, Boxing, Indoor Rowing, Indoor Cycling, TRX, Let's Band's Glute and Core Bootcamp, Pilates είναι μερικά απο αυτά, που σε συνδυασμό με το άψογα καταρτισμένο προσωπικό μας θα φτάσετε πιο γρήγορα και διασκεδαστικά τον στόχο που έχετε θέσει.",
  },
  {
    question: "Τι συμβαίνει αν έχω αργήσει να προσέλθω στο τμήμα;",
    answer:
      "Τα τμήματα ξεκινάμε απο 3' έως και 5' μετά την αναγραφόμενη ώρα. Εάν αργήσετε σε κάποιο τμήμα, συνεχίζετε απο το σημείο που βρίσκεται η ομάδα.",
  },
  {
    question: "Δεν έχω κάνει έντονη άσκηση. Θα μπορέσω να ανταπεξέλθω;",
    answer:
      "Βεβαίως και μπορείτε. Τα προγράμματα μας ειναι κλιμακούμενα και προσιτά για τον καθένα. Μπορείτε να προπονηθείτε στον δικό σας ρυθμό με ασφάλεια.",
  },
  {
    question: "Πως μπορώ να κλείσω τη θέση μου;",
    answer:
      "Μπορείτε να κλείσετε τη θέση είτε ηλεκτρονικά στο www.gorow.gr είτε τηλεφωνικά στο 2421025032",
  },
  {
    question: "Μπορώ να αγοράσω μια μεμονομένη προπόνηση;",
    answer: "Βεβαίως. Μπορείτε να αγοράζετε μεμονωμένες προπονήσεις χωρίς περιορισμούς.",
  },
  {
    question: "Πρέπει να ακυρώνω τη θέση μου αν δεν προσέλθω στο τμήμα;",
    answer:
      "Για την καλύτερη λειτουργία των τμημάτων το καλύτερο θα ήταν να ακυρώνετε τη θέση σας για να δώσετε τη δυνατότητα σε κάποιον άλλον να την εκμεταλλευτεί.",
  },
  {
    question: 'Μπορώ να "παγώσω" τη συνδρομή μου;',
    answer: 'Πάγωμα της συνδρομής γίνεται μόνο για λόγους υγείας με χαρτί απο γιατρό του νοσοκομείου.',
  },
  {
    question: "Τι κάνω όταν λήξει η συνδρομή μου;",
    answer:
      "Η συνδρομή σας ανανεώνεται ΑΥΤΟΜΑΤΑ την ίδια ημερομηνία κάθε μήνα (που είναι η ημερομηνία που η συνδρομή ανανεώθηκε πρώτη φορά) εκτός αν ειδοποιήσετε τη ρεσεψιόν του gorow οτι θα κάνετε διακοπή της συνδρομής σας.",
  },
];

// ---------------------------------------------------------------------------
// Contact page
// ---------------------------------------------------------------------------

export const contactPage = {
  title: "Επικοινωνία",
  formTitle: "Φόρμα Επικοινωνίας",
  fields: {
    name: "Ονοματεπώνυμο",
    email: "Email",
    phone: "Τηλέφωνο",
    message: "Μήνυμα",
  },
  captcha: { question: "9 + 5", label: "Για λόγους ασφαλείας πληκτρολογήστε το αποτέλεσμα" },
  privacyConsent: "Αποδέχομαι την Πολιτική Απορρήτου",
  submitLabel: "Αποστολή",
};

// ---------------------------------------------------------------------------
// Blog — a single real post is published on the live site.
// ---------------------------------------------------------------------------

export type BlogPost = {
  slug: string;
  title: string;
  intro: string;
  sections: { heading?: string; body: string }[];
  outro: string;
  author: { name: string; bio: string[] };
};

export const blogPosts: BlogPost[] = [
  {
    slug: "indoor-rowing-6-logoi-gia-na-xekinisis-kopilasia-klistou-xorou",
    title: "Indoor Rowing: 6 λόγοι για να ξεκινήσεις κωπηλασία κλειστού χώρου",
    intro: "Η κωπηλασία κλειστού χώρου (indoor rowing) έφτασε και είναι η νέα τάση του fitness!",
    sections: [
      {
        body:
          "Για πολλά χρόνια η προπόνηση στο κωπηλατικό εργόμετρο, θεωρούνταν εξαιρετικά δύσκολη, φέρνοντας στο μυαλό αθλητές καλογυμνασμένους, με αυξημένη μυική δύναμη, αντοχή και αερόβια ικανότητα, γεγονός που ισχύει. Οι καιροί όμως έχουν αλλάξει και πέρα από μια πολύ διασκεδαστική δραστηριότητα, η κωπηλασία έχει εξαιρετικά αποτελέσματα στο ανθρώπινο σώμα, καθώς είναι το μοναδικό μηχάνημα αερόβιας άσκησης που γυμνάζει όλους τους μυς του σώματος με μια μόνο συνεχόμενη, επαναλαμβανόμενη κίνηση. Και το καλύτερο; Δεν επιβαρύνει καθόλου τις αρθρώσεις, λόγο της έλλειψης κραδασμών, κάτι που κάνει ο διάδρομος ή το τρέξιμο, η γενικά τα σπορ που έχουν high impact (άμεση επίδραση) στο σώμα μας. Το indoor rowing έχει κατασκευασθεί για να προσφέρει τα οφέλη της κωπηλασίας κλειστού χώρου στη μάζα! Αυτοί είναι οι 6 λόγοι για να αρχίζεις να….τραβάς κουπί:",
      },
      {
        heading: "1. Γυμνάζει όλο το σώμα",
        body:
          "Ο μεγαλύτερος μύθος είναι ότι η κωπηλασία γυμνάζει μόνο το άνω μέρος του σώματος μας. Είναι στη πραγματικότητα μια περίφημη full body άσκηση που δουλεύει και τις 9 μεγάλες μυϊκές ομάδες τετρακέφαλους, δικέφαλους, μηριαίους, γλουτούς, πλάτη, κοιλιακούς, ώμους, δικέφαλους, τρικέφαλους, ραχιαίους, με χαμηλή επίδραση στις αρθρώσεις άλλα παράλληλα σε δυναμώνει απίστευτα και σου προσφέρει αυξημένη καρδιοαναπνευστική αντοχή. Την καλύτερη από οτιδήποτε άλλο.",
      },
      {
        heading: "2. Χαμηλής επίδρασης (low impact) άσκηση",
        body:
          "Ο λόγος που η κωπηλασία είναι καλή άσκηση για αποκατάσταση, ειδικά για τους δρομείς, είναι ότι μπορεί να προσφέρει πολύ χαμηλότερη επίδραση στις αρθρώσεις με μεγαλύτερα οφέλη!",
      },
      {
        heading: "3. Είναι πολύ διασκεδαστική άσκηση και σπάει τη ρουτίνα",
        body:
          "Το να κάνεις κωπηλασία μόνος σου δεν είναι το ίδιο από το να το κάνεις σε ένα οργανωμένο γκρουπ. Μια οργανωμένη αίθουσα κλειστής κωπηλασίας μπορεί να σου αυξήσει τον συναγωνισμό με τους άλλους αθλούμενους, βλέποντας στα μόνιτορ τα βαρκάκια να διαδέχονται το ένα το άλλο, αναλόγως το ποσό γρήγορα κωπηλατεί ο συνασκούμενος σου. Συγχρόνως, βλέπεις πόσες θερμίδες καταναλώνεις, πόσα μέτρα κάνεις και σε τι ρυθμό κωπηλατείς! Σίγουρα, σου δίνει το κίνητρο, θα θέλεις να δώσεις τον καλύτερο σου εαυτό, για να φτάσεις στη κορυφή του πίνακα και να τερματίσεις πρώτος στο workout της ημέρας, που δεν είναι το ίδιο καθημερινά!",
      },
      {
        heading: "4. Είναι εύκολο να το μάθεις",
        body:
          "Οι κινήσεις από μόνες τους είναι τόσο απλές, που δεν είναι τόσο δύσκολο να τις αφομοιώσεις. Αρκούν μόνο 10 λεπτά από τον προπονητή για να σου δώσει να καταλάβεις, τι ακριβώς χρειάζεται να κάνεις!",
      },
      {
        heading: "5. Κοντρολάρεις το επίπεδο δυσκολίας",
        body:
          "Η αντίσταση εξαρτάται από το πόσο δυνατά θα τραβήξεις ή θα σπρώξεις στη κάθε κουπιά που θα εκτελέσεις. Επίσης, το κάθε κωπηλατοεργόμετρο έχει επίπεδο αντίστασης που εσύ μπορείς να ρυθμίσεις πριν τη κάθε προπόνηση! Θέλεις πιο ελαφρύ; κατεβάζεις το επίπεδο αντίστασης. Θέλεις κάτι πραγματικά σκληρό; Την ανεβάζεις και αφήνεις τον ιδρώτα να τρέχει σταγόνα σταγόνα σε κάθε κουπιά!",
      },
      {
        heading: "6. Θερμιδική κατανάλωση",
        body:
          "Σε μια μεσαίου επιπέδου τάξη indoor rowing μπορείς να κάψεις 400-900 θερμίδες σε λιγότερο από μια ώρα. Για την ακρίβεια το κάθε γκρουπ διαρκεί περίπου 50 λεπτά και περιλαμβάνει κομμάτια αντοχής, εναλλαγές ρυθμού και διαλλειματικές υψηλής έντασης!",
      },
    ],
    outro: "Τι άλλο μπορείς να ζητήσεις λοιπόν από ένα workout; Τι περιμένεις λοιπόν; Άρπαξε το κουπί and GoRow!",
    author: {
      name: "Θάνος Τσόχας",
      bio: [
        "6ος παγκόσμιος πρωταθλητής κωπηλασίας",
        "Απόφοιτος ΤΕΦΑΑ Θεσσαλονίκης",
        "Προπονητής κωπηλασίας",
        "Certified FMS level 2",
        "Certified Personal Trainer N.A.S.M",
        "Certified Corrective Exercise Specialist N.A.S.M (National Academy of Sports Medicine)",
        "Certified TRX trainer Level 2",
      ],
    },
  },
];

// ---------------------------------------------------------------------------
// Legal pages — preserved verbatim. Terms of Use and Registration currently
// contain content from a specific past event (Volos Indoor Rowing Sprints
// 2019) rather than generic text — that is what is actually published on
// the live site, so it is reproduced as-is rather than replaced.
// ---------------------------------------------------------------------------

export const termsOfUse = {
  title: "Όροι Χρήσης",
  paragraphsGr: [
    "Γνωρίζω ότι η συμμετοχή μου/του γιου/της κόρης μου στον αγώνα VOLOS INOOOR ROWING SPRINT 2019 στις 23/11, περιλαμβάνει τον κίνδυνο τραυματισμού, καρδιακής προσβολής, ακόμα και θανάτου. Η απόφασή μου/του/της να συμμετάσχω/χει στον αγώνα είναι αποκλειστικά δική μου/του/της και αναγνωρίζω και αποδέχομαι αυτούς τους κινδύνους. Γνωρίζοντας λοιπόν αυτούς τους κινδύνους απαλλάσσω την οργανωτική επιτροπή του αγώνα, τους χορηγούς και όσους έχουν σχέση με την οργάνωσή του από κάθε ευθύνη όσον αφορά σε τυχόν τραυματισμό μου/του/της καρδιακή προσβολή, θάνατο και απώλεια προσωπικών αντικειμένων. Επίσης, δίνω άδεια στους διοργανωτές και στους χορηγούς του αγώνα να με/τον/την φωτογραφίσουν ή βιντεοσκοπήσουν κατά τη διάρκεια του αγώνα και δεν έχω καμία απαίτηση από την προβολή αυτών των φωτογραφιών ή βιντεοκλίπ.",
  ],
  paragraphsEn: [
    "I am aware that my participation/my son's participation/my daughter's participation at the VOLOS INOOOR ROWING SPRINT 2019 on 23/11, includes the risk of injury, heart attack, even death. My decision/His decision/Her decision to participate at the games is solely mine/his/hers and l acknowledge and accept those risks/dangers. Being aware of these risks, I hereby release the organizing committee, the sponsors and every involved party in the organization of the games, from any liability/responsibility, regarding possible injury of mine/his/hers, heart attack, death and loss of personal items. I also grant permission to the organizing committee and the sponsors, to take pictures of me/him/her or videotape me/him/her during the games and l have no claim or rejection regarding the publication of these photos/video to any kind of media (websites, TV, social media, etc)",
  ],
};

// Empty on the live site — heading exists, no body content is published.
export const paymentMethods = { title: "Τρόποι Πληρωμής" };
export const shippingMethods = { title: "Τρόποι Αποστολής" };
export const gdprTools = { title: "Εργαλεία GDPR" };
// A live but empty shop category (0 products) — preserved as its own page
// rather than dropped, since it is still a real linked destination.
export const accessories = { title: "Αξεσουάρ", noProductsLabel: "Δεν βρέθηκαν προϊόντα." };
// Empty/dynamic placeholder on the live site.
export const workoutOfTheDay = { title: "Workout of the day" };
// Empty on the live site beyond the schedule widget, which is loaded
// dynamically and links out to the booking calendar.
export const programPage = { title: "Πρόγραμμα" };

export const privacyCookiesPolicy = {
  title: "Πολιτική Απορρήτου και Cookies",
  noticeHeading: "ΕΙΔΟΠΟΙΗΣΗ ΠΡΟΣΤΑΣΙΑΣ ΔΕΔΟΜΕΝΩΝ",
  intro:
    'Η Εταιρεία μας συμμερίζεται απόλυτα την ανησυχία σας σε σχέση με τα προσωπικά σας δεδομένα. Το τελευταίο διάστημα έχουμε προβεί σε μία σειρά από αλλαγές, οι οποίες αντικατοπτρίζουν τις αυξημένες απαιτήσεις του Γενικού Κανονισμού Προστασίας Δεδομένων (γνωστού ως "ΓΚΠΔ") της ΕΕ. Στόχος μας είναι να είμαστε όσο το δυνατόν πιο ειλικρινείς και διαφανείς όσον αφορά τα προσωπικά δεδομένα που συλλέγουμε, καθώς και τον τρόπο που τα επεξεργαζόμαστε.',
  sections: [
    {
      heading: "Ι. Ποια προσωπικά δεδομένα συλλέγουμε και για ποιους σκοπούς",
      subsections: [
        {
          heading: "Δημιουργία Λογαριασμού",
          body: "Στις περιπτώσεις που οι χρήστες μας επιθυμούν να δημιουργήσουν λογαριασμό στο ηλεκτρονικό μας κατάστημα, απαιτείται η συμπλήρωση φόρμας με το ονοματεπώνυμο και τη διεύθυνση του email τους. Επιπροσθέτως, οι χρήστες επιλέγουν έναν προσωπικό, μοναδικό κωδικό για να είναι σε θέση να συνδέονται στο λογαριασμό τους.",
        },
        {
          heading: "Social Plugins",
          body: "Στον ιστότοπο της Εταιρείας μας χρησιμοποιούνται Social Plugins. Μέσω των συγκεκριμένων plugins, η Εταιρεία μας μπορεί να αποκτά πρόσβαση μόνο σε δημόσια κοινοποιημένες πληροφορίες στις αντίστοιχες πλατφόρμες. Η λειτουργία των plugins διέπεται από τους όρους της Πολιτικής Προστασίας Προσωπικών Δεδομένων της εκάστοτε πλατφόρμας.",
        },
        {
          heading: "Επικοινωνία",
          body: "Στις περιπτώσεις που επιθυμείτε να επικοινωνήσετε μαζί μας για οποιονδήποτε λόγο, θα συμπληρώσετε μία φόρμα με το όνομα, το email, το τηλέφωνο και το μήνυμά σας. Διευκρινίζεται πως η επικοινωνία μας είναι δυνατόν να πραγματοποιηθεί και τηλεφωνικά, μέσω του αριθμού που αναρτάται στην ιστοσελίδα μας.",
        },
      ],
    },
    {
      heading: "ΙΙ. Νομικές βάσεις επεξεργασίας",
      body: "Η Εταιρεία μας συλλέγει και επεξεργάζεται τα δεδομένα σας για να εκπληρώσει τη μεταξύ μας συμβατική σχέση, δηλαδή να είσαι σε θέση να σας παραδώσει τα προϊόντα της είτε να λάβει μέτρα κατ' αίτησή σας. Στην περίπτωση των εμπορικών επικοινωνιών και της αποστολής Δελτίου Νέων (Newsletter), η νομική βάση των διενεργούμενων επεξεργασιών είναι η συγκατάθεσή σας. Επισημαίνουμε πως σε ορισμένες περιπτώσεις συλλέγουμε ή επεξεργαζόμαστε τα προσωπικά δεδομένα σας αποκρινόμενοι σε αντίστοιχη εκ του νόμου υποχρέωση μας.",
    },
    {
      heading: "III. Για πόσο χρονικό διάστημα διατηρούμε τα προσωπικά δεδομένα σας",
      body: 'Διατηρούμε τα προσωπικά σας δεδομένα για όσο διάστημα απαιτείται βάσει του σκοπού για τον οποίον έχουν συλλεγεί, εκτός εάν ορίζεται διαφορετικά από το νόμο. Εφόσον η τήρηση των δεδομένων σας δεν ικανοποιεί κάποιο σαφώς ορισμένο και νόμιμο σκοπό, προχωρούμε σε ασφαλή διαγραφή ή/και καταστροφή των προσωπικών δεδομένων σας με βάση την «Πολιτική Τήρησης και Διαγραφής Προσωπικών Δεδομένων» της Εταιρείας μας.',
    },
    {
      heading: "IV. Σε ποιους γνωστοποιούμε ή/και διαβιβάζουμε τα προσωπικά σας δεδομένα",
      body: "Η Εταιρεία μας γνωστοποιεί τα προσωπικά δεδομένα σας: α) Σε εξουσιοδοτημένους υπαλλήλους της, β) Σε φορείς, στους οποίους ανατίθεται η εκτέλεση συγκεκριμένων εργασιών όπως, ενδεικτικά αλλά όχι περιοριστικά, δικηγόροι, πάροχοι προϊόντων ή/και υπηρεσιών πληροφορικής ή/και υποστήριξης πάσης φύσεως πληροφοριακών και ηλεκτρονικών συστημάτων και δικτύων, εταιρείες διοικητικής υποστήριξης, εταιρείες marketing. γ) Εποπτικές, ανεξάρτητες, δικαστικές, εισαγγελικές, δημόσιες ή/και λοιπές αρχές ή φορείς ή μέρη στα οποία έχει ανατεθεί έλεγχος/παρακολούθηση των δραστηριοτήτων της Εταιρείας στο πλαίσιο των αρμοδιοτήτων τους.",
    },
    {
      heading: "V. Τα δικαιώματα σας",
      body: "Ο Γενικός Κανονισμός Προστασίας Δεδομένων παρέχει μία σειρά δικαιωμάτων και επιλογών, που δεσμευόμαστε να ικανοποιήσουμε. Έτσι, μπορείτε να μας ζητήσετε:",
      list: [
        "να σας ενημερώσουμε σχετικά με τα δεδομένα που τηρούμε για εσάς και τον τρόπο με τον οποίο τα επεξεργαζόμαστε. Εφόσον το επιθυμείτε, θα σας παρέχουμε και αντίγραφο χωρίς δική σας επιβάρυνση. (Δικαίωμα πρόσβασης)",
        "να διορθώσουμε ανακρίβειες ή λάθη, να συμπληρώσουμε ελλείψεις ή να επικαιροποιήσουμε τα δεδομένα σας. (Δικαίωμα διόρθωσης)",
        "να διαγράψουμε δεδομένα, εφόσον δεν τα τηρούμε για κάποιο συγκεκριμένο, νόμιμο και δηλωμένο σκοπό. (Δικαίωμα στη λήθη ή Δικαίωμα διαγραφής)",
        "να αναστείλουμε την επεξεργασία α) ενόσω αμφισβητείτε την ακρίβεια των δεδομένων, β) εφόσον κρίνετε την επεξεργασία παράνομη (αλλά δεν επιθυμείτε τη διαγραφή), γ) όταν τα δεδομένα δεν είναι απαραίτητα για το σκοπό της επεξεργασίας και δ) για όσο χρονικό διάστημα τελεί υπό αμφισβήτηση κατά πόσο οι λόγοι για τους οποίους επεξεργαζόμαστε τα δεδομένα σας υπερτερούν σε σχέση με αυτούς που επικαλείστε εσείς για να διακόψουμε οριστικά τη συγκεκριμένη επεξεργασία.",
        "να εναντιωθείτε ανά πάσα στιγμή για λόγους που σας αφορούν στην επεξεργασία προσωπικών δεδομένων που πραγματοποιούμε ιδίως για σκοπούς απευθείας εμπορικής προώθησης ή για κατάρτιση προφίλ. Η εναντίωση μπορεί, συγκεκριμένα, να αφορά και τη συμμόρφωσή σας προς κάποια απόφαση την οποία λάβαμε με αυτοματοποιημένα μέσα. Στην τελευταία αυτή περίπτωση, μπορείτε να απαιτήσετε από εμάς να σας επιτρέψουμε να παρέμβετε. (Δικαίωμα εναντίωσης – Αυτοματοποιημένη ατομική λήψη αποφάσεων)",
        "να σας παρέχουμε τα δεδομένα σας σε συγκεκριμένη μορφή (συνήθως αναγνώσιμη από μηχανήματα) ή να τα μεταφέρουμε απευθείας σε άλλον υπεύθυνο κατόπιν δικής σας υπόδειξης, εφόσον, βέβαια, αυτό είναι τεχνικά εφικτό και πάντα υπό τις προϋποθέσεις που ορίζει ο νόμος. (Δικαίωμα στη φορητότητα)",
        "να μην επεξεργαζόμαστε εφεξής τα δεδομένα σας, παρέχοντάς σας τη δυνατότητα να ανακαλέσετε ελεύθερα τη συγκατάθεση (συναίνεση) που μας έχετε δώσει.",
      ],
      footer:
        "Μπορείτε να απευθύνετε τα αιτήματά σας στη διεύθυνση info@gorow.gr. Η Εταιρεία μας θα ικανοποιεί όλα τα αιτήματά σας εντός ενός (1) μήνα. Σε εξαιρετικά σπάνιες περιπτώσεις, που η ικανοποίηση των δικαιωμάτων σας είναι σχεδόν αδύνατη για εμάς, θα σας ενημερώνουμε άμεσα εξηγώντας σας τους λόγους της σχετικής μας αδυναμίας. Σε περίπτωση που θεωρείτε ότι παραβιάζεται το ισχύον Νομοθετικό Πλαίσιο για την προστασία των Προσωπικών σας Δεδομένων, διατηρείτε το δικαίωμα υποβολής καταγγελίας στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (www.dpa.gr).",
    },
    {
      heading: "VI. Στοιχεία Επικοινωνίας",
      body: "Παραμένουμε στη διάθεσή σας για απορίες και διευκρινίσεις. Επικοινωνήστε μαζί μας.",
      contact: { email: "info@gorow.gr", phone: "24210 25032" },
    },
  ],
  controller: {
    heading: "ΣΤΟΙΧΕΙΑ ΥΠΕΥΘΥΝΟΥ ΕΠΕΞΕΡΓΑΣΙΑΣ",
    name: "Gorow",
    email: "info@gorow.gr",
    address: "Χατζηαργύρη 70 (όπισθεν δικαστηρίων)",
    phone: "24210 25032",
  },
  cookiesHeading: "Cookies Policy",
  cookiesIntro:
    'Ο Ιστότοπος χρησιμοποιεί cookies για τη βελτίωση της εμπειρίας πλοήγησης των χρηστών. Τα «cookies» είναι μικρά αρχεία με πληροφορίες που o εξυπηρετητής ιστού αποθηκεύει στον υπολογιστή ενός χρήστη, ώστε κάθε φορά που ο χρήστης συνδέεται στην ιστοσελίδα, η τελευταία να ανακτά τις εν λόγω πληροφορίες και να προσφέρει στο χρήστη σχετικές με αυτές υπηρεσίες.',
  cookiesCategoriesIntro: "Τα cookies του Ιστοτόπου μας διακρίνονται σε τρεις κατηγορίες:",
  cookieCategories: [
    {
      title: "Αναγκαία cookies – cookies λειτουργικότητας",
      body: "Είναι απαραίτητα για τη λειτουργία του Ιστοτόπου και τη βελτίωση της χρηστικότητάς του.",
    },
    {
      title: "Στατιστικά cookies",
      body: "Μας βοηθούν να κατανοήσουμε τον τρόπο που οι επισκέπτες αλληλεπιδρούν με τις σελίδες συλλέγοντας ανώνυμες πληροφορίες.",
    },
    {
      title: "Cookies Προώθησης – Marketing Cookies",
      body: "Διευκολύνουν την εμφάνιση διαφημίσεων που είναι πιο ενδιαφέρουσες και ελκυστικές για κάθε χρήστη.",
    },
  ],
  cookiesOutro:
    "Οι νομικές βάσεις επεξεργασίας των δεδομένων που συλλέγονται μέσω των cookies είναι α) η συγκατάθεση των χρηστών, β) η εκπλήρωση των συμβατικών σκοπών, γ) τα έννομα συμφέροντα της Εταιρείας μας. Τα cookies αποθηκεύονται στον υπολογιστή των χρηστών, οι οποίοι μπορούν να ελέγχουν πλήρως την εφαρμογή τους. Οι χρήστες μπορούν να απενεργοποιούν ή να περιορίζουν τα cookies τροποποιώντας τις ρυθμίσεις του φυλλομετρητή τους. Η συγκεκριμένη διαδικασία μπορεί να πραγματοποιείται και αυτοματοποιημένα. Εντούτοις, επισημαίνουμε πως η άρνηση της χρήσης cookies ενδέχεται να περιορίσει την απόδοση και τη λειτουργικότητα του Ιστοτόπου μας.",
};

// ---------------------------------------------------------------------------
// Registration (Εγγραφή) — currently live content describes a specific
// past event, preserved verbatim rather than replaced with invented copy.
// ---------------------------------------------------------------------------

export const registrationPage = {
  title: "Εγγραφή",
  eventTitle: "Εγγραφή Volos Indoor Rowing Sprints 2019",
  period: "Οι εγγραφές ξεκινάνε από Δευτέρα 28 Οκτωβρίου και θα διαρκέσουν μέχρι Δευτέρα 18 Νοεμβρίου 2019",
  notes: [
    "Στη φόρμα εγγραφής αθλητή οι προσωπικές πληροφορίες καταχωρούνται ξεχωριστά για κάθε αθλητή.",
    "Στις σκυταλοδρομίες (Relays) οι προσωπικές πληροφορίες θα πρέπει να καταχωρούνται απο όλους τους αθλητές για κάθε σκυταλοδρομία ξεχωριστά δλδ (2 άτομα ανδρών, 2 άτομα γυναικών, 2 άτομα μικτό couples, 4 άτομα ανδρών, 4 άτομα γυναικών, 3 άτομα ErgAthlon)",
  ],
  warning: "ΠΡΟΣΟΧΗ στις δηλώσεις σας! Να είστε σίγουροι οτι συμπληρώνετε τη σωστή απόσταση ανάλογα με την κατηγορία που θέλετε να συμμετάσχετε!",
  categoriesHeading: "Αναλυτικά:",
  categories: [
    { name: "Junior (10-14)", distances: "500m" },
    { name: "Teens (15-18)", distances: "500m, 1000m" },
    { name: "Scaled", distances: "200m, 500m, 1000m" },
    { name: "Elite", distances: "200m, 500m, 1000m" },
    { name: "Masters 45+", distances: "500m, 1000m" },
  ],
  perksHeading: "Στη τιμή συμμετοχής συμπεριλαμβάνονται:",
  perks: [
    "Για τα ατομικά αγωνίσματα συμμετοχή σε κλήρωση για ένα κωπηλατικό έργομετρο Concept2!",
    "Στις σκυταλοδρομίες ο νικητής παίρνει χρηματικό έπαθλο!",
    "Συλλεκτικό μπλουζάκι της διοργάνωσης Volos Indoor Rowing Sprints",
  ],
  athleteRegistrationLabel: "Εγγραφή Αθλητή",
  athleteRegistrationHref: "https://www.gorow.gr/eggrafi-athliti-w-73706.html",
  teamRegistrationLabel: "Εγγραφή Ομάδας",
  teamRegistrationHref: "https://www.gorow.gr/eggrafi-omadas-w-49498.html",
};

// ---------------------------------------------------------------------------
// Site map — full link inventory as published on /site-map-w-2.html
// ---------------------------------------------------------------------------

export const siteMapSections = [
  {
    heading: "Παροχές",
    links: services.map((s) => ({ label: s.title, href: `/paroxes/${s.slug}` })),
  },
  {
    heading: "Χρήσιμα",
    links: [
      { label: "Workout of the day", href: "/workout-of-the-day" },
      { label: "Αξεσουάρ", href: "/axesouar" },
      { label: "Πρόγραμμα", href: "/programma" },
      { label: "FAQ", href: "/faq" },
      { label: "Blog", href: "/blog" },
      { label: "Ημερολόγιο Μαθημάτων", href: bookingUrl },
      { label: "Εγγραφή Αθλητή", href: "/eggrafi" },
      { label: "Εγγραφή Ομάδας", href: "/eggrafi" },
    ],
  },
  {
    heading: "Νομικά",
    links: [
      { label: "Όροι Χρήσης", href: "/oroi-xrisis" },
      { label: "Τρόποι Πληρωμής", href: "/tropoi-pliromis" },
      { label: "Τρόποι Αποστολής", href: "/tropoi-apostolis" },
      { label: "Πολιτική Απορρήτου και Cookies", href: "/politiki-aporritou-kai-cookies" },
      { label: "Εργαλεία GDPR", href: "/ergalia-gdpr" },
    ],
  },
  {
    heading: "Επικοινωνία",
    links: [{ label: "Επικοινωνία", href: "/epikoinonia" }],
  },
];

// ESPA / EU co-funding compliance badge shown in the footer of the live site.
export const espaBadge = {
  image: "/images/banner.jpg",
  alt: "Ευρωπαϊκή Ένωση – Ευρωπαϊκό Ταμείο Περιφερειακής Ανάπτυξης – ΕΣΠΑ 2014-2020",
};
