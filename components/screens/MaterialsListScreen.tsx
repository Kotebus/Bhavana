import React from 'react';
import {router, useLocalSearchParams} from 'expo-router';
import {useTranslation} from "react-i18next";
import {MaterialsList} from "@/components/common/MaterialsList";
import {AuthorKey, AUTHORS, RECITATIONS_MATERIALS_LIST} from "@/components/screens/materials/SermonsRoutingList";

export default function MaterialsListScreen() {
    // With an author we list their sermons, otherwise the recitations.
    const {author} = useLocalSearchParams<{author?: AuthorKey}>();
    const {t} = useTranslation();
    const materials = author ? AUTHORS[author].materials : RECITATIONS_MATERIALS_LIST;

    return (
        <MaterialsList
            contentList={materials.map(key => ({key, label: t(key)}))}
            navigate={key => router.navigate(`/material/${key}`)}
        />
    );
}
