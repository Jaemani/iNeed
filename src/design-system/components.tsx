import React from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {
  Baby,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  FileText,
  Gift,
  Heart,
  MapPin,
  Plus,
  Search,
  Settings,
  WalletCards,
} from 'lucide-react-native/icons';
import { colors, radius, shadows, spacing, typography } from './theme';

type AppTextVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodySmall'
  | 'label'
  | 'caption';

type Tone = 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'neutral';

type IconComponent = React.ComponentType<{
  color?: string;
  size?: number;
  strokeWidth?: number;
}>;

const iconMap = {
  baby: Baby,
  bell: Bell,
  calendar: CalendarDays,
  check: Check,
  chevronRight: ChevronRight,
  clock: Clock,
  fileText: FileText,
  gift: Gift,
  heart: Heart,
  mapPin: MapPin,
  plus: Plus,
  search: Search,
  settings: Settings,
  wallet: WalletCards,
};

export type IconName = keyof typeof iconMap;

export function Icon({
  name,
  color = colors.textSecondary,
  size = 20,
  strokeWidth = 2,
}: {
  name: IconName;
  color?: string;
  size?: number;
  strokeWidth?: number;
}) {
  const IconElement = iconMap[name] as IconComponent;
  return <IconElement color={color} size={size} strokeWidth={strokeWidth} />;
}

export function AppText({
  variant = 'body',
  color = colors.textPrimary,
  style,
  children,
  numberOfLines,
}: {
  variant?: AppTextVariant;
  color?: string;
  style?: StyleProp<TextStyle>;
  children: React.ReactNode;
  numberOfLines?: number;
}) {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[styles.textBase, typography[variant], { color }, style]}>
      {children}
    </Text>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Image
      accessibilityLabel="iNeed"
      resizeMode="contain"
      source={require('../assets/logos/ineed-logo-kr.png')}
      style={compact ? styles.logoCompact : styles.logo}
    />
  );
}

export function Card({
  children,
  style,
  selected = false,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  selected?: boolean;
}) {
  return (
    <View style={[styles.card, selected && styles.cardSelected, style]}>
      {children}
    </View>
  );
}

export function Badge({
  tone = 'primary',
  children,
}: {
  tone?: Tone;
  children: React.ReactNode;
}) {
  const toneStyle = getToneStyle(tone);
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: toneStyle.soft, borderColor: toneStyle.border },
      ]}>
      <AppText variant="caption" color={toneStyle.text} style={styles.badgeText}>
        {children}
      </AppText>
    </View>
  );
}

export function Chip({
  selected,
  children,
  onPress,
}: {
  selected?: boolean;
  children: React.ReactNode;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: Boolean(selected) }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.chipSelected : styles.chipIdle,
        pressed && styles.pressed,
      ]}>
      <AppText
        variant="label"
        color={selected ? colors.primary800 : colors.textSecondary}>
        {children}
      </AppText>
    </Pressable>
  );
}

export function Button({
  children,
  onPress,
  variant = 'primary',
  fullWidth,
  loading,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'primary' | 'soft' | 'ghost';
  fullWidth?: boolean;
  loading?: boolean;
}) {
  const buttonStyle =
    variant === 'ghost'
      ? styles.buttonGhost
      : variant === 'soft'
        ? styles.buttonSoft
        : styles.buttonPrimary;
  const textColor =
    variant === 'ghost'
      ? colors.primary700
      : variant === 'soft'
        ? colors.primary700
        : colors.neutral0;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        buttonStyle,
        fullWidth && styles.fullWidth,
        pressed && styles.pressed,
      ]}>
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : typeof children === 'string' || typeof children === 'number' ? (
        <AppText variant="label" color={textColor}>
          {children}
        </AppText>
      ) : (
        children
      )}
    </Pressable>
  );
}

export function IconButton({
  name,
  label,
  onPress,
}: {
  name: IconName;
  label: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
      <Icon name={name} color={colors.textSecondary} size={21} />
    </Pressable>
  );
}

export function PolicyCard({
  title,
  category,
  status,
  amount,
  period,
  tags,
  dday,
}: {
  title: string;
  category: string;
  status: 'open' | 'soon' | 'closing' | 'applied' | 'closed';
  amount: string;
  period: string;
  tags: string[];
  dday?: number;
}) {
  const statusMeta = getStatusMeta(status, dday);

  return (
    <Card selected={status === 'closing'}>
      <View style={styles.cardHeader}>
        <Badge tone={statusMeta.tone}>{statusMeta.label}</Badge>
        <AppText variant="caption" color={colors.textTertiary}>
          {category}
        </AppText>
      </View>
      <View style={styles.policyTitleRow}>
        <View style={styles.policyTitle}>
          <AppText variant="h3">{title}</AppText>
          <AppText variant="bodySmall" color={colors.textSecondary}>
            {period}
          </AppText>
        </View>
        <Icon name="chevronRight" color={colors.neutral400} size={20} />
      </View>
      <AppText variant="h2" color={colors.primary700} style={styles.amount}>
        {amount}
      </AppText>
      <View style={styles.tagRow}>
        {tags.map(tag => (
          <View key={tag} style={styles.tag}>
            <AppText variant="caption" color={colors.textSecondary}>
              {tag}
            </AppText>
          </View>
        ))}
      </View>
      {status !== 'closed' && status !== 'applied' ? (
        <Button variant={status === 'closing' ? 'primary' : 'soft'} fullWidth>
          신청하기
        </Button>
      ) : null}
    </Card>
  );
}

export function ReminderCard({
  title,
  icon,
  interval,
  due,
  urgency,
  done,
  onToggle,
}: {
  title: string;
  icon: IconName;
  interval: string;
  due: string;
  urgency: 'normal' | 'soon' | 'overdue';
  done: boolean;
  onToggle: () => void;
}) {
  const urgencyTone =
    urgency === 'overdue' ? 'danger' : urgency === 'soon' ? 'warning' : 'primary';
  const urgencyStyle = getToneStyle(urgencyTone);

  return (
    <Card style={[done && styles.doneCard]}>
      <View style={styles.reminderRow}>
        <View style={[styles.reminderIcon, { backgroundColor: urgencyStyle.soft }]}>
          <Icon name={icon} color={urgencyStyle.text} size={22} />
        </View>
        <View style={styles.reminderContent}>
          <AppText
            variant="h3"
            color={done ? colors.textTertiary : colors.textPrimary}
            style={done && styles.doneText}>
            {title}
          </AppText>
          <AppText variant="bodySmall" color={colors.textSecondary}>
            {interval}마다 · {due}
          </AppText>
        </View>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: done }}
          onPress={onToggle}
          style={[
            styles.checkButton,
            done && styles.checkButtonDone,
            !done && { borderColor: urgencyStyle.border },
          ]}>
          {done ? <Icon name="check" color={colors.neutral0} size={16} /> : null}
        </Pressable>
      </View>
    </Card>
  );
}

function getToneStyle(tone: Tone) {
  switch (tone) {
    case 'accent':
      return {
        soft: colors.accent100,
        border: colors.accent200,
        text: colors.accent700,
      };
    case 'success':
      return {
        soft: colors.green100,
        border: colors.green500,
        text: colors.green600,
      };
    case 'warning':
      return {
        soft: colors.amber100,
        border: colors.amber500,
        text: colors.amber600,
      };
    case 'danger':
      return {
        soft: colors.red100,
        border: colors.red500,
        text: colors.red600,
      };
    case 'neutral':
      return {
        soft: colors.neutral100,
        border: colors.neutral200,
        text: colors.textSecondary,
      };
    case 'primary':
    default:
      return {
        soft: colors.primary100,
        border: colors.primary200,
        text: colors.primary700,
      };
  }
}

function getStatusMeta(
  status: 'open' | 'soon' | 'closing' | 'applied' | 'closed',
  dday?: number,
) {
  switch (status) {
    case 'closing':
      return { label: dday === 0 ? '오늘 마감' : `D-${dday}`, tone: 'danger' as Tone };
    case 'soon':
      return { label: dday ? `D-${dday}` : '곧 시작', tone: 'warning' as Tone };
    case 'applied':
      return { label: '신청 완료', tone: 'success' as Tone };
    case 'closed':
      return { label: '신청 마감', tone: 'neutral' as Tone };
    case 'open':
    default:
      return { label: dday ? `D-${dday}` : '신청 가능', tone: 'primary' as Tone };
  }
}

const styles = StyleSheet.create({
  textBase: {
    fontFamily: typography.family,
  },
  logo: {
    width: 96,
    height: 34,
  },
  logoCompact: {
    width: 78,
    height: 28,
  },
  card: {
    padding: spacing[4],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadows.subtle,
  },
  cardSelected: {
    borderColor: colors.accent200,
    backgroundColor: colors.neutral0,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing[2],
    paddingVertical: 3,
    borderWidth: 1,
    borderRadius: radius.full,
  },
  badgeText: {
    fontWeight: '700',
  },
  chip: {
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: spacing[4],
    borderWidth: 1,
    borderRadius: radius.full,
  },
  chipIdle: {
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipSelected: {
    borderColor: colors.primary200,
    backgroundColor: colors.primary100,
  },
  button: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[5],
    borderRadius: radius.md,
  },
  buttonPrimary: {
    backgroundColor: colors.primary600,
  },
  buttonSoft: {
    borderWidth: 1,
    borderColor: colors.primary200,
    backgroundColor: colors.primary100,
  },
  buttonGhost: {
    backgroundColor: 'transparent',
  },
  fullWidth: {
    width: '100%',
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    backgroundColor: colors.surfaceSubtle,
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[3],
  },
  policyTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing[3],
  },
  policyTitle: {
    flex: 1,
    gap: spacing[1],
  },
  amount: {
    marginTop: spacing[3],
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
    marginTop: spacing[3],
    marginBottom: spacing[4],
  },
  tag: {
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderRadius: radius.full,
    backgroundColor: colors.neutral100,
  },
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  reminderIcon: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  reminderContent: {
    flex: 1,
    gap: spacing[1],
  },
  checkButton: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  checkButtonDone: {
    borderColor: colors.primary600,
    backgroundColor: colors.primary600,
  },
  doneCard: {
    opacity: 0.78,
  },
  doneText: {
    textDecorationLine: 'line-through',
  },
});
