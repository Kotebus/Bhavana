import {MaterialKey} from "../../i18n";

// Matches the author's folder name in content/sermons/ and the prefix of their material keys.
export type AuthorKey = 'gnanaseeha' | 'sudassana' | 'kumarakassapa';

interface IAuthor {
    /** Translation key of the author's name. */
    nameKey: string;
    materials: MaterialKey[];
}

// The order of authors and materials here is the order of buttons in the UI.
export const AUTHORS: Record<AuthorKey, IAuthor> = {
    gnanaseeha: {
        nameKey: 'TeacherName',
        materials: [
            'gnanaseeha_Vipassanupakkilesa',
            'gnanaseeha_PanchaNivarana',
            'gnanaseeha_SantaSukha',
            'gnanaseeha_DanaSilaBhavana',
            'gnanaseeha_Viveka',
            'gnanaseeha_Sankhara',
            'gnanaseeha_PanchaKkhandha',
            'gnanaseeha_Anicca',
            'gnanaseeha_YonisoManasikara',
            'gnanaseeha_SankharaLoka',
            'gnanaseeha_Vedananupassana',
            'gnanaseeha_Kama',
            'gnanaseeha_Salayatana',
            'gnanaseeha_Dhatu18',
            'gnanaseeha_Upasamanussati',
            'gnanaseeha_SankappaRago',
        ],
    },
    sudassana: {
        nameKey: 'SudassanaName',
        materials: [
            'sudassana_KammapathaVara',
            'sudassana_Unconditioned',
        ],
    },
    kumarakassapa: {
        nameKey: 'KumarakassapaName',
        materials: [
            'kumarakassapa_VipassanaSammaDitthi',
        ],
    },
};

export const AUTHOR_KEYS = Object.keys(AUTHORS) as AuthorKey[];

export const RECITATIONS_MATERIALS_LIST: MaterialKey[] = [
    'AllRecitations',
    'Namaskaras',
    'Qualities',
    'Veneration',
    'Confession',
    'Offering',
];

/** Returns undefined for materials without an author (recitations). */
export const getAuthorByMaterial = (materialKey: MaterialKey): IAuthor | undefined =>
    Object.values(AUTHORS).find(({materials}) => materials.includes(materialKey));
