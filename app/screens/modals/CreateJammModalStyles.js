import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: colors.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    closeButton: {
        position: 'absolute',
        top: -5,
        left: spacing.xs,
        zIndex: 10,
        padding: spacing.xs,
    },
    scrollViewContent: {
        flex: 1,
        paddingHorizontal: spacing.md,
        paddingTop: spacing.xxl,
    },
    headerTitle: {
        fontFamily: typography.fontFamily.bold,
        fontSize: typography.fontSize['2xl'],
        color: colors.neutral[900],
        textAlign: 'center',
        marginBottom: spacing.xxl,
    },
    inputContainer: {
        marginBottom: spacing.lg,
    },
    inputLabel: {
        fontFamily: typography.fontFamily.semibold,
        fontSize: typography.fontSize.base,
        color: colors.neutral[800],
        marginBottom: spacing.xs,
    },
    textInput: {
        borderWidth: 1,
        borderColor: colors.neutral[300],
        borderRadius: 8,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        fontFamily: typography.fontFamily.regular,
        fontSize: typography.fontSize.base,
        color: colors.neutral[900],
    },
    charCountText: {
        fontFamily: typography.fontFamily.regular,
        fontSize: typography.fontSize.sm,
        color: colors.neutral[500],
        textAlign: 'right',
        marginTop: spacing.xs / 2,
    },
    activityGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    activityChip: {
        width: '48%',
        marginBottom: spacing.xs,
    },
    guestsOptions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    guestPill: {
        flex: 1,
        marginHorizontal: spacing.xs,
        minWidth: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    slider: {
        width: '100%',
        height: 40,
    },
    sliderText: {
        textAlign: 'center',
        fontFamily: typography.fontFamily.medium,
        fontSize: typography.fontSize.base,
        color: colors.neutral[900],
    },
    payingOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    payingPill: {
        marginRight: spacing.sm,
        marginBottom: spacing.xs,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    dateTimeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dateTimeLabel: {
        fontFamily: typography.fontFamily.medium,
        fontSize: typography.fontSize.base,
        color: colors.neutral[700],
        marginBottom: spacing.xs,
        marginLeft: spacing.xs / 2,
    },
    dateTimeInput: {
        width: '48%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    dateTimeText: {
        fontFamily: typography.fontFamily.regular,
        fontSize: typography.fontSize.base,
        color: colors.neutral[900],
    },
    circleAvatarsContainer: {

    },
    circleAvatarWrapper: {
        alignItems: 'center',
        marginRight: spacing.md,
    },
    circleAvatarText: {
        fontFamily: typography.fontFamily.medium,
        fontSize: typography.fontSize.xs,
        color: colors.neutral[600],
        marginTop: spacing.xs / 2,
    },
    postButton: {
        backgroundColor: colors.primary,
        paddingVertical: spacing.md,
        borderRadius: 9999,
        marginBottom: 50
    },
    postButtonText: {
        color: colors.white,
        fontSize: typography.fontSize.lg,
    },
});
