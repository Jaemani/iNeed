import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Chip, PolicyCard } from '../design-system/components';
import { colors, spacing } from '../design-system/theme';
import { policies, Policy } from '../data/mock';

const categories: Array<'전체' | Policy['category']> = [
  '전체',
  '출산',
  '양육',
  '의료',
];

export function PolicyScreen() {
  const [category, setCategory] =
    React.useState<(typeof categories)[number]>('전체');
  const filtered =
    category === '전체'
      ? policies
      : policies.filter(policy => policy.category === category);

  return (
    <View style={styles.stack}>
      <View>
        <AppText variant="h1">맞춤 지원금</AppText>
        <AppText variant="body" color={colors.textSecondary}>
          윤서의 조건에 맞는 지원 {policies.length}건을 모았어요.
        </AppText>
      </View>

      <View style={styles.chips}>
        {categories.map(item => (
          <Chip
            key={item}
            selected={category === item}
            onPress={() => setCategory(item)}>
            {item}
          </Chip>
        ))}
      </View>

      <View style={styles.stackSmall}>
        {filtered.map(policy => (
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
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
  },
});
