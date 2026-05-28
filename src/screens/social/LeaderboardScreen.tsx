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
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Avatar } from '../../components/Avatar';
import { GlassCard } from '../../components/GlassCard';
import { Icon } from '../../components/Icon';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Leaderboard'>;

type Scope = 'global' | 'friends' | 'club';

const SCOPES: { id: Scope; label: string }[] = [
  { id: 'global', label: 'Global' },
  { id: 'friends', label: 'Friends' },
  { id: 'club', label: 'Club' },
];

const GLOBAL_DATA = [
  { rank: 1, name: 'xProGamer', score: 12840, delta: '+120', color: '#FFD700', emoji: '👑' },
  { rank: 2, name: 'ShadowFox', score: 11920, delta: '+85', color: '#C0C0C0', emoji: '🥈' },
  { rank: 3, name: 'NightOwl42', score: 11400, delta: '+65', color: '#CD7F32', emoji: '🥉' },
  { rank: 4, name: 'Maya P', score: 9800, delta: '+45', color: Colors.fg3, emoji: '4' },
  { rank: 5, name: 'ZachAttack', score: 9200, delta: '+30', color: Colors.fg3, emoji: '5' },
  { rank: 6, name: 'Luna_Star', score: 8750, delta: '-10', color: Colors.fg3, emoji: '6' },
  { rank: 7, name: 'Derek V', score: 8400, delta: '+20', color: Colors.fg3, emoji: '7' },
  { rank: 14, name: 'Player One', score: 6200, delta: '+35', color: Colors.orb, emoji: '14', isMe: true },
];

const FRIENDS_DATA = [
  { rank: 1, name: 'Maya P', score: 9800, delta: '+45', color: '#FFD700', emoji: '👑' },
  { rank: 2, name: 'ZachAttack', score: 9200, delta: '+30', color: '#C0C0C0', emoji: '🥈' },
  { rank: 3, name: 'Player One', score: 6200, delta: '+35', color: '#CD7F32', emoji: '🥉', isMe: true },
  { rank: 4, name: 'Alex G', score: 5900, delta: '+10', color: Colors.fg3, emoji: '4' },
  { rank: 5, name: 'Luna_Star', score: 5200, delta: '-5', color: Colors.fg3, emoji: '5' },
];

export const LeaderboardScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [scope, setScope] = useState<Scope>('global');

  const data = scope === 'global' ? GLOBAL_DATA : FRIENDS_DATA;
  const topThree = data.slice(0, 3);
  const rest = data.slice(3);

  const podiumColors = [Colors.gold, '#C0C0C0', '#CD7F32'];
  const podiumHeights = [110, 85, 70];

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 90 },
        ]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
            <Icon name="arrowLeft" size={22} color={Colors.fg1} />
          </TouchableOpacity>
          <Text style={styles.title}>Leaderboard</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Scope toggle */}
        <View style={styles.scopeToggle}>
          {SCOPES.map(s => (
            <TouchableOpacity
              key={s.id}
              onPress={() => setScope(s.id)}
              style={[styles.scopeBtn, scope === s.id && styles.scopeBtnActive]}
              activeOpacity={0.7}>
              <Text style={[styles.scopeText, scope === s.id && styles.scopeTextActive]}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Podium */}
        <View style={styles.podiumSection}>
          {/* 2nd place (left) */}
          <View style={styles.podiumItem}>
            <Text style={styles.podiumBadge}>🥈</Text>
            <Avatar name={topThree[1]?.name || ''} size={52} />
            <Text style={styles.podiumName} numberOfLines={1}>{topThree[1]?.name}</Text>
            <View style={[styles.podiumBar, { height: podiumHeights[1], backgroundColor: podiumColors[1] + '30', borderColor: podiumColors[1] + '60' }]}>
              <Text style={[styles.podiumScore, { color: podiumColors[1] }]}>
                {topThree[1]?.score.toLocaleString()}
              </Text>
            </View>
          </View>

          {/* 1st place (center) */}
          <View style={[styles.podiumItem, styles.podiumCenter]}>
            <Text style={styles.podiumBadgeLarge}>👑</Text>
            <LinearGradient
              colors={[Colors.gold + '40', Colors.gold + '10']}
              style={styles.podiumRing}>
              <Avatar name={topThree[0]?.name || ''} size={68} />
            </LinearGradient>
            <Text style={[styles.podiumName, styles.podiumNameCenter]} numberOfLines={1}>
              {topThree[0]?.name}
            </Text>
            <View style={[styles.podiumBar, { height: podiumHeights[0], backgroundColor: podiumColors[0] + '25', borderColor: podiumColors[0] + '60' }]}>
              <Text style={[styles.podiumScore, { color: podiumColors[0] }]}>
                {topThree[0]?.score.toLocaleString()}
              </Text>
            </View>
          </View>

          {/* 3rd place (right) */}
          <View style={styles.podiumItem}>
            <Text style={styles.podiumBadge}>🥉</Text>
            <Avatar name={topThree[2]?.name || ''} size={52} />
            <Text style={styles.podiumName} numberOfLines={1}>{topThree[2]?.name}</Text>
            <View style={[styles.podiumBar, { height: podiumHeights[2], backgroundColor: podiumColors[2] + '30', borderColor: podiumColors[2] + '60' }]}>
              <Text style={[styles.podiumScore, { color: podiumColors[2] }]}>
                {topThree[2]?.score.toLocaleString()}
              </Text>
            </View>
          </View>
        </View>

        {/* Ranked list */}
        <GlassCard style={styles.rankedList} padding={0}>
          {rest.map((player, i) => (
            <View
              key={player.rank}
              style={[
                styles.rankRow,
                (player as any).isMe && styles.rankRowMe,
                i < rest.length - 1 && styles.rankRowBorder,
              ]}>
              <Text style={[styles.rankNum, (player as any).isMe && { color: Colors.orb }]}>
                {player.rank}
              </Text>
              <Avatar name={player.name} size={40} />
              <Text style={[styles.rankName, (player as any).isMe && { color: Colors.orb }]}>
                {(player as any).isMe ? 'You' : player.name}
              </Text>
              <View style={styles.rankRight}>
                <Text style={styles.rankScore}>{player.score.toLocaleString()}</Text>
                <Text style={[
                  styles.rankDelta,
                  { color: player.delta.startsWith('+') ? Colors.gain : Colors.loss },
                ]}>
                  {player.delta}
                </Text>
              </View>
            </View>
          ))}
        </GlassCard>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: Spacing.xl },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  title: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.fg1, letterSpacing: -0.5 },
  scopeToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    marginBottom: 24,
  },
  scopeBtn: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: Radius.md,
  },
  scopeBtnActive: {
    backgroundColor: Colors.bgRaised,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  scopeText: { fontSize: FontSize.sm, color: Colors.fg3, fontWeight: FontWeight.medium },
  scopeTextActive: { color: Colors.fg1, fontWeight: FontWeight.bold },
  podiumSection: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 8,
  },
  podiumItem: { flex: 1, alignItems: 'center', gap: 6 },
  podiumCenter: { marginBottom: -10 },
  podiumBadge: { fontSize: 20 },
  podiumBadgeLarge: { fontSize: 28 },
  podiumRing: {
    padding: 3,
    borderRadius: 40,
  },
  podiumName: {
    fontSize: FontSize.xs,
    color: Colors.fg2,
    fontWeight: FontWeight.medium,
    textAlign: 'center',
    width: '100%',
  },
  podiumNameCenter: { fontSize: FontSize.sm, color: Colors.fg1, fontWeight: FontWeight.bold },
  podiumBar: {
    width: '100%',
    borderRadius: Radius.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
  },
  podiumScore: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, marginBottom: 8 },
  rankedList: {},
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  rankRowMe: { backgroundColor: Colors.orb + '08' },
  rankRowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.borderSubtle },
  rankNum: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.fg3,
    width: 24,
    textAlign: 'center',
  },
  rankName: { flex: 1, fontSize: FontSize.md, fontWeight: FontWeight.medium, color: Colors.fg1 },
  rankRight: { alignItems: 'flex-end', gap: 2 },
  rankScore: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.fg1 },
  rankDelta: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold },
});
