import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Avatar } from '../../components/Avatar';
import { GlassCard } from '../../components/GlassCard';
import { Icon } from '../../components/Icon';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { MainTabParamList } from '../../navigation/TabNavigator';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Me'>,
  NativeStackScreenProps<RootStackParamList>
>;

const STATS = [
  { label: 'Games', value: '247', icon: '🎮' },
  { label: 'Wins', value: '89', icon: '🏆' },
  { label: 'Win Rate', value: '36%', icon: '📈' },
];

const ACHIEVEMENTS = [
  { id: '1', name: 'First Blood', desc: 'First game win', icon: '⚔️', color: Colors.catImposter, unlocked: true },
  { id: '2', name: 'Smooth Talker', desc: 'Won imposter 10 times', icon: '🎭', color: Colors.catImposter, unlocked: true },
  { id: '3', name: 'Trivia Titan', desc: 'Perfect trivia score', icon: '🧠', color: Colors.catQuiz, unlocked: true },
  { id: '4', name: 'Art Critic', desc: 'Guess 50 drawings', icon: '🎨', color: Colors.catDrawing, unlocked: false },
  { id: '5', name: 'Party Animal', desc: 'Play 100 games', icon: '🎉', color: Colors.catParty, unlocked: false },
];

const RECENT_GAMES = [
  { id: '1', game: 'Imposter', result: 'win', score: '+45', time: '2h ago', color: Colors.catImposter },
  { id: '2', game: 'Trivia Royale', result: 'win', score: '+62', time: '5h ago', color: Colors.catQuiz },
  { id: '3', game: 'Guess the Drawing', result: 'loss', score: '-20', time: 'Yesterday', color: Colors.catDrawing },
  { id: '4', game: 'Mafia', result: 'win', score: '+38', time: '2d ago', color: Colors.catImposter },
];

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 90 },
        ]}>
        {/* Header actions */}
        <View style={styles.headerActions}>
          <Text style={styles.title}>Profile</Text>
          <View style={styles.headerBtns}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => (navigation as any).navigate('Settings')}
              activeOpacity={0.7}>
              <Icon name="settings" size={22} color={Colors.fg2} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Avatar section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarRing}>
            <LinearGradient
              colors={[Colors.orb, Colors.orbMid, Colors.gold]}
              style={styles.avatarRingGrad}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}>
              <Avatar name="Player One" size={80} color={Colors.orb} />
            </LinearGradient>
          </View>
          <Text style={styles.displayName}>Player One</Text>
          <Text style={styles.handle}>@player1</Text>
          <View style={styles.badgeRow}>
            <View style={styles.badgeItem}>
              <Text style={styles.badgeIcon}>🥈</Text>
              <Text style={styles.badgeText}>Silver League</Text>
            </View>
            <View style={styles.separator} />
            <View style={styles.badgeItem}>
              <Text style={styles.badgeIcon}>⭐</Text>
              <Text style={styles.badgeText}>Season 4 · Lv 14</Text>
            </View>
          </View>
        </View>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          {STATS.map(stat => (
            <GlassCard key={stat.label} style={styles.statCard} padding={14}>
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </GlassCard>
          ))}
        </View>

        {/* Season card */}
        <GlassCard style={styles.seasonCard} accentColor={Colors.gold}>
          <LinearGradient
            colors={[Colors.goldDim + '30', Colors.gold + '10']}
            style={styles.seasonGrad}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}>
            <View style={styles.seasonLeft}>
              <Text style={styles.seasonLabel}>SEASON 4 PASS</Text>
              <Text style={styles.seasonLevel}>Level 14 / 25</Text>
              <View style={styles.seasonProgress}>
                <View style={[styles.seasonProgressFill, { width: '56%' }]} />
              </View>
              <Text style={styles.seasonXP}>2,340 / 4,200 XP</Text>
            </View>
            <Text style={styles.seasonEmoji}>🏆</Text>
          </LinearGradient>
        </GlassCard>

        {/* Store entry */}
        <TouchableOpacity style={styles.storeRow} activeOpacity={0.8} onPress={() => {}}>
          <View style={styles.storeLeft}>
            <Text style={styles.storeEmoji}>🛍️</Text>
            <View>
              <Text style={styles.storeName}>Gozmo Store</Text>
              <Text style={styles.storeDesc}>Cosmetics, packs, coins</Text>
            </View>
          </View>
          <Icon name="chevronR" size={20} color={Colors.fg3} />
        </TouchableOpacity>

        {/* Achievements */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Achievements</Text>
            <Text style={styles.sectionMeta}>{ACHIEVEMENTS.filter(a => a.unlocked).length}/{ACHIEVEMENTS.length} unlocked</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {ACHIEVEMENTS.map(a => (
              <View key={a.id} style={[styles.achievementItem, !a.unlocked && styles.achievementLocked]}>
                <View style={[styles.achievementIcon, { backgroundColor: a.color + '20', borderColor: a.color + (a.unlocked ? '60' : '20') }]}>
                  <Text style={[styles.achievementEmoji, !a.unlocked && { opacity: 0.3 }]}>{a.icon}</Text>
                </View>
                <Text style={[styles.achievementName, !a.unlocked && { opacity: 0.4 }]} numberOfLines={2}>{a.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Recent Games */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Games</Text>
          </View>
          <GlassCard style={styles.recentGamesCard} padding={0}>
            {RECENT_GAMES.map((g, i) => (
              <View key={g.id} style={[styles.recentRow, i < RECENT_GAMES.length - 1 && styles.recentRowBorder]}>
                <View style={[styles.recentDot, { backgroundColor: g.color }]} />
                <Text style={styles.recentGame}>{g.game}</Text>
                <Text style={styles.recentTime}>{g.time}</Text>
                <Text style={[styles.recentScore, { color: g.result === 'win' ? Colors.gain : Colors.loss }]}>
                  {g.score}
                </Text>
                <Text style={[styles.recentResult, { color: g.result === 'win' ? Colors.gain : Colors.loss }]}>
                  {g.result === 'win' ? 'Win' : 'Loss'}
                </Text>
              </View>
            ))}
          </GlassCard>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: Spacing.xl },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.fg1, letterSpacing: -0.5 },
  headerBtns: { flexDirection: 'row', gap: 8 },
  iconBtn: {
    width: 40,
    height: 40,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  avatarSection: { alignItems: 'center', gap: 8, marginBottom: 24 },
  avatarRing: { padding: 3, borderRadius: 47, marginBottom: 4 },
  avatarRingGrad: { padding: 3, borderRadius: 47 },
  displayName: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.fg1 },
  handle: { fontSize: FontSize.md, color: Colors.fg3 },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.full,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  badgeItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  badgeIcon: { fontSize: 14 },
  badgeText: { fontSize: FontSize.xs, color: Colors.fg2, fontWeight: FontWeight.medium },
  separator: { width: 1, height: 14, backgroundColor: Colors.borderDefault },
  statsGrid: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  statCard: { flex: 1, alignItems: 'center', gap: 4 },
  statIcon: { fontSize: 20 },
  statValue: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.fg1 },
  statLabel: { fontSize: FontSize.xs, color: Colors.fg3 },
  seasonCard: { padding: 0, overflow: 'hidden', marginBottom: 12 },
  seasonGrad: { padding: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  seasonLeft: { gap: 4, flex: 1 },
  seasonLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, color: Colors.gold, letterSpacing: 1.5 },
  seasonLevel: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  seasonProgress: { height: 5, backgroundColor: Colors.bgRaised, borderRadius: 3, overflow: 'hidden' },
  seasonProgressFill: { height: 5, backgroundColor: Colors.gold, borderRadius: 3 },
  seasonXP: { fontSize: FontSize.xs, color: Colors.fg2 },
  seasonEmoji: { fontSize: 32 },
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    marginBottom: 24,
  },
  storeLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  storeEmoji: { fontSize: 24 },
  storeName: { fontSize: FontSize.md, fontWeight: FontWeight.semibold, color: Colors.fg1 },
  storeDesc: { fontSize: FontSize.sm, color: Colors.fg3 },
  section: { marginBottom: 24, gap: 12 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  sectionMeta: { fontSize: FontSize.sm, color: Colors.fg3 },
  achievementItem: { alignItems: 'center', width: 70, marginRight: 12, gap: 6 },
  achievementLocked: {},
  achievementIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  achievementEmoji: { fontSize: 24 },
  achievementName: { fontSize: FontSize.xs, color: Colors.fg2, textAlign: 'center', lineHeight: 14 },
  recentGamesCard: {},
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  recentRowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.borderSubtle },
  recentDot: { width: 8, height: 8, borderRadius: 4 },
  recentGame: { flex: 1, fontSize: FontSize.sm, fontWeight: FontWeight.medium, color: Colors.fg1 },
  recentTime: { fontSize: FontSize.xs, color: Colors.fg3 },
  recentScore: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, width: 36, textAlign: 'right' },
  recentResult: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, width: 30, textAlign: 'right' },
});
