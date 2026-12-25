import React from 'react';
import {View, FlatList, StyleSheet, Platform} from 'react-native';
import {router} from "expo-router";
import BackNavHeader from "@/components/common/BackNavHeader";
import {NavButton} from "@/components/common/NavButton";
import {useGlobalStyles} from "@/components/styles/useThemedStyles";

export interface IMaterialsListProps<K extends string> {
    contentList: {key: K; label: string}[];
    navigate: (key: K) => void;
}

export const MaterialsList = <K extends string>({ contentList, navigate } : IMaterialsListProps<K>)=> {
    const globalStyles = useGlobalStyles();

    const isIos = Platform.OS === 'ios';
    const containerStyles = [globalStyles.container, isIos ? styles.containerIos : undefined];
    return (
        <View style={containerStyles}>
            {isIos && <BackNavHeader onBack={() => router.back()}/>}
            <FlatList
                data={contentList}
                keyExtractor={item => item.key}
                renderItem={({item, index}) => (
                    <NavButton
                        navigate={() => navigate(item.key)}
                        additionalButtonStyle={[
                            styles.button,
                            isIos && index === 0 ? styles.firstButtonIos : undefined,
                        ]}
                    >
                        {item.label}
                    </NavButton>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    containerIos: {
        paddingBottom: 32
    },
    button: {
        width: '90%',
        paddingHorizontal: 5,
    },
    // globalStyles.button ships with marginTop: 30 which leaves an oversized
    // gap under BackNavHeader for the first material. Tighten only the first
    // row on iOS — pulling the whole list up with negative margin made list
    // items render under BackNavHeader during scroll.
    firstButtonIos: {
        marginTop: 10,
    },
});