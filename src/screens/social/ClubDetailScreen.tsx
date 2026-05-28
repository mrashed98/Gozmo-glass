import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Avatar } from '../../components/Avatar';
import { GButton } from '../../components/GButton';
import { GlassCard } from '../../components/GlassCard';
import { Icon } from '../../components/Icon';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { FRIENDS } from '../../data';

type Props = NativeStackScreenProps<RootStackParamList, 'ClubDetail'>;
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const CLUB = {
  id: '1',
  name: 'Game Night Crew',
  emblem: '🎭',
  color: Colors.catImposter,
  members: 12,
  games: 87,
  wins: 42,
  desc: 'The original crew. Meets every Friday and Saturday night for high-stakes games.',
  schedule: [
    { day: 'Friday', time: '9:00 PM', game: 'Imposter', spots: 4 },
    { day: 'Saturday', time: '8:30 PM', game: 'Trivia Royale', spots: 2 },
    { day: 'Sunday', time: '7:00 PM', game: 'Mafia', spots: 6 },
  ],
};

export const ClubDetailScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const members = FRIENDS.slice(0, 6);

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Back button */}
      <TouchableOpacity
        style={[styles.backBtn, { top: insets.top + 12 }]}
        onPress={() => navigation.goBack()}
        activeOpacity={0.8}>
        <Icon name="arrowLeft" size={22} color={Colors.fg1} />
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        {/* Hero gradient */}
        <LinearGradient
          colors={[CLUB.color + '40', CLUB.color + '10', Colors.bgVoid]}
          style={styles.hero}>
          <View style={styles.heroContent}>
            <View style={[styles.emblem, { backgroundColor: CLUB.color + '25', borderColor: CLUB.color + '50' }]}>
              <Text style={styles.emblemText}>{CLUB.emblem}</Text>
            </View>
            <Text style={styles.clubName}>{CLUB.name}</Text>
            <Text style={styles.clubDesc}>{CLUB.desc}</Text>
            <View style={styles.memberPreview}>
              {members.slice(0, 5).map((m, i) => (
                <View key={m.id} style={[styles.memberAvatarPreview, { left: i * 20, zIndex: 10 - i }]}>
                  <Avatar name={m.displayName} size={32} color={m.avatarColor} />
                </View>
              ))}
              <Text style={[styles.memberCount, { marginLeft: members.length * 20 + 8 }]}>
                +{CLUB.members - 5} more
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Stats strip */}
          <View style={styles.statsStrip}>
            {[
              { label: 'Members', value: CLUB.members.toString(), icon: '👥' },
              { label: 'Games', value: CLUB.games.toString(), icon: '🎮' },
              { label: 'Club Wins', value: CLUB.wins.toString(), icon: '🏆' },
            ].map(stat => (
              <View key={stat.label} style={styles.statItem}>
                <Text style={styles.statEmoji}>{stat.icon}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Join CTA */}
          <GButton
            label="Join Club"
            onPress={() => {}}
            variant="primary"
            size="lg"
            fullWidth
          />

          {/* Members section */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Members</Text>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.seeAll}>See all</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {members.map(m => (
                <View key={m.id} style={styles.memberItem}>
                  <Avatar name={m.displayName} size={52} color={m.avatarColor} status={m.status} />
                  <Text style={styles.memberName} numberOfLines={1}>{m.displayName.split(' ')[0]}</Text>
                  <Text style={[styles.memberStatus, {
                    color: m.status === 'online' ? Colors.gain : m.status === 'in-game' ? Colors.gold : Colors.fg3,
                  }]}>
                    {m.status === 'in-game' ? `Playing ${m.game}` : m.status}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Upcoming schedule */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming Sessions</Text>
            {CLUB.schedule.map((s, i) => (
              <GlassCard key={i} style={styles.scheduleCard} accentColor={CLUB.color}>
                <View style={styles.scheduleRow}>
                  <View style={styles.scheduleLeft}>
                    <View style={[styles.scheduleDay, { backgroundColor: CLUB.color + '20' }]}>
                      <Text style={[styles.scheduleDayText, { color: CLUB.color }]}>{s.day}</Text>
                    </View>
                    <View>
                      <Text style={styles.scheduleGame}>{s.game}</Text>
                      <Text style={styles.scheduleTime}>{s.time}</Text>
                    </View>
                  </View>
                  <View style={styles.scheduleRight}>
                    <Text style={styles.spotsLeft}>{s.spots} spots</Text>
                    <GButton label="RSVP" onPress={() => {}} variant="orb" size="sm" />
                  </View>
                </View>
              </GlassCard>
            ))}
          </View>

          {/* Club chat entry */}
          <TouchableOpacity
            style={styles.chatEntry}
            onPress={() => navigation.navigate('ChatRoom', { roomId: '2' })}
            activeOpacity={0.8}>
            <Icon name="chat" size={22} color={Colors.orb} />
            <View style={styles.chatEntryInfo}>
              <Text style={styles.chatEntryTitle}>Club Chat</Text>
              <Text style={styles.chatEntryLast}>Who is down for mafia? · 15m ago</Text>
            </View>
            <View style={styles.chatUnread}>
              <Text style={styles.chatUnreadText}>4</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  backBtn: {
    position: 'absolute',
    left: 16,
    zIndex: 10,
    width: 40,
    height: 40,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  hero: { height: 240, justifyContent: 'flex-end' },
  heroContent: { paddingHorizontal: Spacing.xl, paddingBottom: 24, gap: 10 },
  emblem: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  emblemText: { fontSize: 32 },
  clubName: { fontSize: FontSize.xxl, fontWeight: FontWeight.extrabold, color: Colors.fg1 },
  clubDesc: { fontSize: FontSize.sm, color: Colors.fg2, lineHeight: 20 },
  memberPreview: { flexDirection: 'row', alignItems: 'center', height: 36, position: 'relative', width: 200 },
  memberAvatarPreview: { position: 'absolute' },
  memberCount: { fontSize: FontSize.sm, color: Colors.fg2, position: 'absolute' },
  content: { paddingHorizontal: Spacing.xl, gap: 20 },
  statsStrip: {
    flexDirection: 'row',
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    overflow: 'hidden',
    marginTop: 16,
  },
  statItem: { flex: 1, alignItems: 'center', paddingVertical: 16, gap: 3 },
  statEmoji: { fontSize: 20 },
  statValue: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.fg1 },
  statLabel: { fontSize: FontSize.xs, color: Colors.fg3 },
  section: { gap: 12 },
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  seeAll: { fontSize: FontSize.sm, color: Colors.orb, fontWeight: FontWeight.medium },
  memberItem: { alignItems: 'center', marginRight: 16, width: 65, gap: 4 },
  memberName: { fontSize: FontSize.xs, color: Colors.fg2, textAlign: 'center', fontWeight: FontWeight.medium },
  memberStatus: { fontSize: 10, textAlign: 'center' },
  scheduleCard: { gap: 0 },
  scheduleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  scheduleLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  scheduleDay: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.sm,
  },
  scheduleDayText: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, letterSpacing: 0.5 },
  scheduleGame: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.fg1 },
  scheduleTime: { fontSize: FontSize.sm, color: Colors.fg3 },
  scheduleRight: { alignItems: 'flex-end', gap: 6 },
  spotsLeft: { fontSize: FontSize.xs, color: Colors.fg3 },
  chatEntry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  chatEntryInfo: { flex: 1 },
  chatEntryTitle: { fontSize: FontSize.md, fontWeight: FontWeight.semibold, color: Colors.fg1 },
  chatEntryLast: { fontSize: FontSize.sm, color: Colors.fg3, marginTop: 2 },
  chatUnread: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.orb,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatUnreadText: { fontSize: 11, fontWeight: FontWeight.bold, color: Colors.bgVoid },
});
