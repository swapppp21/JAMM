import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { vs } from '../utils/responsive';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        list: { flex: 1 },
    },
    chipScrollContent: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        alignItems: 'center',
        margin: spacing.xs,
        marginLeft: -18,
    },

    chip: {
        marginRight: spacing.sm,
        paddingVertical: vs(4),
    },
    peopleList: {
        paddingHorizontal: spacing.md,
        paddingBottom: spacing.xxl,
    },
    fabWrapper: {
        position: 'absolute',
        bottom: spacing.xxl,
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    fab: {
    },
});
