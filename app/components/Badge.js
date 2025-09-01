import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

const Badge = ({ text, style }) => {
    return (
        <View style={[styles.container, style]}>
            <Text style={styles.text} accessibilityLabel={text}>
                {text}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.primary,
        borderRadius: 9999,
        paddingHorizontal: 8,
        paddingVertical: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: colors.white,
        fontFamily: typography.fontFamily.bold,
        fontSize: 12,
    },
});

export default Badge;
