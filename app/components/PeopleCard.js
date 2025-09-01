import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { truncateText } from '../utils/formatters';

const PeopleCard = ({ person, style }) => {
    return (
        <View style={[styles.cardContainer, style]}>
            <View style={styles.contentContainer}>
                <View style={styles.nameAgeContainer}>
                    <Text style={styles.nameAgeText} accessibilityLabel={`${person.name} ${person.age}`}>
                        {person.name} {person.age}
                    </Text>
                    {person.isVerified && (
                        <Ionicons name="checkmark-circle" size={16} color={colors.success} style={styles.verifiedIcon} accessibilityLabel="Verified" />
                    )}
                </View>
                <Text style={styles.roleText} accessibilityLabel={person.role}>
                    {person.role}
                </Text>
            </View>
            <Image source={person.avatar} style={styles.avatarImage} resizeMode="cover" />
            <View style={styles.contentContainer}>
                <Text style={styles.bioText} accessibilityLabel={`Bio: ${person.bio}`}>
                    {truncateText(person.bio, 100)}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: colors.white,
        borderRadius: 24,
        overflow: 'hidden',
        marginBottom: spacing.sm,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    contentContainer: {
        padding: spacing.md,
    },
    nameAgeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.xs,
    },
    nameAgeText: {
        fontFamily: typography.fontFamily.bold,
        fontSize: typography.fontSize.lg,
        color: colors.neutral[900],
    },
    verifiedIcon: {
        marginLeft: spacing.xs / 2,
    },
    roleText: {
        fontFamily: typography.fontFamily.medium,
        fontSize: typography.fontSize.sm,
        color: colors.neutral[600],
        marginBottom: spacing.xs,
    },
    avatarImage: {
        width: '100%',
        height: 320,
    },
    bioText: {
        fontFamily: typography.fontFamily.regular,
        fontSize: typography.fontSize.sm,
        color: colors.neutral[700],
    },
});

export default PeopleCard;
