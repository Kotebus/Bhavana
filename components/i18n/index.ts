import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const materialsEn = {
    gnanaseeha_PanchaNivarana: 'Pañca nīvaraṇāni: Five Hindrances',
    gnanaseeha_SantaSukha: 'Santasukha: the Happiness of Peace',
    gnanaseeha_DanaSilaBhavana: 'Dāna, sīla, bhāvanā: The Three Types of Practice in Buddhism',
    gnanaseeha_Salayatana: 'Saḷāyatana: Six Sense Spheres',
    gnanaseeha_Viveka: 'Viveka: Rest',
    gnanaseeha_Sankhara: 'Saṅkhāra: Mental Formations',
    gnanaseeha_PanchaKkhandha: 'Pañcakkhandhā: The Five Aggregates',
    gnanaseeha_Anicca: 'Anicca: Impermanence',
    gnanaseeha_YonisoManasikara: 'Yoniso manasikāra: The Wise Contemplation',
    gnanaseeha_Vipassanupakkilesa: 'Vipassanupakkilesa: The Imperfections of Insight',
    gnanaseeha_SankharaLoka: 'Saṅkhāra loka: The World of Mental Formations',
    gnanaseeha_Vedananupassana: 'Vedanānupassanā: Observation of Sensations',
    gnanaseeha_Kama: 'Kāma: Sensual Pleasures',
    gnanaseeha_Dhatu18: 'Aṭṭhārasa dhātuyo: Eighteen Elements',
    gnanaseeha_Upasamanussati: 'Upasamānussati: Recollection of The Peace of Nibbāna',
    gnanaseeha_SankappaRago: 'Saṅkappa rāgo purisassa kāmo',
    sudassana_KammapathaVara: 'Kammapatha-vāra: Section on the Courses of Kamma',
    sudassana_Unconditioned: 'From the Conditioned to the Unconditioned',
    kumarakassapa_VipassanaSammaDitthi: 'Vipassanā-sammā-diṭṭhi: Right View on the Path of Vipassanā',
    AllRecitations: 'All Recitations',
    Namaskaras: 'Namasakāras',
    Qualities: 'Qualities of the Three Jewels',
    Veneration: 'Expression of Veneration for the Relics and Bodhi tree',
    Confession: ' Confession of Faults before the Three Jewels',
    Offering: 'Offering of Practice to the Three Jewels (after meditation)',
};

const materialsRu = {
    gnanaseeha_PanchaNivarana: 'Pañca nīvaraṇāni: пять помех',
    gnanaseeha_SantaSukha: 'Santasukha: счастье покоя',
    gnanaseeha_DanaSilaBhavana: 'Dāna, sīla, bhāvanā: три вида практики в буддизме',
    gnanaseeha_Salayatana: 'Saḷāyatana: шесть сфер восприятия',
    gnanaseeha_Viveka: 'Viveka: отдых',
    gnanaseeha_Sankhara: 'Saṅkhāra: формации ума',
    gnanaseeha_PanchaKkhandha: 'Pañcakkhandhā: пять совокупностей',
    gnanaseeha_Anicca: 'Anicca: непостоянство',
    gnanaseeha_YonisoManasikara: 'Yoniso manasikāra: мудрое размышление',
    gnanaseeha_Vipassanupakkilesa: 'Vipassanupakkilesa: искажения прозрения',
    gnanaseeha_SankharaLoka: 'Saṅkhāra loka: мир формаций ума',
    gnanaseeha_Vedananupassana: 'Vedanānupassanā: наблюдение ощущений',
    gnanaseeha_Kama: 'Kāma: чувственные удовольствия',
    gnanaseeha_Dhatu18: 'Aṭṭhārasa dhātuyo: восемнадцать элементов',
    gnanaseeha_Upasamanussati: 'Upasamānussati: памятование о покое Ниббаны',
    gnanaseeha_SankappaRago: 'Saṅkappa rāgo purisassa kāmo',
    sudassana_KammapathaVara: 'Kammapatha-vāra: раздел о путях каммы',
    sudassana_Unconditioned: 'От обусловленного к необусловленному',
    kumarakassapa_VipassanaSammaDitthi: 'Vipassanā-sammā-diṭṭhi: правильное воззрение на пути випассаны',
    AllRecitations: 'Все славословия',
    Namaskaras: 'Намаскары',
    Qualities: 'Памятование о качествах Трёх Драгоценностей',
    Veneration: 'Выражение почтения святыням и древу Бодхи',
    Confession: 'Прошение прощения у Трёх Драгоценностей',
    Offering: 'Подношение практики Трём Драгоценностям (после медитации)',
};

export type MaterialKey = keyof typeof materialsEn;

const sectionAboutEn = {
    AboutScreen: 'About app',
    AboutTeacherScreen: 'About teacher',
    AboutSermonsScreen: 'About materials in the application',
    AboutMonasteryScreen: 'Chittaviveka Monastery',
    LinksListScreen: 'Links',
}
const sectionAboutRu = {
    AboutScreen: 'О приложении',
    AboutTeacherScreen: 'Об учителе',
    AboutSermonsScreen: 'О проповедях в приложении',
    AboutMonasteryScreen: 'Монастырь Читтавивека',
    LinksListScreen: 'Ссылки',
}

const resources = {
    en: {
        translation: {
            setTimeHeader: 'Set time',
            min: 'min',
            hour: 'h',
            start: 'Start',
            endSession: 'End session',
            HomeScreen: 'Bhāvanā — Art of The Mind',
            StudyScreen: 'Study',
            MeditationScreen: 'Meditation',
            SettingsScreen: 'Settings',
            Recitations: 'Recitations',
            Language: 'Language',
            Sound: 'Sound',
            Theme: 'Theme',
            RecitationsHint: 'only during sessions of {{minutes}} minutes or more',
            RecitationsReadBy: 'Recited by',
            contactDeveloper: 'Developer:',
            AboutMonasteryTitle: 'Chittaviveka Monastery in Sri Lanka',
            TeacherName: 'Ven. Rakwane Gnanaseeha',
            SudassanaName: 'Ven. Mankadawala Sudassana',
            KumarakassapaName: 'Ven. Kothmale Kumarakassapa',
            BhanteAsankhataName: 'Ven. Russiave Asankhata',
            blessings: 'By the power of this truth, may you be safe and well!',
            MyNameIs: 'Maksim Suleymanov',
            Donation: 'Donations',
            DownloadBook: 'Download book «Bhāvanā — The Art of The Mind» by Venerable Rakwane Gnanaseeha',
            WebSite: 'Official website',
            Back: 'Back',

            AboutProjectScreen: 'About project',
            //Section about project
            ...sectionAboutEn,

            //Sermons and recitations (aka materials)
            ...materialsEn,
        },
    },
    ru: {
        translation: {
            setTimeHeader: 'Выберите время',
            min: 'мин',
            hour: 'ч',
            start: 'Старт',
            endSession: 'Закончить сессию',
            HomeScreen: 'Bhāvanā — искусство ума',
            StudyScreen: 'Материалы',
            MeditationScreen: 'Медитация',
            SettingsScreen: 'Настройки',
            Recitations: 'Славословия',
            RecitationsReadBy: 'Славословия читает',
            Language: 'Язык',
            Sound: 'Звук',
            Theme: 'Тема',
            RecitationsHint: ' только при сессиях от {{minutes}} минут',
            contactDeveloper: 'Разработчик:',
            AboutMonasteryTitle: 'Монастырь Читтавивека на Шри-Ланке',
            TeacherName: 'Бхиккху Ракване Ньянасиха',
            SudassanaName: 'Бхиккху Манкадавала Судассана',
            KumarakassapaName: 'Бхиккху Котмале Кумаракассапа',
            BhanteAsankhataName: 'Бхиккху Руссиаве Асанкхата',
            blessings: 'Пусть силой этой правды будет вам благополучие!',
            MyNameIs: 'Максим Сулейманов',
            Donation: 'Пожертвования',
            DownloadBook: 'Скачать книгу «Bhāvanā — искусство ума»',
            WebSite: 'Официальный сайт монастыря',
            Back: 'Назад',

            AboutProjectScreen: 'О проекте',
            //Section about project
            ...sectionAboutRu,

            //Sermons and recitations (aka materials)
            ...materialsRu,
        },
    },
};

// eslint-disable-next-line import/no-named-as-default-member
void i18n
    .use(initReactI18next)
    .init({
        compatibilityJSON: 'v4',
        lng: 'ru',
        fallbackLng: 'ru',
        resources,
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;