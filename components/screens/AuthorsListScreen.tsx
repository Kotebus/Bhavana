import React from 'react';
import {router} from 'expo-router';
import {useTranslation} from "react-i18next";
import {MaterialsList} from "@/components/common/MaterialsList";
import {AUTHOR_KEYS, AUTHORS} from "@/components/screens/materials/SermonsRoutingList";

export default function AuthorsListScreen() {
    const {t} = useTranslation();

    return (
        <MaterialsList
            contentList={AUTHOR_KEYS.map(key => ({key, label: t(AUTHORS[key].nameKey)}))}
            navigate={author => router.navigate({pathname: '/materials', params: {author}})}
        />
    );
}
