import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

export const placeholderStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.white,
    },
    text: {
        fontSize: typography.fontSize.lg,
        fontFamily: typography.fontFamily.semibold,
    },
});

export const tabNavigatorScreenOptions = {
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.neutral[500],
    tabBarStyle: {
        backgroundColor: colors.white,
        borderTopWidth: 0,
        elevation: 0,
    },
    tabBarLabelStyle: {
        fontFamily: typography.fontFamily.medium,
        fontSize: 12,
    },
    headerShown: false,
};

export const tabBarBadgeStyle = {
    backgroundColor: colors.primary,
    color: colors.white,
    fontSize: typography.fontSize.xs,
    lineHeight: 12,
    minWidth: 18,
    minHeight: 18,
    borderRadius: 9,
    fontFamily: typography.fontFamily.bold
};
