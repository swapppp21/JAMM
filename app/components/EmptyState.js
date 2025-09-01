import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

const EmptyState = ({ iconName, title, message, style }) => {
    return (
        <View style={[styles.container, style]}>
            {iconName && (
                <Ionicons name={iconName} size={64} style={styles.icon} accessibilityLabel="Empty state icon" />
            )}
            <Text style={[styles.title, styles.textBase]} accessibilityLabel={title}>
                {title}
            </Text>
            <Text style={[styles.message, styles.textBase]} accessibilityLabel={message}>
                {message}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.md,
    },
    icon: {
        color: colors.neutral[400],
        marginBottom: spacing.md,
    },
    title: {
        color: colors.neutral[700],
        fontFamily: typography.fontFamily.bold,
        fontSize: typography.fontSize.xl,
        textAlign: 'center',
        marginBottom: spacing.xs,
    },
    message: {
        color: colors.neutral[500],
        fontFamily: typography.fontFamily.regular,
        fontSize: typography.fontSize.base,
        textAlign: 'center',
    },
    textBase: {},
});

export default EmptyState;
