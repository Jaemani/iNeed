import React from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppText,
  Icon,
  IconButton,
  IconName,
  Logo,
} from './design-system/components';
import { colors, radius, shadows, spacing } from './design-system/theme';
import { HomeScreen } from './screens/HomeScreen';
import { PolicyScreen } from './screens/PolicyScreen';
import { RemindersScreen } from './screens/RemindersScreen';

type TabId = 'calendar' | 'policy' | 'reminders';

const tabs: Array<{ id: TabId; label: string; icon: IconName }> = [
  { id: 'calendar', label: '캘린더', icon: 'calendar' },
  { id: 'policy', label: '지원금', icon: 'wallet' },
  { id: 'reminders', label: '리마인더', icon: 'bell' },
];

export function AppRoot() {
  const [tab, setTab] = React.useState<TabId>('calendar');
  const insets = useSafeAreaInsets();

  const renderScreen = () => {
    switch (tab) {
      case 'policy':
        return <PolicyScreen />;
      case 'reminders':
        return <RemindersScreen />;
      case 'calendar':
      default:
        return <HomeScreen />;
    }
  };

  return (
    <View style={styles.outer}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      <View style={styles.appFrame}>
        <View style={[styles.topBar, { paddingTop: Math.max(insets.top, 18) }]}>
          <Logo compact />
          <View style={styles.topActions}>
            <IconButton name="bell" label="알림" />
            <IconButton name="settings" label="설정" />
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: Math.max(insets.bottom, 18) + 88 },
          ]}
          showsVerticalScrollIndicator={false}>
          {renderScreen()}
        </ScrollView>

        <View
          style={[
            styles.tabBar,
            { paddingBottom: Math.max(insets.bottom, 14) },
          ]}>
          {tabs.map(item => {
            const active = item.id === tab;
            return (
              <View key={item.id} style={styles.tabItem}>
                <IconButtonShell active={active} onPress={() => setTab(item.id)}>
                  <Icon
                    name={item.icon}
                    color={active ? colors.primary700 : colors.textTertiary}
                    size={23}
                    strokeWidth={active ? 2.4 : 2}
                  />
                  <AppText
                    variant="caption"
                    color={active ? colors.primary700 : colors.textTertiary}
                    style={active && styles.tabTextActive}>
                    {item.label}
                  </AppText>
                </IconButtonShell>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

function IconButtonShell({
  active,
  onPress,
  children,
}: {
  active: boolean;
  onPress: () => void;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.tabButton, active && styles.tabButtonActive]}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Platform.select({
      web: colors.neutral200,
      default: colors.background,
    }),
  },
  appFrame: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    overflow: 'hidden',
    backgroundColor: colors.background,
    ...(Platform.OS === 'web'
      ? {
          marginVertical: 20,
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: 34,
          ...shadows.floating,
        }
      : {}),
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenGutter,
    paddingBottom: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  topActions: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.screenGutter,
    paddingTop: spacing[5],
  },
  tabBar: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
    gap: spacing[1],
    paddingHorizontal: spacing[3],
    paddingTop: spacing[2],
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  tabItem: {
    flex: 1,
  },
  tabButton: {
    minHeight: 58,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[1],
    borderRadius: radius.md,
  },
  tabButtonActive: {
    backgroundColor: colors.primary50,
  },
  tabTextActive: {
    fontWeight: '700',
  },
});
