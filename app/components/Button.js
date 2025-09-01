import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

const Button = ({ title, onPress, style, textStyle, accessibilityLabel }) => {
    const styles = StyleSheet.create({
        container: {
            borderRadius: 9999,
            paddingVertical: spacing.md,
            paddingHorizontal: spacing.xl,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.primary,
        },
        text: {
            color: colors.white,
            fontFamily: typography.fontFamily.bold,
            fontSize: typography.fontSize.base,
        },
    });

    return (
        <TouchableOpacity
            style={[styles.container, style]}
            onPress={onPress}
            accessibilityLabel={accessibilityLabel || title}
        >
            <Text style={[styles.text, textStyle]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

export default Button;
