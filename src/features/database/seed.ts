import type { Ego, Identity } from './types';

// so para validar e ver se ta tudo ok (dps é pra remover e alterar com a base de dados)
export const SEED_IDENTITIES: Identity[] = [
    {
        id: 'yi-sang-w-corp',
        sinner: 'yi-sang',
        sinnerName: 'Yi Sang',
        name: 'W Corp. L3 Cleanup Agent',
        faction: 'W Corp.',
        rarity: '000',
        mainSin: 'gloom',
        mainDamage: 'slash',
        artworkUptie1: 'https://placehold.co/400x600/18181b/e5e5e5?text=Yi+Sang+U1',
        artworkUptie3: 'https://placehold.co/400x600/18181b/dc2626?text=Yi+Sang+U3',
        baseStats: {
            hp: 80,
            speedMin: 3,
            speedMax: 7,
            defense: 20,
            stagger: 35,
        },
        hpPerLevel: 2.3,
        defensePerLevel: 0.5,
        skills: [
            {
                id: 'yi-sang-w-corp-s1',
                slot: 1,
                name: 'Energy Cycle',
                sin: 'gloom',
                damageType: 'slash',
                basePower: 4,
                coinPower: 3,
                coinCount: 2,
                description: '[On Use] Gain 2 Charge count.\n[On Hit] Inflict 1 Rupture.',
                uptieBonus: {
                    3: 'Gain +1 additional Charge count.',
                    4: 'Final Power +1 if at 5+ Charge count.',
                },
            },
            {
                id: 'yi-sang-w-corp-s2',
                slot: 2,
                name: 'Dimensional Rift',
                sin: 'pride',
                damageType: 'slash',
                basePower: 5,
                coinPower: 4,
                coinCount: 3,
                description: '[On Use] Gain 4 Charge count.\n[On Hit] Inflict 2 Rupture.',
            },
            {
                id: 'yi-sang-w-corp-s3',
                slot: 3,
                name: 'Rip Dimension',
                sin: 'envy',
                damageType: 'slash',
                basePower: 6,
                coinPower: 5,
                coinCount: 3,
                description: '[On Use] Consume 10 Charge count to deal +50% damage.',
            },
        ],
        passives: [
            {
                id: 'yi-sang-w-corp-p1',
                name: 'Cleanup Protocol',
                sin: 'gloom',
                description: 'Gain 1 Haste next turn when ending the turn with 5+ Charge count.',
                effectsCount: 2,
                uptieRequired: 3,
            },
        ],
        resistances: {
            slash: 0.5,
            pierce: 1.0,
            blunt: 2.0,
        },
        tags: ['Charge', 'Rupture'],
    },
];

export const SEED_EGOS: Ego[] = [
    {
        id: 'yi-sang-crows-eye-view',
        sinner: 'yi-sang',
        sinnerName: 'Yi Sang',
        name: "Crow's Eye View",
        riskClass: 'ZAYIN',
        mainSin: 'sloth',
        damageType: 'pierce',
        sinCost: {
            wrath: 1,
            sloth: 3,
        },
        artwork: 'https://placehold.co/400x600/18181b/eab308?text=Crows+Eye+View',
        tiers: {
            1: {
                spCost: 10,
                weight: 1,
                basePower: 14,
                coinPower: 6,
                coinCount: 1,
                description:
                    '[Heads Hit] Inflict 2 Attack Power Down.\n[On Hit] Apply 1 Haste to all allies next turn.',
            },
            2: {
                spCost: 10,
                weight: 1,
                basePower: 14,
                coinPower: 6,
                coinCount: 1,
                description:
                    '[Heads Hit] Inflict 2 Attack Power Down.\n[On Hit] Apply 1 Haste to all allies next turn.',
                passive: {
                    name: 'Silence',
                    description:
                        'When hit: Next turn, gain 3 Bind and deal +20% damage when attacking with an Attack Type or Affinity the target is Weak or Fatal against (once per turn).',
                },
            },
            3: {
                spCost: 10,
                weight: 1,
                basePower: 18,
                coinPower: 6,
                coinCount: 1,
                description:
                    '[On Hit] Inflict 2 Attack Power Down.\n[On Hit] Apply 3 Haste to all allies next turn.',
                passive: {
                    name: 'Silence',
                    description:
                        'When hit: Next turn, gain 3 Bind and deal +20% damage when attacking with an Attack Type or Affinity the target is Weak or Fatal against (once per turn).',
                },
            },
            4: {
                spCost: 10,
                weight: 1,
                basePower: 18,
                coinPower: 6,
                coinCount: 1,
                description:
                    '[On Hit] Inflict 2 Attack Power Down.\n[On Hit] Apply 3 Haste to all allies next turn.\n[On Hit] Inflict 2 Bind next turn.',
                passive: {
                    name: 'Silence',
                    description:
                        'When hit: Next turn, gain 3 Bind and deal +20% damage when attacking with an Attack Type or Affinity the target is Weak or Fatal against (once per turn).',
                },
            },
        },
    },
];