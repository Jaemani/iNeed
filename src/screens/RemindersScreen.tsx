import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppText,
  Button,
  Icon,
  ReminderCard,
} from '../design-system/components';
import { colors, spacing } from '../design-system/theme';
import { reminders as seedReminders } from '../data/mock';

export function RemindersScreen() {
  const [items, setItems] = React.useState(seedReminders);
  const todo = items.filter(item => !item.done);
  const complete = items.filter(item => item.done);

  const toggleReminder = (id: string) => {
    setItems(current =>
      current.map(item =>
        item.id === id
          ? {
              ...item,
              done: !item.done,
              due: item.done ? item.due : '완료',
            }
          : item,
      ),
    );
  };

  return (
    <View style={styles.stack}>
      <View style={styles.headerRow}>
        <View>
          <AppText variant="h1">리마인더</AppText>
          <AppText variant="body" color={colors.textSecondary}>
            오늘 챙길 일 {todo.length}개
          </AppText>
        </View>
        <Button variant="soft">
          <View style={styles.addButton}>
            <Icon name="plus" color={colors.primary700} size={16} />
            <AppText variant="label" color={colors.primary700}>
              추가
            </AppText>
          </View>
        </Button>
      </View>

      <View style={styles.stackSmall}>
        {todo.map(item => (
          <ReminderCard
            key={item.id}
            {...item}
            onToggle={() => toggleReminder(item.id)}
          />
        ))}
      </View>

      {complete.length > 0 ? (
        <View style={styles.stackSmall}>
          <AppText variant="caption" color={colors.textTertiary}>
            완료됨
          </AppText>
          {complete.map(item => (
            <ReminderCard
              key={item.id}
              {...item}
              onToggle={() => toggleReminder(item.id)}
            />
          ))}
        </View>
      ) : null}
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[4],
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1],
  },
});
