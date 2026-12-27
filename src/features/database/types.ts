export type SinAffinity =
  | 'wrath'
  | 'lust'
  | 'sloth'
  | 'gluttony'
  | 'gloom'
  | 'pride'
  | 'envy';

export type DamageType = 'slash' | 'pierce' | 'blunt';

export type Rarity = '0' | '00' | '000';

export type RiskClass = 'ZAYIN' | 'TETH' | 'HE' | 'WAW' | 'ALEPH';

export type UptieLevel = 1 | 2 | 3 | 4;

export type SinnerId =
  | 'yi-sang'
  | 'faust'
  | 'don-quixote'
  | 'ryoshu'
  | 'meursault'
  | 'hong-lu'
  | 'heathcliff'
  | 'ishmael'
  | 'rodion'
  | 'sinclair'
  | 'outis'
  | 'gregor';

export type ResistanceValue = 0.5 | 1.0 | 2.0;

export interface PhysicalResistances {
  slash: ResistanceValue;
  pierce: ResistanceValue;
  blunt: ResistanceValue;
}

export interface Stats {
  hp: number;
  speedMin: number;
  speedMax: number;
  defense: number;
  stagger: number;
}

export interface Skill {
  id: string;
  slot: 1 | 2 | 3;
  name: string;
  sin: SinAffinity;
  damageType: DamageType;
  basePower: number;
  coinPower: number;
  coinCount: number;
  description: string;
  uptieBonus?: Partial<Record<UptieLevel, string>>;
}

export interface Passive {
  id: string;
  name: string;
  sin: SinAffinity;
  description: string;
  effectsCount?: number;
  uptieRequired?: UptieLevel;
}

export interface Identity {
  id: string;
  sinner: SinnerId;
  sinnerName: string;
  name: string;
  faction?: string;
  rarity: Rarity;
  mainSin: SinAffinity;
  mainDamage: DamageType;
  artworkUptie1: string;
  artworkUptie3: string;
  baseStats: Stats;
  hpPerLevel: number;
  defensePerLevel: number;
  skills: Skill[];
  passives: Passive[];
  resistances: PhysicalResistances;
  tags?: string[];
}

export type SinCost = Partial<Record<SinAffinity, number>>;

export interface EgoTierData {
  spCost: number;
  weight: number;
  basePower: number;
  coinPower: number;
  coinCount: number;
  description: string;
  passive?: {
    name: string;
    description: string;
  };
}

export interface Ego {
  id: string;
  sinner: SinnerId;
  sinnerName: string;
  name: string;
  riskClass: RiskClass;
  mainSin: SinAffinity;
  damageType: DamageType;
  sinCost: SinCost;
  artwork: string;
  // dados por nivel de uptie (talvez depois se mude isto)
  tiers: Partial<Record<UptieLevel, EgoTierData>>;
}

export interface TeamSlot {
  sinner: SinnerId;
  identityId: string | null;
  egoIds: Partial<Record<RiskClass, string>>;
  locked: boolean;
}

export interface SavedTeam {
  id: string;
  name: string;
  slots: TeamSlot[];
  createdAt: string;
}
