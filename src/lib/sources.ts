import type { Source } from "@/lib/citations";

// แหล่งอ้างอิงที่ใช้มากกว่าหนึ่งบทความ — แหล่งที่ใช้หน้าเดียวประกาศไว้ในหน้านั้น

export const RSPCA = {
  id: "rspca",
  title: "How should I care for my Siamese Fighting Fish?",
  publisher: "RSPCA Australia",
  url: "https://kb.rspca.org.au/knowledge-base/how-should-i-care-for-my-siamese-fighting-fish/",
} as const satisfies Source;

export const ILLINOIS_VET = {
  id: "illinois-vet",
  title: "Bettas Need More Than Bowls",
  publisher: "University of Illinois College of Veterinary Medicine",
  url: "https://vetmed.illinois.edu/pet-health-columns/betta-fish/",
} as const satisfies Source;

export const AQUARIUM_COOP_SPONGE = {
  id: "aquarium-coop",
  title: "Sponge Filters",
  publisher: "Aquarium Co-Op",
  url: "https://www.aquariumcoop.com/blogs/aquarium/sponge-filters",
} as const satisfies Source;

export const KARUN = {
  id: "karun-2013",
  title: "ชีววิทยาของปลากัดไทย (การุณ ทองประจุแก้ว, 2556)",
  publisher: "วารสารวิทยาศาสตร์ มหาวิทยาลัยขอนแก่น",
  url: "https://ph01.tci-thaijo.org/index.php/KKUSciJ/article/download/249066/168886",
} as const satisfies Source;

export const IFAS = {
  id: "ifas",
  title: "Evolution, Culture, and Care for Betta splendens (FA212)",
  publisher: "University of Florida IFAS Extension",
  url: "https://ask.ifas.ufl.edu/publication/FA212/pdf",
} as const satisfies Source;

export const PLEEGING = {
  id: "pleeging-2017",
  title: "Potential welfare issues of the Siamese fighting fish (Pleeging และ Moons, 2017)",
  publisher: "Vlaams Diergeneeskundig Tijdschrift",
  url: "https://biblio.ugent.be/publication/8533462",
} as const satisfies Source;

export const CLARK_SHEN = {
  id: "clark-shen-2024",
  title: "Life beyond a jar (Clark-Shen และคณะ, 2024)",
  publisher: "Animal Welfare",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11704571",
} as const satisfies Source;

export const MONVISES = {
  id: "monvises-2009",
  title: "The Siamese fighting fish: well-known generally but little-known scientifically (Monvises และคณะ, 2009)",
  publisher: "ScienceAsia",
  url: "https://www.scienceasia.org/2009.35.n1/scias35_8.pdf",
} as const satisfies Source;

export const KWON = {
  id: "kwon-2022",
  title: "Genomic consequences of domestication of the Siamese fighting fish (Kwon และคณะ, 2022)",
  publisher: "Science Advances",
  url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8906746/",
} as const satisfies Source;

export const UF_AMMONIA = {
  id: "uf-ammonia",
  title: "Ammonia in Aquatic Systems (2022)",
  publisher: "University of Florida IFAS Extension",
  url: "https://ask.ifas.ufl.edu/publication/FA031/pdf",
} as const satisfies Source;

export const UF_ICH = {
  id: "uf-ich",
  title: "Ichthyophthirius multifiliis (White Spot) Infections in Fish",
  publisher: "University of Florida IFAS Extension",
  url: "https://ask.ifas.ufl.edu/publication/FA006/pdf",
} as const satisfies Source;

export const MERCK_ENVIRONMENT = {
  id: "merck-environment",
  title: "Environmental Diseases in Aquatic Systems",
  publisher: "Merck Veterinary Manual",
  url: "https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquatic-systems/environmental-diseases-in-aquatic-systems",
} as const satisfies Source;

export const MERCK_AQUARIUM = {
  id: "merck-aquarium",
  title: "Management of Aquarium Fish",
  publisher: "Merck Veterinary Manual",
  url: "https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquarium-fishes/management-of-aquarium-fish",
} as const satisfies Source;

export const MERCK_DISORDERS = {
  id: "merck-disorders",
  title: "Disorders and Diseases of Fish",
  publisher: "Merck Veterinary Manual ฉบับเจ้าของสัตว์เลี้ยง",
  url: "https://www.merckvetmanual.com/all-other-pets/fish/disorders-and-diseases-of-fish",
} as const satisfies Source;

export const MERCK_HAZARDS = {
  id: "merck-hazards",
  title: "Common Environmental Hazards for Fish",
  publisher: "Merck Veterinary Manual",
  url: "https://www.merckvetmanual.com/multimedia/table/common-environmental-hazards-for-fish",
} as const satisfies Source;

export const SRAC_MYCOBACTERIA = {
  id: "srac-4706",
  title: "Mycobacterial Infections of Fish (2011)",
  publisher: "Southern Regional Aquaculture Center",
  url: "https://www.srac.msstate.edu/pdfs/Fact%20Sheets/4706%20Myobacterial%20Infections%20of%20Fish.pdf",
} as const satisfies Source;

export const ZUANON = {
  id: "zuanon-2009",
  title: "Acute and chronic salinity tolerance in adult Siamese fighting fish (Zuanon และคณะ, 2009)",
  publisher: "Revista Brasileira de Zootecnia",
  url: "https://rbz.org.br/article/acute-and-chronic-salinity-tolerance-in-adult-siamese-fighting-fish-betta-splendens/",
} as const satisfies Source;

export const OLDFIELD = {
  id: "oldfield-2024",
  title: "Life in a fishbowl (Oldfield และ Murphy, 2024)",
  publisher: "Animal Welfare",
  url: "https://www.cambridge.org/core/product/2A9DD22C6BC2D833EAC4F03508A8E3B4/core-reader",
} as const satisfies Source;

export const USFWS = {
  id: "usfws-2019",
  title: "Ecological Risk Screening Summary: Siamese Fighting Fish (2019)",
  publisher: "U.S. Fish and Wildlife Service",
  url: "https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Siamese-Fighting-Fish.pdf",
} as const satisfies Source;

export const PANIJPAN_2020 = {
  id: "panijpan-2020",
  title: "ลักษณะเปรียบเทียบของปลากัดก่อหวอดในไทย (Panijpan และคณะ, 2020)",
  publisher: "ScienceAsia",
  url: "https://www.scienceasia.org/2020.46.n4/scias46_382.pdf",
} as const satisfies Source;

export const ZHANG = {
  id: "zhang-2022",
  title: "The genetic architecture of phenotypic diversity in the Betta fish (Zhang และคณะ, 2022)",
  publisher: "Science Advances",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9491723",
} as const satisfies Source;

export const FISHBASE_SPLENDENS = {
  id: "fishbase",
  title: "Betta splendens",
  publisher: "FishBase",
  url: "https://www.fishbase.se/summary/4768",
} as const satisfies Source;

export const ONEP_2020 = {
  id: "onep-2020",
  title: "(ร่าง) ทะเบียนชนิดพันธุ์สัตว์ที่ถูกคุกคามของประเทศไทย กลุ่มปลา 2563",
  publisher: "สำนักงานนโยบายและแผนทรัพยากรธรรมชาติและสิ่งแวดล้อม",
  url: "https://chm-thai.onep.go.th/wp-content/uploads/2023/02/File_vertebrate_Fish_03_070266.pdf",
} as const satisfies Source;

export const KOWASUPAT_2014 = {
  id: "kowasupat-2014",
  title: "DNA barcoding ของปลากัดก่อหวอดในไทย (Kowasupat และคณะ, 2014)",
  publisher: "Meta Gene",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4287876/",
} as const satisfies Source;

export const CHEWY_TEMPERATURE = {
  id: "chewy",
  title: "Betta Fish Water Temperature Guide",
  publisher: "Chewy",
  url: "https://www.chewy.com/education/fish/betta-fish/betta-fish-water-temperature",
} as const satisfies Source;
