import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { colors } from '../theme/colors';

const SectionTitle = ({ title, style, textStyle }) => {
    return (
        <View style={[styles.container, style]}>
            <Text style={[styles.title, textStyle]} accessibilityLabel={title}>
                {title}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    title: {
        fontFamily: typography.fontFamily.semibold,
        fontSize: typography.fontSize.lg,
        color: colors.neutral[800],
    },
});

export default SectionTitle;
