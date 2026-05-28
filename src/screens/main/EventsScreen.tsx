import React, { useState } from 'react';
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
import { GlassCard } from '../../components/GlassCard';
import { GButton } from '../../components/GButton';
import { Icon } from '../../components/Icon';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';

type EventTab = 'Tournaments' | 'Daily' | 'Season';

const TABS: EventTab[] = ['Tournaments', 'Daily', 'Season'];

const TOURNAMENTS = [
  {
    id: '1',
    name: 'Weekend Royale',
    game: 'Imposter',
    status: 'live',
    players: 48,
    maxPlayers: 64,
    prize: '500 Goz',
    endsIn: '2h 14m',
    color: Colors.catImposter,
    emoji: '🎭',
  },
  {
    id: '2',
    name: 'Trivia Masters',
    game: 'Trivia Royale',
    status: 'upcoming',
    players: 12,
    maxPlayers: 32,
    prize: '250 Goz',
    endsIn: 'Starts in 4h',
    color: Colors.catQuiz,
    emoji: '🧠',
  },
  {
    id: '3',
    name: 'Drawing Derby',
    game: 'Guess the Drawing',
    status: 'upcoming',
    players: 5,
    maxPlayers: 20,
    prize: '100 Goz',
    endsIn: 'Starts in 8h',
    color: Colors.catDrawing,
    emoji: '🎨',
  },
];

const DAILY_CHALLENGES = [
  { id: '1', title: 'Imposter Pro', desc: 'Win 3 Imposter rounds', reward: '50 Goz', done: true, color: Colors.catImposter },
  { id: '2', title: 'Quick Draw', desc: 'Score 500pts in Drawing', reward: '30 Goz', done: false, color: Colors.catDrawing },
  { id: '3', title: 'Trivia Streak', desc: 'Answer 10 correct in a row', reward: '75 Goz', done: false, color: Colors.catQuiz },
  { id: '4', title: 'Social Star', desc: 'Play with 5 different friends', reward: '40 Goz', done: false, color: Colors.catParty },
];

export const EventsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<EventTab>('Tournaments');
  const seasonProgress = 0.62;

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 90 },
        ]}>
        {/* Title */}
        <Text style={styles.title}>Events</Text>

        {/* Season banner */}
        <GlassCard style={styles.seasonBanner} accentColor={Colors.gold}>
          <LinearGradient
            colors={['#1A1500', Colors.goldDim + '30']}
            style={styles.seasonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}>
            <View style={styles.seasonLeft}>
              <Text style={styles.seasonLabel}>SEASON 4</Text>
              <Text style={styles.seasonName}>The Grand Tournament</Text>
              <Text style={styles.seasonDays}>14 days remaining</Text>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${Math.round(seasonProgress * 100)}%` }]} />
              </View>
              <Text style={styles.progressText}>
                {Math.round(seasonProgress * 100)}% complete · Level 14 / 25
              </Text>
            </View>
            <View style={styles.seasonRight}>
              <Text style={styles.seasonTrophy}>🏆</Text>
              <Text style={styles.seasonPrize}>2,000 Goz</Text>
              <Text style={styles.seasonPrizeLabel}>top prize</Text>
            </View>
          </LinearGradient>
        </GlassCard>

        {/* Tabs */}
        <View style={styles.tabs}>
          {TABS.map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              activeOpacity={0.7}>
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
              {activeTab === tab && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        {activeTab === 'Tournaments' && (
          <View style={styles.contentSection}>
            {TOURNAMENTS.map(t => (
              <GlassCard key={t.id} style={styles.eventCard} accentColor={t.color}>
                <View style={styles.eventHeader}>
                  <View style={styles.eventHeaderLeft}>
                    <Text style={styles.eventEmoji}>{t.emoji}</Text>
                    <View>
                      <View style={styles.eventTitleRow}>
                        <Text style={styles.eventName}>{t.name}</Text>
                        {t.status === 'live' && (
                          <View style={styles.liveBadge}>
                            <View style={styles.liveDot} />
                            <Text style={styles.liveText}>LIVE</Text>
                          </View>
                        )}
                      </View>
                      <Text style={[styles.eventGame, { color: t.color }]}>{t.game}</Text>
                    </View>
                  </View>
                  <View style={styles.eventRight}>
                    <Text style={styles.eventPrize}>{t.prize}</Text>
                    <Text style={styles.eventPrizeLabel}>prize pool</Text>
                  </View>
                </View>
                <View style={styles.eventMeta}>
                  <View style={styles.eventMetaItem}>
                    <Icon name="users" size={13} color={Colors.fg3} />
                    <Text style={styles.eventMetaText}>{t.players}/{t.maxPlayers}</Text>
                  </View>
                  <View style={styles.eventMetaItem}>
                    <Icon name="clock" size={13} color={Colors.fg3} />
                    <Text style={styles.eventMetaText}>{t.endsIn}</Text>
                  </View>
                </View>
                <View style={styles.playerProgressBar}>
                  <View
                    style={[
                      styles.playerProgressFill,
                      { width: `${(t.players / t.maxPlayers) * 100}%`, backgroundColor: t.color },
                    ]}
                  />
                </View>
                <GButton
                  label={t.status === 'live' ? 'Join Now' : 'Register'}
                  onPress={() => {}}
                  variant={t.status === 'live' ? 'primary' : 'orb'}
                  size="sm"
                  fullWidth
                />
              </GlassCard>
            ))}
          </View>
        )}

        {activeTab === 'Daily' && (
          <View style={styles.contentSection}>
            <GlassCard style={styles.dailyHeader} padding={14}>
              <Text style={styles.dailyTitle}>Daily Challenges</Text>
              <Text style={styles.dailySubtitle}>Resets in 8h 30m · 1/4 complete</Text>
              <View style={styles.dailyProgressBar}>
                <View style={[styles.dailyProgressFill, { width: '25%' }]} />
              </View>
            </GlassCard>
            {DAILY_CHALLENGES.map(c => (
              <GlassCard key={c.id} style={[styles.challengeCard, c.done && styles.challengeDone]}>
                <View style={styles.challengeLeft}>
                  <View style={[styles.challengeIcon, { backgroundColor: c.color + '20' }]}>
                    {c.done
                      ? <Icon name="check" size={18} color={c.color} />
                      : <Icon name="zap" size={18} color={c.color} />}
                  </View>
                  <View style={styles.challengeInfo}>
                    <Text style={[styles.challengeTitle, c.done && styles.challengeTitleDone]}>
                      {c.title}
                    </Text>
                    <Text style={styles.challengeDesc}>{c.desc}</Text>
                  </View>
                </View>
                <View style={styles.challengeRight}>
                  <Text style={[styles.challengeReward, { color: Colors.gold }]}>{c.reward}</Text>
                  {c.done && <Icon name="check" size={14} color={Colors.gain} />}
                </View>
              </GlassCard>
            ))}
          </View>
        )}

        {activeTab === 'Season' && (
          <View style={styles.contentSection}>
            <GlassCard style={styles.seasonDetail}>
              <Text style={styles.seasonDetailTitle}>Season 4 Rewards</Text>
              {[
                { level: 5, reward: 'Bronze Frame', color: Colors.catImposter },
                { level: 10, reward: '100 Goz Coins', color: Colors.gold },
                { level: 15, reward: 'Exclusive Avatar', color: Colors.catQuiz },
                { level: 20, reward: 'Silver Title', color: Colors.fg2 },
                { level: 25, reward: '🏆 Grand Trophy', color: Colors.gold },
              ].map((r, i) => (
                <View key={i} style={styles.rewardRow}>
                  <View style={[styles.levelBadge, { backgroundColor: r.color + '20', borderColor: r.color + '40' }]}>
                    <Text style={[styles.levelText, { color: r.color }]}>Lv{r.level}</Text>
                  </View>
                  <Text style={styles.rewardName}>{r.reward}</Text>
                  {14 >= r.level && <Icon name="check" size={16} color={Colors.gain} />}
                </View>
              ))}
            </GlassCard>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: Spacing.xl },
  title: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.fg1, marginBottom: 16, letterSpacing: -0.5 },
  seasonBanner: { padding: 0, marginBottom: 20, overflow: 'hidden' },
  seasonGradient: { padding: 20, flexDirection: 'row', alignItems: 'center' },
  seasonLeft: { flex: 1, gap: 4 },
  seasonLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, color: Colors.gold, letterSpacing: 1.5 },
  seasonName: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  seasonDays: { fontSize: FontSize.xs, color: Colors.fg2 },
  progressBarBg: { height: 6, backgroundColor: Colors.bgRaised, borderRadius: 3, overflow: 'hidden', marginTop: 6 },
  progressBarFill: { height: 6, backgroundColor: Colors.gold, borderRadius: 3 },
  progressText: { fontSize: FontSize.xs, color: Colors.fg2 },
  seasonRight: { alignItems: 'center', marginLeft: 16 },
  seasonTrophy: { fontSize: 32 },
  seasonPrize: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.gold },
  seasonPrizeLabel: { fontSize: FontSize.xs, color: Colors.fg3 },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
    marginBottom: 20,
  },
  tab: { flex: 1, alignItems: 'center', paddingBottom: 12, position: 'relative' },
  tabActive: {},
  tabText: { fontSize: FontSize.md, fontWeight: FontWeight.medium, color: Colors.fg3 },
  tabTextActive: { color: Colors.fg1, fontWeight: FontWeight.bold },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: '15%',
    right: '15%',
    height: 2,
    backgroundColor: Colors.orb,
    borderRadius: 1,
  },
  contentSection: { gap: 12 },
  eventCard: { gap: 12 },
  eventHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  eventHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  eventEmoji: { fontSize: 28 },
  eventTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  eventName: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.fg1 },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.loss + '20',
    borderRadius: Radius.full,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: Colors.loss + '40',
  },
  liveDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: Colors.loss },
  liveText: { fontSize: 9, fontWeight: FontWeight.bold, color: Colors.loss, letterSpacing: 0.8 },
  eventGame: { fontSize: FontSize.sm, fontWeight: FontWeight.medium },
  eventRight: { alignItems: 'flex-end' },
  eventPrize: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.gold },
  eventPrizeLabel: { fontSize: FontSize.xs, color: Colors.fg3 },
  eventMeta: { flexDirection: 'row', gap: 16 },
  eventMetaItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  eventMetaText: { fontSize: FontSize.sm, color: Colors.fg2 },
  playerProgressBar: { height: 4, backgroundColor: Colors.bgRaised, borderRadius: 2, overflow: 'hidden' },
  playerProgressFill: { height: 4, borderRadius: 2 },
  dailyHeader: { gap: 6 },
  dailyTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  dailySubtitle: { fontSize: FontSize.sm, color: Colors.fg2 },
  dailyProgressBar: { height: 4, backgroundColor: Colors.bgRaised, borderRadius: 2, overflow: 'hidden', marginTop: 4 },
  dailyProgressFill: { height: 4, backgroundColor: Colors.orb, borderRadius: 2 },
  challengeCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  challengeDone: { opacity: 0.7 },
  challengeLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  challengeIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  challengeInfo: { gap: 2, flex: 1 },
  challengeTitle: { fontSize: FontSize.md, fontWeight: FontWeight.semibold, color: Colors.fg1 },
  challengeTitleDone: { textDecorationLine: 'line-through', color: Colors.fg3 },
  challengeDesc: { fontSize: FontSize.sm, color: Colors.fg2 },
  challengeRight: { alignItems: 'flex-end', gap: 4 },
  challengeReward: { fontSize: FontSize.sm, fontWeight: FontWeight.bold },
  seasonDetail: { gap: 14 },
  seasonDetailTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  rewardRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  levelBadge: {
    width: 44,
    paddingVertical: 4,
    alignItems: 'center',
    borderRadius: Radius.sm,
    borderWidth: 1,
  },
  levelText: { fontSize: FontSize.xs, fontWeight: FontWeight.bold },
  rewardName: { flex: 1, fontSize: FontSize.md, color: Colors.fg1 },
});
