import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Icon } from '../../components/Icon';
import { Avatar } from '../../components/Avatar';
import { GButton } from '../../components/GButton';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

interface SettingRow {
  id: string;
  label: string;
  icon: string;
  iconColor: string;
  type: 'nav' | 'toggle' | 'danger';
  value?: boolean;
  onToggle?: (v: boolean) => void;
  onPress?: () => void;
  badge?: string;
}

interface SettingGroup {
  title: string;
  rows: SettingRow[];
}

export const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = useState(true);
  const [sounds, setSounds] = useState(true);
  const [haptics, setHaptics] = useState(true);
  const [privateProfile, setPrivateProfile] = useState(false);
  const [showOnline, setShowOnline] = useState(true);

  const groups: SettingGroup[] = [
    {
      title: 'Account',
      rows: [
        {
          id: 'profile',
          label: 'Edit Profile',
          icon: 'user',
          iconColor: Colors.orb,
          type: 'nav',
          onPress: () => {},
        },
        {
          id: 'subscription',
          label: 'Gozmo+',
          icon: 'sparkles',
          iconColor: Colors.gold,
          type: 'nav',
          badge: 'Upgrade',
          onPress: () => {},
        },
        {
          id: 'blocked',
          label: 'Blocked Players',
          icon: 'shield',
          iconColor: Colors.fg3,
          type: 'nav',
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Notifications',
      rows: [
        {
          id: 'notif',
          label: 'Push Notifications',
          icon: 'bell',
          iconColor: Colors.gold,
          type: 'toggle',
          value: notifications,
          onToggle: setNotifications,
        },
        {
          id: 'sounds',
          label: 'Sounds',
          icon: 'volume',
          iconColor: Colors.orb,
          type: 'toggle',
          value: sounds,
          onToggle: setSounds,
        },
        {
          id: 'haptics',
          label: 'Haptics',
          icon: 'zap',
          iconColor: Colors.orbMid,
          type: 'toggle',
          value: haptics,
          onToggle: setHaptics,
        },
      ],
    },
    {
      title: 'Privacy',
      rows: [
        {
          id: 'private',
          label: 'Private Profile',
          icon: 'lock',
          iconColor: Colors.fg2,
          type: 'toggle',
          value: privateProfile,
          onToggle: setPrivateProfile,
        },
        {
          id: 'online',
          label: 'Show Online Status',
          icon: 'eye',
          iconColor: Colors.gain,
          type: 'toggle',
          value: showOnline,
          onToggle: setShowOnline,
        },
      ],
    },
    {
      title: 'Support',
      rows: [
        {
          id: 'help',
          label: 'Help & FAQ',
          icon: 'more',
          iconColor: Colors.fg2,
          type: 'nav',
          onPress: () => {},
        },
        {
          id: 'feedback',
          label: 'Send Feedback',
          icon: 'chat',
          iconColor: Colors.orb,
          type: 'nav',
          onPress: () => {},
        },
        {
          id: 'about',
          label: 'About Gozmo',
          icon: 'globe',
          iconColor: Colors.fg3,
          type: 'nav',
          onPress: () => {},
        },
      ],
    },
    {
      title: '',
      rows: [
        {
          id: 'signout',
          label: 'Sign Out',
          icon: 'arrowRight',
          iconColor: Colors.loss,
          type: 'danger',
          onPress: () =>
            Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Sign Out',
                style: 'destructive',
                onPress: () => navigation.replace('Onboarding'),
              },
            ]),
        },
      ],
    },
  ];

  return (
    <LinearGradient
      colors={[Colors.bgVoid, Colors.bgBase, Colors.bgVoid]}
      style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrowLeft" size={22} color={Colors.fg1} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 32 }]}>

        {/* Profile card */}
        <View style={styles.profileCard}>
          <Avatar name="Riley" size={56} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Riley</Text>
            <Text style={styles.profileHandle}>@riley · Level 12</Text>
          </View>
          <View style={styles.plusBadge}>
            <Icon name="sparkles" size={12} color={Colors.gold} />
            <Text style={styles.plusText}>Free</Text>
          </View>
        </View>

        {/* Gozmo+ upsell */}
        <TouchableOpacity activeOpacity={0.85} style={styles.upsell}>
          <LinearGradient
            colors={['rgba(247,196,74,0.15)', 'rgba(247,196,74,0.05)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.upsellGrad}>
            <View style={styles.upsellLeft}>
              <Icon name="sparkles" size={18} color={Colors.gold} />
              <View style={styles.upsellText}>
                <Text style={styles.upsellTitle}>Upgrade to Gozmo+</Text>
                <Text style={styles.upsellSub}>Unlock avatars, themes & more</Text>
              </View>
            </View>
            <Icon name="chevronR" size={16} color={Colors.gold} />
          </LinearGradient>
        </TouchableOpacity>

        {/* Setting groups */}
        {groups.map((group) => (
          <View key={group.title} style={styles.group}>
            {group.title ? (
              <Text style={styles.groupTitle}>{group.title}</Text>
            ) : null}
            <View style={styles.groupCard}>
              {group.rows.map((row, i) => (
                <TouchableOpacity
                  key={row.id}
                  activeOpacity={row.type === 'toggle' ? 1 : 0.7}
                  onPress={row.type !== 'toggle' ? row.onPress : undefined}
                  style={[
                    styles.row,
                    i < group.rows.length - 1 && styles.rowBorder,
                  ]}>
                  <View style={[styles.rowIcon, { backgroundColor: `${row.iconColor}18` }]}>
                    <Icon name={row.icon as any} size={16} color={row.iconColor} />
                  </View>
                  <Text
                    style={[
                      styles.rowLabel,
                      row.type === 'danger' && styles.rowLabelDanger,
                    ]}>
                    {row.label}
                  </Text>
                  <View style={styles.rowRight}>
                    {row.badge && (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{row.badge}</Text>
                      </View>
                    )}
                    {row.type === 'toggle' && (
                      <Switch
                        value={row.value}
                        onValueChange={row.onToggle}
                        trackColor={{ false: Colors.bgRaised, true: Colors.orbDeep }}
                        thumbColor={row.value ? Colors.orb : Colors.fg3}
                        ios_backgroundColor={Colors.bgRaised}
                      />
                    )}
                    {row.type === 'nav' && (
                      <Icon name="chevronR" size={16} color={Colors.fg3} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <Text style={styles.version}>Gozmo v0.0.1 · Build 1</Text>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgVoid,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    color: Colors.fg1,
    letterSpacing: -0.3,
  },
  scroll: {
    padding: Spacing.lg,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    color: Colors.fg1,
  },
  profileHandle: {
    fontSize: FontSize.sm,
    color: Colors.fg3,
    marginTop: 2,
  },
  plusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(247,196,74,0.12)',
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(247,196,74,0.25)',
  },
  plusText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.gold,
  },
  upsell: {
    marginBottom: 24,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(247,196,74,0.2)',
  },
  upsellGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  upsellLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  upsellText: {},
  upsellTitle: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.gold,
  },
  upsellSub: {
    fontSize: FontSize.xs,
    color: Colors.fg3,
    marginTop: 1,
  },
  group: {
    marginBottom: 20,
  },
  groupTitle: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.fg3,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 8,
    marginLeft: 4,
  },
  groupCard: {
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
  },
  rowIcon: {
    width: 32,
    height: 32,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    flex: 1,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.fg1,
  },
  rowLabelDanger: {
    color: Colors.loss,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    backgroundColor: 'rgba(247,196,74,0.15)',
    borderRadius: Radius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: 'rgba(247,196,74,0.3)',
  },
  badgeText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.gold,
  },
  version: {
    textAlign: 'center',
    fontSize: FontSize.xs,
    color: Colors.fg3,
    marginTop: 8,
  },
});
