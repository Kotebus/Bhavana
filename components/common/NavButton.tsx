import React, {PropsWithChildren} from "react";
import {Text, TouchableOpacity} from "react-native";
import {useGlobalStyles} from "@/components/styles/useThemedStyles";
import type {StyleProp, ViewStyle} from "react-native";

interface INavButtonProps extends PropsWithChildren {
    navigate: () => void;
    additionalButtonStyle?: StyleProp<ViewStyle>;
}

export const NavButton = ({children, navigate, additionalButtonStyle}: INavButtonProps) => {
    const globalStyles = useGlobalStyles();
    return (
        <TouchableOpacity
            style={[globalStyles.button, additionalButtonStyle]}
            onPress={navigate}
        >
            <Text style={globalStyles.buttonText}>
                {children}
            </Text>
        </TouchableOpacity>
    );
}