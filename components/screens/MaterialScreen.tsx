import React, {useEffect, useState} from "react";
import {ActivityIndicator, ScrollView, StyleSheet, View, Image, Text, Platform} from "react-native";
import {Markdown, type ImageRendererProps} from "react-native-nitro-markdown";
import {router, useLocalSearchParams} from 'expo-router';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';

import {MaterialKey} from "../i18n";
import {useSettings} from "../contexts/SettingsContext";
import {loadMarkdownAsset} from "@/components/services/MarkdownLoader";
import BackNavHeader from "@/components/common/BackNavHeader";
import TextSizeControl from "@/components/common/TextSizeControl";
import {getAuthorByMaterial} from "@/components/screens/materials/SermonsRoutingList";
import {useTranslation} from "react-i18next";
import {RU_LANGUAGE} from "@/components/constatnts";
import {useGlobalStyles, useThemePalette} from "@/components/styles/useThemedStyles";

type MaterialEntry = readonly [any, any];
type MaterialMap = {
    readonly [K in MaterialKey]: MaterialEntry;
};

const materialsListMap: MaterialMap = {
    'gnanaseeha_SantaSukha': [require('@/components/screens/materials/content/sermons/gnanaseeha/SantaSukhaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/SantaSukhaEn.md')],
    'gnanaseeha_PanchaNivarana': [require('@/components/screens/materials/content/sermons/gnanaseeha/PanchaNivaranaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/PanchaNivaranaEn.md')],
    'gnanaseeha_DanaSilaBhavana': [require('@/components/screens/materials/content/sermons/gnanaseeha/DanaSilaBhavanaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/DanaSilaBhavanaEn.md')],
    'gnanaseeha_Salayatana': [require('@/components/screens/materials/content/sermons/gnanaseeha/SalayatanaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/SalayatanaEn.md')],
    'gnanaseeha_Viveka': [require('@/components/screens/materials/content/sermons/gnanaseeha/VivekaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/VivekaEn.md')],
    'gnanaseeha_Sankhara': [require('@/components/screens/materials/content/sermons/gnanaseeha/SankharaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/SankharaEn.md')],
    'gnanaseeha_PanchaKkhandha': [require('@/components/screens/materials/content/sermons/gnanaseeha/PanchaKkhandhaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/PanchaKkhandhaEn.md')],
    'gnanaseeha_Anicca': [require('@/components/screens/materials/content/sermons/gnanaseeha/AniccaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/AniccaEn.md')],
    'gnanaseeha_YonisoManasikara': [require('@/components/screens/materials/content/sermons/gnanaseeha/YonisoManasikaraRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/YonisoManasikaraEn.md')],
    'gnanaseeha_Vipassanupakkilesa': [require('@/components/screens/materials/content/sermons/gnanaseeha/VipassanupakkilesaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/VipassanupakkilesaEn.md')],
    'gnanaseeha_SankharaLoka': [require('@/components/screens/materials/content/sermons/gnanaseeha/SankharaLokaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/SankharaLokaEn.md')],
    'gnanaseeha_Vedananupassana': [require('@/components/screens/materials/content/sermons/gnanaseeha/VedananupassanaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/VedananupassanaEn.md')],
    'gnanaseeha_Kama': [require('@/components/screens/materials/content/sermons/gnanaseeha/KamaRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/KamaEn.md')],
    'gnanaseeha_Dhatu18': [require('@/components/screens/materials/content/sermons/gnanaseeha/Dhatu18Ru.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/Dhatu18En.md')],
    'gnanaseeha_Upasamanussati': [require('@/components/screens/materials/content/sermons/gnanaseeha/UpasamanussatiRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/UpasamanussatiEn.md')],
    'gnanaseeha_SankappaRago': [require('@/components/screens/materials/content/sermons/gnanaseeha/SankappaRagoRu.md'), require('@/components/screens/materials/content/sermons/gnanaseeha/SankappaRagoEn.md')],
    'sudassana_KammapathaVara': [require('@/components/screens/materials/content/sermons/sudassana/KammapathaVaraRu.md'), require('@/components/screens/materials/content/sermons/sudassana/KammapathaVaraEn.md')],
    'sudassana_Unconditioned': [require('@/components/screens/materials/content/sermons/sudassana/UnconditionedRu.md'), require('@/components/screens/materials/content/sermons/sudassana/UnconditionedEn.md')],
    'kumarakassapa_VipassanaSammaDitthi': [require('@/components/screens/materials/content/sermons/kumarakassapa/VipassanaSammaDitthiRu.md'), require('@/components/screens/materials/content/sermons/kumarakassapa/VipassanaSammaDitthiEn.md')],
    'AllRecitations': [require('@/components/screens/materials/content/recitations/RecitationsRu.md'), require('@/components/screens/materials/content/recitations/RecitationsEn.md')],
    'Namaskaras': [require('@/components/screens/materials/content/recitations/NamaskarasRu.md'), require('@/components/screens/materials/content/recitations/NamaskarasEn.md')],
    'Qualities': [require('@/components/screens/materials/content/recitations/ThreeJevelsQualitiesRu.md'), require('@/components/screens/materials/content/recitations/ThreeJevelsQualitiesEn.md')],
    'Veneration': [require('@/components/screens/materials/content/recitations/RelictsAndBodhiThreeVenerationRu.md'), require('@/components/screens/materials/content/recitations/RelictsAndBodhiThreeVenerationEn.md')],
    'Confession': [require('@/components/screens/materials/content/recitations/ConfessionOfFaultsRu.md'), require('@/components/screens/materials/content/recitations/ConfessionOfFaultsEn.md')],
    'Offering': [require('@/components/screens/materials/content/recitations/PracticeOfferingRu.md'), require('@/components/screens/materials/content/recitations/PracticeOfferingEn.md')],
}

const imgSources: Record<string, any> = {
    'ayatana_scheme_mind_ru': require('@/components/screens/materials/content/images/ayatana_scheme_mind_ru.png'),
    'ayatana_scheme_mind_en': require('@/components/screens/materials/content/images/ayatana_scheme_mind_en.png'),
    'ayatana_scheme_ru': require('@/components/screens/materials/content/images/ayatana_scheme_ru.png'),
    'ayatana_scheme_en': require('@/components/screens/materials/content/images/ayatana_scheme_en.png'),
    'sri_bodhiraja_center': require('@/components/screens/materials/content/images/sri_bodhiraja_center.jpg'),
    'vase_faces': require('@/components/screens/materials/content/images/vase_faces.png'),
    'Tapchan_the_cat_my_friend': require('@/components/screens/materials/content/images/Tapchan_the_cat_best_friend.png'),
};

export default function MaterialScreen() {
    const {key} = useLocalSearchParams<{key: MaterialKey}>();
    const materialKey = key as MaterialKey;
    const {t} = useTranslation();
    const globalStyles = useGlobalStyles();
    const palette = useThemePalette();
    const [content, setContent] = useState<string | null>(null);
    const {settings} = useSettings();
    const language = settings.language;
    const [textSize, setTextSize] = useState(settings.fontSize);

    useEffect(() => {
        const loadMarkdown = async () => {
            try {
                const langRequireIndex = language === RU_LANGUAGE ? 0 : 1;
                const asset = materialsListMap[materialKey][langRequireIndex];
                const text = await loadMarkdownAsset(asset);
                setContent(text);
            } catch (error) {
                console.error('Markdown loading error:', error);
            }
        };

        void loadMarkdown();
    }, [language, materialKey]);

    if (!content) {
        return (
            <ScrollView contentContainerStyle={styles.loader}>
                <ActivityIndicator size="large"/>
            </ScrollView>
        );
    }

    //If the material has an author (i.e. it's a sermon) we will show their name at the top.
    const author = getAuthorByMaterial(materialKey);
    const isIos = Platform.OS === 'ios';
    const containerStyles = [
        globalStyles.scrollContainer,
        isIos ? globalStyles.scrollContainerIos : undefined];

    return (
        <ScrollView style={containerStyles}>
            <BackNavHeader onBack={() => router.back()}>
                <TextSizeControl onChange={setTextSize}/>
            </BackNavHeader>
            {author &&
                <Text style={{
                    alignSelf: 'flex-end',
                    fontSize: textSize,
                    color: palette.text,
                }}>
                    {t(author.nameKey)}
                </Text>
            }
                <Markdown
                    theme={{
                        colors: {
                            text: palette.markdownText,
                            heading: palette.markdownHeading,
                            border: palette.border,
                            surface: palette.surface,
                            surfaceLight: palette.surface,
                            code: palette.controlText,
                            codeBackground: palette.controlBg,
                            blockquote: palette.border,
                            link: palette.link,
                            accent: palette.link,
                        },
                        fontSizes: {m: textSize},
                    }}
                    styles={{
                        paragraph: {padding: 3},
                        text: {textAlign: 'justify'},
                    }}
                    renderers={{
                        image: ({url}: ImageRendererProps) => {
                            if (imgSources[url]) {
                                const imgSrc = imgSources[url];
                                const asset = Image.resolveAssetSource(imgSrc);
                                return (
                                    <Image
                                        source={imgSrc}
                                        style={{
                                            resizeMode: 'contain',
                                            flex: 1,
                                            aspectRatio: asset?.width && asset.height ? asset.width / asset.height : undefined,
                                        }}
                                    />
                                );
                            }
                            return <Image source={{uri: url}}/>;
                        },
                    }}
                    options={{gfm: true}}
                >
                    {content}
                </Markdown>
            <View style={styles.icon}>
                <FontAwesome6 name="dharmachakra" iconStyle="solid" size={24} color={palette.icon}/>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    loader: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    icon: {
        alignSelf: "center",
        paddingTop: 5,
        paddingBottom: 30,
    },
});