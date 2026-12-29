// Greek trivia question bank across all 8 requested categories.
// Difficulty split target: ~50% easy, ~35% medium, ~15% hard.
// Foreign cinema/series stay widely recognizable; Greek questions can be slightly richer.

export const MCQ_QUESTIONS = [
  // 1. Η Ελλάδα μας (greece)
  {
    id: 'gr-1', category: 'greece', difficulty: 'easy',
    q: 'Ποιο ελληνικό νησί είναι διάσημο για τη γαλάζια-λευκή καλντέρα και το ηλιοβασίλεμα της Οίας;',
    options: ['Σαντορίνη', 'Κέρκυρα', 'Θάσος', 'Λευκάδα'], answer: 0
  },
  {
    id: 'gr-2', category: 'greece', difficulty: 'easy',
    q: 'Τι τρώμε παραδοσιακά την Καθαρά Δευτέρα στην Ελλάδα;',
    options: ['Λαγάνα & ταραμοσαλάτα', 'Κοκορέτσι', 'Βασιλόπιτα', 'Κουραμπιέδες'], answer: 0
  },
  {
    id: 'gr-3', category: 'greece', difficulty: 'easy',
    q: 'Σε ποια πόλη βρίσκεται ο Λευκός Πύργος;',
    options: ['Θεσσαλονίκη', 'Πάτρα', 'Ηράκλειο', 'Λάρισα'], answer: 0
  },
  {
    id: 'gr-4', category: 'greece', difficulty: 'easy',
    q: 'Τι σημαίνει η ελληνική παροιμία «όποιος καεί στον χυλό φυσάει και το γιαούρτι»;',
    options: ['Μετά από πάθημα γίνεσαι υπερβολικά προσεκτικός', 'Το γιαούρτι θέλει ψυγείο', 'Ο χυλός τρώγεται ζεστός', 'Καλύτερα να παραγγείλεις πίτσα'], answer: 0
  },
  {
    id: 'gr-5', category: 'greece', difficulty: 'medium',
    q: 'Ποιο νησί του Ιονίου ονομάζεται και «Φιόρο του Λεβάντε»;',
    options: ['Ζάκυνθος', 'Κεφαλονιά', 'Ιθάκη', 'Παξοί'], answer: 0
  },
  {
    id: 'gr-6', category: 'greece', difficulty: 'medium',
    q: 'Ποιο είναι το ψηλότερο βουνό της Ελλάδας και η ψηλότερη κορυφή του;',
    options: ['Όλυμπος — Μύτικας', 'Παρνασσός — Λιάκουρα', 'Ταΰγετος — Προφήτης Ηλίας', 'Ψηλορείτης — Τίμιος Σταυρός'], answer: 0
  },
  {
    id: 'gr-7', category: 'greece', difficulty: 'medium',
    q: 'Ποιος Έλληνας ποιητής έγραψε τον «Εθνικό Ύμνο» (Ύμνος εις την Ελευθερίαν);',
    options: ['Διονύσιος Σολωμός', 'Οδυσσέας Ελύτης', 'Γιώργος Σεφέρης', 'Κωνσταντίνος Καβάφης'], answer: 0
  },
  {
    id: 'gr-8', category: 'greece', difficulty: 'hard',
    q: 'Ποιο ελληνικό έθιμο με «ρουκετοπόλεμο» το βράδυ της Ανάστασης γίνεται στον Βροντάδο της Χίου;',
    options: ['Ρουκετοπόλεμος Αγίου Μάρκου & Παναγίας Ερειθιανής', 'Γκαμηλοδρομίες', 'Αλευρομουτζουρώματα', 'Ζωοπανήγυρη'], answer: 0
  },
  {
    id: 'gr-9', category: 'greece', difficulty: 'hard',
    q: 'Ποια ελληνική λίμνη είναι γνωστή για το πλωτό εκκλησάκι του Αγίου Νικολάου στη μέση της;',
    options: ['Λίμνη Πλαστήρα', 'Βιστωνίδα', 'Τριχωνίδα', 'Παμβώτιδα'], answer: 1
  },
  {
    id: 'gr-10', category: 'greece', difficulty: 'easy',
    q: 'Τι κρύβεται παραδοσιακά μέσα στη βασιλόπιτα την Πρωτοχρονιά;',
    options: ['Φλουρί', 'Αμύγδαλο με ζάχαρη', 'Δαχτυλίδι αρραβώνων', 'Ένα κουπόνι για γύρο'], answer: 0
  },
  {
    id: 'gr-11', category: 'greece', difficulty: 'medium',
    q: 'Ποια είναι η πρωτεύουσα των Κυκλάδων;',
    options: ['Ερμούπολη (Σύρος)', 'Φηρά (Σαντορίνη)', 'Χώρα (Μύκονος)', 'Παροικιά (Πάρος)'], answer: 0
  },
  {
    id: 'gr-12', category: 'greece', difficulty: 'medium',
    q: 'Σε ποιον νομό της Πελοποννήσου βρίσκεται το Ναύπλιο;',
    options: ['Αργολίδα', 'Αρκαδία', 'Μεσσηνία', 'Κορινθία'], answer: 0
  },

  // 2. Ταξίδια & γεωγραφία (geography) — strictly outside Greece
  {
    id: 'geo-1', category: 'geography', difficulty: 'easy',
    q: 'Ποια είναι η πρωτεύουσα της Ιαπωνίας;',
    options: ['Τόκιο', 'Κιότο', 'Σεούλ', 'Πεκίνο'], answer: 0
  },
  {
    id: 'geo-2', category: 'geography', difficulty: 'easy',
    q: 'Σε ποια πόλη της Ιταλίας βρίσκεται το Κολοσσαίο;',
    options: ['Ρώμη', 'Μιλάνο', 'Βενετία', 'Φλωρεντία'], answer: 0
  },
  {
    id: 'geo-3', category: 'geography', difficulty: 'easy',
    q: 'Ποια χώρα έχει σχήμα μπότας στον χάρτη;',
    options: ['Ιταλία', 'Ισπανία', 'Νορβηγία', 'Χιλή'], answer: 0
  },
  {
    id: 'geo-4', category: 'geography', difficulty: 'easy',
    q: 'Ποια σημαία έχει έναν κόκκινο κύκλο σε λευκό φόντο;',
    options: ['Ιαπωνία', 'Ελβετία', 'Καναδάς', 'Αυστρία'], answer: 0
  },
  {
    id: 'geo-5', category: 'geography', difficulty: 'medium',
    q: 'Ποια είναι η πρωτεύουσα της Αυστραλίας;',
    options: ['Καμπέρα', 'Σίδνεϊ', 'Μελβούρνη', 'Μπρίσμπεϊν'], answer: 0
  },
  {
    id: 'geo-6', category: 'geography', difficulty: 'medium',
    q: 'Ποιο διάσημο αξιοθέατο βρίσκεται στα σύνορα Καναδά και ΗΠΑ;',
    options: ['Καταρράκτες Νιαγάρα', 'Γκραν Κάνυον', 'Μάτσου Πίτσου', 'Πύργος της Πίζας'], answer: 0
  },
  {
    id: 'geo-7', category: 'geography', difficulty: 'medium',
    q: 'Ποιος ποταμός διασχίζει το Λονδίνο;',
    options: ['Τάμεσης', 'Σηκουάνας', 'Δούναβης', 'Ρήνος'], answer: 0
  },
  {
    id: 'geo-8', category: 'geography', difficulty: 'hard',
    q: 'Ποια είναι η πρωτεύουσα της Ισλανδίας;',
    options: ['Ρέικιαβικ', 'Όσλο', 'Ελσίνκι', 'Δουβλίνο'], answer: 0
  },
  {
    id: 'geo-9', category: 'geography', difficulty: 'easy',
    q: 'Σε ποια ήπειρο βρίσκεται η Αίγυπτος;',
    options: ['Αφρική', 'Ευρώπη', 'Αμερική', 'Ωκεανία'], answer: 0
  },
  {
    id: 'geo-10', category: 'geography', difficulty: 'medium',
    q: 'Ποια είναι η μεγαλύτερη έρημος του κόσμου σε θερμό κλίμα;',
    options: ['Σαχάρα', 'Γκόμπι', 'Καλαχάρι', 'Ατακάμα'], answer: 0
  },
  {
    id: 'geo-11', category: 'geography', difficulty: 'easy',
    q: 'Σε ποια ευρωπαϊκή πόλη θα δεις τη Σαγράδα Φαμίλια;',
    options: ['Βαρκελώνη', 'Λισαβόνα', 'Μαδρίτη', 'Πράγα'], answer: 0
  },
  {
    id: 'geo-12', category: 'geography', difficulty: 'hard',
    q: 'Ποια χώρα έχει τα περισσότερα νησιά στον κόσμο;',
    options: ['Σουηδία', 'Φιλιππίνες', 'Κροατία', 'Κούβα'], answer: 0
  },

  // 3. Σινεμά & σειρές (cinema) — foreign ones super recognizable!
  {
    id: 'cin-1', category: 'cinema', difficulty: 'easy',
    q: 'Πώς λέγεται ο μάγος μαθητής με το σημάδι αστραπή στο μέτωπο;',
    options: ['Χάρι Πότερ', 'Φρόντο', 'Λουκ Σκαϊγουόκερ', 'Σέρλοκ Χολμς'], answer: 0
  },
  {
    id: 'cin-2', category: 'cinema', difficulty: 'easy',
    q: 'Ποιο θρυλικό πλοίο βυθίζεται στην ταινία «Τιτανικός» με τον Λεονάρντο Ντι Κάπριο;',
    options: ['Τιτανικός', 'Μαύρο Μαργαριτάρι', 'Νότιος Άνεμος', 'Ποσειδών'], answer: 0
  },
  {
    id: 'cin-3', category: 'cinema', difficulty: 'easy',
    q: 'Στην ελληνική σειρά «Παρά Πέντε», πόσα άτομα είναι η βασική παρέα;',
    options: ['Πέντε', 'Τέσσερα', 'Έξι', 'Τρία'], answer: 0
  },
  {
    id: 'cin-4', category: 'cinema', difficulty: 'easy',
    q: 'Ποιο είναι το όνομα του μικρού λιονταριού στον «Βασιλιά των Λιονταριών»;',
    options: ['Σίμπα', 'Νέμο', 'Μπάντι', 'Σρεκ'], answer: 0
  },
  {
    id: 'cin-5', category: 'cinema', difficulty: 'easy',
    q: 'Πώς λέγεται η θρυλική καφετέρια όπου συναντιούνται οι πρωταγωνιστές στο «Friends»;',
    options: ['Central Perk', 'Starbucks West', 'Coffee Lab', 'Joe’s Diner'], answer: 0
  },
  {
    id: 'cin-6', category: 'cinema', difficulty: 'medium',
    q: 'Ποιος διάσημος ηθοποιός παίζει τον Κωνσταντίνο Κατακουζηνό στο «Κωνσταντίνου και Ελένης»;',
    options: ['Χάρης Ρώμας', 'Γιάννης Μπέζος', 'Σπύρος Παπαδόπουλος', 'Θοδωρής Αθερίδης'], answer: 0
  },
  {
    id: 'cin-7', category: 'cinema', difficulty: 'medium',
    q: 'Πώς λέγεται ο μάγκας που φοράει κόκκινη-μπλε στολή και σκαρφαλώνει στους ουρανοξύστες με ιστό;',
    options: ['Spider-Man', 'Batman', 'Iron Man', 'Thor'], answer: 0
  },
  {
    id: 'cin-8', category: 'cinema', difficulty: 'medium',
    q: 'Ποια είναι η ατάκα του Νταρθ Βέιντερ που ξέρουν όλοι στο «Star Wars»;',
    options: ['«Είμαι ο πατέρας σου»', '«Είμαι ο θείος σου»', '«Θα επιστρέψω»', '«Μίλα με τον δικηγόρο μου»'], answer: 0
  },
  {
    id: 'cin-9', category: 'cinema', difficulty: 'medium',
    q: 'Στην ελληνική κωμωδία «Ευτυχισμένοι Μαζί», τι δουλειά κάνει ο Διονύσης (Γιάννης Μπέζος);',
    options: ['Έχει μπιραρία / καφενείο', 'Είναι αστροναύτης', 'Είναι οδοντίατρος', 'Είναι προπονητής τένις'], answer: 0
  },
  {
    id: 'cin-10', category: 'cinema', difficulty: 'easy',
    q: 'Πώς λέγεται το πράσινο τέρας που ζει στον βάλτο και παντρεύεται τη Φιόνα;',
    options: ['Σρεκ', 'Χαλκ', 'Γιόντα', 'Γκριντς'], answer: 0
  },
  {
    id: 'cin-11', category: 'cinema', difficulty: 'hard',
    q: 'Ποια ελληνική ταινία του Παντελή Βούλγαρη αφηγείται την ιστορία μιας νύφης που ταξιδεύει με πλοίο στην Αμερική το 1922;',
    options: ['Νύφες', 'Πολίτικη Κουζίνα', 'Λούφα και Παραλλαγή', 'Μικρά Αγγλία'], answer: 0
  },
  {
    id: 'cin-12', category: 'cinema', difficulty: 'hard',
    q: 'Σε ποια σειρά του Netflix οι ληστές φορούν κόκκινες φόρμες και μάσκες Νταλί;',
    options: ['La Casa de Papel', 'Stranger Things', 'Squid Game', 'Dark'], answer: 0
  },

  // 4. Αθλητισμός (sports)
  {
    id: 'sp-1', category: 'sports', difficulty: 'easy',
    q: 'Πόσους παίκτες έχει μια ομάδα ποδοσφαίρου μέσα στο γήπεδο;',
    options: ['11', '9', '10', '12'], answer: 0
  },
  {
    id: 'sp-2', category: 'sports', difficulty: 'easy',
    q: 'Ποια χρονιά κατέκτησε η Ελλάδα το Euro ποδοσφαίρου στην Πορτογαλία;',
    options: ['2004', '2008', '2000', '2012'], answer: 0
  },
  {
    id: 'sp-3', category: 'sports', difficulty: 'easy',
    q: 'Πόσους πόντους αξίζει ένα σουτ πίσω από τη γραμμή στο μπάσκετ;',
    options: ['3 πόντους', '2 πόντους', '4 πόντους', '1 πόντο'], answer: 0
  },
  {
    id: 'sp-4', category: 'sports', difficulty: 'easy',
    q: 'Σε ποιο άθλημα αγωνίζεται ο Στέφανος Τσιτσιπάς;',
    options: ['Τένις', 'Μπάσκετ', 'Κολύμβηση', 'Formula 1'], answer: 0
  },
  {
    id: 'sp-5', category: 'sports', difficulty: 'easy',
    q: 'Κάθε πόσα χρόνια διεξάγονται οι Θερινοί Ολυμπιακοί Αγώνες;',
    options: ['Κάθε 4 χρόνια', 'Κάθε 2 χρόνια', 'Κάθε 5 χρόνια', 'Κάθε χρόνο'], answer: 0
  },
  {
    id: 'sp-6', category: 'sports', difficulty: 'medium',
    q: 'Ποια ιταλική ομάδα Formula 1 έχει σήμα το όρθιο μαύρο άλογο σε κίτρινο φόντο;',
    options: ['Ferrari', 'Mercedes', 'McLaren', 'Red Bull'], answer: 0
  },
  {
    id: 'sp-7', category: 'sports', difficulty: 'medium',
    q: 'Ποιος Έλληνας μπασκετμπολίστας έχει το παρατσούκλι «Greek Freak»;',
    options: ['Γιάννης Αντετοκούνμπο', 'Νίκος Γκάλης', 'Βασίλης Σπανούλης', 'Δημήτρης Διαμαντίδης'], answer: 0
  },
  {
    id: 'sp-8', category: 'sports', difficulty: 'medium',
    q: 'Πόσα λεπτά διαρκεί κανονικά ένα ημίχρονο στο ποδόσφαιρο (χωρίς καθυστερήσεις);',
    options: ['45 λεπτά', '40 λεπτά', '30 λεπτά', '50 λεπτά'], answer: 0
  },
  {
    id: 'sp-9', category: 'sports', difficulty: 'hard',
    q: 'Ποια εθνική ομάδα ποδοσφαίρου έχει κατακτήσει τα περισσότερα Μουντιάλ (Παγκόσμια Κύπελλα);',
    options: ['Βραζιλία', 'Γερμανία', 'Ιταλία', 'Αργεντινή'], answer: 0
  },
  {
    id: 'sp-10', category: 'sports', difficulty: 'medium',
    q: 'Σε ποια πόλη έγιναν οι σύγχρονοι Ολυμπιακοί Αγώνες το 2004;',
    options: ['Αθήνα', 'Πεκίνο', 'Λονδίνο', 'Σίδνεϊ'], answer: 0
  },
  {
    id: 'sp-11', category: 'sports', difficulty: 'hard',
    q: 'Πόσους κύκλους έχει το σύμβολο των Ολυμπιακών Αγώνων;',
    options: ['5', '4', '6', '7'], answer: 0
  },

  // 5. Μουσική & τηλεόραση (music_tv)
  {
    id: 'mt-1', category: 'music_tv', difficulty: 'easy',
    q: 'Ποια τραγουδίστρια έφερε στην Ελλάδα την πρώτη θέση στη Eurovision το 2005 με το «My Number One»;',
    options: ['Έλενα Παπαρίζου', 'Άννα Βίσση', 'Δέσποινα Βανδή', 'Τάμτα'], answer: 0
  },
  {
    id: 'mt-2', category: 'music_tv', difficulty: 'easy',
    q: 'Πόσες χορδές έχει μια κλασική ακουστική κιθάρα;',
    options: ['6', '4', '5', '8'], answer: 0
  },
  {
    id: 'mt-3', category: 'music_tv', difficulty: 'easy',
    q: 'Ποιοι ήταν οι παγκοσμίως διάσημοι «Βασιλιάδες της Ποπ» που άφησαν εποχή με το moonwalk;',
    options: ['Michael Jackson', 'Elvis Presley', 'Freddie Mercury', 'Prince'], answer: 0
  },
  {
    id: 'mt-4', category: 'music_tv', difficulty: 'medium',
    q: 'Ποιος παρουσιαστής έκανε θρυλικό το τηλεπαιχνίδι «Ο Τροχός της Τύχης» στην ελληνική τηλεόραση τα τελευταία χρόνια;',
    options: ['Πέτρος Πολυχρονίδης', 'Γρηγόρης Αρναούτογλου', 'Χρήστος Φερεντίνος', 'Νίκος Μουτσινάς'], answer: 0
  },
  {
    id: 'mt-5', category: 'music_tv', difficulty: 'easy',
    q: 'Ποιο μουσικό όργανο έχει άσπρα και μαύρα πλήκτρα;',
    options: ['Πιάνο', 'Μπουζούκι', 'Βιολί', 'Τύμπανα'], answer: 0
  },
  {
    id: 'mt-6', category: 'music_tv', difficulty: 'medium',
    q: 'Ποιο βρετανικό συγκρότημα τραγούδησε το «Bohemian Rhapsody»;',
    options: ['Queen', 'The Beatles', 'Coldplay', 'Pink Floyd'], answer: 0
  },
  {
    id: 'mt-7', category: 'music_tv', difficulty: 'medium',
    q: 'Ποιο είναι το παραδοσιακό ελληνικό έγχορδο όργανο του ρεμπέτικου και του λαϊκού τραγουδιού;',
    options: ['Μπουζούκι', 'Σαξόφωνο', 'Άρπα', 'Ακορντεόν'], answer: 0
  },
  {
    id: 'mt-8', category: 'music_tv', difficulty: 'hard',
    q: 'Ποιος Έλληνας συνθέτης έγραψε τη μουσική για τον «Ζορμπά»;',
    options: ['Μίκης Θεοδωράκης', 'Μάνος Χατζιδάκις', 'Βαγγέλης Παπαθανασίου', 'Σταύρος Ξαρχάκος'], answer: 0
  },
  {
    id: 'mt-9', category: 'music_tv', difficulty: 'medium',
    q: 'Πώς λέγεται το τραγούδι της Μαρίνας Σάττι για τη Eurovision 2024;',
    options: ['Zari', 'Fuego', 'Die Together', 'Solo'], answer: 0
  },
  {
    id: 'mt-10', category: 'music_tv', difficulty: 'easy',
    q: 'Ποιος σουηδικός τετράφυλλος θρύλος της pop έγραψε το «Mamma Mia» και το «Dancing Queen»;',
    options: ['ABBA', 'Boney M', 'Spice Girls', 'Backstreet Boys'], answer: 0
  },

  // 6. Φαγητό & καθημερινή ζωή (food_life)
  {
    id: 'fl-1', category: 'food_life', difficulty: 'easy',
    q: 'Ποια ιταλική πόλη θεωρείται η πατρίδα της πίτσας;',
    options: ['Νάπολη', 'Βενετία', 'Τορίνο', 'Μπολόνια'], answer: 0
  },
  {
    id: 'fl-2', category: 'food_life', difficulty: 'easy',
    q: 'Ποιο είναι το βασικό υλικό του τζατζικιού μαζί με το αγγούρι και το σκόρδο;',
    options: ['Γιαούρτι', 'Μαγιονέζα', 'Κρέμα γάλακτος', 'Κέτσαπ'], answer: 0
  },
  {
    id: 'fl-3', category: 'food_life', difficulty: 'easy',
    q: 'Ποια εφαρμογή κοινωνικής δικτύωσης έχει για σήμα μια πολύχρωμη τετράγωνη κάμερα;',
    options: ['Instagram', 'WhatsApp', 'LinkedIn', 'YouTube'], answer: 0
  },
  {
    id: 'fl-4', category: 'food_life', difficulty: 'easy',
    q: 'Από ποιο φυτό φτιάχνεται η σοκολάτα;',
    options: ['Κακαόδεντρο (κακάο)', 'Καφεόδεντρο', 'Αβοκάντο', 'Φουντουκιά'], answer: 0
  },
  {
    id: 'fl-5', category: 'food_life', difficulty: 'medium',
    q: 'Τι σημαίνει το ακρωνύμιο «Wi-Fi» στην καθημερινή μας ζωή;',
    options: ['Ασύρματο δίκτυο σύνδεσης στο διαδίκτυο', 'Φορτιστής ταχείας φόρτισης', 'Εφαρμογή χαρτών', 'Τύπος καφέ'], answer: 0
  },
  {
    id: 'fl-6', category: 'food_life', difficulty: 'medium',
    q: 'Ποιο ιαπωνικό πιάτο αποτελείται κυρίως από ρύζι, φύκι και ωμό ή μαγειρεμένο ψάρι;',
    options: ['Σούσι', 'Ραμέν', 'Τάκος', 'Κάρι'], answer: 0
  },
  {
    id: 'fl-7', category: 'food_life', difficulty: 'easy',
    q: 'Ποιο γλυκό έχει φύλλο κρούστας, καρύδι και σιρόπι μελιού;',
    options: ['Μπακλαβάς', 'Τιραμισού', 'Πανακότα', 'Προφιτερόλ'], answer: 0
  },
  {
    id: 'fl-8', category: 'food_life', difficulty: 'medium',
    q: 'Ποιο ιταλικό γλυκό σημαίνει κυριολεκτικά «σήκωσέ με / ανέβασέ με»;',
    options: ['Τιραμισού', 'Τζελάτο', 'Κανόλι', 'Πανετόνε'], answer: 0
  },
  {
    id: 'fl-9', category: 'food_life', difficulty: 'hard',
    q: 'Ποιο είναι το πιο ακριβό μπαχαρικό στον κόσμο ανά γραμμάριο;',
    options: ['Κρόκος (σαφράν)', 'Κανέλα', 'Κύμινο', 'Πάπρικα'], answer: 0
  },
  {
    id: 'fl-10', category: 'food_life', difficulty: 'medium',
    q: 'Ποιος είναι ο πιο δημοφιλής κρύος καφές στην Ελλάδα τα καλοκαίρια με εσπρέσο και κρύο αφρόγαλα;',
    options: ['Freddo Cappuccino', 'Irish Coffee', 'Ελληνικός σκέτος', 'Matcha Latte'], answer: 0
  },

  // 7. Ιστορία, τέχνη & πολιτισμός (history_art)
  {
    id: 'ha-1', category: 'history_art', difficulty: 'easy',
    q: 'Ποιος ζωγράφισε τη διάσημη «Μόνα Λίζα»;',
    options: ['Λεονάρντο ντα Βίντσι', 'Πάμπλο Πικάσο', 'Βίνσεντ βαν Γκογκ', 'Μιχαήλ Άγγελος'], answer: 0
  },
  {
    id: 'ha-2', category: 'history_art', difficulty: 'easy',
    q: 'Στην ελληνική μυθολογία, ποιος ήταν ο θεός της θάλασσας;',
    options: ['Ποσειδώνας', 'Δίας', 'Άρης', 'Ερμής'], answer: 0
  },
  {
    id: 'ha-3', category: 'history_art', difficulty: 'easy',
    q: 'Ποιος έγραψε το θεατρικό έργο «Ρωμαίος και Ιουλιέτα»;',
    options: ['Ουίλιαμ Σαίξπηρ', 'Κάρολος Ντίκενς', 'Βίκτωρ Ουγκώ', 'Ιούλιος Βερν'], answer: 0
  },
  {
    id: 'ha-4', category: 'history_art', difficulty: 'medium',
    q: 'Ποιοι έχτισαν τις μεγάλες πυραμίδες της Γκίζας;',
    options: ['Οι Αρχαίοι Αιγύπτιοι', 'Οι Ρωμαίοι', 'Οι Βίκινγκς', 'Οι Μάγια'], answer: 0
  },
  {
    id: 'ha-5', category: 'history_art', difficulty: 'medium',
    q: 'Ποιος Ολλανδός ζωγράφος δημιούργησε την «Έναστρη Νύχτα»;',
    options: ['Βίνσεντ βαν Γκογκ', 'Ρέμπραντ', 'Κλοντ Μονέ', 'Σαλβαδόρ Νταλί'], answer: 0
  },
  {
    id: 'ha-6', category: 'history_art', difficulty: 'easy',
    q: 'Στην ελληνική μυθολογία, ποιος ήρωας έφτασε στην Τροία και έκανε 10 χρόνια να γυρίσει στην Ιθάκη;',
    options: ['Οδυσσέας', 'Ηρακλής', 'Θησέας', 'Αχιλλέας'], answer: 0
  },
  {
    id: 'ha-7', category: 'history_art', difficulty: 'hard',
    q: 'Ποιο αρχαίο θαύμα βρισκόταν στο νησί της Ρόδου;',
    options: ['Ο Κολοσσός της Ρόδου', 'Ο Φάρος της Αλεξάνδρειας', 'Οι Κρεμαστοί Κήποι', 'Το Μαυσωλείο της Αλικαρνασσού'], answer: 0
  },
  {
    id: 'ha-8', category: 'history_art', difficulty: 'medium',
    q: 'Σε ποιο μουσείο του Παρισιού εκτίθεται η Μόνα Λίζα και η Αφροδίτη της Μήλου;',
    options: ['Μουσείο του Λούβρου', 'Μουσείο Ορσέ', 'Βρετανικό Μουσείο', 'Πράδο'], answer: 0
  },
  {
    id: 'ha-9', category: 'history_art', difficulty: 'hard',
    q: 'Ποιος συγγραφέας δημιούργησε τον διάσημο ντετέκτιβ Σέρλοκ Χολμς;',
    options: ['Άρθουρ Κόναν Ντόιλ', 'Αγκάθα Κρίστι', 'Έντγκαρ Άλαν Πόε', 'Νταν Μπράουν'], answer: 0
  },

  // 8. Επιστήμη, φύση & γενικές γνώσεις (science)
  {
    id: 'sc-1', category: 'science', difficulty: 'easy',
    q: 'Ποιος πλανήτης είναι γνωστός ως «Κόκκινος Πλανήτης»;',
    options: ['Άρης', 'Αφροδίτη', 'Κρόνος', 'Δίας'], answer: 0
  },
  {
    id: 'sc-2', category: 'science', difficulty: 'easy',
    q: 'Ποιο είναι το μεγαλύτερο ζώο που έχει υπάρξει ποτέ στον πλανήτη Γη;',
    options: ['Γαλάζια φάλαινα', 'Ελέφαντας', 'Καρχαρίας', 'Καμηλοπάρδαλη'], answer: 0
  },
  {
    id: 'sc-3', category: 'science', difficulty: 'easy',
    q: 'Πόσες καρδιές έχει ένα χταπόδι;',
    options: ['3', '1', '2', '4'], answer: 0
  },
  {
    id: 'sc-4', category: 'science', difficulty: 'easy',
    q: 'Ποιο αέριο αναπνέουν οι άνθρωποι για να επιβιώσουν;',
    options: ['Οξυγόνο', 'Ήλιο', 'Χλώριο', 'Νέον'], answer: 0
  },
  {
    id: 'sc-5', category: 'science', difficulty: 'medium',
    q: 'Ποιος πλανήτης του ηλιακού μας συστήματος έχει τους πιο εντυπωσιακούς δακτυλίους;',
    options: ['Κρόνος', 'Ερμής', 'Άρης', 'Αφροδίτη'], answer: 0
  },
  {
    id: 'sc-6', category: 'science', difficulty: 'medium',
    q: 'Ποιος εφηύρε τον πρώτο πρακτικό ηλεκτρικό λαμπτήρα που έγινε διάσημος παγκοσμίως;',
    options: ['Τόμας Έντισον', 'Αλεξάντερ Φλέμινγκ', 'Ισαάκ Νεύτων', 'Γαλιλαίος'], answer: 0
  },
  {
    id: 'sc-7', category: 'science', difficulty: 'easy',
    q: 'Ποιο είναι το πιο κοντινό αστέρι στη Γη;',
    options: ['Ο Ήλιος', 'Ο Πολικός Αστέρας', 'Ο Σείριος', 'Ο Άρης'], answer: 0
  },
  {
    id: 'sc-8', category: 'science', difficulty: 'medium',
    q: 'Πόσα δόντια έχει συνήθως ένας ενήλικας (μαζί με τους φρονιμίτες);',
    options: ['32', '24', '28', '36'], answer: 0
  },
  {
    id: 'sc-9', category: 'science', difficulty: 'hard',
    q: 'Ποιο είναι το πιο σκληρό φυσικό υλικό στη Γη;',
    options: ['Διαμάντι', 'Ατσάλι', 'Χρυσός', 'Γρανίτης'], answer: 0
  },
  {
    id: 'sc-10', category: 'science', difficulty: 'hard',
    q: 'Ποιο όργανο του ανθρώπινου σώματος καταναλώνει περίπου το 20% της ενέργειας;',
    options: ['Ο εγκέφαλος', 'Η καρδιά', 'Το στομάχι', 'Οι πνεύμονες'], answer: 0
  }
];

// TRUE / FALSE ROUND
export const TF_QUESTIONS = [
  { id: 'tf-1', category: 'science', difficulty: 'easy', q: 'Το μέλι μπορεί να διατηρηθεί για χιλιάδες χρόνια χωρίς να χαλάσει.', answer: true, fact: 'Ακριβώς! Έχει βρεθεί μέλι σε αρχαίους αιγυπτιακούς τάφους.' },
  { id: 'tf-2', category: 'geography', difficulty: 'easy', q: 'Η πρωτεύουσα της Αυστραλίας είναι το Σίδνεϊ.', answer: false, fact: 'Η πρωτεύουσα είναι η Καμπέρα!' },
  { id: 'tf-3', category: 'greece', difficulty: 'easy', q: 'Η Κρήτη είναι το μεγαλύτερο νησί της Ελλάδας.', answer: true, fact: 'Ναι! Και το πέμπτο μεγαλύτερο της Μεσογείου.' },
  { id: 'tf-4', category: 'science', difficulty: 'easy', q: 'Οι πιγκουίνοι ζουν στον Βόρειο Πόλο μαζί με τις πολικές αρκούδες.', answer: false, fact: 'Οι πιγκουίνοι ζουν στο Νότιο Ημισφαίριο!' },
  { id: 'tf-5', category: 'food_life', difficulty: 'easy', q: 'Η ντομάτα βοτανικά είναι φρούτο.', answer: true, fact: 'Ναι, επειδή έχει σπόρους και προέρχεται από άνθος!' },
  { id: 'tf-6', category: 'sports', difficulty: 'medium', q: 'Το ποδόσφαιρο έχει 3 ημίχρονα.', answer: false, fact: 'Έχει 2 ημίχρονα των 45 λεπτών.' },
  { id: 'tf-7', category: 'history_art', difficulty: 'medium', q: 'Η Ακρόπολη των Αθηνών είναι παλαιότερη από τις Πυραμίδες της Γκίζας.', answer: false, fact: 'Οι Πυραμίδες είναι περίπου 2.000 χρόνια παλαιότερες!' },
  { id: 'tf-8', category: 'cinema', difficulty: 'easy', q: 'Στην ταινία «Finding Nemo», ο Νέμο είναι ψάρι κλόουν.', answer: true, fact: 'Σωστά! Το πιο διάσημο ψάρι-κλόουν.' },
  { id: 'tf-9', category: 'music_tv', difficulty: 'medium', q: 'Η Ελλάδα έχει κερδίσει τη Eurovision δύο φορές.', answer: false, fact: 'Έχει κερδίσει μία φορά, το 2005 με την Έλενα Παπαρίζου.' },
  { id: 'tf-10', category: 'science', difficulty: 'medium', q: 'Ο ήχος ταξιδεύει πιο γρήγορα στο νερό απ’ ό,τι στον αέρα.', answer: true, fact: 'Περίπου 4 φορές πιο γρήγορα!' },
  { id: 'tf-11', category: 'geography', difficulty: 'medium', q: 'Ο Αμαζόνιος βρίσκεται στην Αφρική.', answer: false, fact: 'Βρίσκεται στη Νότια Αμερική.' },
  { id: 'tf-12', category: 'greece', difficulty: 'medium', q: 'Η Θεσσαλονίκη ιδρύθηκε από τον Κάσσανδρο το 315 π.Χ.', answer: true, fact: 'Πήρε το όνομά της από την ετεροθαλή αδελφή του Μεγάλου Αλεξάνδρου.' }
];

// NUMERIC («Ποιος είναι πιο κοντά;»)
export const NUMERIC_QUESTIONS = [
  { id: 'num-1', category: 'greece', difficulty: 'easy', q: 'Πόσα μέτρα περίπου είναι το ύψος του Ολύμπου (Μύτικας);', answer: 2918, min: 1500, max: 4500, unit: 'μ.' },
  { id: 'num-2', category: 'geography', difficulty: 'easy', q: 'Πόσα μέτρα ύψος έχει ο Πύργος του Άιφελ (μαζί με την κεραία);', answer: 330, min: 100, max: 600, unit: 'μ.' },
  { id: 'num-3', category: 'science', difficulty: 'easy', q: 'Πόσα οστά έχει περίπου ο ενήλικας άνθρωπος;', answer: 206, min: 100, max: 350, unit: 'οστά' },
  { id: 'num-4', category: 'sports', difficulty: 'easy', q: 'Πόσα χιλιόμετρα περίπου είναι ένας Μαραθώνιος;', answer: 42, min: 20, max: 65, unit: 'χλμ' },
  { id: 'num-5', category: 'history_art', difficulty: 'medium', q: 'Ποια χρονιά έπεσε το Τείχος του Βερολίνου;', answer: 1989, min: 1965, max: 2005, unit: '' },
  { id: 'num-6', category: 'cinema', difficulty: 'medium', q: 'Ποια χρονιά βγήκε στους κινηματογράφους η ταινία «Τιτανικός»;', answer: 1997, min: 1985, max: 2010, unit: '' },
  { id: 'num-7', category: 'food_life', difficulty: 'easy', q: 'Πόσες ημέρες έχει ένα δίσεκτο έτος;', answer: 366, min: 350, max: 380, unit: 'μέρες' },
  { id: 'num-8', category: 'science', difficulty: 'medium', q: 'Πόσες ημέρες περίπου χρειάζεται η Σελήνη για έναν πλήρη κύκλο γύρω από τη Γη;', answer: 29, min: 15, max: 50, unit: 'μέρες' }
];

// IMAGE ROUND (each player gets a different image!)
export const IMAGE_QUESTIONS = [
  { id: 'img-1', category: 'geography', artId: 'eiffel', q: 'Ποιο διάσημο μνημείο βλέπεις;', options: ['Πύργος του Άιφελ', 'Πύργος της Πίζας', 'Μπιγκ Μπεν', 'Άγαλμα της Ελευθερίας'], answer: 0 },
  { id: 'img-2', category: 'greece', artId: 'parthenon', q: 'Ποιο αρχαίο μνημείο απεικονίζεται;', options: ['Παρθενώνας', 'Κολοσσαίο', 'Πάνθεον', 'Αμφιθέατρο Επιδαύρου'], answer: 0 },
  { id: 'img-3', category: 'geography', artId: 'japan_flag', q: 'Ποιας χώρας είναι αυτή η σημαία;', options: ['Ιαπωνία', 'Νότια Κορέα', 'Ελβετία', 'Κίνα'], answer: 0 },
  { id: 'img-4', category: 'science', artId: 'saturn', q: 'Ποιος πλανήτης είναι αυτός;', options: ['Κρόνος', 'Άρης', 'Ερμής', 'Ποσειδώνας'], answer: 0 },
  { id: 'img-5', category: 'geography', artId: 'brazil_flag', q: 'Ποιας χώρας είναι αυτή η σημαία;', options: ['Βραζιλία', 'Αργεντινή', 'Πορτογαλία', 'Κολομβία'], answer: 0 },
  { id: 'img-6', category: 'history_art', artId: 'pyramids', q: 'Ποιο διάσημο αξιοθέατο φαίνεται;', options: ['Πυραμίδες της Γκίζας', 'Μεγάλο Σινικό Τείχος', 'Πέτρα Ιορδανίας', 'Μάτσου Πίτσου'], answer: 0 },
  { id: 'img-7', category: 'geography', artId: 'colosseum', q: 'Πού βρίσκεται αυτό το μνημείο;', options: ['Ρώμη', 'Αθήνα', 'Μαδρίτη', 'Κωνσταντινούπολη'], answer: 0 },
  { id: 'img-8', category: 'music_tv', artId: 'guitar', q: 'Ποιο μουσικό όργανο ξεπροβάλλει;', options: ['Ακουστική κιθάρα', 'Βιολί', 'Τσέλο', 'Σαξόφωνο'], answer: 0 },
  { id: 'img-9', category: 'sports', artId: 'basketball', q: 'Σε ποιο άθλημα ανήκει αυτή η μπάλα;', options: ['Μπάσκετ', 'Βόλεϊ', 'Ποδόσφαιρο', 'Χάντμπολ'], answer: 0 },
  { id: 'img-10', category: 'greece', artId: 'santorini', q: 'Ποιο ελληνικό νησί θυμίζει αμέσως αυτή η εικόνα;', options: ['Σαντορίνη', 'Θάσος', 'Κέρκυρα', 'Λήμνος'], answer: 0 },
  { id: 'img-11', category: 'food_life', artId: 'pizza', q: 'Ποιο αγαπημένο φαγητό βλέπεις;', options: ['Πίτσα', 'Μουσακάς', 'Παστίτσιο', 'Σουβλάκι'], answer: 0 },
  { id: 'img-12', category: 'geography', artId: 'bigben', q: 'Ποιο διάσημο ρολόι είναι αυτό;', options: ['Μπιγκ Μπεν', 'Ρολόι της Πράγας', 'Καμπαναριό Αγίου Μάρκου', 'Εμπάιρ Στέιτ'], answer: 0 }
];

// FINAL ROUND (slightly harder, double points + wager)
export const FINAL_QUESTIONS = [
  { id: 'fin-1', category: 'greece', difficulty: 'hard', q: 'Ποιος Έλληνας σκηνοθέτης κέρδισε τον Χρυσό Φοίνικα στις Κάννες το 1998 με το «Μια αιωνιότητα και μια μέρα»;', options: ['Θόδωρος Αγγελόπουλος', 'Μιχάλης Κακογιάννης', 'Γιώργος Λάνθιμος', 'Κώστας Γαβράς'], answer: 0 },
  { id: 'fin-2', category: 'geography', difficulty: 'hard', q: 'Ποια είναι η πρωτεύουσα του Καναδά;', options: ['Οτάβα', 'Τορόντο', 'Βανκούβερ', 'Μόντρεαλ'], answer: 0 },
  { id: 'fin-3', category: 'science', difficulty: 'hard', q: 'Ποιο χημικό στοιχείο έχει το σύμβολο Au στον περιοδικό πίνακα;', options: ['Χρυσός', 'Άργυρος', 'Χαλκός', 'Αλουμίνιο'], answer: 0 },
  { id: 'fin-4', category: 'history_art', difficulty: 'hard', q: 'Ποιος ζωγράφισε τη «Γκερνίκα», ένα από τα πιο διάσημα αντιπολεμικά έργα;', options: ['Πάμπλο Πικάσο', 'Σαλβαδόρ Νταλί', 'Φρανσίσκο Γκόγια', 'Ματίς'], answer: 0 },
  { id: 'fin-5', category: 'sports', difficulty: 'hard', q: 'Ποια χώρα κέρδισε το πρώτο Παγκόσμιο Κύπελλο Ποδοσφαίρου το 1930;', options: ['Ουρουγουάη', 'Βραζιλία', 'Ιταλία', 'Αργεντινή'], answer: 0 },
  { id: 'fin-6', category: 'music_tv', difficulty: 'hard', q: 'Ποιος έγραψε το εμβληματικό «Bolero»;', options: ['Μωρίς Ραβέλ', 'Μπετόβεν', 'Μότσαρτ', 'Βιβάλντι'], answer: 0 },
  { id: 'fin-7', category: 'cinema', difficulty: 'medium', q: 'Ποια είναι η πρώτη ταινία μεγάλου μήκους κινουμένων σχεδίων της Pixar;', options: ['Toy Story', 'Shrek', 'Finding Nemo', 'Frozen'], answer: 0 },
  { id: 'fin-8', category: 'food_life', difficulty: 'hard', q: 'Από ποια χώρα κατάγεται το διάσημο γλυκό «Παστέλ ντε Νάτα» (Pastel de Nata);', options: ['Πορτογαλία', 'Ισπανία', 'Γαλλία', 'Βραζιλία'], answer: 0 }
];
