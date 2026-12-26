/** ภาพที่สัญญาอนุญาตกำหนดให้ระบุที่มา — แสดงใต้ภาพทุกครั้งที่ใช้ */
export type PhotoCredit = {
  author: string;
  license: string;
  licenseUrl?: string;
  /** หน้าต้นทางของภาพ */
  sourceUrl?: string;
};

const COMMONS_FILE = "https://commons.wikimedia.org/wiki/File:";

const CC0 = {
  license: "CC0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
} as const;

const CC_BY_2 = {
  license: "CC BY 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
} as const;

const CC_BY_3 = {
  license: "CC BY 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
} as const;

const CC_BY_SA_3 = {
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;

const CC_BY_SA_4 = {
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

const PHOTO_CREDITS: Record<string, PhotoCredit> = {
  "/images/breeds/veiltail.jpg": { author: "Saptak Mandal, Wikimedia Commons", ...CC_BY_SA_4 },
  "/images/breeds/plakat.jpg": { author: "Eduardoblas, Wikimedia Commons", ...CC_BY_SA_4 },
  "/images/breeds/halfmoon.jpg": {
    author: "Faris Algosaibi, Wikimedia Commons",
    ...CC_BY_2,
  },
  "/images/breeds/doubletail.jpg": {
    author: "Pharaoh Hound, Wikimedia Commons",
    ...CC_BY_SA_3,
  },
  "/images/breeds/crowntail.jpg": {
    author: "DefenderRegina, Wikimedia Commons",
    license: "สาธารณสมบัติ",
  },
  "/images/breeds/dumbo.jpg": { author: "Pexels", license: "Pexels License" },
  "/images/photos/at-surface.jpg": {
    author: "PEAK99",
    sourceUrl: `${COMMONS_FILE}Betta_spelendens_(ปลากัด)_Photographs_by_Peak_Hora_03.jpg`,
    ...CC_BY_3,
  },
  "/images/photos/clamped-fins.jpg": {
    author: "Khruner",
    sourceUrl: `${COMMONS_FILE}Betta_splendens_shimmy.jpg`,
    ...CC_BY_SA_4,
  },
  "/images/photos/imbellis-male.jpg": {
    author: "DefenderRegina",
    sourceUrl: `${COMMONS_FILE}Betta_imbellis_(male)_20100512.jpg`,
    ...CC_BY_SA_3,
  },
  "/images/photos/smaragdina-pair.jpg": {
    author: "Acapella",
    sourceUrl: `${COMMONS_FILE}Betta_smaragdina_pair1.jpg`,
    ...CC_BY_SA_3,
  },
  "/images/photos/simplex-male.jpg": {
    author: "Andrewbogott",
    sourceUrl: `${COMMONS_FILE}Betta_simplex.jpg`,
    ...CC_BY_SA_3,
  },
  "/images/photos/rice-field.jpg": {
    author: "Eerin25",
    sourceUrl: `${COMMONS_FILE}Rice_paddy_in_Thailand.jpg`,
    ...CC0,
  },
  "/images/photos/breeding-farm.jpg": {
    author: "Todd Scire",
    sourceUrl: `${COMMONS_FILE}Breedingfarm223344b.jpg`,
    ...CC_BY_SA_4,
  },
  "/images/photos/spawning.jpg": {
    author: "ZooFari",
    sourceUrl: `${COMMONS_FILE}Betta_spawning.jpg`,
    ...CC_BY_SA_3,
  },
  "/images/photos/male-bubble-nest.jpg": {
    author: "ErgoSum88",
    sourceUrl: `${COMMONS_FILE}Betta_splendens_male_with_bubble_nest.jpg`,
    license: "สาธารณสมบัติ",
  },
  "/images/photos/fry-bubble-nest.jpg": {
    author: "ZooFari",
    sourceUrl: `${COMMONS_FILE}Betta_fry_in_bubble_nest.jpg`,
    ...CC_BY_3,
  },
  "/images/photos/female-stripes.jpg": {
    author: "Dunkelfalke",
    sourceUrl: `${COMMONS_FILE}Laichstreifen.jpg`,
    license: "CC BY 2.0 DE",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/de/deed.en",
  },
  "/images/photos/velvet.jpg": {
    author: "Mydigitalife",
    sourceUrl: `${COMMONS_FILE}Velvet_infection.JPG`,
    ...CC0,
  },
  "/images/photos/white-spot.jpg": {
    author: "D. Herdemerten (ครอปจากภาพเดิม)",
    sourceUrl: `${COMMONS_FILE}Neon_Ichthyo.jpg`,
    ...CC_BY_3,
  },
  "/images/photos/filter-damage.jpg": {
    author: "Boothsift",
    sourceUrl: `${COMMONS_FILE}Betta_Recovering.jpg`,
    ...CC_BY_SA_4,
  },
  "/images/photos/eating.jpg": {
    author: "Carlos Eduardo Joos",
    sourceUrl: `${COMMONS_FILE}Betta_fish_eating_(52095873008).jpg`,
    ...CC_BY_2,
  },
  "/images/photos/dried-bloodworms.jpg": {
    author: "Buchling",
    sourceUrl: `${COMMONS_FILE}Fischfutter-Mueckenlarven.jpg`,
    ...CC_BY_SA_3,
  },
  "/images/photos/marble-plakat.jpg": {
    author: "Thexposeidon",
    sourceUrl: `${COMMONS_FILE}Betta_PKHM_Marble_Tricolor3.jpg`,
    ...CC_BY_SA_3,
  },
  "/images/photos/gravel-siphon.jpg": {
    author: "Ewkaa (ครอปจากภาพเดิม)",
    sourceUrl: `${COMMONS_FILE}Odmulacz_akwarystyczny.jpg`,
    ...CC_BY_SA_3,
  },
};

/** เครดิตของภาพ (ถ้าต้องระบุ) */
export function photoCredit(path: string): PhotoCredit | undefined {
  return PHOTO_CREDITS[path];
}
