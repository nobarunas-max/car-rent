// Auto-imported from DeGa Auto live fleet catalog (https://degaauto.com)
export interface RawDegaVehicle {
  id: string;
  slug: string;
  brand: string;
  category: string;
  categories: string[];
  name: string;
  dockLabel: string;
  trim: string;
  year: number;
  dailyRateEur: number | null;
  dailyRateToEur: number | null;
  includedKmPerDay: number;
  extraKmPriceEur: number;
  depositEur: number;
  horsepower: number;
  powerUnit: "CV" | "HP";
  zeroToHundredSec: string;
  topSpeedKmh: number;
  topSpeedLabel: string;
  engine: string;
  powertrainShort: string;
  powertrainModeLabel: string;
  transmission: string;
  seats: number;
  colors: string[];
  image: string;
  galleryUrls: string[];
  locationShot: string;
  shortDescription: string;
  longDescription: string;
  featured: boolean;
  sortOrder: number;
}

export const DEGA_VEHICLES: RawDegaVehicle[] = [
  {
    "id": "bugatti-chiron",
    "slug": "bugatti-chiron",
    "brand": "Bugatti",
    "category": "hypercar",
    "categories": [
      "Hypercar"
    ],
    "name": "Bugatti Chiron",
    "dockLabel": "CHIRON",
    "trim": "Hypercar · 100 km/day",
    "year": 2025,
    "dailyRateEur": null,
    "dailyRateToEur": null,
    "includedKmPerDay": 100,
    "extraKmPriceEur": 100,
    "depositEur": 50000,
    "horsepower": 1500,
    "powerUnit": "HP",
    "zeroToHundredSec": "2.4s",
    "topSpeedKmh": 420,
    "topSpeedLabel": "261 mph",
    "engine": "8.0L Quad-Turbo W16",
    "powertrainShort": "Quad-Turbo W16",
    "powertrainModeLabel": "Hypercar",
    "transmission": "7-Speed DSG",
    "seats": 2,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9e795e86e_power-rent_xelugzssbpfregd44zbz.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9e795e86e_power-rent_xelugzssbpfregd44zbz.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1cb8264f9_power-rent_mdkvxvsksrjlf8rwwlin.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/510469207_power-rent_plwkeplwbua26rpoon48.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c6eb979ab_power-rent_qdn80ndcr9fnphijvbfn.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/90303fa73_power-rent_rgrdhscc6ebbn2j3pyct.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/bb1e953c1_power-rent_kf4xdcqw7feoevgougtb.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Noir Brillant on gold wheels — the Bugatti Chiron is the pinnacle of automotive engineering, one of the most exclusive hypercars on earth.",
    "longDescription": "The Bugatti Chiron needs no introduction. Its 8.0-litre quad-turbocharged W16 engine produces 1,500 horsepower and 1,600 Nm of torque — figures that place it in an entirely different category from any other road car. This example is finished in Noir Brillant with a red pinstripe, riding on bespoke gold aluminium wheels that echo the opulence of Monaco itself. The W16 engine bay, visible through the glass rear deck, is a sculpture in its own right. Inside, hand-stitched Chiron-embossed black leather with diamond quilting and gold contrast stitching wraps every surface, paired with exposed carbon fibre and polished aluminium controls. Driving a Chiron on the Corniche between Monaco and Èze is one of the rarest automotive experiences in the world — and with DeGa Auto you rent it directly from the car's owner.",
    "featured": true,
    "sortOrder": 1
  },
  {
    "id": "bentley-bentayga-v8",
    "slug": "bentley-bentayga-v8",
    "brand": "Bentley",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Bentley Bentayga V8",
    "dockLabel": "BENTAYGA V8",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1200,
    "dailyRateToEur": 1600,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 6000,
    "horsepower": 542,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.4s",
    "topSpeedKmh": 290,
    "topSpeedLabel": "180 mph",
    "engine": "4.0L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic",
    "seats": 5,
    "colors": [
      "white",
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/61477e7ad_power-rent_dh7akizae8q0kffzrjxy.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/61477e7ad_power-rent_dh7akizae8q0kffzrjxy.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/afc267f09_power-rent_wwytfuclokxuuomwujhb.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6af824077_power-rent_brpzfwrluo74hu4g3i9q.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/731470cb6_power-rent_faiqkoirrj6qnv7yarvd.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/bd835a29d_power-rent_mvzxp9mywtggzpcohmxj.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7dec970dc_power-rent_ynzsaqq4rubdz5jopkij.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "The definitive luxury SUV — Crewe craftsmanship meeting alpine capability.",
    "longDescription": "The Bentley Bentayga redefined what a luxury SUV could be. Its handcrafted cabin — quilted leather, open-pore wood veneer, and knurled metal controls — is a mobile drawing room that happens to conceal 542 horsepower. The twin-turbocharged V8 propels this stately machine with an authority that belies its refinement, while air suspension irons every surface into silk. From the snow-covered switchbacks of Courchevel to the cobblestones of Nice's Vieux Quartier, the Bentayga is equally composed. It carries luggage for extended stays with effortless elegance, and its commanding presence ensures the right first impression at any palace hotel entrance.",
    "featured": true,
    "sortOrder": 3
  },
  {
    "id": "rolls-royce-cullinan-black-badge",
    "slug": "rolls-royce-cullinan-black-badge",
    "brand": "Rolls-Royce",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Rolls-Royce Cullinan Black Badge",
    "dockLabel": "CULLINAN BLACK BADGE",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 3850,
    "dailyRateToEur": 5500,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 15,
    "depositEur": 19500,
    "horsepower": 600,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.9s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "6.75L Twin-Turbo V12",
    "powertrainShort": "V12",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic",
    "seats": 5,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/71cc2e6bb_power-rent_j2esiojdgj8yjkazs49z.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/71cc2e6bb_power-rent_j2esiojdgj8yjkazs49z.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/32469407f_power-rent_tgzr0ifpdzuqsqsynhus.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/eb55d6f09_power-rent_fistp6mzb0do0qienmro.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/cb00bc367_power-rent_lmduc7zgrquk2b8rltse.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/706f519cf_power-rent_tll5ufpn5chh8hzwoxqu.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "600-horsepower twin-turbo V12 luxury SUV in black with orange leather and starlight headliner — the ultimate statement of presence.",
    "longDescription": "The Rolls-Royce Cullinan Black Badge is the most commanding expression of the marque's luxury SUV — a darker, more assertive take on the Cullinan engineered for those who want presence without compromise. Finished in deep gloss black with a subtle orange pinstripe tracing the shoulder line, it wears the Black Badge treatment throughout: darkened chrome, blacked-out Pantheon grille surround, and 22-inch forged alloy wheels with orange-accented centre caps. Power comes from a 6.75-litre twin-turbocharged V12 producing 600 horsepower and 900 Nm of torque, delivered through an eight-speed ZF gearbox to all four wheels. The result is a 0–60 mph time of 4.9 seconds and a governed top speed of 155 mph — remarkable for a vehicle of this scale and weight. The self-levelling air suspension, four-wheel steering, and off-road capability mean the Cullinan is as composed on a mountain pass as it is on the Croisette. Inside, the cabin is a study in contrast: vibrant orange leather seats with embossed RR headrests, a starlight headliner with shooting stars, carbon-fibre trim inlaid with the Black Badge infinity logo, and a rear centre console with dual infotainment screens and folding tray tables. Every surface is hand-finished, every switch weighted to perfection. Available from €4,000 per day.",
    "featured": false,
    "sortOrder": 5
  },
  {
    "id": "ferrari-296-gtb",
    "slug": "ferrari-296-gtb",
    "brand": "Ferrari",
    "category": "supercar",
    "categories": [
      "Supercar"
    ],
    "name": "Ferrari 296 GTB",
    "dockLabel": "296 GTB",
    "trim": "Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1650,
    "dailyRateToEur": 2200,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 8500,
    "horsepower": 830,
    "powerUnit": "HP",
    "zeroToHundredSec": "2.9s",
    "topSpeedKmh": 330,
    "topSpeedLabel": "205 mph",
    "engine": "3.0L Twin-Turbo V6 Hybrid",
    "powertrainShort": "V6 Hybrid",
    "powertrainModeLabel": "Supercar",
    "transmission": "8-Speed F1 DCT",
    "seats": 2,
    "colors": [
      "red"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/749c92884_power-rent_ak4iyfw7bmkkcpisef5o.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/749c92884_power-rent_ak4iyfw7bmkkcpisef5o.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/cb711dbd2_power-rent_idis3fwzjdjwewsfurxj.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/dc9f5bde3_power-rent_jx0ouvwntcefigdfkil5.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/b8cd72634_power-rent_omez5xx59jczw3hayqew.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5c662031e_power-rent_p6el5b14scpergnywns1.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f9a7c2441_power-rent_pbw1e5njuddyivdhmdcl.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Rosso Corsa on cuoio leather — Ferrari's most technologically advanced mid-engined berlinetta, blending V6 hybrid power with purebred Maranello DNA.",
    "longDescription": "The Ferrari 296 GTB marks a new chapter in Maranello's history: the first mid-rear-engined road car to use a six-cylinder engine, fused with a plug-in hybrid system to produce 830 horsepower. Finished in Rosso Corsa with a bespoke hexagonal ceramic paint protection film, this example's visual drama is matched only by its performance. The twin-turbocharged V6 revs to 8,000 rpm with a sound that echoes Ferrari's Formula 1 heritage, while the hybrid unit fills every gap in the powerband with instant torque. Inside, the cockpit is driver-focused to the extreme: carbon fibre racing seats finished in cuoio brown leather, a carbon fibre-rimmed steering wheel housing all key controls, and Ferrari's latest digital dashboard. The 296 GTB is the ideal machine for the winding mountain roads above Monaco, offering a connection between car and driver that no other vehicle in the fleet can match.",
    "featured": true,
    "sortOrder": 5
  },
  {
    "id": "rolls-royce-cullinan-serie-ii",
    "slug": "rolls-royce-cullinan-serie-ii",
    "brand": "Rolls-Royce",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Rolls-Royce Cullinan Serie II",
    "dockLabel": "CULLINAN SERIE II",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 3400,
    "dailyRateToEur": 4800,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 10,
    "depositEur": 17000,
    "horsepower": 571,
    "powerUnit": "HP",
    "zeroToHundredSec": "5.2s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "6.75L Twin-Turbo V12",
    "powertrainShort": "V12",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic",
    "seats": 5,
    "colors": [
      "green",
      "silver"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7a9e5fe90_329c7405-6def-4719-8c62-c8914bc28f66-e1772563140438.webp",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7a9e5fe90_329c7405-6def-4719-8c62-c8914bc28f66-e1772563140438.webp",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/cd251e6cf_power-rent_ttv2ixnusbauo1ysq2ol.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/2d86dd0b0_power-rent_lgxonhp62kslezjppeyl.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/2de95e005_power-rent_a0d0bndwmmkldgrly2e0.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ae0bbf382_power-rent_rtfhvrifaz6a4jf5msnq.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/b69f2c0ba_power-rent_pdmurjmlfr30tu6z9ifx.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "571-horsepower twin-turbo V12 luxury SUV in olive-gold with white and ochre leather and starlight headliner — refined presence, redefined.",
    "longDescription": "The Rolls-Royce Cullinan Serie II is the latest evolution of the marque's benchmark luxury SUV, refined with sharper styling, updated technology, and an even more serene cabin. Finished in a distinctive metallic olive-gold bronze, it carries the signature Pantheon grille, Spirit of Ecstasy hood ornament, and 22-inch multi-spoke alloy wheels with centred RR caps. Power comes from the revered 6.75-litre twin-turbocharged V12 producing 571 horsepower and 850 Nm of torque, delivered through an eight-speed ZF gearbox to all four wheels. The result is a 0–60 mph time of 5.2 seconds and a governed top speed of 155 mph — effortless performance wrapped in absolute composure. The self-levelling air suspension with four-wheel steering isolates every surface, making the Cullinan as serene on a cobbled old town as it is on the open road. Inside, the Serie II introduces a fully digital glass dashboard with integrated instrument cluster and infotainment display, an analogue clock with silver face, and the iconic Spirit of Ecstasy rotary controller. The cabin is trimmed in a striking two-tone white and ochre-gold leather with contrast stitching, a starlight headliner, high-gloss black veneer with 'CULLINAN' etching, and rear tray tables for executive comfort. Available from €3,500 per day.",
    "featured": false,
    "sortOrder": 6
  },
  {
    "id": "ferrari-296-gts-spider",
    "slug": "ferrari-296-gts-spider",
    "brand": "Ferrari",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Ferrari 296 GTS Spider",
    "dockLabel": "296 GTS SPIDER",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1850,
    "dailyRateToEur": 2400,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 8,
    "depositEur": 9500,
    "horsepower": 830,
    "powerUnit": "HP",
    "zeroToHundredSec": "2.9s",
    "topSpeedKmh": 330,
    "topSpeedLabel": "205 mph",
    "engine": "3.0L Twin-Turbo V6 Hybrid",
    "powertrainShort": "V6 Hybrid",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed F1 DCT",
    "seats": 2,
    "colors": [
      "red"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/362eda35e_IMG_8457.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/362eda35e_IMG_8457.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d063e6e7b_IMG_8458.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/907d49979_IMG_8459.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6df7107a5_IMG_8460.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/98689b229_IMG_8461.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f103fa8bb_IMG_8462.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Rosso Corsa open-air — the Ferrari 296 GTS Spider delivers 830 hybrid horsepower with the roof down, making it the ultimate convertible experience on the Côte d'Azur.",
    "longDescription": "The Ferrari 296 GTS Spider is the open-top version of Ferrari's revolutionary hybrid V6 berlinetta, and arguably the most visceral way to experience 830 horsepower on the roads around Monaco. The retractable hardtop folds away in just 14 seconds, exposing you to the full symphony of the twin-turbocharged V6 revving to 8,000 rpm — a sound unlike anything else on the road. Finished in Rosso Corsa with yellow brake calipers, the 296 GTS is visually arresting from every angle. The interior wraps driver and passenger in black leather with red contrast stitching and carbon fibre accents throughout, the minimalist cockpit placing every control exactly where instinct demands. With the hybrid system delivering instant torque and the DCT gearbox firing off shifts in milliseconds, the 296 GTS offers a driving intensity that makes the mountain roads above Monaco feel like a private race circuit. Available for daily and multi-day hire by private arrangement through Dega Monaco.",
    "featured": true,
    "sortOrder": 6
  },
  {
    "id": "rolls-royce-cullinan-serie-ii-teal",
    "slug": "rolls-royce-cullinan-serie-ii-teal",
    "brand": "Rolls-Royce",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Rolls-Royce Cullinan Serie II",
    "dockLabel": "CULLINAN SERIE II",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 3400,
    "dailyRateToEur": 4800,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 10,
    "depositEur": 17000,
    "horsepower": 571,
    "powerUnit": "HP",
    "zeroToHundredSec": "5.2s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "6.75L Twin-Turbo V12",
    "powertrainShort": "V12",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic",
    "seats": 5,
    "colors": [
      "green",
      "silver"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5005f50e8_power-rent_k33gsirkduudobqzp2s8.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5005f50e8_power-rent_k33gsirkduudobqzp2s8.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ed5235a84_power-rent_w2b7jrcazmjrassdyuf1.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f70323a61_power-rent_va2qjoew0yt3kc6m0nex.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e153d3bb6_power-rent_yie8qnvjwv2stiqzg6yq.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7b5c7eca9_power-rent_hmfjwekg3qmt5c9uekto.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/2d083f2de_power-rent_lowkca7iciorhy3nbcpk.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/82ac994e1_power-rent_tgekrnwqly09xeel7paj.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "571-horsepower twin-turbo V12 luxury SUV in teal grey-green with tan leather and wood veneer — a second Cullinan Serie II for the fleet.",
    "longDescription": "A second Rolls-Royce Cullinan Serie II joins the fleet — this example finished in a sophisticated muted teal grey-green over a tan and black leather interior with high-gloss wood veneer. Carrying the signature Pantheon grille, Spirit of Ecstasy hood ornament, and 22-inch multi-spoke alloy wheels with centred RR caps, it shares the same effortless presence as its sibling. Power comes from the revered 6.75-litre twin-turbocharged V12 producing 571 horsepower and 850 Nm of torque, delivered through an eight-speed ZF gearbox to all four wheels. The result is a 0–60 mph time of 5.2 seconds and a governed top speed of 155 mph — effortless performance wrapped in absolute composure. The self-levelling air suspension with four-wheel steering isolates every surface, making the Cullinan as serene on a cobbled old town as it is on the open road. Inside, the cabin is trimmed in two-tone tan and black leather with white piping, embossed RR headrests, a high-gloss wood veneer centre console with integrated crystal decanter and glasses, rear tray tables, and a starlight headliner. The two-piece tailgate opens to a deep, carpeted load area with retractable privacy shelf. Available from €3,500 per day.",
    "featured": false,
    "sortOrder": 7
  },
  {
    "id": "ferrari-488-spider",
    "slug": "ferrari-488-spider",
    "brand": "Ferrari",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Ferrari 488 Spider",
    "dockLabel": "488 SPIDER",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1300,
    "dailyRateToEur": 1800,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 6500,
    "horsepower": 660,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.0s",
    "topSpeedKmh": 327,
    "topSpeedLabel": "203 mph",
    "engine": "3.9L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Convertible",
    "transmission": "7-Speed F1 DCT",
    "seats": 2,
    "colors": [
      "red"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/14becddd8_IMG_8542.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/14becddd8_IMG_8542.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/74da1caad_IMG_8543.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8529107bc_IMG_8544.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ba54119dc_IMG_8545.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d5b2836fe_IMG_8546.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Rosso Corsa with a full red interior — the Ferrari 488 Spider is the quintessential open-air supercar experience on the Côte d'Azur.",
    "longDescription": "The Ferrari 488 Spider remains one of the most celebrated convertible supercars ever produced from Maranello. Its 3.9-litre twin-turbocharged V8 produces 660 horsepower with a ferocity that earned it the International Engine of the Year award, while the retractable hardtop folds in just 14 seconds to reveal the full drama of that soundtrack to the sky. This example is finished in Rosso Corsa over a full Rosso leather interior — an uncompromisingly Italian combination that turns heads on every boulevard in Monaco. The cockpit places driver and passenger in sculpted sport seats wrapped entirely in red leather with black contrast stitching, the Manettino dial on the steering wheel offering complete control over the car's dynamic character. From the Casino Square to the Grand Corniche, the 488 Spider transforms every road into an occasion. Available from €1,300 per day through Dega Monaco.",
    "featured": true,
    "sortOrder": 7
  },
  {
    "id": "rolls-royce-dawn",
    "slug": "rolls-royce-dawn",
    "brand": "Rolls-Royce",
    "category": "convertible",
    "categories": [
      "Convertible",
      "Grand Tourer"
    ],
    "name": "Rolls-Royce Dawn",
    "dockLabel": "DAWN",
    "trim": "Convertible · Grand Tourer · 150 km/day",
    "year": 2025,
    "dailyRateEur": 2750,
    "dailyRateToEur": 3800,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 10,
    "depositEur": 14000,
    "horsepower": 563,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.9s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "6.6L Twin-Turbo V12",
    "powertrainShort": "V12",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed Automatic",
    "seats": 4,
    "colors": [
      "blue"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/674163681_power-rent_a4rn5bwehgggugig0h2v.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/674163681_power-rent_a4rn5bwehgggugig0h2v.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3f92113cd_power-rent_ligkjngqgwpwryxf5whi.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/548cd0d38_power-rent_pvtkq1voowjuvqsicfvm.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f76702d7b_power-rent_e7hhy3lkk0zejoq92gpp.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/656b6a3d5_power-rent_hw7g3zogi04qoicyrleq.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7c27d72b7_power-rent_nu3zbl8m3rycytzvxc7h.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "563-horsepower twin-turbo V12 four-seat convertible in royal blue with red leather — the quietest open-top in the world.",
    "longDescription": "The Rolls-Royce Dawn is the marque's most evocative modern convertible — a four-seat drophead designed to be the quietest open-top car in the world. Finished in deep royal blue with a black fabric soft-top and a vibrant red leather interior, it is a car that turns every harbour-front arrival into an event. The signature Pantheon grille, Spirit of Ecstasy hood ornament, and polished multi-spoke alloy wheels with red brake calipers give it a presence that is both elegant and assertive. Power comes from a 6.6-litre twin-turbocharged V12 producing 563 horsepower and 820 Nm of torque, delivered through an eight-speed ZF gearbox to the rear wheels. The result is a 0–60 mph time of 4.9 seconds and a governed top speed of 155 mph — effortless, silent, and endlessly composed. The Dawn's bespoke suspension and air springs keep the ride impossibly smooth whether the roof is up or down, and the soft-top opens in 22 seconds at speeds of up to 30 mph. Inside, the cabin is trimmed in striking bright red leather with black inserts and white piping, a high-gloss black dashboard with the iconic analogue clock bearing the 'DAWN' nameplate, chrome-rimmed circular air vents, and a starlight headliner. Every surface is hand-finished, every switch weighted to perfection. Available from €2,800 per day.",
    "featured": false,
    "sortOrder": 8
  },
  {
    "id": "ferrari-f8-spider",
    "slug": "ferrari-f8-spider",
    "brand": "Ferrari",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Ferrari F8 Spider",
    "dockLabel": "F8 SPIDER",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1650,
    "dailyRateToEur": 2200,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 7,
    "depositEur": 8500,
    "horsepower": 710,
    "powerUnit": "HP",
    "zeroToHundredSec": "2.9s",
    "topSpeedKmh": 340,
    "topSpeedLabel": "211 mph",
    "engine": "3.9L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Convertible",
    "transmission": "7-Speed F1 DCT",
    "seats": 2,
    "colors": [
      "red",
      "black",
      "yellow"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ac49e50be_IMG_8549.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ac49e50be_IMG_8549.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0cdaae44b_IMG_8550.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/da6c66b5d_IMG_8551.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7521396fc_IMG_8552.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/94ec16021_IMG_8553.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Rosso Corsa with a black interior — the Ferrari F8 Spider delivers 710 horsepower with the roof down, photographed on Monaco's iconic harbour front.",
    "longDescription": "The Ferrari F8 Spider is the most powerful production convertible Ferrari has ever built using its legendary twin-turbocharged V8, producing 710 horsepower and a soundtrack that reverberates off Monaco's harbour walls like nothing else on the road. The retractable hardtop folds in 14 seconds, opening the cockpit to the Mediterranean sky and the full roar of an engine that won the International Engine of the Year award five consecutive times. This example is finished in Rosso Corsa over a black leather interior with red contrast stitching and carbon fibre detailing throughout. The aerodynamic body draws directly from the Ferrari 488 Challenge and 488 Pista, with S-duct front bodywork and a blown rear spoiler generating significant downforce at speed. Photographed at Monaco's Port Hercule, the F8 Spider is at home on the Principality's sun-drenched streets and mountain passes alike. Available from €1,650 per day through Dega Monaco.",
    "featured": true,
    "sortOrder": 8
  },
  {
    "id": "audi-rs6-avant",
    "slug": "audi-rs6-avant",
    "brand": "Audi",
    "category": "grand-tourer",
    "categories": [
      "Grand Tourer"
    ],
    "name": "Audi RS6 Avant",
    "dockLabel": "RS6 AVANT",
    "trim": "Grand Tourer · 150 km/day",
    "year": 2025,
    "dailyRateEur": 700,
    "dailyRateToEur": 900,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 3,
    "depositEur": 3500,
    "horsepower": 630,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.4s",
    "topSpeedKmh": 306,
    "topSpeedLabel": "190 mph",
    "engine": "4.0L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Grand Tourer",
    "transmission": "8-Speed Tiptronic",
    "seats": 5,
    "colors": [
      "silver"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3cc8d34f6_power-rent_gixzrwstvecu7hyqvfps.png",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3cc8d34f6_power-rent_gixzrwstvecu7hyqvfps.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/69610b56c_power-rent_bqnqwpfho1d3kpdvr4g0.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/2fa39a6e8_power-rent_dezc7hbhyuqrantp9vbx.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9f504ad83_power-rent_ghvqnmssdm2qowsrjrle.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3cd311cc4_power-rent_u4zrrgjwqwt8zaibdxhn.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "The ultimate performance estate — 630 horsepower wrapped in understated Nardo Grey, with all-wheel drive precision and supercar pace.",
    "longDescription": "The Audi RS6 Avant is the definitive sleeper — a car that conceals its extraordinary performance beneath the guise of a refined estate. Its 4.0-litre twin-turbocharged V8 produces 630 horsepower, launching this practical grand tourer to 100 km/h in 3.4 seconds. Quattro all-wheel drive delivers traction in any condition, from the autoroutes of Paris to Alpine passes above Courchevel. Inside, quilted leather sport seats with RS red stitching, a panoramic virtual cockpit, and ambient lighting create a cockpit of focused luxury. The RS6 Avant carries five in comfort while matching supercars at the traffic lights — the perfect choice for those who refuse to compromise.",
    "featured": true,
    "sortOrder": 8
  },
  {
    "id": "rolls-royce-ghost-black-badge",
    "slug": "rolls-royce-ghost-black-badge",
    "brand": "Rolls-Royce",
    "category": "sedan",
    "categories": [
      "Sedan"
    ],
    "name": "Rolls-Royce Ghost Black Badge",
    "dockLabel": "GHOST BLACK BADGE",
    "trim": "Sedan · 150 km/day",
    "year": 2025,
    "dailyRateEur": 2100,
    "dailyRateToEur": 3200,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 10,
    "depositEur": 10500,
    "horsepower": 591,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.3s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "6.6L Twin-Turbo V12",
    "powertrainShort": "V12",
    "powertrainModeLabel": "Sedan",
    "transmission": "8-Speed Automatic",
    "seats": 5,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/51d8494d9_power-rent_xaop6bhu2v2jzve1qbol.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/51d8494d9_power-rent_xaop6bhu2v2jzve1qbol.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8c23e8c39_power-rent_kfgcot3zmm3s1ypnb4ue.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/404689398_power-rent_ocaes6m4ysaeqm5qwm0e.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/38797bf87_power-rent_excfnyspkgayoykjnlz0.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/63705cc8b_power-rent_drtd7z9qgokm9yfpls81.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "591-horsepower twin-turbo V12 luxury saloon in matte black with two-tone black and white leather — the darker side of Rolls-Royce.",
    "longDescription": "The Rolls-Royce Ghost Black Badge is the darker, more assertive expression of the marque's modern luxury saloon — a car engineered for those who prefer their opulence understated. Finished in a deep matte black wrap with dark chrome trim, blacked-out Pantheon grille, and 21-inch multi-spoke alloy wheels, it carries a presence that is both discreet and unmistakably Rolls-Royce. The Spirit of Ecstasy stands in dark chrome atop the long bonnet, while dark-tinted LED tail lights and rectangular exhaust finishers complete the stealthy aesthetic. Power comes from an uprated 6.6-litre twin-turbocharged V12 producing 591 horsepower and 900 Nm of torque, delivered through an eight-speed ZF gearbox to all four wheels. The result is a 0–60 mph time of 4.3 seconds and a governed top speed of 155 mph — effortless performance delivered with absolute silence and composure. The Planar suspension system reads the road ahead and adjusts in milliseconds, keeping the ride impossibly smooth regardless of surface. Inside, the cabin is trimmed in a striking two-tone black and white leather with black carpeting, a starlight headliner with over 1,300 fibre-optic stars, and the signature Black Badge infinity motif woven throughout. Every surface is hand-finished, every switch weighted to perfection. Available from €2,200 per day.",
    "featured": false,
    "sortOrder": 9
  },
  {
    "id": "ferrari-portofino",
    "slug": "ferrari-portofino",
    "brand": "Ferrari",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Ferrari Portofino",
    "dockLabel": "PORTOFINO",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1200,
    "dailyRateToEur": 1600,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 6000,
    "horsepower": 600,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.5s",
    "topSpeedKmh": 320,
    "topSpeedLabel": "199 mph",
    "engine": "3.9L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Convertible",
    "transmission": "7-Speed F1 DCT",
    "seats": 4,
    "colors": [
      "red"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f96e96fe4_IMG_8554.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f96e96fe4_IMG_8554.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/886e97c00_IMG_8555.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/495156909_IMG_8556.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d9325fd07_IMG_8557.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0806da8e0_IMG_8558.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Rosso Corsa with a bespoke blue and white racing stripe — the Ferrari Portofino is the most elegant and accessible way to experience Maranello's twin-turbo V8 open-air.",
    "longDescription": "The Ferrari Portofino is Ferrari's gran turismo convertible — a car that combines genuine supercar performance with the comfort and versatility to cross continents in style. This striking example is finished in Rosso Corsa and personalised with a bold blue and white centre stripe running the full length of the car, evoking the spirit of Ferrari's historic racing liveries. The retractable hardtop opens in 14 seconds to reveal a beautifully trimmed black leather interior with the Portofino script embossed on the dashboard, offering a 2+2 configuration rare among Ferraris at this level. The 3.9-litre twin-turbocharged V8 produces 600 horsepower, enough to reach 100 km/h in 3.5 seconds while delivering a refined, approachable character that makes it ideal for longer touring routes along the Côte d'Azur. Available from €1,200 per day through Dega Monaco.",
    "featured": false,
    "sortOrder": 9
  },
  {
    "id": "rolls-royce-ghost-long",
    "slug": "rolls-royce-ghost-long",
    "brand": "Rolls-Royce",
    "category": "sedan",
    "categories": [
      "Sedan"
    ],
    "name": "Rolls-Royce Ghost Long",
    "dockLabel": "GHOST LONG",
    "trim": "Sedan · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1950,
    "dailyRateToEur": 2900,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 6,
    "depositEur": 10000,
    "horsepower": 563,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.6s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "6.75L Twin-Turbo V12",
    "powertrainShort": "V12",
    "powertrainModeLabel": "Sedan",
    "transmission": "8-Speed Automatic",
    "seats": 5,
    "colors": [
      "dark blue"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/aacf5f89d_power-rent_uojsyjsgmduc1j5ve3cx.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/aacf5f89d_power-rent_uojsyjsgmduc1j5ve3cx.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e8c0edf93_power-rent_wwshlyfd9egqdat9mpem.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5aaaec991_power-rent_abh98tjcednejm0zevjk.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/11576adf7_power-rent_sguzjgm4wmggod3gucbv.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7d6c336ac_power-rent_rg8ugl410gyh1tbbdq81.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/bf1c5c617_power-rent_r3d5syigdo0khwzlnxnn.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "563-horsepower twin-turbo V12 extended-wheelbase luxury saloon in midnight navy with two-tone black and white leather — engineered to be driven in.",
    "longDescription": "The Rolls-Royce Ghost Long is the extended-wheelbase expression of the marque's modern luxury saloon — a car engineered for those who prefer to be driven as much as to drive. Finished in a deep, glossy midnight navy with a hand-painted white coachline, polished chrome Pantheon grille, and the Spirit of Ecstasy hood ornament, it carries a presence that is both elegant and quietly authoritative. The 21-inch multi-spoke chrome alloy wheels and chrome window surrounds catch the light at every angle, while the extended wheelbase adds a further 170 mm of rear legroom over the standard Ghost. Power comes from a 6.75-litre twin-turbocharged V12 producing 563 horsepower and 850 Nm of torque, delivered through an eight-speed ZF gearbox to the rear wheels. The result is a 0–60 mph time of 4.6 seconds and a governed top speed of 155 mph — effortless, silent, and endlessly composed. The Planar suspension system reads the road ahead and adjusts in milliseconds, keeping the ride impossibly smooth regardless of surface. Inside, the cabin is trimmed in a striking two-tone black and white leather with black carpeting, a high-gloss black dashboard with the illuminated 'GHOST' nameplate and starlight fascia, light oak wood veneer trim, chrome-rimmed circular air vents, and a starlight headliner with over 1,300 fibre-optic stars. The rear cabin features individual captain's seats with embossed RR headrests, a refrigerated centre console with crystal champagne flutes, and every surface hand-finished to perfection. Available from €2,000 per day.",
    "featured": false,
    "sortOrder": 10
  },
  {
    "id": "ferrari-purosangue",
    "slug": "ferrari-purosangue",
    "brand": "Ferrari",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Ferrari Purosangue",
    "dockLabel": "PUROSANGUE",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 2750,
    "dailyRateToEur": 3500,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 10,
    "depositEur": 14000,
    "horsepower": 725,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.3s",
    "topSpeedKmh": 311,
    "topSpeedLabel": "193 mph",
    "engine": "6.5L Naturally Aspirated V12",
    "powertrainShort": "V12",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed F1 DCT",
    "seats": 4,
    "colors": [
      "blue"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4b911a692_c147f987-cc5c-463a-92a3-556abd67b74c.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4b911a692_c147f987-cc5c-463a-92a3-556abd67b74c.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8e4b4d6aa_fea4580f-31e6-4319-8d8e-c117d8785726.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4b9eeb972_4aad6979-ab5f-449e-a23e-c80913808170.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c3167cdcd_d26b7e1a-3b99-4288-be21-13da38a9b5e6.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9081be661_bdeb5edc-bf24-4866-94f1-e2ede7cab1fa.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f412b2d5f_2653948b-a002-4e3c-ad73-9be5622c3a33.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Deep blue over a sumptuous Cuoio leather interior — the Ferrari Purosangue is the world's only V12 four-door SUV, redefining what a Ferrari can be.",
    "longDescription": "The Ferrari Purosangue is one of the most extraordinary automobiles ever created — the world's only naturally aspirated V12 SUV, built by the house that invented the supercar. This immaculate example is finished in deep Blu Pozzi over a full Cuoio tan leather and Alcantara interior, with suicide rear doors revealing four individual sports seats, a panoramic glass roof, and carbon fibre trim throughout. The 6.5-litre V12 sits behind the front axle for perfect weight distribution, producing 725 horsepower and a spine-tingling screaming soundtrack unique among SUVs. Four-wheel steering, active suspension, and torque vectoring make it as precise as a sports car despite its dimensions, while the rear-hinged back doors and rear-biased all-wheel drive make every journey feel like an occasion. Available in strictly limited supply through Dega Monaco, the Purosangue represents the ultimate expression of the Ferrari lifestyle — from €2,750 per day.",
    "featured": true,
    "sortOrder": 10
  },
  {
    "id": "aston-martin-vantage-v8-spider",
    "slug": "aston-martin-vantage-v8-spider",
    "brand": "Aston Martin",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Aston Martin Vantage V8 Spider",
    "dockLabel": "VANTAGE V8 SPIDER",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1100,
    "dailyRateToEur": 1100,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 5500,
    "horsepower": 503,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.6s",
    "topSpeedKmh": 306,
    "topSpeedLabel": "190 mph",
    "engine": "4.0L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed Automatic",
    "seats": 2,
    "colors": [
      "green"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c443c0c15_power-rent_a2stdwiqv5byjjp5z69j.png",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c443c0c15_power-rent_a2stdwiqv5byjjp5z69j.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/708a3b242_power-rent_qjjwga9tcks07hmdhsy5.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d420c7959_power-rent_lyrlliy13ifknxfhicvi.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/173410618_power-rent_k6rvbo9lgpluvpfakigv.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ec8b14ae2_power-rent_efpjyysflafdevjupod1.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/91a33b447_power-rent_cv8yaeea8qvua3945aj3.png"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "The Aston Martin Vantage V8 Spider — open-air British brutality dressed in racing green, with 503 bhp and the soul of a thoroughbred.",
    "longDescription": "The Aston Martin Vantage V8 Spider is the purest expression of open-top British performance. Clothed in a deep racing green finish with bronze alloys, this Spider fuses visceral 4.0-litre twin-turbo V8 power with a cockpit of dark Alcantara and polished aluminium. Electronically folding fabric roof, sport-tuned suspension, and an exhaust note crafted to thrill — this is the definitive convertible for the Côte d'Azur. Available for self-drive rental across Monaco, Nice, Cannes and beyond, with concierge delivery to your hotel or villa.",
    "featured": true,
    "sortOrder": 10
  },
  {
    "id": "rolls-royce-spectre-electric",
    "slug": "rolls-royce-spectre-electric",
    "brand": "Rolls-Royce",
    "category": "grand-tourer",
    "categories": [
      "Grand Tourer"
    ],
    "name": "Rolls-Royce Spectre Electric",
    "dockLabel": "SPECTRE ELECTRIC",
    "trim": "Grand Tourer · 150 km/day",
    "year": 2025,
    "dailyRateEur": 3300,
    "dailyRateToEur": 4500,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 15,
    "depositEur": 16500,
    "horsepower": 577,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.4s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "Dual Electric Motors (102 kWh Battery)",
    "powertrainShort": "Full Electric",
    "powertrainModeLabel": "Grand Tourer",
    "transmission": "Single-Speed Automatic",
    "seats": 4,
    "colors": [
      "green"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1bff1e622_power-rent_rjwene9pjuvjxstkqvty.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1bff1e622_power-rent_rjwene9pjuvjxstkqvty.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/640734e7d_power-rent_pxlcmyc14553msbp9scd.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/2a40fab8b_power-rent_deugydge27shflxxk9yc.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/923c493ce_power-rent_ivhogrkxtwh7fhpvuhv1.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/42b4ab177_power-rent_pjmdhdb4rkvmpphqktxu.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "577-horsepower dual-motor electric fastback coupe in olive-gold with cream and ochre leather — the first fully electric Rolls-Royce.",
    "longDescription": "The Rolls-Royce Spectre is the marque's first fully electric motor car — a two-door fastback coupe that redefines effortless luxury for a new era. Finished in a sophisticated olive-gold metallic with a chrome Pantheon grille, slim LED headlights, and large geometric multi-spoke alloy wheels, it carries a presence that is both futuristic and unmistakably Rolls-Royce. The Spirit of Ecstasy stands proudly atop the long bonnet, while the sweeping fastback roofline and aerodynamic surfacing give the Spectre a silhouette unlike anything else on the road. Power comes from dual electric motors producing 577 horsepower and 900 Nm of torque, fed by a 102 kWh battery that delivers a refined, silent range of up to 520 km (WLTP). The result is a 0–60 mph time of 4.4 seconds and a governed top speed of 155 mph — instant, effortless, and utterly silent. The Planar suspension system reads the road ahead and adjusts in milliseconds, while the electric powertrain eliminates vibration entirely, making the Spectre the smoothest-riding Rolls-Royce ever built. Inside, the cabin is trimmed in a striking two-tone cream and mustard-ochre leather with high-gloss black dashboard panels, chrome-rimmed circular air vents, a full-width digital display, and the signature illuminated 'SPECTRE' fascia with over 5,500 starlight stars. Every surface is hand-finished, every switch weighted to perfection. Available from €3,300 per day.",
    "featured": false,
    "sortOrder": 11
  },
  {
    "id": "ferrari-roma-spider",
    "slug": "ferrari-roma-spider",
    "brand": "Ferrari",
    "category": "convertible",
    "categories": [
      "Convertible",
      "Grand Tourer"
    ],
    "name": "Ferrari Roma Spider",
    "dockLabel": "ROMA SPIDER",
    "trim": "Convertible · Grand Tourer · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1600,
    "dailyRateToEur": 2100,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 7,
    "depositEur": 8000,
    "horsepower": 620,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.4s",
    "topSpeedKmh": 320,
    "topSpeedLabel": "199 mph",
    "engine": "3.9L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed F1 DCT",
    "seats": 2,
    "colors": [
      "red"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5a7def57d_IMG_8565.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5a7def57d_IMG_8565.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/54673227d_IMG_8566.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3cac9f8c4_IMG_8567.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/733d9dca5_IMG_8568.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6e43da728_IMG_8569.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Rosso Corsa over a stunning Cuoio tan leather interior — the Ferrari Roma Spider captures la dolce vita open-air, photographed on Monaco's iconic harbour front.",
    "longDescription": "The Ferrari Roma Spider is perhaps the most beautiful open-top Ferrari in a generation — a car that celebrates the carefree lifestyle of 1950s and 60s Rome with thoroughly modern performance. This breathtaking example is finished in Rosso Corsa over a Cuoio quilted tan leather interior with the Prancing Horse embossed on each headrest, creating a cabin of extraordinary elegance. The retractable hardtop disappears in just 13.5 seconds at speeds up to 60 km/h, opening the cockpit to the Mediterranean sky and the full voice of the 3.9-litre twin-turbocharged V8. With 620 horsepower channelled through Ferrari's eight-speed dual-clutch gearbox, the Roma Spider reaches 100 km/h in 3.4 seconds while remaining beautifully refined at a cruise along the Corniche. The clean, neo-classic exterior lines draw from the great Ferrari gran turismos of the past, updated with a digital cockpit and the latest generation Side Slip Control. Photographed at Monaco's Port Hercule, the Roma Spider is the definitive luxury convertible for the Riviera. Available from €1,600 per day through Dega Monaco.",
    "featured": true,
    "sortOrder": 11
  },
  {
    "id": "bentley-continental-gt-speed-w12",
    "slug": "bentley-continental-gt-speed-w12",
    "brand": "Bentley",
    "category": "grand-tourer",
    "categories": [
      "Grand Tourer"
    ],
    "name": "Bentley Continental GT Speed W12",
    "dockLabel": "CONTINENTAL GT SPEED W",
    "trim": "Grand Tourer · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1400,
    "dailyRateToEur": 2000,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 6,
    "depositEur": 7000,
    "horsepower": 659,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.5s",
    "topSpeedKmh": 335,
    "topSpeedLabel": "208 mph",
    "engine": "6.0L Twin-Turbo W12",
    "powertrainShort": "W12",
    "powertrainModeLabel": "Grand Tourer",
    "transmission": "8-Speed Dual-Clutch",
    "seats": 4,
    "colors": [
      "grey"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/2c67b4390_power-rent_eahs6mebuomhtvibo3n5.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/2c67b4390_power-rent_eahs6mebuomhtvibo3n5.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9422bad93_power-rent_mrekrid53amadryldyp2.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/46d6541c2_power-rent_nopju8qied72xiwug6je.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/45977d3df_power-rent_pucexdeczya4m2pjpybs.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "The pinnacle of grand touring — 659 horsepower of W12 excellence wrapped in hand-stitched cognac leather.",
    "longDescription": "The Bentley Continental GT Speed W12 represents the absolute pinnacle of grand touring. Its 6.0-litre twin-turbocharged W12 engine produces 659 horsepower, delivering a 208 mph top speed with a refinement that makes the milestone feel effortless. The Speed specification adds dynamic chassis tuning and 22-inch wheels, while the cognac-and-cream quilted leather interior — stitched by Crewe's master craftspeople — sets a standard no rival can match. From the mountain passes above Monaco to the coastal road between Cannes and Saint-Tropez, the Continental GT Speed transforms every kilometre into an occasion. This is the car for those who understand that true luxury is not about restraint, but about the finest things done to perfection.",
    "featured": true,
    "sortOrder": 11
  },
  {
    "id": "ferrari-sf90-spider",
    "slug": "ferrari-sf90-spider",
    "brand": "Ferrari",
    "category": "hypercar",
    "categories": [
      "Hypercar",
      "Convertible"
    ],
    "name": "Ferrari SF90 Spider",
    "dockLabel": "SF90 SPIDER",
    "trim": "Hypercar · Convertible · 150 km/day",
    "year": 2025,
    "dailyRateEur": 2650,
    "dailyRateToEur": 3200,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 10,
    "depositEur": 13500,
    "horsepower": 1000,
    "powerUnit": "HP",
    "zeroToHundredSec": "2.5s",
    "topSpeedKmh": 340,
    "topSpeedLabel": "211 mph",
    "engine": "4.0L Twin-Turbo V8 + 3 Electric Motors (PHEV)",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Hypercar",
    "transmission": "8-Speed F1 DCT",
    "seats": 2,
    "colors": [
      "yellow"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3d7c2bead_IMG_8570.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3d7c2bead_IMG_8570.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/fca21e631_IMG_8571.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5b4e805bd_IMG_8572.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/241c3944f_IMG_8573.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Giallo Modena over a carbon and black leather interior — the Ferrari SF90 Spider is Ferrari's most powerful series production convertible ever, combining a twin-turbo V8 with three electric motors for 1,000 horsepower.",
    "longDescription": "The Ferrari SF90 Spider represents the absolute pinnacle of Ferrari's road car engineering — a plug-in hybrid hypercar that pairs a 4.0-litre twin-turbocharged V8 with three electric motors to produce a combined 1,000 horsepower, making it the most powerful series-production Ferrari ever built. This stunning example is finished in Giallo Modena with a black and yellow carbon-shelled interior, race harnesses, and full carbon fibre bucket seats that blur the line between road car and racing machine. The retractable hard top stows in just 14 seconds, transforming the SF90 into an open-air spectacle. All-wheel drive with torque vectoring delivers the 1,000 PS to the road with breathtaking precision, while three electric motors provide an instant surge of torque at any speed. In eManettino EV mode it can run silently on electric power alone; in RACE mode it unleashes one of the most extraordinary sensory experiences available on public roads. Available in strictly limited supply through Dega Monaco from €2,650 per day.",
    "featured": true,
    "sortOrder": 12
  },
  {
    "id": "bentley-continental-gtc-speed-edition-12",
    "slug": "bentley-continental-gtc-speed-edition-12",
    "brand": "Bentley",
    "category": "convertible",
    "categories": [
      "Convertible",
      "Grand Tourer"
    ],
    "name": "Bentley Continental GTC Speed Edition 12",
    "dockLabel": "CONTINENTAL GTC SPEED ",
    "trim": "Convertible · Grand Tourer · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1650,
    "dailyRateToEur": 2200,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 8500,
    "horsepower": 659,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.5s",
    "topSpeedKmh": 335,
    "topSpeedLabel": "208 mph",
    "engine": "6.0L Twin-Turbo W12",
    "powertrainShort": "W12",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed Dual-Clutch",
    "seats": 4,
    "colors": [
      "silver"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4eb0a0183_power-rent_wooqdax76vcbzs3aotv0.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4eb0a0183_power-rent_wooqdax76vcbzs3aotv0.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f8e976473_power-rent_kogqmdzovbp0mms12luh.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/184eb7287_power-rent_psy39m6oxacjszuzlnaz.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0f471747b_power-rent_rhaxtgypfgcqat2afygx.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e8bc582dd_power-rent_wl8ctd9qwpvyxfzoalrk.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/fefca56c7_power-rent_j8wacisamwaduysulg8c.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "The rarest open-air Bentley — the Speed Edition 12 convertible in exclusive Sage Green, with Monaco harbour as its natural backdrop.",
    "longDescription": "The Bentley Continental GTC Speed Edition 12 is the final, definitive expression of the W12-powered convertible grand tourer. Finished in a rare Sage Green exterior with gloss-black 22-inch Speed wheels and the iconic 'Speed Edition 12' script embossed across the dashboard, this is a collector's car that you can still drive every day. Lower the electrically operated hood in 19 seconds and let the 6.0-litre W12's 659 horsepower soundtrack fill the Riviera air. The interior's quilted leather and diamond-stitching provide a cosseting environment for two, while the panoramic views of Monaco's harbour complete the experience. This is Bentley at its most theatrical — and most desirable.",
    "featured": true,
    "sortOrder": 12
  },
  {
    "id": "lamborghini-huracan-evo-spyder",
    "slug": "lamborghini-huracan-evo-spyder",
    "brand": "Lamborghini",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Lamborghini Huracán EVO Spyder",
    "dockLabel": "HURACÁN EVO SPYDER",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1800,
    "dailyRateToEur": 2300,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 8,
    "depositEur": 9000,
    "horsepower": 640,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.1s",
    "topSpeedKmh": 325,
    "topSpeedLabel": "202 mph",
    "engine": "5.2L Naturally Aspirated V10",
    "powertrainShort": "V10",
    "powertrainModeLabel": "Convertible",
    "transmission": "7-Speed LDF Dual-Clutch",
    "seats": 2,
    "colors": [
      "light blue",
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/36dd11822_IMG_8575.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/36dd11822_IMG_8575.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0a5eaf62b_IMG_8574.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/837cee969_IMG_8576.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Verde Mantis over a dark Alcantara interior — the Lamborghini Huracán EVO Spyder delivers 640 horsepower of naturally aspirated V10 drama, open to the sky on the Riviera.",
    "longDescription": "The Lamborghini Huracán EVO Spyder is the definitive open-top supercar experience — a naturally aspirated 5.2-litre V10 screaming to 8,500 rpm with no turbos, no hybridisation, just pure analogue theatre in an age of increasingly complex hypercars. This stunning example is finished in Verde Mantis — Lamborghini's iconic electric green — with a dark Alcantara and carbon fibre interior featuring the signature fighter-jet red ignition cover and the full Huracán EVO infotainment system. The soft-top retracts in just 17 seconds to fully expose the V10's intoxicating exhaust note, while all-wheel drive and rear-wheel steering ensure the 640 horsepower is delivered with precision and confidence. LDVI (Lamborghini Dinamica Veicolo Integrata) continuously analyses driving inputs and road conditions to optimise torque distribution in real time. Photographed on the Côte d'Azur, this is the quintessential Riviera supercar — impossible to ignore, unforgettable to drive. Available from €1,800 per day through Dega Monaco.",
    "featured": true,
    "sortOrder": 13
  },
  {
    "id": "bentley-continental-gtc-speed-v8-hybrid",
    "slug": "bentley-continental-gtc-speed-v8-hybrid",
    "brand": "Bentley",
    "category": "convertible",
    "categories": [
      "Convertible",
      "Grand Tourer"
    ],
    "name": "Bentley Continental GTC Speed V8 Hybrid",
    "dockLabel": "CONTINENTAL GTC SPEED ",
    "trim": "Convertible · Grand Tourer · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1750,
    "dailyRateToEur": 2400,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 6,
    "depositEur": 9000,
    "horsepower": 769,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.2s",
    "topSpeedKmh": 338,
    "topSpeedLabel": "210 mph",
    "engine": "4.0L Twin-Turbo V8 + Electric Motor",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed Dual-Clutch",
    "seats": 4,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ec020f5f7_power-rent_janhujhf8bxg8dnhe2qp.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ec020f5f7_power-rent_janhujhf8bxg8dnhe2qp.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e461bf2c3_power-rent_hcdndgiwfmzuzy5jqftk.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/547c36e8e_power-rent_g43xrwynkhd4patblczd.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c94149b5e_power-rent_ifybtvhmwxpmeb4dnkkt.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/233d61c85_power-rent_ub3fmbdaxun1l3xrrzp7.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7db09ab08_power-rent_ufntv84gmut7xn82inrp.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/62cadadb2_power-rent_xje1mrxw8bpvsm5fzngr.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "The next generation of open-air Bentley — a V8 hybrid convertible with a bespoke grey and orange interior unlike anything else on the Riviera.",
    "longDescription": "The Bentley Continental GTC Speed V8 Hybrid represents the future of grand touring — a 769 horsepower marriage of twin-turbocharged V8 and electric motor, wrapped in glacier white and finished with one of the most extraordinary bespoke interiors Crewe has ever produced. The hand-stitched grey alcantara and leather cabin with vivid orange contrast piping, Speed-embroidered headrests and matching door cards is a rolling work of art. Lower the fabric hood in 19 seconds and experience the open sky above Monaco, the V8's soundtrack filling the air as the electric motor adds instant torque from every junction. This is Bentley's most technologically advanced convertible — and its most visually arresting.",
    "featured": true,
    "sortOrder": 13
  },
  {
    "id": "lamborghini-huracan-evo-spyder-blue",
    "slug": "lamborghini-huracan-evo-spyder-blue",
    "brand": "Lamborghini",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Lamborghini Huracán EVO Spyder",
    "dockLabel": "HURACÁN EVO SPYDER",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1800,
    "dailyRateToEur": 2300,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 6,
    "depositEur": 9000,
    "horsepower": 640,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.1s",
    "topSpeedKmh": 325,
    "topSpeedLabel": "202 mph",
    "engine": "5.2L Naturally Aspirated V10",
    "powertrainShort": "V10",
    "powertrainModeLabel": "Convertible",
    "transmission": "7-Speed LDF Dual-Clutch",
    "seats": 2,
    "colors": [
      "light blue",
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1e7171c48_0b5b854a-422c-4a78-96c3-8af57b41f1cf.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1e7171c48_0b5b854a-422c-4a78-96c3-8af57b41f1cf.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/b42a69def_c067308c-708e-4c19-94f3-51fbd0f48f0b.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f2bb46081_8d39c5b0-27e1-41c4-bc78-d6216aeb069b.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/efb39a082_ecb97145-daa5-4d89-99b7-9d78a92eb8d9.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/650952639_a0f5c00d-5c44-48b6-9367-f9872cfbe3aa.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/a652d321c_IMG_8577.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Blu Nethuns over a striking black and yellow leather interior — the Lamborghini Huracán EVO Spyder at its most theatrical, photographed on the cobblestones of Paris.",
    "longDescription": "This Lamborghini Huracán EVO Spyder is a masterclass in Lamborghini's Ad Personam personalisation programme — finished in the iconic Blu Nethuns electric blue with a sensational black and giallo (yellow) leather interior, Huracán EVO embroidery on the headrests, and carbon fibre roll hoops. The naturally aspirated 5.2-litre V10 produces 640 horsepower and revs to 8,500 rpm, generating one of the most visceral soundtracks in the automotive world. The soft top retracts in 17 seconds to fully expose both the driver and the V10's roar to the open air, while all-wheel drive with rear-wheel steering and Lamborghini's LDVI brain ensure the performance is always accessible and spectacular. Photographed on the cobbled streets of Paris, this example perfectly captures the drama and presence that only a Lamborghini can deliver. With the yellow interior contrasting against the deep blue exterior, this is perhaps the most visually striking car in the Dega Monaco fleet. Available from €1,800 per day.",
    "featured": false,
    "sortOrder": 14
  },
  {
    "id": "bentley-continental-gtc-speed-v8-hybrid-azure",
    "slug": "bentley-continental-gtc-speed-v8-hybrid-azure",
    "brand": "Bentley",
    "category": "convertible",
    "categories": [
      "Convertible",
      "Grand Tourer"
    ],
    "name": "Bentley Continental GTC Speed V8 Hybrid",
    "dockLabel": "CONTINENTAL GTC SPEED ",
    "trim": "Convertible · Grand Tourer · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1800,
    "dailyRateToEur": 2500,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 7,
    "depositEur": 9000,
    "horsepower": 769,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.2s",
    "topSpeedKmh": 338,
    "topSpeedLabel": "210 mph",
    "engine": "4.0L Twin-Turbo V8 + Electric Motor",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed Dual-Clutch",
    "seats": 4,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/370418880_power-rent_fv5yo2ulm3lfasput94h.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/370418880_power-rent_fv5yo2ulm3lfasput94h.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6b477939d_power-rent_fzckgczxmtwoscx7kold.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/21bc44518_power-rent_q38zzmddsuodkj6z0snu.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0c3188209_power-rent_usxw4ezbj35i4zlizrs4.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/292a91a31_power-rent_znhcoh9j73qukyhqxotz.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "A glacier white GTC Speed hybrid with a sumptuous cream and cognac leather interior — Bentley's Azure edition at its most refined.",
    "longDescription": "This Bentley Continental GTC Speed V8 Hybrid in glacier white is finished to Azure specification — a cabin draped in cream diamond-quilted leather and warm cognac hide that makes every journey feel like a first-class suite. The 769 horsepower hybrid powertrain delivers effortless thrust on the Autoroute de la Côte d'Azur, while the three-layer fabric hood lowers silently in 19 seconds to reveal an open sky above. Gloss-black 22-inch Speed wheels, a Speed sport exhaust, and the Azure script embossed on the fascia mark this out as a truly collector-grade convertible. Whether arriving at the Casino de Monte-Carlo or cruising the Grande Corniche, nothing announces your arrival quite like this.",
    "featured": true,
    "sortOrder": 14
  },
  {
    "id": "lamborghini-revuelto",
    "slug": "lamborghini-revuelto",
    "brand": "Lamborghini",
    "category": "hypercar",
    "categories": [
      "Hypercar",
      "Supercar"
    ],
    "name": "Lamborghini Revuelto",
    "dockLabel": "REVUELTO",
    "trim": "Hypercar · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 3250,
    "dailyRateToEur": 4500,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 15,
    "depositEur": 16500,
    "horsepower": 1001,
    "powerUnit": "HP",
    "zeroToHundredSec": "2.5s",
    "topSpeedKmh": 349,
    "topSpeedLabel": "217 mph",
    "engine": "6.5L Naturally Aspirated V12 + 3 Electric Motors (PHEV)",
    "powertrainShort": "V12",
    "powertrainModeLabel": "Hypercar",
    "transmission": "8-Speed ISR Dual-Clutch",
    "seats": 2,
    "colors": [
      "yellow"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/24a2d0d5c_IMG_8580.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/24a2d0d5c_IMG_8580.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/189ccde06_IMG_8578.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/2a097848b_IMG_8581.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6194287a6_IMG_8583.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/688fa0320_IMG_8579.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Giallo Belenus over a black and yellow leather interior — the Lamborghini Revuelto is the world's first V12 hybrid hypercar, successor to the legendary Aventador with 1,001 horsepower.",
    "longDescription": "The Lamborghini Revuelto is a seismic moment in automotive history — the successor to the legendary Aventador and the world's first hybrid V12 hypercar, combining a naturally aspirated 6.5-litre V12 with three electric motors to produce 1,001 horsepower. This breathtaking example is finished in Giallo Belenus with a black and yellow interior and Lamborghini's iconic scissor doors opening skyward to reveal the fighter-jet inspired cockpit. The Revuelto introduces an entirely new carbon fibre monocoque architecture, new pushrod suspension, and a transversely mounted V12 for the first time in Lamborghini history, resulting in a car that is both lighter and faster than any Aventador before it. Three electric motors provide instant torque fill and enable an all-electric mode for silent low-speed running, while in CORSA mode all 1,001 horsepower are deployed with a V12 soundtrack that remains unmatched in the modern era. Photographed on a sun-drenched Mediterranean estate with the scissor doors fully open, this is one of the rarest and most sought-after cars in the Dega Monaco fleet. Available from €3,600 per day.",
    "featured": true,
    "sortOrder": 15
  },
  {
    "id": "bentley-continental-gtc-speed-w12",
    "slug": "bentley-continental-gtc-speed-w12",
    "brand": "Bentley",
    "category": "convertible",
    "categories": [
      "Convertible",
      "Grand Tourer"
    ],
    "name": "Bentley Continental GTC Speed W12",
    "dockLabel": "CONTINENTAL GTC SPEED ",
    "trim": "Convertible · Grand Tourer · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1550,
    "dailyRateToEur": 2100,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 8000,
    "horsepower": 635,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.7s",
    "topSpeedKmh": 333,
    "topSpeedLabel": "207 mph",
    "engine": "6.0L Twin-Turbo W12",
    "powertrainShort": "W12",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed Dual-Clutch",
    "seats": 4,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4bd5669e7_power-rent_bqounkiu67smq8yuoml9.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4bd5669e7_power-rent_bqounkiu67smq8yuoml9.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f5d75e7c3_power-rent_iituixfbuksrxa4avkts.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/62185e178_power-rent_q3apxzw8bw55ymjdvnqp.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "The W12 GTC Speed in glacier white — twelve cylinders of Crewe craftsmanship with a stunning cream and cognac open-air cabin.",
    "longDescription": "The Bentley Continental GTC Speed W12 is the grand convertible in its most classical form. Glacier white coachwork with gloss-black 21-inch Speed wheels and subtle Speed badging frames a cabin of extraordinary opulence — cream diamond-quilted leather paired with warm Cognac hide, walnut veneer fascia, and chrome organ-stop vents that have adorned Bentley interiors for generations. The 6.0-litre twin-turbocharged W12 produces 635 horsepower with a refinement and breadth of torque that no V8 can replicate. Lower the three-layer acoustic hood and let the W12's distinctive soundtrack fill the Riviera air. From the Casino Square in Monaco to the Promenade des Anglais in Nice, the GTC Speed W12 remains the definitive open-air grand tourer.",
    "featured": true,
    "sortOrder": 15
  },
  {
    "id": "lamborghini-urus-graphite-edition",
    "slug": "lamborghini-urus-graphite-edition",
    "brand": "Lamborghini",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Lamborghini Urus Graphite Edition",
    "dockLabel": "URUS GRAPHITE EDITION",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1750,
    "dailyRateToEur": 2200,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 7,
    "depositEur": 9000,
    "horsepower": 650,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.5s",
    "topSpeedKmh": 306,
    "topSpeedLabel": "190 mph",
    "engine": "4.0L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic",
    "seats": 5,
    "colors": [],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f0877eba4_IMG_8584.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f0877eba4_IMG_8584.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1f17e2855_IMG_8585.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4e7a0ee3e_IMG_8586.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8457ef357_IMG_8587.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Grigio Keres matte over a black and giallo interior — the Lamborghini Urus Graphite Edition brings menacing presence and supercar performance to the super-SUV segment.",
    "longDescription": "The Lamborghini Urus Graphite Edition is the most visually dramatic interpretation of the world's fastest SUV, finished here in a stunning Grigio Keres matte grey with signature giallo (yellow) side strakes, yellow brake calipers, and gloss-black 23-inch Taigete wheels. The interior continues the theme with black Alcantara, yellow contrast stitching, and Graphite Edition-specific trim elements. Beneath the sculptural bodywork lies Lamborghini's twin-turbocharged 4.0-litre V8, producing 650 horsepower and dispatching 0–100 km/h in just 3.5 seconds — making this the fastest five-seat SUV available from Dega Monaco. Six driving modes including TERRA, NEVE, and SABBIA allow the Urus to perform on any surface, while the rear-wheel steering and torque vectoring system deliver handling precision that belies its size. Photographed against the azure waters of the Côte d'Azur, this Urus Graphite Edition commands attention without compromise. For clients who demand Lamborghini drama with the practicality of a luxury SUV, this is the definitive choice. Available from €1,750 per day.",
    "featured": false,
    "sortOrder": 16
  },
  {
    "id": "lamborghini-urus-se",
    "slug": "lamborghini-urus-se",
    "brand": "Lamborghini",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Lamborghini Urus SE",
    "dockLabel": "URUS SE",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1750,
    "dailyRateToEur": 2300,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 7,
    "depositEur": 9000,
    "horsepower": 800,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.4s",
    "topSpeedKmh": 312,
    "topSpeedLabel": "194 mph",
    "engine": "4.0L Twin-Turbo V8 + Electric Motor (PHEV)",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic (PHEV)",
    "seats": 5,
    "colors": [
      "grey",
      "orange"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d0bbab43e_IMG_8592.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d0bbab43e_IMG_8592.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/108ce66bf_IMG_8589.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/eac414d6d_IMG_8590.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ac00e8a66_IMG_8593.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/500c4affa_IMG_8591.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/37c8890ab_IMG_8594.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Grigio Nimbus over a dark grey and red Alcantara interior — the Lamborghini Urus SE is the world's most powerful luxury SUV, combining a twin-turbo V8 with a hybrid electric motor for 800 horsepower.",
    "longDescription": "The Lamborghini Urus SE represents the next evolution of the super-SUV, combining a 4.0-litre twin-turbocharged V8 with a plug-in hybrid electric motor to produce a combined 800 horsepower — making it the most powerful production SUV in the world. This exceptional example is finished in Grigio Nimbus with a bespoke dark grey Alcantara interior featuring red contrast stitching, embroidered Lamborghini bull headrests, and a panoramic glass roof. The Urus SE introduces a completely redesigned exterior with sharper aerodynamic lines, new LED matrix headlights, and a more aggressive rear diffuser, while the cabin benefits from Lamborghini's latest LDVI (Lamborghini Dinamica Veicolo Integrata) system managing all four wheels, torque vectoring, and active suspension simultaneously. An all-electric mode allows silent low-speed city running, while the full 800hp is deployed in CORSA mode for supercar-rivalling acceleration. With its panoramic sunroof, rear bucket seats with individual climate control, and the latest generation infotainment system, the Urus SE is the definitive long-distance companion for the discerning client. Available from €1,750 per day.",
    "featured": false,
    "sortOrder": 17
  },
  {
    "id": "lamborghini-urus-se-orange",
    "slug": "lamborghini-urus-se-orange",
    "brand": "Lamborghini",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Lamborghini Urus SE",
    "dockLabel": "URUS SE",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1750,
    "dailyRateToEur": 2300,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 7,
    "depositEur": 9000,
    "horsepower": 800,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.4s",
    "topSpeedKmh": 312,
    "topSpeedLabel": "194 mph",
    "engine": "4.0L Twin-Turbo V8 + Electric Motor (PHEV)",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic (PHEV)",
    "seats": 5,
    "colors": [
      "grey",
      "orange"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f629f41e2_IMG_8595.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f629f41e2_IMG_8595.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8279869d1_IMG_8596.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/33c5087b6_IMG_8597.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/49b5e1e52_IMG_8600.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/466e3fede_IMG_8599.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e8affd2f0_IMG_8598.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Arancio Borealis over a dark grey and orange Alcantara interior — the Lamborghini Urus SE in its most striking colour, combining 800 hybrid horsepower with an unmistakable presence.",
    "longDescription": "This Lamborghini Urus SE in Arancio Borealis is arguably the most visually commanding SUV in the Dega Monaco fleet. The vivid orange gloss finish is paired with gloss-black 23-inch wheels, a full black aero package, and quad exhausts, creating an exterior that demands attention at every corner. Inside, the dark grey Alcantara and leather cabin features orange contrast stitching throughout, matching door inserts, and Lamborghini's latest URUS SE infotainment system prominently displayed on the centre console. The plug-in hybrid powertrain combines the twin-turbo 4.0-litre V8 with an electric motor for a combined 800 horsepower and a 0–100 km/h time of just 3.4 seconds, while an all-electric mode enables silent city driving. The Urus SE's redesigned exterior is more aerodynamically advanced than its predecessor, with a wider front bumper, new matrix LED headlights, and an integrated rear diffuser that channels airflow for genuine high-speed stability. With five full seats, a panoramic roof, and the performance of a supercar, this orange Urus SE is a machine that makes every journey unforgettable. Available from €1,750 per day.",
    "featured": false,
    "sortOrder": 18
  },
  {
    "id": "land-rover-defender-130-x",
    "slug": "land-rover-defender-130-x",
    "brand": "Land Rover",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Land Rover Defender 130 X",
    "dockLabel": "DEFENDER 130 X",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 500,
    "dailyRateToEur": 700,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 2,
    "depositEur": 3000,
    "horsepower": 400,
    "powerUnit": "HP",
    "zeroToHundredSec": "5.2s",
    "topSpeedKmh": 240,
    "topSpeedLabel": "149 mph",
    "engine": "3.0L Inline-6 Mild Hybrid",
    "powertrainShort": "Inline-6",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic",
    "seats": 8,
    "colors": [
      "grey"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/83d71b7fc_IMG_8601.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/83d71b7fc_IMG_8601.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/55f61179e_IMG_8602.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/425367468_IMG_8603.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d983cb5a7_IMG_8604.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f43a85ee6_IMG_8605.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c4334de9e_IMG_8606.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Eiger Grey over a dark grey leather and wood interior — the Land Rover Defender 130 X is the ultimate 8-seat luxury expedition vehicle, combining iconic British design with modern refinement.",
    "longDescription": "The Land Rover Defender 130 X is the longest and most versatile iteration of the iconic Defender lineage, purpose-built to carry up to eight passengers in genuine luxury across any terrain. This immaculate example is finished in Eiger Grey with a gloss-black contrast roof, black 22-inch Gloss Black wheels, and red brake calipers, exuding understated authority. The cabin is a masterclass in practical luxury: dark grey leather sports seats with wooden armrest accents, a Pivi Pro 11.4-inch touchscreen, and three rows of generously proportioned seating with individual climate control zones. The 3.0-litre inline-six mild-hybrid engine delivers 400 horsepower and effortless torque through an 8-speed automatic, while Land Rover's Terrain Response 2 system with air suspension ensures the Defender 130 X is equally at home on Monaco's waterfront boulevards as it is on mountain passes. Perfect for group transfers, family trips, or any occasion requiring space, comfort, and presence in equal measure. The definitive large luxury SUV in the Dega Monaco fleet. Available from €500 per day.",
    "featured": false,
    "sortOrder": 19
  },
  {
    "id": "range-rover-autobiography-d350",
    "slug": "range-rover-autobiography-d350",
    "brand": "Land Rover",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Range Rover Autobiography D350",
    "dockLabel": "RANGE ROVER AUTOBIOGRA",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 700,
    "dailyRateToEur": 950,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 3500,
    "horsepower": 350,
    "powerUnit": "HP",
    "zeroToHundredSec": "5.9s",
    "topSpeedKmh": 233,
    "topSpeedLabel": "145 mph",
    "engine": "3.0L Inline-6 Diesel Mild Hybrid",
    "powertrainShort": "Inline-6",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic",
    "seats": 7,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7a72c3ccd_IMG_8607.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7a72c3ccd_IMG_8607.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/140758b09_IMG_8608.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/b858e43cc_IMG_8609.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4b3fc1b6e_IMG_8611.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/eb0d1f20d_IMG_8612.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3ccc25bed_IMG_8613.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Santorini Black over a sumptuous Tan leather interior — the Range Rover Autobiography D350 in its most distinguished form, combining 7-seat capacity with flagship luxury refinement.",
    "longDescription": "The Range Rover Autobiography D350 represents the pinnacle of British luxury SUV design, and this example in Santorini Black with a full Tan semi-aniline leather interior is among the most elegant vehicles in the Dega Monaco fleet. The exterior is a masterpiece of restrained sophistication — flush door handles, full-LED matrix headlights, 22-inch alloy wheels, and a perfectly sculpted silhouette that has defined the luxury SUV segment for generations. Step inside and the transformation is complete: the Autobiography-grade cabin wraps all seven occupants in premium Tan leather with contrast piping, individual rear seat controls, a panoramic glass roof flooding the interior with light, and rear window blinds for total privacy. The 3.0-litre inline-six diesel mild-hybrid powertrain delivers effortless long-distance cruising with 350 horsepower and exceptional torque, paired with Land Rover's air suspension for a ride that rivals dedicated limousines. Whether transporting a family across the French Riviera or arriving at a Monaco gala, the Range Rover Autobiography D350 delivers unmatched presence and comfort. Available from €700 per day.",
    "featured": false,
    "sortOrder": 20
  },
  {
    "id": "bmw-430i-cabrio",
    "slug": "bmw-430i-cabrio",
    "brand": "BMW",
    "category": "convertible",
    "categories": [
      "Convertible"
    ],
    "name": "BMW 430i Cabrio",
    "dockLabel": "430I CABRIO",
    "trim": "Convertible · 150 km/day",
    "year": 2025,
    "dailyRateEur": 450,
    "dailyRateToEur": 650,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 2,
    "depositEur": 3000,
    "horsepower": 258,
    "powerUnit": "HP",
    "zeroToHundredSec": "5.7s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "2.0L TwinPower Turbo 4-Cylinder",
    "powertrainShort": "Turbo I4",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed Automatic",
    "seats": 4,
    "colors": [
      "silver"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/47d2a3a09_power-rent_n5qzqy7wb26ibw9rcl7x.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/47d2a3a09_power-rent_n5qzqy7wb26ibw9rcl7x.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9e31de5d9_power-rent_fwgk11vtbbx4ttcjaef6.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6d81aec17_power-rent_l8e2ocuzhoubct7e9fz8.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/181c31e5e_power-rent_l5qffzjdzvlaesefvqjj.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/a6871749d_power-rent_ir6y0pynycq2fcxcymtg.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/169a742ab_power-rent_b7s8nllnbn1t1rzytgjp.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "The BMW 430i Cabrio in Skyscraper Grey with M Sport package — sporty open-air driving at its most refined.",
    "longDescription": "The BMW 430i Cabrio combines the sharp, athletic proportions of the 4 Series with the freedom of open-air driving. Finished in Skyscraper Grey with the M Sport package, it features BMW's signature large kidney grille, 19-inch M light alloy wheels, and a sleek fabric soft-top that folds in under 20 seconds at speeds up to 50 km/h. The interior is dressed in full black Vernasca leather with contrast stitching, M Sport steering wheel, and a crisp 10.25-inch digital instrument cluster. The 2.0-litre TwinPower Turbo engine delivers 258 horsepower with effortless pull across the rev range, making it equally at home on Monaco's seafront boulevard as on the winding mountain roads of the Alpes-Maritimes. An ideal choice for those seeking a stylish, versatile convertible experience.",
    "featured": false,
    "sortOrder": 20
  },
  {
    "id": "range-rover-evoque-cabrio",
    "slug": "range-rover-evoque-cabrio",
    "brand": "Land Rover",
    "category": "convertible",
    "categories": [
      "Convertible",
      "SUV"
    ],
    "name": "Range Rover Evoque Cabrio",
    "dockLabel": "RANGE ROVER EVOQUE CAB",
    "trim": "Convertible · SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 400,
    "dailyRateToEur": 550,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 1,
    "depositEur": 3000,
    "horsepower": 240,
    "powerUnit": "HP",
    "zeroToHundredSec": "7.0s",
    "topSpeedKmh": 217,
    "topSpeedLabel": "135 mph",
    "engine": "2.0L Turbocharged 4-Cylinder",
    "powertrainShort": "Turbo I4",
    "powertrainModeLabel": "Convertible",
    "transmission": "9-Speed Automatic",
    "seats": 4,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/90363bfc9_IMG_8614.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/90363bfc9_IMG_8614.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/30b1da395_IMG_8615.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/532dd5f77_IMG_8616.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f8f5d8614_IMG_8617.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Fuji White over a black leather interior — the world's only luxury convertible SUV, combining open-air freedom with Range Rover refinement on the Côte d'Azur.",
    "longDescription": "The Range Rover Evoque Convertible is a unique proposition in the automotive world — the only open-top luxury SUV ever produced, and one of the most distinctive vehicles available in the Dega Monaco fleet. This example in Fuji White with black soft-top roof and gloss-black 20-inch alloy wheels is perfectly suited to the sun-drenched boulevards of Monaco, Nice, and Cannes. The fabric roof folds away in just 18 seconds at speeds up to 48 km/h, instantly transforming the Evoque into an exhilarating al fresco experience. Inside, four occupants are enveloped in black leather sports seats with aluminium trim accents, while Range Rover's InControl infotainment system keeps everything connected. The 2.0-litre turbocharged engine delivers 240 horsepower through a smooth 9-speed automatic gearbox, providing brisk performance alongside a composed, comfortable ride. With its SUV ride height offering commanding views and its open roof delivering the sensation of a sports car, the Evoque Cabrio is the ideal companion for exploring the French Riviera in style. A truly one-of-a-kind way to experience the Mediterranean. Available from €400 per day.",
    "featured": false,
    "sortOrder": 21
  },
  {
    "id": "range-rover-autobiography-lwb-p530",
    "slug": "range-rover-autobiography-lwb-p530",
    "brand": "Land Rover",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Range Rover Autobiography LWB P530",
    "dockLabel": "RANGE ROVER AUTOBIOGRA",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 700,
    "dailyRateToEur": 1000,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 4,
    "depositEur": 3500,
    "horsepower": 530,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.6s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "4.4L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic",
    "seats": 5,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0136f2fba_IMG_8618.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0136f2fba_IMG_8618.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/be717afe7_IMG_8619.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8000d19cf_IMG_8620.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4bba4d9ba_IMG_8621.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/a73ce8bc6_IMG_8623.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Santorini Black on gloss-black 23-inch wheels over a stunning Carmine Red leather interior — the Range Rover Autobiography Long Wheelbase P530 is the ultimate expression of British luxury.",
    "longDescription": "The Range Rover Autobiography Long Wheelbase P530 is the most powerful and prestigious production Range Rover ever built, and this all-black example with Carmine Red interior is among the most dramatic configurations available. The exterior is a study in pure black menace — Santorini Black paint, gloss-black 23-inch wheels, blacked-out brightwork, and the new Range Rover's signature flush door handles and ultra-slim matrix LED headlights creating an unmistakable, authoritative presence. Step inside and the transformation is extraordinary: the long-wheelbase cabin envelops occupants in full Carmine Red semi-aniline leather from floor to ceiling, with rear executive seats featuring individual reclining, heating, ventilation, and massage functions alongside dedicated rear-seat entertainment screens. The twin-turbo 4.4-litre V8 generates 530 horsepower for effortless grand touring performance, while the air suspension with active noise cancellation delivers an almost supernatural level of isolation and refinement. A panoramic glass roof floods the cabin with natural light, completing one of the most complete luxury SUV experiences on the market. For clients who demand the absolute pinnacle. Available from €700 per day.",
    "featured": false,
    "sortOrder": 22
  },
  {
    "id": "mclaren-750s-spider",
    "slug": "mclaren-750s-spider",
    "brand": "McLaren",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "McLaren 750S Spider",
    "dockLabel": "750S SPIDER",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1950,
    "dailyRateToEur": 2500,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 6,
    "depositEur": 10000,
    "horsepower": 750,
    "powerUnit": "HP",
    "zeroToHundredSec": "2.8s",
    "topSpeedKmh": 332,
    "topSpeedLabel": "206 mph",
    "engine": "4.0L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Convertible",
    "transmission": "7-Speed SSG Dual-Clutch",
    "seats": 2,
    "colors": [
      "orange"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/98d93c399_IMG_8624.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/98d93c399_IMG_8624.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/528cdeac6_IMG_8625.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/96ee0c9c9_IMG_8626.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/47ce3c68f_IMG_8627.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/14c35199c_IMG_8628.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "McLaren Orange over a black and orange Alcantara cockpit — the 750S Spider is McLaren's most driver-focused open-top supercar, photographed at Monaco Harbour at its most natural home.",
    "longDescription": "Photographed on the quayside of Monaco Harbour with superyachts in the background, this McLaren 750S Spider in McLaren Orange is arguably the single most evocative image in the Dega Monaco fleet — and the car lives up entirely to its setting. The 750S is the most powerful and dynamically capable iteration of McLaren's Super Series, featuring a comprehensively revised 4.0-litre twin-turbo V8 producing 750 horsepower and 800 Nm of torque, launched through a lightning-fast 7-speed SSG dual-clutch gearbox to all four corners of the road. The retractable hardtop folds away in just 11 seconds, exposing the driver-focused cockpit finished in black Alcantara with full orange accent seats, door panels, and dashboard trim that perfectly mirrors the exterior. Signature McLaren dihedral doors swing upward for entry, creating an entrance that never fails to attract attention. The carbon fibre MonoCell II-T chassis keeps the 750S featherlight at just 1,277 kg, endowing it with handling precision that renders the road irrelevant. From Monaco's waterfront to the Grande Corniche, the 750S Spider transforms every kilometre into something unforgettable. Available from €1,900 per day.",
    "featured": true,
    "sortOrder": 23
  },
  {
    "id": "mclaren-artura-spider",
    "slug": "mclaren-artura-spider",
    "brand": "McLaren",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "McLaren Artura Spider",
    "dockLabel": "ARTURA SPIDER",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1400,
    "dailyRateToEur": 2200,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 7000,
    "horsepower": 700,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.0s",
    "topSpeedKmh": 330,
    "topSpeedLabel": "205 mph",
    "engine": "3.0L Twin-Turbo V6 Hybrid",
    "powertrainShort": "V6 Hybrid",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed DCT",
    "seats": 2,
    "colors": [
      "light green"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/28a7ec4f4_IMG_3681.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/28a7ec4f4_IMG_3681.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/b5e68b3cf_IMG_3691.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d9388c4b9_IMG_3687.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/f87f72c4f_IMG_3683.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6ddcfc86b_IMG_3684.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Lime Green over black on McLaren's first high-performance hybrid Spider — the Artura combines a twin-turbo V6 with an electric motor for a breathtaking open-top supercar experience.",
    "longDescription": "Finished in an electric Lime Green with gloss-black accents and signature dihedral doors flung wide open in the Côte d'Azur sunshine, this McLaren Artura Spider is the most technologically advanced car in the Dega Monaco fleet. The Artura marks McLaren's leap into high-performance hybridisation: a bespoke 3.0-litre twin-turbo V6 paired with an axial-flux electric motor delivers a combined 700 horsepower and 720 Nm of torque, routed through an 8-speed dual-clutch gearbox to generate a 0–100 km/h time of just 3.0 seconds. The lightweight carbon fibre MonoCell III chassis keeps the Artura at a mere 1,395 kg despite its hybrid powertrain, endowing it with the telepathic steering and handling balance for which McLaren is celebrated. The retractable hardtop Spider variant adds open-air drama without compromising the coupé's aerodynamic and structural integrity. Inside, the driver-focused cockpit wraps occupants in black Alcantara with a minimalist digital architecture. This is not merely a sports car — it is a statement about where the future of performance motoring is heading, available today on the roads of Monaco, Nice, and the French Riviera. Available from €1,650 per day.",
    "featured": true,
    "sortOrder": 24
  },
  {
    "id": "mercedes-benz-e450-cabriolet",
    "slug": "mercedes-benz-e450-cabriolet",
    "brand": "Mercedes-Benz",
    "category": "convertible",
    "categories": [
      "Convertible"
    ],
    "name": "Mercedes-Benz E 450 Cabriolet",
    "dockLabel": "E 450 CABRIOLET",
    "trim": "Convertible · 150 km/day",
    "year": 2025,
    "dailyRateEur": 450,
    "dailyRateToEur": 650,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 2,
    "depositEur": 3000,
    "horsepower": 367,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.9s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "3.0L Inline-6 Turbo",
    "powertrainShort": "Inline-6",
    "powertrainModeLabel": "Convertible",
    "transmission": "9-Speed Automatic",
    "seats": 4,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8bf5f0d28_IMG_8630.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8bf5f0d28_IMG_8630.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/2af5a1c96_IMG_8632.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1f4d7d603_IMG_8633.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7900e37c4_IMG_8634.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ddd794fa1_IMG_8631.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Diamond White over full beige leather — the E 450 Cabriolet photographed at Monaco Harbour is the ideal open-air grand tourer for four passengers along the French Riviera.",
    "longDescription": "Photographed on the sun-drenched quayside of Monaco Harbour with superyachts as a backdrop, this Mercedes-Benz E 450 Cabriolet in Diamond White with a full beige Nappa leather interior embodies effortless Riviera elegance. The E-Class Cabriolet is the most refined four-seat open-top grand tourer in the Mercedes range, combining the brand's celebrated interior craftsmanship with genuine open-air freedom. The 3.0-litre inline-six turbocharged engine produces 367 horsepower, delivering smooth and confident performance whether cruising through Monaco's harbour district or pressing on through the mountain passes above Nice and Eze. The electrically operated soft-top folds in just 20 seconds at speeds up to 50 km/h, and the AIRCAP draught-stop system with AIRSCARF neck-level heating ensures year-round comfort in open-top configuration. Inside, every surface is wrapped in the finest cream beige leather — front and rear — creating a cabin of understated warmth and sophistication. With AMG Line exterior styling, 20-inch multi-spoke alloys, and the latest MBUX infotainment system, the E 450 Cabriolet offers the most accessible point of entry into the Dega Monaco experience without sacrificing a single gram of luxury. Available from €450 per day.",
    "featured": false,
    "sortOrder": 25
  },
  {
    "id": "bmw-x5m-competition",
    "slug": "bmw-x5m-competition",
    "brand": "BMW",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "BMW X5M Competition",
    "dockLabel": "X5M COMPETITION",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 650,
    "dailyRateToEur": 950,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 3,
    "depositEur": 3500,
    "horsepower": 625,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.8s",
    "topSpeedKmh": 285,
    "topSpeedLabel": "177 mph",
    "engine": "4.4L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed M Steptronic",
    "seats": 5,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d3496058b_power-rent_ipaudbvunq6bfrd1sgbn.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d3496058b_power-rent_ipaudbvunq6bfrd1sgbn.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6618f149d_power-rent_lhbqb78zrwgu7pt55rl7.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e02e68676_power-rent_ejghuxxf4fu29qx1nig4.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/813a616e5_power-rent_l2irqhff030tjamsp24r.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c9252ce25_power-rent_fptsdut77npsdiqliaez.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9ead93877_power-rent_ztkzgrnvexjuxgrhttkz.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Sapphire Black on black — the BMW X5M Competition is the ultimate high-performance SUV, dressed in full stealth.",
    "longDescription": "The BMW X5M Competition in Sapphire Black Metallic is a study in controlled aggression. Every surface has been darkened — gloss black kidney grille, black 22-inch M wheels, black exhaust tips, and blacked-out exterior trim — creating an imposing silhouette that commands attention without a word. Beneath the hood, a 4.4-litre twin-turbocharged V8 produces 625 horsepower, dispatching the 0–100 km/h sprint in just 3.8 seconds. The cabin is a fortress of M-specific luxury: full Merino leather with M contrast stitching, carbon fibre inlays, M Sport seats with integrated headrests, rear-seat entertainment screens, and illuminated X5M Competition door sills. xDrive all-wheel drive and M-tuned active suspension deliver a ride that is simultaneously track-capable and supremely composed on long-distance motorway runs.",
    "featured": false,
    "sortOrder": 25
  },
  {
    "id": "mercedes-amg-g63",
    "slug": "mercedes-amg-g63",
    "brand": "Mercedes-AMG",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Mercedes-AMG G 63",
    "dockLabel": "G 63",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 900,
    "dailyRateToEur": 1300,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 4,
    "depositEur": 4500,
    "horsepower": 585,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.5s",
    "topSpeedKmh": 220,
    "topSpeedLabel": "137 mph",
    "engine": "4.0L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "9-Speed AMG Speedshift TCT",
    "seats": 5,
    "colors": [
      "white",
      "black",
      "grey"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e961dcb14_IMG_8635.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e961dcb14_IMG_8635.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/52695c02a_IMG_8636.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7f04622c0_IMG_8637.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/206b8891e_IMG_8638.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/457f55379_IMG_8639.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e4f146539_IMG_8640.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Obsidian Black over a full Red Pepper leather interior — the G 63 AMG is the most iconic luxury SUV in the world, combining legendary off-road capability with brutal AMG performance.",
    "longDescription": "Few vehicles in automotive history command the presence of the Mercedes-AMG G 63, and this example in Obsidian Black with a Red Pepper AMG Performance leather interior is among the most striking configurations ever produced. The G-Wagen's iconic boxy silhouette — virtually unchanged in its fundamental proportions since 1979 — now conceals AMG's hand-built 4.0-litre twin-turbo V8 producing 585 horsepower and 850 Nm of torque, launched through a 9-speed AMG Speedshift transmission with the signature AMG exhaust crack on every upshift. Three locking differentials, portal axles, and permanent 4MATIC all-wheel drive make the G 63 genuinely capable of going anywhere — yet it arrives in full quilted red Nappa leather, carbon fibre trim, AMG Performance steering wheel, and a Burmester surround sound system that transforms the cabin into an acoustic sanctuary. The contrast between the black exterior and the vivid red interior is theatrical and uncompromising — a vehicle that makes a statement before the engine is even started. For clients who want the ultimate combination of brute force and luxury refinement. Available from €900 per day.",
    "featured": true,
    "sortOrder": 26
  },
  {
    "id": "mercedes-amg-g63-matte-grey",
    "slug": "mercedes-amg-g63-matte-grey",
    "brand": "Mercedes-AMG",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Mercedes-AMG G 63 Matte Grey",
    "dockLabel": "G 63 MATTE GREY",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 900,
    "dailyRateToEur": 1300,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 4500,
    "horsepower": 585,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.5s",
    "topSpeedKmh": 220,
    "topSpeedLabel": "137 mph",
    "engine": "4.0L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "9-Speed AMG Speedshift TCT",
    "seats": 5,
    "colors": [
      "grey"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8bb55abbc_IMG_8641.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8bb55abbc_IMG_8641.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c400156da_IMG_8642.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/fd4b98cb0_IMG_8643.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9dc3bfe58_IMG_8644.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/b921669aa_IMG_8645.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0abf91e02_IMG_8646.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Matte Designo Platinum Magno over a full AMG black leather interior — this G 63 exudes understated aggression with oversized cross-spoke forged wheels and red brake callipers.",
    "longDescription": "Where the obsidian black G 63 makes a theatrical statement, this example in Designo Platinum Magno — a rich, light-absorbing matte grey — speaks a quieter, more menacing language. The non-reflective surface gives the G-Wagen's iconic boxy silhouette a raw, almost military presence, offset by the large polished multi-spoke forged wheels and vivid red AMG brake callipers that flash beneath. Inside, the cabin is trimmed in full black AMG Performance leather with contrast stitching, carbon fibre inlays, and the flattened AMG steering wheel — sophisticated and driver-focused. The panoramic glass roof floods the rear quarters with light, while the Burmester sound system and MBUX dual-screen cockpit ensure no luxury is sacrificed. As with all G 63s in the fleet, the hand-built 4.0-litre twin-turbo V8 delivers 585 horsepower and 850 Nm of torque through permanent 4MATIC all-wheel drive and three locking differentials. A vehicle that combines the heritage of the Geländewagen with the technology and performance of AMG at its finest. Available from €900 per day.",
    "featured": true,
    "sortOrder": 27
  },
  {
    "id": "mercedes-maybach-gls-600",
    "slug": "mercedes-maybach-gls-600",
    "brand": "Mercedes-Maybach",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Mercedes-Maybach GLS 600",
    "dockLabel": "GLS 600",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 750,
    "dailyRateToEur": 1400,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 4000,
    "horsepower": 558,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.9s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "4.0L Twin-Turbo V8 + EQ Boost",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "9-Speed Automatic 4MATIC+",
    "seats": 5,
    "colors": [
      "black",
      "silver"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/066945832_IMG_0200.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/066945832_IMG_0200.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/292189ae7_IMG_0296.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5b6bc7929_IMG_0302.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/74f36cc06_IMG_0290.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/969a1d10e_IMG_0252.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "The world's most luxurious SUV — the Mercedes-Maybach GLS 600 fuses the commanding presence of a full-size SUV with the handcrafted cabin refinement of a Maybach limousine.",
    "longDescription": "There is only one SUV that bears the Maybach name, and this example — finished in Obsidian Black with the exclusive Maybach two-tone interior in black Nappa leather with Alcantara headlining — represents the absolute pinnacle of the segment. The signature Maybach vertical-bar grille and 22-inch multi-spoke alloy wheels announce its presence before it has even moved; inside, the rear passengers are cocooned in individually reclining executive seats with integrated massage, heating, ventilation, and footrests, transforming any journey into a private sanctuary. The 4.0-litre twin-turbo V8 with 48V EQ Boost mild hybrid system produces 558 horsepower and 730 Nm of torque, delivered with near-total silence through the 4MATIC+ all-wheel drive system and active suspension that glides over imperfection. E-Active Body Control, the Burmester 3D surround sound system, Executive Rear Seat Package, and Maybach-exclusive Manufaktur trim details throughout elevate this vehicle beyond the realm of mere transport into something altogether more rarefied. Available from €950 per day.",
    "featured": true,
    "sortOrder": 28
  },
  {
    "id": "mercedes-amg-gls-63",
    "slug": "mercedes-amg-gls-63",
    "brand": "Mercedes-AMG",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Mercedes-AMG GLS 63",
    "dockLabel": "GLS 63",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 750,
    "dailyRateToEur": 1300,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 5,
    "depositEur": 4000,
    "horsepower": 630,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.2s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "4.0L Twin-Turbo V8 + EQ Boost",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "9-Speed AMG Speedshift TCT 4MATIC+",
    "seats": 7,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/072f1e6e7_IMG_8647.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/072f1e6e7_IMG_8647.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5642d8fb3_IMG_8648.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/87415b390_IMG_8649.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/aa40f239f_IMG_8650.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/913abea0f_IMG_8651.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Diamond White over black AMG Performance leather — the GLS 63 is the most powerful full-size 7-seat luxury SUV in Mercedes-AMG's lineup, combining supercar performance with genuine family space.",
    "longDescription": "The Mercedes-AMG GLS 63 in Diamond White with AMG Night Package represents the ultimate expression of the full-size luxury SUV — a vehicle that seats seven in genuine comfort while dispatching 0–60 mph in 4.2 seconds. The Panamericana grille, gloss-black 22-inch AMG cross-spoke wheels, and panoramic glass roof make an immediate impression, while the AMG-tuned air suspension with E-Active Body Control ensures that the ride quality defies the vehicle's considerable proportions. Inside, the three-row cabin is appointed in black AMG Performance leather with contrast stitching, with individual rear-seat entertainment screens mounted to the front headrests, a Burmester surround sound system, and the full MBUX hyperscreen dual-cockpit layout up front. The 4.0-litre twin-turbo V8 with 48V EQ Boost produces 630 horsepower and 900 Nm of torque — routed through the AMG Speedshift 9-speed transmission with the characteristic exhaust report that leaves no doubt about what lies beneath. For clients requiring space without compromise and performance without apology. Available from €900 per day.",
    "featured": true,
    "sortOrder": 29
  },
  {
    "id": "mercedes-maybach-s-580",
    "slug": "mercedes-maybach-s-580",
    "brand": "Mercedes-Maybach",
    "category": "sedan",
    "categories": [
      "Sedan"
    ],
    "name": "Mercedes-Maybach S 580",
    "dockLabel": "S 580",
    "trim": "Sedan · 150 km/day",
    "year": 2025,
    "dailyRateEur": 850,
    "dailyRateToEur": 1200,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 4,
    "depositEur": 4500,
    "horsepower": 496,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.8s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "4.0L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Sedan",
    "transmission": "9-Speed Automatic 4MATIC",
    "seats": 4,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/92a9d3de9_IMG_8652.jpeg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/92a9d3de9_IMG_8652.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9897040b4_IMG_8653.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4c5b84411_IMG_8654.jpeg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c43a85549_IMG_8655.jpeg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Photographed at the Yacht Club de Monaco — the Mercedes-Maybach S 580 is the definitive expression of long-wheelbase luxury, combining the S-Class platform with Maybach's unrivalled handcrafted opulence.",
    "longDescription": "The Mercedes-Maybach S 580 occupies a realm above the ordinary S-Class, extending the wheelbase by 180mm to create one of the most palatial rear cabins in automotive history. This example in Obsidian Black with the signature Maybach spider-spoke alloy wheels was photographed at the Yacht Club de Monaco — a fitting location for a vehicle that defines understated prestige at the highest level. The Maybach-exclusive quilted Nappa leather rear seats recline to near-horizontal, with integrated massage programmes, heating, ventilation, and individual footrests; the Alcantara headlining, ambient lighting in 64 colours, and Burmester High-End 4D surround sound system complete an interior that rivals a private jet cabin in refinement. A 4.0-litre twin-turbo V8 producing 496 horsepower provides effortless, near-silent propulsion through the 9-speed automatic transmission, while the E-Active Body Control suspension system reads the road ahead and adjusts each wheel independently to eliminate disturbance entirely. The Maybach S 580 is not merely a car — it is a private sanctuary on wheels, available from €850 per day.",
    "featured": true,
    "sortOrder": 30
  },
  {
    "id": "bmw-x7-40d",
    "slug": "bmw-x7-40d",
    "brand": "BMW",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "BMW X7 40d",
    "dockLabel": "X7 40D",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 500,
    "dailyRateToEur": 700,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 2,
    "depositEur": 3000,
    "horsepower": 352,
    "powerUnit": "HP",
    "zeroToHundredSec": "5.4s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "3.0L Straight-Six Diesel",
    "powertrainShort": "Inline-6",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed Automatic",
    "seats": 7,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3f3c9ec36_power-rent_okqtaocfo6z8zqncsabj.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3f3c9ec36_power-rent_okqtaocfo6z8zqncsabj.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/a4ab64f06_power-rent_ndyfwopyvvwvlxxdymxw.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/a9c7039c2_power-rent_mg7g7ju10oojrg6kus4l.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ea91da820_power-rent_shqig1kkvtssuq7xh6pm.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3bffc122b_power-rent_ssxuti5bedov2rtlonzx.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ab605cbdd_power-rent_t7gxjjisr5bfv9efgg5i.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Alpine White on cognac leather — BMW's flagship 7-seat SUV photographed on Monaco's harbour front.",
    "longDescription": "The BMW X7 40d is the definitive luxury seven-seater, combining the commanding presence of BMW's largest SUV with the effortless refinement of the straight-six diesel powertrain. Finished in Alpine White with gloss black 22-inch M wheels and a panoramic glass roof, this example was photographed on Monaco's harbour front — the X7's natural habitat. The three-row cabin is upholstered in full cognac Merino leather with diamond quilting, offering genuine first-class accommodation for all seven occupants. The curved 12.3-inch instrument cluster and 14.9-inch iDrive touchscreen dominate a dashboard of brushed aluminium and open-pore wood. xDrive all-wheel drive, air suspension, and integral active steering deliver a serene, effortless drive across Monaco, the French Riviera, and beyond.",
    "featured": false,
    "sortOrder": 30
  },
  {
    "id": "mercedes-benz-s-400-4matic-long",
    "slug": "mercedes-benz-s-400-4matic-long",
    "brand": "Mercedes-Benz",
    "category": "sedan",
    "categories": [
      "Sedan"
    ],
    "name": "Mercedes-Benz S 400 4MATIC Long",
    "dockLabel": "S 400 4MATIC LONG",
    "trim": "Sedan · 150 km/day",
    "year": 2025,
    "dailyRateEur": 550,
    "dailyRateToEur": 850,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 2,
    "depositEur": 3000,
    "horsepower": 329,
    "powerUnit": "HP",
    "zeroToHundredSec": "5.9s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "3.0L Inline-6 Turbo + EQ Boost",
    "powertrainShort": "Inline-6",
    "powertrainModeLabel": "Sedan",
    "transmission": "9-Speed Automatic 4MATIC",
    "seats": 5,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/573e794c6_ChatGPTImageJun22202612_08_12PM.png",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/573e794c6_ChatGPTImageJun22202612_08_12PM.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9ae1c456f_power-rent_z1zy8kl6ke1rkmfjp956.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9a5bf387c_power-rent_bkvhazmq7yygwzqhl3vs.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/909422a59_power-rent_xwyjbwcnlcsergklkpiy.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/21a103f83_power-rent_plkv8l4rv62rzixriw1d.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/d17ccd9b1_power-rent_cjusxz80lrtl5xcwaayw.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Obsidian Black over Saddle Brown quilted Nappa — the long-wheelbase S 400 4MATIC is the definitive full-size luxury sedan, benchmarking comfort, technology, and presence.",
    "longDescription": "The Mercedes-Benz S 400 4MATIC Long represents the benchmark of the full-size luxury sedan — the vehicle against which every other flagship is measured. This example in Obsidian Black over Saddle Brown quilted Nappa leather was photographed in the showroom, its long-wheelbase architecture extending rear legroom to limousine proportions while retaining the composed, authoritative driving dynamics that define the S-Class. The 3.0-litre inline-six with EQ Boost mild-hybrid assistance delivers 329 horsepower with near-silent refinement, routed through the 4MATIC all-wheel-drive system for assured composure in all conditions. The rear cabin is the true theatre of this car: individual reclining seats with heating, ventilation, and massage, dual integrated rear entertainment tablets, a rear centre console with its own touchscreen climate and media interface, and 64-colour ambient lighting that bathes the cabin in a chosen hue. The Burmester surround sound system, panoramic roof, and E-Active Body Control suspension complete a vehicle engineered not merely to transport but to cosset. The S 400 Long is the rational choice of the connoisseur — all the presence, all the technology, all the comfort. Available from €650 per day.",
    "featured": false,
    "sortOrder": 31
  },
  {
    "id": "mercedes-benz-s-500-4matic-long",
    "slug": "mercedes-benz-s-500-4matic-long",
    "brand": "Mercedes-Benz",
    "category": "sedan",
    "categories": [
      "Sedan"
    ],
    "name": "Mercedes-Benz S 500 4MATIC Long",
    "dockLabel": "S 500 4MATIC LONG",
    "trim": "Sedan · 150 km/day",
    "year": 2025,
    "dailyRateEur": 550,
    "dailyRateToEur": 850,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 2,
    "depositEur": 3000,
    "horsepower": 429,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.9s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "3.0L Inline-6 Turbo + EQ Boost",
    "powertrainShort": "Inline-6",
    "powertrainModeLabel": "Sedan",
    "transmission": "9-Speed Automatic 4MATIC",
    "seats": 5,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9ecb6a9d4_power-rent_z9sbkmuhzp4l64kdjzjq.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9ecb6a9d4_power-rent_z9sbkmuhzp4l64kdjzjq.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/db55964f2_power-rent_ulknlgahkbwhqxndsjsc.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/34db825d0_power-rent_prbqdyr5loqtqvunrpvf.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7072d9468_power-rent_l90nwvzhrkvbj0v3hk6v.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/80688f2fb_power-rent_iavf189o3y4znrhckxhs.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Obsidian Black over Crystal Beige quilted Nappa — the flagship S 500 4MATIC Long is the most technologically advanced luxury sedan in the Mercedes-Benz range, photographed on the Monaco quayside.",
    "longDescription": "The Mercedes-Benz S 500 4MATIC Long is the flagship of the S-Class range — the most technologically advanced luxury sedan in the Mercedes-Benz catalogue, photographed here on the quayside of Monaco's harbour among the yachts it so naturally complements. Finished in Obsidian Black over Crystal Beige quilted Nappa leather, the long-wheelbase architecture extends rear legroom to limousine proportions, while the 3.0-litre inline-six with EQ Boost mild-hybrid assistance produces 429 horsepower delivered with near-silent composure through the 4MATIC all-wheel-drive system. The rear cabin is the true centrepiece: individual reclining seats with heating, ventilation, and multi-contour massage, dual integrated rear entertainment tablets, a rear centre console with its own touchscreen interface, crystal-cut champagne flutes, and 64-colour ambient lighting that bathes the cabin in a chosen hue. The Burmester High-End 4D surround sound system, panoramic roof, and E-Active Body Control suspension — which reads the road ahead and adjusts each wheel independently — complete a vehicle engineered not merely to transport but to cosset. The S 500 Long is the choice of those who require the full measure of Mercedes-Benz luxury. Available from €750 per day.",
    "featured": false,
    "sortOrder": 32
  },
  {
    "id": "mercedes-amg-sl-63",
    "slug": "mercedes-amg-sl-63",
    "brand": "Mercedes-AMG",
    "category": "convertible",
    "categories": [
      "Convertible",
      "Grand Tourer"
    ],
    "name": "Mercedes-AMG SL 63",
    "dockLabel": "SL 63",
    "trim": "Convertible · Grand Tourer · 150 km/day",
    "year": 2025,
    "dailyRateEur": 700,
    "dailyRateToEur": 1050,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 3,
    "depositEur": 3500,
    "horsepower": 577,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.5s",
    "topSpeedKmh": 315,
    "topSpeedLabel": "196 mph",
    "engine": "4.0L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "Convertible",
    "transmission": "9-Speed AMG Speedshift 4MATIC+",
    "seats": 4,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1d3652bb4_ChatGPTImageJun22202612_19_15PM.png",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1d3652bb4_ChatGPTImageJun22202612_19_15PM.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/56a5fe122_power-rent_uai2nlnjikxdgynssvni.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/a6d72be1d_power-rent_nc57ixcjlyugf0qagnve.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/568ea137b_power-rent_suczyupvasq0unuupgbw.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6a2540b39_power-rent_eoqiwepglszqmzsnrigg.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/565c2abd8_power-rent_a5ofw4wdpaurzuf5kknp.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Diamond White over a red fabric soft-top — the reborn AMG SL 63 is a 577-horsepower performance roadster that returns the legend to its soft-top roots.",
    "longDescription": "The Mercedes-AMG SL 63 is the reborn legend — a return to the spirit of the original 300 SL, reimagined as a modern performance roadster with a fabric soft-top, AMG-tuned chassis, and the full might of the 4.0-litre twin-turbo V8. This example in Diamond White over a striking red fabric roof, with black AMG Performance wheels and yellow brake calipers, is a car designed to be seen and heard. The Panamericana grille, the quad exhausts, and the aggressive front air intakes leave no doubt about the SL's performance intent, while the fabric roof — a deliberate return to the soft-top after the folding hardtop of the previous generation — opens in just 15 seconds at speeds up to 60 km/h. The 577-horsepower V8 routes through the AMG Speedshift 9-speed transmission and 4MATIC+ all-wheel-drive system, dispatching 0–60 mph in 3.5 seconds on its way to a 196 mph top speed. Inside, the cabin is pure AMG: nappa leather sport seats with contrast stitching, carbon-fibre trim, the AMG Performance steering wheel, and the MBUX hyperscreen with AMG-specific displays. The Burmester surround sound system completes a cabin that is as focused as it is luxurious. The SL 63 is a roadster for those who want the full AMG experience with the sky overhead. Available from €750 per day.",
    "featured": false,
    "sortOrder": 34
  },
  {
    "id": "mercedes-benz-v-300-d-4matic-amg-extralong",
    "slug": "mercedes-benz-v-300-d-4matic-amg-extralong",
    "brand": "Mercedes-Benz",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Mercedes-Benz V 300 d 4MATIC AMG Extralong",
    "dockLabel": "V 300 D 4MATIC AMG EXT",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 400,
    "dailyRateToEur": 650,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 1,
    "depositEur": 3000,
    "horsepower": 237,
    "powerUnit": "HP",
    "zeroToHundredSec": "8.3s",
    "topSpeedKmh": 204,
    "topSpeedLabel": "127 mph",
    "engine": "2.0L Twin-Turbo Diesel I4",
    "powertrainShort": "2.0L Twin-Turbo",
    "powertrainModeLabel": "SUV",
    "transmission": "9G-Tronic Automatic 4MATIC",
    "seats": 7,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1abb197fd_ChatGPTImageJun22202612_24_01PM.png",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1abb197fd_ChatGPTImageJun22202612_24_01PM.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/79495584e_power-rent_abbrdaz2d7o8af485sun.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5600c2a69_power-rent_ctkcazfmlvef0sdxsxax.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e57249fcc_power-rent_h4fsjhllmnw1vvnojm3y.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e6653e4ae_power-rent_hockzz4zv3oogo423rp6.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/408bf4661_power-rent_qpvjiw6ef8bzzjbfqydu.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/b9b389c75_power-rent_schbzwe0jxllrg1vtxzd.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Obsidian black flagship luxury van with AMG styling, 4MATIC all-wheel-drive, and a full leather seven-seat cabin — the V-Class at its finest.",
    "longDescription": "The Mercedes-Benz V 300 d 4MATIC AMG Extralong is the pinnacle of luxury people-movement — a flagship van that combines the space and practicality of an extended-wheelbase V-Class with the presence and finish of a Mercedes flagship. Finished in high-gloss obsidian black with the AMG styling package, diamond-pattern grille, and two-tone alloy wheels, this V-Class carries itself with the same authority as an S-Class, only with room for seven. The extralong wheelbase maximizes cabin space, while 4MATIC all-wheel-drive provides surefooted confidence in all conditions. Inside, the cabin is appointed in full black leather with contrast stitching, captain-style second-row seats, a third-row bench, and the full Mercedes-Benz infotainment and digital cockpit experience. Whether transporting executives, a family, or a group of friends in comfort, the V 300 d delivers a refined, quiet, and effortlessly spacious journey. The 237-horsepower twin-turbo diesel provides strong, effortless torque, while the 9G-Tronic transmission ensures smooth, imperceptible shifts. Available from €400 per day.",
    "featured": false,
    "sortOrder": 35
  },
  {
    "id": "bmw-x7-m60i",
    "slug": "bmw-x7-m60i",
    "brand": "BMW",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "BMW X7 M60i",
    "dockLabel": "X7 M60I",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 550,
    "dailyRateToEur": 750,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 3,
    "depositEur": 3000,
    "horsepower": 530,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.7s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "4.4L Twin-Turbo V8",
    "powertrainShort": "Twin-Turbo V8",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed M Steptronic",
    "seats": 7,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7407c1ecb_power-rent_kglonqu5cbqxcb26zcc0.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7407c1ecb_power-rent_kglonqu5cbqxcb26zcc0.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ce09fab69_power-rent_flnnwuv1xi8vm7xprfd2.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/fda7ed291_power-rent_hft60pltqaidf8wvzdme.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/eaf8b4f71_power-rent_cpgbi7iodhmvgowgtba4.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/64f4206b1_power-rent_asggszbtqffxmffzswrf.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c7dc9d863_power-rent_lvvgnz5tbjbmshthajwp.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Sapphire Black on cognac — the X7 M60i is BMW's most powerful seven-seat SUV, wrapped in full stealth luxury.",
    "longDescription": "The BMW X7 M60i takes BMW's flagship SUV and infuses it with M Performance DNA. Sapphire Black paint over gloss black 23-inch M wheels creates an uncompromising presence, while the quad exhaust outlets and M60i badging signal its performance credentials. The 4.4-litre twin-turbocharged V8 delivers 530 horsepower and a wave of torque that makes three rows of passengers feel effortlessly swift. Inside, cognac Merino leather with diamond quilting and contrast stitching envelops all seven occupants, complemented by the BMW Curved Display, ambient lighting, and a Bowers & Wilkins Diamond surround sound system. The third row folds electrically to reveal a generous boot, making this the perfect vehicle for extended Riviera stays or airport transfers from Nice to Monaco in absolute comfort.",
    "featured": false,
    "sortOrder": 35
  },
  {
    "id": "mini-john-cooper-works-cabrio",
    "slug": "mini-john-cooper-works-cabrio",
    "brand": "MINI",
    "category": "convertible",
    "categories": [
      "Convertible"
    ],
    "name": "MINI John Cooper Works Cabrio",
    "dockLabel": "JOHN COOPER WORKS CABR",
    "trim": "Convertible · 150 km/day",
    "year": 2025,
    "dailyRateEur": 350,
    "dailyRateToEur": 550,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 1,
    "depositEur": 3000,
    "horsepower": 231,
    "powerUnit": "HP",
    "zeroToHundredSec": "6.1s",
    "topSpeedKmh": 246,
    "topSpeedLabel": "153 mph",
    "engine": "2.0L Twin-Power Turbo I4",
    "powertrainShort": "2.0L Twin-Power",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed Steptronic Automatic",
    "seats": 4,
    "colors": [
      "lime green"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ea698c6a4_power-rent_iszqcdn2tyip7qau0dpc.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/ea698c6a4_power-rent_iszqcdn2tyip7qau0dpc.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/79d329cf7_power-rent_tixpbnmmdaaossvb6sig.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/120662285_power-rent_xuysdlegvscr5z0kel6q.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4290f9c62_power-rent_ylcwjqprilvrxbdv3f5e.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/80e20fed2_power-rent_xmlzafql8xxankcqu0yb.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Lime-yellow JCW Cabrio with 231 horsepower, a fully retractable soft-top, and a full sport interior — the most potent open-top MINI ever built.",
    "longDescription": "The MINI John Cooper Works Cabrio is the most potent open-top MINI ever built — a pocket rocket that distils the full hot-hatch experience into a compact, characterful convertible. Finished here in vivid lime-yellow with gloss-black racing stripes, red mirror caps, and red brake calipers, this JCW Cabrio wears its performance credentials on its sleeve. The black honeycomb grille, JCW badging, and aggressive front air intakes leave no doubt about its intent, while the fully retractable fabric soft-top opens the cabin to the sky in seconds. Under the bonnet, the 2.0-litre twin-power turbo four produces 231 horsepower, channelled through a sharp-shifting automatic gearbox to the front wheels for a 0–60 mph sprint of 6.1 seconds and a top speed of 153 mph. Inside, the cabin blends JCW sportiness with MINI's signature design: a leather and Alcantara steering wheel with the John Cooper Works logo, sport bucket seats with red contrast stitching, the iconic circular central display, and metallic pedals. Rear seats and ISOFIX points make it a genuine four-seat convertible, while the compact footprint makes it perfect for spirited drives along the coast or through tight city streets. Available from €350 per day.",
    "featured": false,
    "sortOrder": 37
  },
  {
    "id": "morgan-plus-4",
    "slug": "morgan-plus-4",
    "brand": "Morgan",
    "category": "convertible",
    "categories": [
      "Convertible"
    ],
    "name": "Morgan Plus 4",
    "dockLabel": "PLUS 4",
    "trim": "Convertible · 150 km/day",
    "year": 2025,
    "dailyRateEur": 550,
    "dailyRateToEur": 750,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 2,
    "depositEur": 3000,
    "horsepower": 154,
    "powerUnit": "HP",
    "zeroToHundredSec": "7.3s",
    "topSpeedKmh": 190,
    "topSpeedLabel": "118 mph",
    "engine": "2.0L Ford GDI I4",
    "powertrainShort": "2.0L Ford",
    "powertrainModeLabel": "Convertible",
    "transmission": "5-Speed Manual",
    "seats": 2,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0c9504c02_power-rent_sxtpbpv8ab0prwphc96z.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0c9504c02_power-rent_sxtpbpv8ab0prwphc96z.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/b5ee2fb6d_power-rent_nl0wwmiat0zpyn7vmu7k.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/706db785a_power-rent_dqch6esxqki7g9bdcpsg.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/bba230f09_power-rent_dwwqwkmhhytxtmow44bg.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c2f091212_power-rent_iblgamsfz4s5jx03jdpl.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1e76a6140_power-rent_vlrpnv2iwyhqtdmzsg1r.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Hand-built British roadster in white over black, with chrome wire wheels, a louvered bonnet, and an ash frame — pure analogue motoring romance.",
    "longDescription": "The Morgan Plus 4 is a hand-built British roadster in the purest tradition — ash-framed, aluminium-skinned, and unchanged in spirit for over seven decades. This example, finished in gleaming white over a black fabric soft-top, with chrome wire-spoke wheels, a louvered bonnet, and a rear-mounted spare wheel, is the very definition of motoring romance. Every detail is analogue and tactile: the long louvred bonnet stretching out ahead, the flat windscreen, the round chrome headlamps flanking the vertical-slatted grille, and the narrow cockpit trimmed in black leather with red piping and the winged Morgan emblem embroidered on the headrests. Beneath the bonnet sits a 2.0-litre Ford GDI four producing 154 horsepower — modest by modern standards, but in a car weighing little over a tonne, it delivers a genuinely brisk, engaging drive. The five-speed manual gearbox, unassisted steering, and lively chassis make every journey an event, whether top-up or top-down. The Plus 4 is not about outright speed; it is about the feel of the road, the smell of leather, and the simple pleasure of driving. A rare and characterful alternative to the modern convertible. Available from €550 per day.",
    "featured": false,
    "sortOrder": 38
  },
  {
    "id": "mini-john-cooper-works-cabrio-blue",
    "slug": "mini-john-cooper-works-cabrio-blue",
    "brand": "MINI",
    "category": "convertible",
    "categories": [
      "Convertible"
    ],
    "name": "MINI John Cooper Works Cabrio (Blue)",
    "dockLabel": "JOHN COOPER WORKS CABR",
    "trim": "Convertible · 150 km/day",
    "year": 2025,
    "dailyRateEur": 350,
    "dailyRateToEur": 550,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 1,
    "depositEur": 3000,
    "horsepower": 231,
    "powerUnit": "HP",
    "zeroToHundredSec": "6.1s",
    "topSpeedKmh": 246,
    "topSpeedLabel": "153 mph",
    "engine": "2.0L Twin-Power Turbo I4",
    "powertrainShort": "2.0L Twin-Power",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed Steptronic Automatic",
    "seats": 4,
    "colors": [
      "light blue"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c11a2d52d_power-rent_ufxljuh56x1swjufozty.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c11a2d52d_power-rent_ufxljuh56x1swjufozty.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/a3b748188_power-rent_vzr48o8vfyzohprip3ds.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/bc01c7202_power-rent_wtvatz3svjwkiqyssrg0.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/55026a083_power-rent_y1ug4nsybzjovcb8bmbt.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/946df9682_power-rent_zu7oeiih4zpjp3xgcg06.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/657a7d1ae_power-rent_fa7esqojeksx3ije0dqk.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Metallic-blue JCW Cabrio with 231 horsepower, a fully retractable soft-top, and a full sport interior — the most potent open-top MINI ever built.",
    "longDescription": "The MINI John Cooper Works Cabrio is the most potent open-top MINI ever built — a pocket rocket that distils the full hot-hatch experience into a compact, characterful convertible. Finished here in deep metallic blue with gloss-black racing stripes, red mirror caps, and red brake calipers, this JCW Cabrio wears its performance credentials on its sleeve. The black honeycomb grille with its red accent strip, JCW badging, and aggressive front air intakes leave no doubt about its intent, while the fully retractable fabric soft-top opens the cabin to the sky in seconds. Under the bonnet, the 2.0-litre twin-power turbo four produces 231 horsepower, channelled through a sharp-shifting automatic gearbox to the front wheels for a 0–60 mph sprint of 6.1 seconds and a top speed of 153 mph. Inside, the cabin blends JCW sportiness with MINI's signature design: a leather and Alcantara steering wheel with the John Cooper Works logo, sport bucket seats with red contrast stitching, the iconic circular central display, Union Jack LED taillights, and metallic pedals. Rear seats and ISOFIX points make it a genuine four-seat convertible, while the compact footprint makes it perfect for spirited drives along the coast or through tight city streets. Available from €350 per day.",
    "featured": false,
    "sortOrder": 39
  },
  {
    "id": "bmw-xm-m",
    "slug": "bmw-xm-m",
    "brand": "BMW",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "BMW XM M",
    "dockLabel": "XM M",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 650,
    "dailyRateToEur": 950,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 3,
    "depositEur": 3500,
    "horsepower": 653,
    "powerUnit": "HP",
    "zeroToHundredSec": "4.3s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "4.4L Twin-Turbo V8 Hybrid",
    "powertrainShort": "V8 Hybrid",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed M Steptronic",
    "seats": 5,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c576111b0_power-rent_gm6ukf12v8zxizvzh4gh.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/c576111b0_power-rent_gm6ukf12v8zxizvzh4gh.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/4c529dfdf_power-rent_vqiqnocg03ezietddkxc.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/cfacfb0a9_power-rent_say9pxusueskvvmn8akh.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/13056e6df_power-rent_jv7zp1jwhqfprtmlmdxm.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/a5c2cf968_power-rent_chbcrjihfvtiqjqdhxho.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/862ee936a_power-rent_yktguib4iy07oc0zsly2.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Obsidian Black with gold accents — the BMW XM is the first standalone M vehicle since the M1, delivering 653 hp through plug-in hybrid technology.",
    "longDescription": "The BMW XM M is a statement unlike any other on the Côte d'Azur. Its iconic gold-trimmed kidney grille, sculpted bodywork in Obsidian Black, and two-tone 23-inch M wheels make it instantly recognisable. Under the bonnet, a 4.4-litre twin-turbo V8 pairs with an electric motor to produce 653 horsepower — BMW M's most powerful production SUV ever built. The interior is a bespoke luxury environment: a sweeping two-tone cabin finished in pearl white leather with Tartufo brown Alcantara headliner and door panels, diamond-quilted rear seats, carbon fibre trim, and the full BMW Curved Display. Ambient lighting in violet and gold tones, a Bowers & Wilkins Diamond surround system, and M-specific driver displays complete an experience that belongs on the winding roads between Monaco and Saint-Tropez.",
    "featured": false,
    "sortOrder": 40
  },
  {
    "id": "porsche-911-992-turbo-s-cabrio",
    "slug": "porsche-911-992-turbo-s-cabrio",
    "brand": "Porsche",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Porsche 911 992 Carrera Turbo S Cabrio",
    "dockLabel": "911 992 CARRERA TURBO ",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 1200,
    "dailyRateToEur": 1800,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 6,
    "depositEur": 6000,
    "horsepower": 640,
    "powerUnit": "HP",
    "zeroToHundredSec": "2.9s",
    "topSpeedKmh": 330,
    "topSpeedLabel": "205 mph",
    "engine": "3.7L Twin-Turbo Flat-Six",
    "powertrainShort": "3.7L Twin-Turbo",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed PDK Dual-Clutch",
    "seats": 4,
    "colors": [
      "grey",
      "silver"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9c98590d0_power-rent_sq55ttyw8kd83swdlby6.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9c98590d0_power-rent_sq55ttyw8kd83swdlby6.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6f7613360_power-rent_zlawuz2gmvbyahdrjk7x.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/cc8579750_power-rent_eo1ff0fsaojmh2uwcwrd.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/98c9c8ad1_power-rent_mbost0bkocrm4doh7cby.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/363915a05_power-rent_ba9imzeibhze6xml8qnr.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5c2eded5f_power-rent_jcnfknjwpzhue6flgsr3.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "640-horsepower open-top flagship in Aventurine Green with a brown soft-top — the pinnacle of the 911 Cabriolet lineage.",
    "longDescription": "The Porsche 911 992 Turbo S Cabriolet is the pinnacle of the open-top 911 lineage — a 640-horsepower flagship that blends supercar pace with everyday usability. Finished here in Aventurine Green metallic with a contrasting brown soft-top, this Turbo S wears its performance with understated elegance. The wide body, active aerodynamics, and full-width rear light bar give it a commanding presence, while the yellow brake calipers hint at the ceramic composite brakes beneath the dark multi-spoke wheels. Under the rear decklid sits a 3.7-litre twin-turbo flat-six producing 640 horsepower and 800 Nm of torque, channelled through an 8-speed PDK dual-clutch gearbox to all four wheels. The result is a 0–60 mph sprint of just 2.9 seconds and a top speed of 205 mph — staggering figures for a car that remains as composed on a coastal cruise as it is devastating on a back road. Inside, the cabin is trimmed in warm brown leather with 'Turbo S' embossed rear bucket seats, a high-gloss black centre console, the iconic dashboard stopwatch, and a fully digital instrument cluster. The GT-style steering wheel with drive mode selector, premium Bose/Burmester audio, and seamless connectivity make every journey an event. Available from €1,350 per day.",
    "featured": false,
    "sortOrder": 41
  },
  {
    "id": "porsche-911-carrera-s-cabrio",
    "slug": "porsche-911-carrera-s-cabrio",
    "brand": "Porsche",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Porsche 911 Carrera S Cabrio",
    "dockLabel": "911 CARRERA S CABRIO",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 650,
    "dailyRateToEur": 950,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 3,
    "depositEur": 3500,
    "horsepower": 450,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.5s",
    "topSpeedKmh": 307,
    "topSpeedLabel": "191 mph",
    "engine": "3.0L Twin-Turbo Flat-Six",
    "powertrainShort": "3.0L Twin-Turbo",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed PDK Dual-Clutch",
    "seats": 4,
    "colors": [
      "grey"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/387231804_ChatGPTImageJun22202612_44_11PM.png",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/387231804_ChatGPTImageJun22202612_44_11PM.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3fc8bd06f_du5mfh9khqbydyhomcd7.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/888c38e7c_did6tpnn6zg9h4irca0e.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/00a5d53f3_v7evvu7nmfenqwhj14we.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0ca1682ea_ekowpriqc8kuo3ezkoqc.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "450-horsepower open-top 911 in metallic grey with a black soft-top — the everyday supercar, perfected.",
    "longDescription": "The Porsche 911 Carrera S Cabriolet distils the 992-generation 911 experience into an open-top format that is as rewarding on a coastal drive as it is on a mountain pass. Finished in metallic grey with a black fabric soft-top, this Carrera S wears its performance with understated elegance — the wide body, full-width rear light bar, and gloss-black multi-spoke wheels with red brake calipers giving it a purposeful, planted stance. Power comes from a 3.0-litre twin-turbo flat-six producing 450 horsepower and 530 Nm of torque, delivered through an 8-speed PDK dual-clutch gearbox to the rear wheels. The result is a 0–60 mph sprint of 3.5 seconds (with Sport Chrono) and a top speed of 191 mph — genuine supercar pace wrapped in a car that remains perfectly civilised for everyday use. Inside, the cabin is finished in black leather with a high-gloss black centre console, the iconic dashboard Sport Chrono stopwatch, and a fully digital instrument cluster centred on the classic analog tachometer. The GT-style steering wheel with paddle shifters, premium Bose audio, and seamless connectivity make every journey an event. Available from €700 per day.",
    "featured": false,
    "sortOrder": 42
  },
  {
    "id": "porsche-992-carrera-4-gts-cabrio",
    "slug": "porsche-992-carrera-4-gts-cabrio",
    "brand": "Porsche",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Porsche 992 Carrera 4 GTS Cabrio",
    "dockLabel": "992 CARRERA 4 GTS CABR",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 900,
    "dailyRateToEur": 1100,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 3,
    "depositEur": 4500,
    "horsepower": 480,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.3s",
    "topSpeedKmh": 307,
    "topSpeedLabel": "191 mph",
    "engine": "3.0L Twin-Turbo Flat-Six",
    "powertrainShort": "3.0L Twin-Turbo",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed PDK Dual-Clutch",
    "seats": 4,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/43c02ea36_ChatGPTImageJun22202601_09_19PM.png",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/43c02ea36_ChatGPTImageJun22202601_09_19PM.png",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/a281fa919_power-rent_ckuowm9umbtz3m6mkjey.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0934f3ccd_power-rent_el2mlexyct3inlktc22d.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "480-horsepower all-wheel-drive open-top 911 in white with a brown soft-top — the sweet spot of the 992 range.",
    "longDescription": "The Porsche 911 Carrera 4 GTS Cabriolet is the sweet spot of the 992 line-up — more power and presence than a Carrera S, more usable every day than a Turbo S. Finished in crisp white with a contrasting brown fabric soft-top, this Carrera 4 GTS wears its performance with understated elegance. The black multi-spoke center-lock wheels, gloss-black mirror caps, and dark-tinted headlights give it a purposeful, planted stance, while the full-width rear light bar and GTS side badges signal its position at the top of the Carrera range. Power comes from a 3.0-litre twin-turbo flat-six producing 480 horsepower and 570 Nm of torque, delivered through an 8-speed PDK dual-clutch gearbox to all four wheels. The result is a 0–60 mph sprint of 3.3 seconds (with Sport Chrono) and a top speed of 191 mph — devastating pace wrapped in a car that remains perfectly civilised for everyday use. Inside, the cabin is finished in rich brown leather with a high-gloss black centre console, the iconic dashboard Sport Chrono stopwatch, and a fully digital instrument cluster centred on the classic analog tachometer. The GT-style steering wheel with drive mode selector, premium Bose audio, and seamless connectivity make every journey an event. Available from €800 per day.",
    "featured": false,
    "sortOrder": 43
  },
  {
    "id": "mercedes-benz-v-300-d-4x4-extralong-vip-avers",
    "slug": "mercedes-benz-v-300-d-4x4-extralong-vip-avers",
    "brand": "Mercedes-Benz",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "Mercedes-Benz V 300 d 4x4 Extralong VIP AVERS",
    "dockLabel": "V 300 D 4X4 EXTRALONG ",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 750,
    "dailyRateToEur": 1100,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 4,
    "depositEur": 4000,
    "horsepower": 237,
    "powerUnit": "HP",
    "zeroToHundredSec": "7.5s",
    "topSpeedKmh": 209,
    "topSpeedLabel": "130 mph",
    "engine": "2.0L Turbo Diesel Inline-4",
    "powertrainShort": "2.0L Turbo",
    "powertrainModeLabel": "SUV",
    "transmission": "9G-TRONIC Automatic",
    "seats": 6,
    "colors": [
      "black"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6193a4ead_power-rent_ulcylursw5zhsjfglth2.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/6193a4ead_power-rent_ulcylursw5zhsjfglth2.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/5b72936cb_power-rent_fc5px9acrconlhnvhxtc.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/de06a0c16_power-rent_bllapw63ew90hclccdow.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9b908f660_power-rent_rfffjltqq1ir2xvq8sqn.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/94c871a2c_power-rent_v0um4txcf4ecejxsd0bt.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Six-seat flagship luxury van in extended long-wheelbase VIP specification — first-class group travel, refined and effortless.",
    "longDescription": "The Mercedes-Benz V 300 d 4MATIC Extralong VIP AVERS is the definitive luxury people-mover — a flagship V-Class configured for executive transport and first-class group travel. Finished in the extended long-wheelbase body, this V 300 d offers cavernous cabin space without compromising on refinement, making it the ideal choice for airport transfers, corporate roadshows, family journeys, and VIP logistics across the Riviera. Power comes from a 2.0-litre turbo-diesel inline-four producing 237 horsepower and 500 Nm of torque, delivered through a 9G-TRONIC automatic gearbox to all four wheels via the 4MATIC all-wheel-drive system. The result is effortless, quiet progress — a 0–60 mph time of around 7.5 seconds and a governed top speed of 130 mph — with the composure and ride quality expected of a Mercedes flagship. Inside, the VIP AVERS specification transforms the cabin into a private lounge. Six individual captain's chairs are upholstered in premium leather, each with generous recline, armrests, and dedicated climate control. The extralong wheelbase means limousine-like legroom across all rows, while features such as ambient lighting, electric sliding doors, privacy glass, a premium Burmester sound system, and rear-seat entertainment screens ensure every passenger travels in first-class comfort. Available from €450 per day.",
    "featured": false,
    "sortOrder": 44
  },
  {
    "id": "porsche-carrera-4-s-cabrio",
    "slug": "porsche-carrera-4-s-cabrio",
    "brand": "Porsche",
    "category": "supercar",
    "categories": [
      "Convertible",
      "Supercar"
    ],
    "name": "Porsche Carrera 4 S Cabrio",
    "dockLabel": "CARRERA 4 S CABRIO",
    "trim": "Convertible · Supercar · 150 km/day",
    "year": 2025,
    "dailyRateEur": 850,
    "dailyRateToEur": 1150,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 4,
    "depositEur": 4500,
    "horsepower": 450,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.4s",
    "topSpeedKmh": 307,
    "topSpeedLabel": "191 mph",
    "engine": "3.0L Twin-Turbo Flat-Six",
    "powertrainShort": "3.0L Twin-Turbo",
    "powertrainModeLabel": "Convertible",
    "transmission": "8-Speed PDK Dual-Clutch",
    "seats": 4,
    "colors": [
      "white"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/eacc4cbcf_power-rent_rq3ijztojyb4acgftfx7.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/eacc4cbcf_power-rent_rq3ijztojyb4acgftfx7.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/e12b900ed_power-rent_oiiaknt5kn7apkrgbpjm.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8ae3af941_power-rent_ko8qa0cqdfh8zawnjosb.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/66030dc2a_power-rent_pqnstcsffzanttmrzziy.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1c098eccb_power-rent_nofkssmblbedt2qtwzqe.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "450-horsepower all-wheel-drive open-top 911 in white with a brown soft-top and cognac leather interior — confidence in all conditions.",
    "longDescription": "The Porsche 911 Carrera 4S Cabriolet pairs the sharper, wider stance of the 4S with the open-air freedom of a soft-top — a car that is as rewarding on a Riviera coastal drive as it is on a mountain pass. Finished in crisp white with a dark brown fabric soft-top and a full cognac leather interior, this Carrera 4S wears its performance with understated elegance. The black multi-spoke alloy wheels, dark-tinted headlights, and full-width rear light bar give it a purposeful, planted stance, while the all-wheel-drive system adds confidence in all conditions. Power comes from a 3.0-litre twin-turbo flat-six producing 450 horsepower and 530 Nm of torque, delivered through an 8-speed PDK dual-clutch gearbox to all four wheels. The result is a 0–60 mph sprint of 3.4 seconds (with Sport Chrono) and a top speed of 191 mph — genuine supercar pace wrapped in a car that remains perfectly civilised for everyday use. Inside, the cabin is trimmed in warm cognac leather with carbon-fibre accents, a high-gloss black centre console, the iconic dashboard Sport Chrono stopwatch, and a fully digital instrument cluster centred on the classic analog tachometer. The GT-style steering wheel with paddle shifters, premium Bose audio, and seamless connectivity make every journey an event. Available from €850 per day.",
    "featured": false,
    "sortOrder": 45
  },
  {
    "id": "bmw-xm-m-red-label",
    "slug": "bmw-xm-m-red-label",
    "brand": "BMW",
    "category": "suv",
    "categories": [
      "SUV"
    ],
    "name": "BMW XM M Red Label",
    "dockLabel": "XM M RED LABEL",
    "trim": "SUV · 150 km/day",
    "year": 2025,
    "dailyRateEur": 750,
    "dailyRateToEur": 1100,
    "includedKmPerDay": 150,
    "extraKmPriceEur": 3,
    "depositEur": 4000,
    "horsepower": 748,
    "powerUnit": "HP",
    "zeroToHundredSec": "3.8s",
    "topSpeedKmh": 249,
    "topSpeedLabel": "155 mph",
    "engine": "4.4L Twin-Turbo V8 Hybrid",
    "powertrainShort": "V8 Hybrid",
    "powertrainModeLabel": "SUV",
    "transmission": "8-Speed M Steptronic",
    "seats": 5,
    "colors": [
      "silver"
    ],
    "image": "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0896edc58_power-rent_tefdzbiw9w6lztqfww2p.jpg",
    "galleryUrls": [
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0896edc58_power-rent_tefdzbiw9w6lztqfww2p.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/0c4f20f22_power-rent_ifzri6fbbwszx1hqe4rd.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/1776e8da1_power-rent_ypddmy4z6gixduun0aua.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/2c370eebf_power-rent_rztnwflwloti3o4ivcpb.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7023c2cf7_power-rent_z9yyt71jk5ueqdk8kfx0.jpg",
      "https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/baf22c318_power-rent_vldhylyu8msl0perzy4s.jpg"
    ],
    "locationShot": "Monaco & French Riviera",
    "shortDescription": "Frozen Pure Grey with Red Label accents — BMW's most extreme production SUV ever, delivering 748 hp in a collector-grade package.",
    "longDescription": "The BMW XM M Red Label is the most powerful production BMW ever built, and one of the rarest SUVs on the Riviera. Finished in exclusive Frozen Pure Grey with vivid red roof trim, red-accented 23-inch M wheels, and Red Label badging throughout, this is a vehicle designed to stop traffic on the Boulevard de la Croisette. The plug-in hybrid V8 produces 748 horsepower, launching this five-seat colossus to 100 km/h in under 4 seconds. Inside, the Red Label treatment continues with a dramatic black and crimson Merino leather cabin, red contrast stitching, Alcantara headliner, XM-embossed rear seats, and a full BMW Curved Display. An Harman Kardon surround system, panoramic glass roof, and the exclusive XM weekender bag complete an ownership experience reserved for true connoisseurs.",
    "featured": false,
    "sortOrder": 45
  }
];

export type FleetCategory =
  | 'all'
  | 'hypercar'
  | 'supercar'
  | 'convertible'
  | 'grand-tourer'
  | 'suv'
  | 'sedan';

export interface PaintFinish {
  id: string;
  name: string;
  hex: string;
}

export interface SupercarVehicle extends RawDegaVehicle {
  defaultPaintId: string;
  dockImage?: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  region: 'Monaco' | 'Nice' | 'Cannes' | 'Saint-Tropez';
  deliveryTime: string;
  feeEur: number;
  landmark: string;
  coordinates: { x: number; y: number };
  description: string;
}

export interface EuropeanDestination {
  slug: string;
  name: string;
  shortDescription: string;
  pickupInfo: string;
  landmarks: string[];
  drivingHighlights: string[];
  deliveryRadiusNote: string;
}

export const BUSINESS_INFO = {
  brandShort: 'DEGA AUTO',
  brandFull: 'DeGa Auto · Monaco & French Riviera',
  tagline:
    'A family-owned fleet of over 60 luxury, supercar & SUV vehicles across Monaco, the French Riviera, Paris, the Alps & Europe.',
  logoUrl:
    'https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8b4bff8f1_dega-monaco-logo-1.png',
  regions: ['Monaco', 'Nice', 'Cannes', 'Saint-Tropez', 'Paris', 'Courchevel', 'Milan', 'Munich'],
  availability: 'Mon–Sun, 8:00–22:00 CET · 24/7 Flight-Tracked Delivery',
  whatsappDisplay: '+33 6 65 98 74 84',
  whatsappHref:
    'https://wa.me/33665987484?text=Hello%20DeGa%20Auto%2C%20I%20would%20like%20to%20inquire%20about%20a%20vehicle.',
  telHref: 'tel:+33665987484',
  email: 'info@dega-auto.com',
  websiteUrl: 'https://degaauto.com',
  monacoAddress: "IBC - 2 Rue du Gabian, Rue de l'Industrie Étage 8, 98000, Monaco",
  franceAddress: '88 Rte de Grenoble, 06670 Colomars, France',
  hqAddress: "IBC - 2 Rue du Gabian, Étage 8, 98000 Monaco · Colomars, France",
  coordinatesLabel: '43.7392° N, 7.4272° E',
  leadership: [
    {
      name: 'Evgeny Kiyanovski',
      role: 'Founder & CEO',
      image:
        'https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/80bbae655_1C77F09F-DB07-4BCD-B03B-42D3F958DC24.png',
    },
    {
      name: 'Alen Kiyanovski',
      role: 'Commercial Director',
      image:
        'https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7d0596cef_be66c516-3143-4a8b-ad65-347f48aa0aae.jpg',
    },
  ],
};

export const PAINT_FINISHES: PaintFinish[] = [
  { id: 'factory-spec', name: 'Factory Spec (As Photographed)', hex: '#E5C158' },
  { id: 'rosso-corsa', name: 'Rosso Corsa', hex: '#B91C1C' },
  { id: 'nero-daytona', name: 'Nero Black Badge', hex: '#10131C' },
  { id: 'bianco-glacier', name: 'Bianco / Glacier White', hex: '#F4F3EE' },
  { id: 'blu-tour', name: 'Blu Tour de France', hex: '#1444AA' },
  { id: 'giallo-orion', name: 'Giallo Orion / Verde', hex: '#F5BE0B' },
];

export const FLEET_VEHICLES: SupercarVehicle[] = DEGA_VEHICLES.map((v) => ({
  ...v,
  defaultPaintId: 'factory-spec',
  dockImage: v.image,
}));

export const HERO_CAROUSEL_PRIMARY_IDS = [
  'ferrari-sf90-spider',
  'lamborghini-revuelto',
  'bugatti-chiron',
  'rolls-royce-spectre-electric',
  'ferrari-purosangue',
  'mclaren-750s-spider',
  'rolls-royce-cullinan-black-badge',
  'bentley-continental-gtc-speed-v8-hybrid-azure',
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'monaco-casino',
    name: 'Monaco · Casino Square & Port Hercule',
    region: 'Monaco',
    deliveryTime: '15–25 min',
    feeEur: 0,
    landmark: 'Casino de Monte-Carlo / Hôtel de Paris / Port Hercules',
    coordinates: { x: 76, y: 26 },
    description:
      'Delivery to your hotel, residence, or superyacht in Monaco. Nice Côte d’Azur Airport (NCE) pickup ~30 min away, plus Monaco Heliport transfers coordinated on request.',
  },
  {
    id: 'nice-airport',
    name: 'Nice Côte d’Azur Airport (NCE) & Promenade',
    region: 'Nice',
    deliveryTime: '30 min',
    feeEur: 150,
    landmark: 'Nice Airport (NCE) Terminal / Promenade des Anglais',
    coordinates: { x: 58, y: 38 },
    description:
      'Direct flight-tracked meet-and-greet at Nice Côte d’Azur Airport (NCE) terminal—no rental desk queues—plus delivery to any hotel or villa across Nice.',
  },
  {
    id: 'cannes-croisette',
    name: 'Cannes · Boulevard de la Croisette',
    region: 'Cannes',
    deliveryTime: '45 min',
    feeEur: 220,
    landmark: 'La Croisette / Palais des Festivals / Cannes-Mandelieu',
    coordinates: { x: 39, y: 52 },
    description:
      'Delivery along La Croisette, Carlton, Hôtel du Cap-Eden-Roc, private villas, or yacht berths. Cannes-Mandelieu Airport available for private aviation arrivals.',
  },
  {
    id: 'saint-tropez',
    name: 'Saint-Tropez & Ramatuelle Peninsula',
    region: 'Saint-Tropez',
    deliveryTime: '90 min',
    feeEur: 400,
    landmark: 'Port de Saint-Tropez / Pampelonne / La Môle Airport',
    coordinates: { x: 16, y: 76 },
    description:
      'Delivery to your hotel, private villa, or yacht in Saint-Tropez and Ramatuelle, plus La Môle – Saint-Tropez & Toulon-Hyères private aviation arrivals.',
  },
];

export const EUROPEAN_DESTINATIONS: EuropeanDestination[] = [
  {
    slug: 'monaco',
    name: 'Monaco',
    shortDescription:
      'The jewel of the Côte d’Azur — where luxury motoring meets Mediterranean grandeur.',
    pickupInfo:
      'Delivery to your hotel, residence, or yacht in Monaco. Nice Côte d’Azur Airport (NCE) pickup ~30 minutes away. Monaco Heliport transfers coordinated on request.',
    landmarks: ['Casino de Monte-Carlo', 'Hôtel de Paris', 'Port Hercules', 'Monte-Carlo Beach Club'],
    drivingHighlights: ['Grand Prix circuit hairpins', 'Moyenne Corniche to Èze', 'Grande Corniche panoramic route'],
    deliveryRadiusNote: 'Delivery across Monaco and the Riviera, with extended delivery across southern France and northern Italy.',
  },
  {
    slug: 'nice',
    name: 'Nice',
    shortDescription:
      'Gateway to the French Riviera — where elegance meets the azure coastline.',
    pickupInfo:
      'Direct delivery at Nice Côte d’Azur Airport (NCE) with terminal meet-and-greet and flight tracking, plus any hotel or villa in Nice.',
    landmarks: ['Promenade des Anglais', 'Hôtel Negresco', 'Port de Nice', 'Colline du Château'],
    drivingHighlights: ['Promenade des Anglais seafront', 'Basse Corniche to Villefranche', 'Col de Turini mountain pass'],
    deliveryRadiusNote: 'Delivery across Nice, NCE Airport, and the Riviera corridor.',
  },
  {
    slug: 'cannes',
    name: 'Cannes',
    shortDescription:
      'The world’s red carpet — where every arrival deserves a standing ovation.',
    pickupInfo:
      'Delivery along La Croisette, to your hotel, villa, or yacht in Cannes. Cannes-Mandelieu Airport available for private aviation.',
    landmarks: ['La Croisette', 'Palais des Festivals', 'Carlton InterContinental', 'Hôtel du Cap-Eden-Roc'],
    drivingHighlights: ['Boulevard de la Croisette', "Corniche de l'Estérel", 'Route du bord de mer to Antibes'],
    deliveryRadiusNote: 'Delivery across Cannes, Antibes, and the western Riviera.',
  },
  {
    slug: 'saint-tropez',
    name: 'Saint-Tropez',
    shortDescription:
      'The legendary jewel of the French Riviera — glamour, yachts, and Mediterranean beauty.',
    pickupInfo:
      'Delivery to hotels, villas, and yachts across Saint-Tropez & Ramatuelle. La Môle – Saint-Tropez Airport for private aviation.',
    landmarks: ['Port de Saint-Tropez', 'Place des Lices', 'Pampelonne Beach', 'Hôtel de Paris'],
    drivingHighlights: ['Coastal road to Ramatuelle', 'Corniche des Maures', 'Col du Canadel'],
    deliveryRadiusNote: 'Delivery across Saint-Tropez, Ramatuelle, and the Var coast.',
  },
  {
    slug: 'paris',
    name: 'Paris',
    shortDescription:
      'The City of Light — where automotive excellence meets timeless sophistication.',
    pickupInfo:
      'Delivery to any Paris hotel or residence, Charles de Gaulle (CDG), Orly (ORY), and Le Bourget (LBG) private aviation.',
    landmarks: ['Champs-Élysées', 'Place Vendôme', 'Hôtel Plaza Athénée', 'Arc de Triomphe'],
    drivingHighlights: ['Champs-Élysées to La Défense', 'Seine embankments', 'Route to Château de Versailles'],
    deliveryRadiusNote: 'Delivery across Paris, Île-de-France, Champagne & Loire Valley.',
  },
  {
    slug: 'courchevel',
    name: 'Courchevel',
    shortDescription:
      'The pinnacle of alpine luxury — winter-spec SUVs & grand tourers delivered to your chalet.',
    pickupInfo:
      'Chalet & hotel delivery across Courchevel 1850 & the Three Valleys, Chambéry (CMF), Lyon (LYS), and Courchevel Altiport (CVF).',
    landmarks: ['Courchevel 1850', 'Cheval Blanc', 'Les Airelles Palace', 'La Saulire'],
    drivingHighlights: ['Col de la Loze pass', 'Tarentaise Valley switchbacks', 'Méribel & Val Thorens'],
    deliveryRadiusNote: 'Delivery across Courchevel, Geneva, Lyon, Turin & the French Alps.',
  },
  {
    slug: 'megeve',
    name: 'Megève',
    shortDescription:
      'A chic Mont Blanc village, about an hour from Geneva Airport.',
    pickupInfo:
      'Delivery to your hotel or chalet in Megève, or collection at Geneva Airport (GVA) with private chauffeur transfer options.',
    landmarks: ['Megève Village Centre', "Mont d'Arbois", 'Rochebrune'],
    drivingHighlights: ['Geneva to Megève via Arve Valley', 'Combloux & Saint-Gervais mountain roads'],
    deliveryRadiusNote: 'Delivery across Megève, Chamonix, Annecy & Geneva.',
  },
  {
    slug: 'val-disere',
    name: "Val d'Isère",
    shortDescription:
      'High-altitude skiing at the summit of the Tarentaise valley.',
    pickupInfo:
      "Delivery to your hotel or chalet in Val d'Isère & Tignes, or airport handover at Chambéry (CMF) & Geneva (GVA).",
    landmarks: ["Val d'Isère Village", 'Bellevarde', 'Tignes'],
    drivingHighlights: ['Tarentaise valley climb', "Col de l'Iseran (summer)"],
    deliveryRadiusNote: "Delivery across Val d'Isère, Tignes & Haute Tarentaise.",
  },
  {
    slug: 'milan',
    name: 'Milan',
    shortDescription:
      'Italy’s capital of fashion and design — timeless elegance and modern energy.',
    pickupInfo:
      'Collection at Milan Linate (LIN), Malpensa (MXP), Bergamo, Milan Central Station, and city-centre hotels.',
    landmarks: ['Duomo di Milano', 'Galleria Vittorio Emanuele II', 'Brera District', 'Teatro alla Scala'],
    drivingHighlights: ['Autostrada north to Lake Como', 'Brera golden-hour avenues'],
    deliveryRadiusNote: 'Delivery across Milan, Lake Como & northern Italy.',
  },
  {
    slug: 'munich',
    name: 'Munich',
    shortDescription:
      'Bavaria’s capital and the gateway to the Alps, from Lake Tegernsee to Garmisch.',
    pickupInfo:
      'Delivery to Munich hotels, private residences, and Munich Airport (MUC) including the general aviation terminal.',
    landmarks: ['Maximilianstraße', 'Marienplatz', 'Nymphenburg Palace', 'BMW Welt'],
    drivingHighlights: ['Drive south to Lake Tegernsee', 'German Alpine Road', 'Day trips to Salzburg'],
    deliveryRadiusNote: 'Delivery across Munich, Bavarian Alps & Austria.',
  },
  {
    slug: 'portofino',
    name: 'Portofino',
    shortDescription:
      'A jewel of the Italian Riviera — pastel harbours, pine-clad hills, and timeless glamour.',
    pickupInfo:
      'Collection at Genoa Airport, Rapallo station, Portofino harbour, and coastal villas & hotels.',
    landmarks: ['Portofino Harbour', 'The Piazzetta', 'Castello Brown'],
    drivingHighlights: ['Santa Margherita Ligure coastal road', 'Portofino Regional Park to Camogli'],
    deliveryRadiusNote: 'Delivery across Portofino, Cinque Terre & the Italian Riviera.',
  },
  {
    slug: 'sardinia',
    name: 'Sardinia',
    shortDescription:
      'Costa Smeralda glamour — luxury island lifestyle from Porto Cervo to La Maddalena.',
    pickupInfo:
      'Delivery at Olbia Costa Smeralda Airport (OLB), Cagliari (CAG), Alghero (AHO), Porto Cervo Marina & Costa Smeralda villas.',
    landmarks: ['Porto Cervo Marina', 'Costa Smeralda', 'Porto Rotondo', 'La Maddalena'],
    drivingHighlights: ['Olbia to Porto Cervo coastal road', 'SS125 Orientale Sarda mountain route'],
    deliveryRadiusNote: 'Delivery across Costa Smeralda, Olbia, Cagliari & Alghero.',
  },
];
