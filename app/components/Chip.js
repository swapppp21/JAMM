import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

const Chip = ({ title, onPress, isActive = false, style, textStyle, accessibilityLabel }) => {
    return (
        <TouchableOpacity
            style={[
                styles.baseChip,
                isActive ? styles.activeChip : styles.inactiveChip,
                style,
            ]}
            onPress={onPress}
            accessibilityLabel={accessibilityLabel || title}
        >
            <Text
                style={[
                    styles.baseText,
                    isActive ? styles.activeText : styles.inactiveText,
                    textStyle,
                ]}
            >
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    baseChip: {
        borderRadius: 9999,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    activeChip: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    inactiveChip: {
        backgroundColor: colors.secondary,
        borderColor: colors.neutral[200],
    },
    baseText: {
        fontFamily: typography.fontFamily.medium,
        fontSize: typography.fontSize.sm,
    },
    activeText: {
        color: colors.white,
    },
    inactiveText: {
        color: colors.neutral[700],
    },
});

export default Chip;
