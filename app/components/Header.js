import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from './Avatar';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

const Header = ({ title, leftContent, rightContent }) => {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.leftContainer}>
          {leftContent ? (
            leftContent
          ) : (
            <View style={styles.blrContainer}>
              <View style={styles.greenDot} />
              <Text style={styles.blrText}>BLR</Text>
            </View>
          )}
        </View>
        <View style={styles.centerContainer}>
          <Text style={styles.titleText} accessibilityLabel={title}>
            {title}
          </Text>
        </View>
        <View style={styles.rightContainer}>
          {rightContent ? (
            rightContent
          ) : (
            <View style={styles.avatarWrapper}>
              <Avatar
                source={require('../../assets/images/Dummy2.jpg')}
                size={40}
              />
              <View style={styles.avatarBadge}>
                <Text style={styles.avatarBadgeText}>42%</Text>
              </View>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderColor: colors.neutral[200],
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    height: 56,
  },
  leftContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  blrContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
    marginRight: spacing.xs / 2,
  },
  blrText: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.base,
    color: colors.neutral[800],
  },
  centerContainer: {
    flex: 2,
    alignItems: 'center',
  },
  titleText: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.xl,
    color: colors.neutral[900],
  },
  rightContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: colors.primary,
    borderRadius: 10,
    width: 24,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  avatarBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontFamily: typography.fontFamily.bold,
  },
});

export default Header;
