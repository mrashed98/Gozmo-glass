import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Avatar } from '../../components/Avatar';
import { GlassCard } from '../../components/GlassCard';
import { GButton } from '../../components/GButton';
import { Icon } from '../../components/Icon';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { MainTabParamList } from '../../navigation/TabNavigator';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Clubs'>,
  NativeStackScreenProps<RootStackParamList>
>;

const MY_CLUBS = [
  { id: '1', name: 'Game Night Crew', members: 12, emblem: '🎭', color: Colors.catImposter, activity: 'Active now', nextGame: 'Imposter · Tonight 9pm' },
  { id: '2', name: 'Nerd Club', members: 8, emblem: '🧠', color: Colors.catQuiz, activity: '2h ago', nextGame: 'Trivia · Saturday' },
  { id: '3', name: 'Chill Drawers', members: 5, emblem: '🎨', color: Colors.catDrawing, activity: 'Yesterday', nextGame: 'Drawing · Sunday' },
];

const DISCOVER_CLUBS = [
  { id: '4', name: 'Pro Players Guild', members: 234, emblem: '⚡', color: Colors.catQuiz, desc: 'Competitive trivia & imposter players' },
  { id: '5', name: 'The Artists Lounge', members: 89, emblem: '🖌️', color: Colors.catDrawing, desc: 'For drawing game enthusiasts' },
  { id: '6', name: 'Party Starters', members: 156, emblem: '🎉', color: Colors.catParty, desc: 'Always down to play any game!' },
  { id: '7', name: 'Strategy Minds', members: 43, emblem: '♟️', color: Colors.catImposter, desc: 'Deep thinking & social deduction' },
];

export const ClubsScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'My Clubs' | 'Discover'>('My Clubs');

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
          <Text style={styles.title}>Clubs</Text>
          <TouchableOpacity
            style={styles.createBtn}
            onPress={() => {}}
            activeOpacity={0.8}>
            <Icon name="plus" size={18} color={Colors.orb} />
            <Text style={styles.createBtnText}>New Club</Text>
          </TouchableOpacity>
        </View>

        {/* Tab switcher */}
        <View style={styles.tabs}>
          {(['My Clubs', 'Discover'] as const).map(t => (
            <TouchableOpacity
              key={t}
              onPress={() => setTab(t)}
              style={[styles.tab, tab === t && styles.tabActive]}
              activeOpacity={0.7}>
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
              {tab === t && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'My Clubs' && (
          <View style={styles.section}>
            {MY_CLUBS.map(club => (
              <TouchableOpacity
                key={club.id}
                onPress={() => (navigation as any).navigate('ClubDetail', { clubId: club.id })}
                activeOpacity={0.8}>
                <GlassCard style={styles.clubCard} accentColor={club.color}>
                  <View style={styles.clubRow}>
                    <View style={[styles.emblem, { backgroundColor: club.color + '20', borderColor: club.color + '40' }]}>
                      <Text style={styles.emblemText}>{club.emblem}</Text>
                    </View>
                    <View style={styles.clubInfo}>
                      <View style={styles.clubTitleRow}>
                        <Text style={styles.clubName}>{club.name}</Text>
                        <View style={[styles.activityDot, { backgroundColor: club.activity === 'Active now' ? Colors.gain : Colors.fg3 }]} />
                      </View>
                      <View style={styles.clubMeta}>
                        <Icon name="users" size={12} color={Colors.fg3} />
                        <Text style={styles.clubMetaText}>{club.members} members</Text>
                        <Text style={styles.dot}>·</Text>
                        <Text style={styles.clubMetaText}>{club.activity}</Text>
                      </View>
                      <View style={styles.nextGameRow}>
                        <Icon name="calendar" size={12} color={club.color} />
                        <Text style={[styles.nextGameText, { color: club.color }]}>{club.nextGame}</Text>
                      </View>
                    </View>
                    <Icon name="chevronR" size={18} color={Colors.fg3} />
                  </View>
                </GlassCard>
              </TouchableOpacity>
            ))}

            {/* Create club prompt */}
            <GlassCard style={styles.createClubCard} padding={20}>
              <View style={styles.createClubContent}>
                <Text style={styles.createClubEmoji}>🎮</Text>
                <View>
                  <Text style={styles.createClubTitle}>Create your own club</Text>
                  <Text style={styles.createClubDesc}>Invite friends and organize game nights</Text>
                </View>
              </View>
              <GButton label="Create Club" onPress={() => {}} variant="orb" size="sm" fullWidth />
            </GlassCard>
          </View>
        )}

        {tab === 'Discover' && (
          <View style={styles.section}>
            {/* Search */}
            <View style={styles.searchBar}>
              <Icon name="search" size={18} color={Colors.fg3} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search clubs..."
                placeholderTextColor={Colors.fg3}
              />
            </View>

            {/* Suggested */}
            <Text style={styles.sectionLabel}>Suggested for you</Text>
            {DISCOVER_CLUBS.map(club => (
              <GlassCard key={club.id} style={styles.discoverCard}>
                <View style={styles.discoverRow}>
                  <View style={[styles.emblem, { backgroundColor: club.color + '20', borderColor: club.color + '40' }]}>
                    <Text style={styles.emblemText}>{club.emblem}</Text>
                  </View>
                  <View style={styles.discoverInfo}>
                    <Text style={styles.clubName}>{club.name}</Text>
                    <Text style={styles.discoverDesc}>{club.desc}</Text>
                    <View style={styles.clubMeta}>
                      <Icon name="users" size={12} color={Colors.fg3} />
                      <Text style={styles.clubMetaText}>{club.members} members</Text>
                    </View>
                  </View>
                  <GButton label="Join" onPress={() => {}} variant="outline" size="sm" />
                </View>
              </GlassCard>
            ))}
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: Spacing.xl },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  title: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.fg1, letterSpacing: -0.5 },
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.orb + '15',
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.orb + '30',
  },
  createBtnText: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold, color: Colors.orb },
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
    left: '20%',
    right: '20%',
    height: 2,
    backgroundColor: Colors.orb,
    borderRadius: 1,
  },
  section: { gap: 12 },
  clubCard: { padding: 14 },
  clubRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  emblem: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  emblemText: { fontSize: 24 },
  clubInfo: { flex: 1, gap: 3 },
  clubTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  clubName: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.fg1 },
  activityDot: { width: 7, height: 7, borderRadius: 4 },
  clubMeta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  clubMetaText: { fontSize: FontSize.xs, color: Colors.fg3 },
  dot: { fontSize: FontSize.xs, color: Colors.fg3 },
  nextGameRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
  nextGameText: { fontSize: FontSize.xs, fontWeight: FontWeight.medium },
  createClubCard: { gap: 14 },
  createClubContent: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  createClubEmoji: { fontSize: 28 },
  createClubTitle: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.fg1 },
  createClubDesc: { fontSize: FontSize.sm, color: Colors.fg2 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  searchInput: { flex: 1, fontSize: FontSize.md, color: Colors.fg1 },
  sectionLabel: { fontSize: FontSize.md, fontWeight: FontWeight.semibold, color: Colors.fg2 },
  discoverCard: { padding: 14 },
  discoverRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  discoverInfo: { flex: 1, gap: 3 },
  discoverDesc: { fontSize: FontSize.xs, color: Colors.fg2 },
});
