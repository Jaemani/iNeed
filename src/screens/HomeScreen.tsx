import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppText,
  Badge,
  Card,
  Icon,
  PolicyCard,
} from '../design-system/components';
import { colors, radius, spacing } from '../design-system/theme';
import { childProfile, policies } from '../data/mock';

const weekDays = [
  { day: '월', date: 22 },
  { day: '화', date: 23 },
  { day: '수', date: 24 },
  { day: '목', date: 25 },
  { day: '금', date: 26 },
  { day: '토', date: 27 },
  { day: '일', date: 28 },
];

export function HomeScreen() {
  const selectedDate = '2026-06-25';
  const dayPolicies = policies.filter(policy => policy.date === selectedDate);

  return (
    <View style={styles.stack}>
      <View style={styles.childHeader}>
        <View style={styles.avatar}>
          <Icon name="baby" color={colors.accent700} size={28} />
        </View>
        <View style={styles.childCopy}>
          <AppText variant="h2">
            {childProfile.name} · {childProfile.age}
          </AppText>
          <View style={styles.metaRow}>
            <Icon name="mapPin" color={colors.textSecondary} size={14} />
            <AppText variant="bodySmall" color={colors.textSecondary}>
              {childProfile.region} · {childProfile.income}
            </AppText>
          </View>
        </View>
      </View>

      <Card style={styles.calendarCard}>
        <View style={styles.calendarHeader}>
          <View>
            <AppText variant="h2">2026년 6월</AppText>
            <AppText variant="bodySmall" color={colors.textSecondary}>
              신청 기간이 있는 날을 모았어요
            </AppText>
          </View>
          <Badge tone="accent">이번 주</Badge>
        </View>
        <View style={styles.weekGrid}>
          {weekDays.map(item => {
            const selected = item.date === 25;
            const hasEvent = [23, 25, 28].includes(item.date);
            return (
              <View
                key={item.date}
                style={[styles.dayCell, selected && styles.dayCellSelected]}>
                <AppText
                  variant="caption"
                  color={selected ? colors.accent700 : colors.textTertiary}>
                  {item.day}
                </AppText>
                <AppText
                  variant="label"
                  color={selected ? colors.accent700 : colors.textPrimary}>
                  {item.date}
                </AppText>
                {hasEvent ? (
                  <View
                    style={[
                      styles.eventDot,
                      selected && styles.eventDotSelected,
                    ]}
                  />
                ) : (
                  <View style={styles.eventDotPlaceholder} />
                )}
              </View>
            );
          })}
        </View>
      </Card>

      <View style={styles.sectionHeader}>
        <View>
          <AppText variant="h2">6월 25일</AppText>
          <AppText variant="bodySmall" color={colors.textSecondary}>
            바로 신청할 수 있는 지원
          </AppText>
        </View>
        <Badge>{dayPolicies.length}건</Badge>
      </View>

      <View style={styles.stackSmall}>
        {dayPolicies.map(policy => (
          <PolicyCard key={policy.id} {...policy} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing[5],
  },
  stackSmall: {
    gap: spacing[3],
  },
  childHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  avatar: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.accent200,
    backgroundColor: colors.accent100,
  },
  childCopy: {
    flex: 1,
    gap: spacing[1],
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1],
  },
  calendarCard: {
    padding: spacing[4],
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing[3],
  },
  weekGrid: {
    flexDirection: 'row',
    gap: spacing[2],
    marginTop: spacing[4],
  },
  dayCell: {
    flex: 1,
    minHeight: 78,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[1],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.neutral0,
  },
  dayCellSelected: {
    borderColor: colors.accent200,
    backgroundColor: colors.accent100,
  },
  eventDot: {
    width: 5,
    height: 5,
    borderRadius: radius.full,
    backgroundColor: colors.primary500,
  },
  eventDotSelected: {
    backgroundColor: colors.accent500,
  },
  eventDotPlaceholder: {
    width: 5,
    height: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[3],
  },
});
