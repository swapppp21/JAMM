import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Avatar from './Avatar';
import Button from './Button';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { formatDate, formatTime, truncateText } from '../utils/formatters';

const JamCard = ({ jam, onPressRequest, style }) => {
  const isFree = jam.fee === 0;
  const statusColor = jam.status === 'requested' ? colors.warning : colors.primary;
  const statusText = jam.status === 'requested' ? 'Requested' : 'Attending';

  return (
    <View style={[styles.cardContainer, style]}>
      <Image source={jam.coverImage} style={styles.coverImage} resizeMode="cover" />
      <View style={styles.contentContainer}>
        <Text style={styles.title} accessibilityLabel={jam.title}>
          {jam.title}
        </Text>

        <View style={styles.hostedByContainer}>
          <Avatar source={jam.hostedBy.avatar} size={24} />
          <Text style={styles.hostedByText} accessibilityLabel={`Hosted by ${jam.hostedBy.name}`}>
            Hosted by {jam.hostedBy.name}
          </Text>
        </View>

        <View style={styles.metaContainer}>
          <View style={styles.metaRow}>
            <Ionicons name="pricetag-outline" size={16} color={colors.neutral[500]} />
            <Text style={styles.metaText} accessibilityLabel={`Category: ${jam.category}`}>
              {jam.category}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="calendar-outline" size={16} color={colors.neutral[500]} />
            <Text style={styles.metaText} accessibilityLabel={`Date: ${formatDate(jam.dateFrom)}`}>
              {formatDate(jam.dateFrom)}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="time-outline" size={16} color={colors.neutral[500]} />
            <Text style={styles.metaText} accessibilityLabel={`Time: ${formatTime(jam.dateFrom)} - ${formatTime(jam.dateTo)}`}>
              {formatTime(jam.dateFrom)} - {formatTime(jam.dateTo)}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={16} color={colors.neutral[500]} />
            <Text style={styles.metaText} accessibilityLabel={`Location: ${jam.location}`}>
              {jam.location}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="people-outline" size={16} color={colors.neutral[500]} />
            <Text style={styles.metaText} accessibilityLabel={`People count: ${jam.peopleCount}`}>
              {jam.peopleCount} People
            </Text>
          </View>
          <View style={styles.metaRow}>
            <MaterialCommunityIcons name="currency-inr" size={16} color={colors.neutral[500]} />
            <Text style={styles.metaFeeText} accessibilityLabel={`Fee: ${isFree ? 'Free' : `INR ${jam.fee.toFixed(2)}`}`}>
              {isFree ? 'Free' : `Attendance fee INR ${jam.fee.toFixed(2)}`}
            </Text>
          </View>
        </View>

        <Text style={styles.description} accessibilityLabel={`Description: ${jam.description}`}>
          {truncateText(jam.description, 100)}
        </Text>

        <View style={styles.buttonContainer}>
          {jam.status === 'pending' ? (
            <Button title="Request to JAMM" onPress={onPressRequest} accessibilityLabel="Request to Jamm" />
          ) : (
            <View style={[styles.statusPill, { backgroundColor: statusColor }]}>
              <Text style={styles.statusPillText} accessibilityLabel={`Status: ${statusText}`}>
                {statusText}
              </Text>
            </View>
          )}
        </View>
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
  coverImage: {
    width: '100%',
    height: 180,
  },
  contentContainer: {
    padding: spacing.md,
  },
  title: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.xl,
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  hostedByContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  hostedByText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.neutral[600],
    marginLeft: spacing.xs,
  },
  metaContainer: {
    marginBottom: spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  metaText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
    color: colors.neutral[700],
    marginLeft: spacing.xs,
  },
  metaFeeText: {
    fontFamily: typography.fontFamily.semibold,
    fontSize: typography.fontSize.sm,
    color: colors.neutral[700],
    marginLeft: spacing.xs,
  },
  description: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
    color: colors.neutral[600],
    marginBottom: spacing.md,
  },
  buttonContainer: {
    alignItems: 'flex-end',
  },
  statusPill: {
    borderRadius: spacing.lg,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  statusPillText: {
    color: colors.white,
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.sm,
  },
});

export default JamCard;
