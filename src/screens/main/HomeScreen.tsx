import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Avatar } from '../../components/Avatar';
import { GButton } from '../../components/GButton';
import { GlassCard } from '../../components/GlassCard';
import { GameTile } from '../../components/GameTile';
import { SectionHeader } from '../../components/SectionHeader';
import { Icon } from '../../components/Icon';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { GAMES, FRIENDS } from '../../data';
import { MainTabParamList } from '../../navigation/TabNavigator';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps as NSP } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Play'>,
  NSP<RootStackParamList>
>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TILE_WIDTH = (SCREEN_WIDTH - 48 - 12) / 2;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<'online' | 'local'>('online');
  const onlineFriends = FRIENDS.filter(f => f.status !== 'offline');

  const filteredGames = GAMES.filter(g =>
    mode === 'local' ? g.mode === 'local' || g.mode === 'both' : true,
  );

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase, Colors.bgVoid]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 90 }]}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <View>
            <Text style={styles.greeting}>Good evening 👋</Text>
            <Text style={styles.username}>@player1</Text>
          </View>
          <View style={styles.topBarRight}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => (navigation as any).navigate('Settings')}
              activeOpacity={0.7}>
              <Icon name="bell" size={22} color={Colors.fg2} />
              <View style={styles.notifDot} />
            </TouchableOpacity>
            <Avatar name="Player One" size={38} status="online" />
          </View>
        </View>

        {/* Hero tournament card */}
        <GlassCard style={styles.heroCard} accentColor={Colors.gold}>
          <LinearGradient
            colors={[Colors.goldDim + '40', Colors.gold + '15']}
            style={styles.heroGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}>
            <View style={styles.heroLeft}>
              <View style={styles.liveChip}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
              <Text style={styles.heroTitle}>Weekend Royale</Text>
              <Text style={styles.heroSubtitle}>48 players competing</Text>
              <Text style={styles.heroPrize}>🏆 Prize: 500 Goz</Text>
            </View>
            <View style={styles.heroRight}>
              <GButton
                label="Join"
                onPress={() => {}}
                variant="primary"
                size="sm"
              />
            </View>
          </LinearGradient>
        </GlassCard>

        {/* Mode toggle */}
        <View style={styles.modeToggle}>
          <TouchableOpacity
            style={[styles.modeBtn, mode === 'online' && styles.modeBtnActive]}
            onPress={() => setMode('online')}
            activeOpacity={0.8}>
            <Icon name="globe" size={16} color={mode === 'online' ? Colors.orb : Colors.fg3} />
            <Text style={[styles.modeBtnText, mode === 'online' && styles.modeBtnTextActive]}>Online</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeBtn, mode === 'local' && styles.modeBtnActive]}
            onPress={() => setMode('local')}
            activeOpacity={0.8}>
            <Icon name="users" size={16} color={mode === 'local' ? Colors.gold : Colors.fg3} />
            <Text style={[styles.modeBtnText, mode === 'local' && styles.modeBtnTextActive]}>
              Pass & Play
            </Text>
          </TouchableOpacity>
        </View>

        {/* Join code button */}
        <TouchableOpacity
          style={styles.joinCodeBtn}
          onPress={() => (navigation as any).navigate('JoinRoom')}
          activeOpacity={0.8}>
          <Icon name="qr" size={18} color={Colors.fg2} />
          <Text style={styles.joinCodeText}>Have a room code? Join here</Text>
          <Icon name="chevronR" size={16} color={Colors.fg3} />
        </TouchableOpacity>

        {/* Friends online */}
        <View style={styles.section}>
          <SectionHeader
            title="Friends Online"
            actionLabel={`${onlineFriends.length} active`}
            onAction={() => {}}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.friendsScroll}>
            {onlineFriends.map(friend => (
              <TouchableOpacity key={friend.id} style={styles.friendItem} activeOpacity={0.7}>
                <Avatar name={friend.displayName} size={52} color={friend.avatarColor} status={friend.status} />
                <Text style={styles.friendName} numberOfLines={1}>{friend.displayName.split(' ')[0]}</Text>
                {friend.game && (
                  <Text style={styles.friendGame} numberOfLines={1}>{friend.game}</Text>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Drop-in rooms */}
        <View style={styles.section}>
          <SectionHeader title="Drop-in Rooms" actionLabel="See all" onAction={() => {}} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[
              { name: 'Imposter Room', players: '6/12', code: 'ABX1', game: 'Imposter', color: Colors.catImposter },
              { name: 'Trivia Battle', players: '8/20', code: 'TRV9', game: 'Trivia Royale', color: Colors.catQuiz },
              { name: 'Drawing Fun', players: '3/10', code: 'DRW4', game: 'Guess the Drawing', color: Colors.catDrawing },
            ].map(room => (
              <TouchableOpacity key={room.code} style={[styles.roomCard, { borderLeftColor: room.color }]} activeOpacity={0.8}>
                <Text style={[styles.roomGame, { color: room.color }]}>{room.game}</Text>
                <Text style={styles.roomName}>{room.name}</Text>
                <View style={styles.roomMeta}>
                  <Icon name="users" size={12} color={Colors.fg3} />
                  <Text style={styles.roomPlayers}>{room.players}</Text>
                </View>
                <Text style={styles.roomCode}>#{room.code}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Game grid */}
        <View style={styles.section}>
          <SectionHeader
            title="Games"
            actionLabel="View all"
            onAction={() => (navigation as any).navigate('Catalog')}
          />
          <View style={styles.gameGrid}>
            {filteredGames.slice(0, 6).map((game, i) => (
              <View key={game.id} style={[styles.gameTileWrapper, i % 2 === 0 ? { marginRight: 6 } : { marginLeft: 6 }]}>
                <GameTile
                  game={game}
                  onPress={g => (navigation as any).navigate('GameDetail', { gameId: g.id })}
                  width={TILE_WIDTH}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Gozmo+ upsell */}
        <GlassCard style={styles.upsellCard} accentColor={Colors.gold}>
          <LinearGradient
            colors={[Colors.goldDim + '30', Colors.gold + '10']}
            style={styles.upsellGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}>
            <View style={styles.upsellLeft}>
              <Text style={styles.upsellBadge}>✨ GOZMO+</Text>
              <Text style={styles.upsellTitle}>Unlimited access</Text>
              <Text style={styles.upsellDesc}>All games, exclusive content, ad-free</Text>
            </View>
            <GButton label="Try Free" onPress={() => {}} variant="primary" size="sm" />
          </LinearGradient>
        </GlassCard>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: Spacing.xl },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  greeting: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  username: { fontSize: FontSize.sm, color: Colors.fg3 },
  topBarRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { position: 'relative', padding: 4 },
  notifDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.loss,
    borderWidth: 1.5,
    borderColor: Colors.bgBase,
  },
  heroCard: { marginBottom: 16, padding: 0, overflow: 'hidden' },
  heroGradient: { padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroLeft: { gap: 4 },
  liveChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.loss + '20',
    borderRadius: Radius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.loss + '40',
    marginBottom: 4,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.loss,
  },
  liveText: { fontSize: 10, fontWeight: FontWeight.bold, color: Colors.loss, letterSpacing: 1 },
  heroTitle: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.fg1 },
  heroSubtitle: { fontSize: FontSize.sm, color: Colors.fg2 },
  heroPrize: { fontSize: FontSize.sm, color: Colors.gold, fontWeight: FontWeight.semibold },
  heroRight: {},
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    marginBottom: 12,
  },
  modeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 10,
    borderRadius: Radius.md,
  },
  modeBtnActive: {
    backgroundColor: Colors.bgRaised,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  modeBtnText: { fontSize: FontSize.sm, fontWeight: FontWeight.medium, color: Colors.fg3 },
  modeBtnTextActive: { color: Colors.fg1, fontWeight: FontWeight.semibold },
  joinCodeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    marginBottom: 24,
  },
  joinCodeText: { flex: 1, fontSize: FontSize.md, color: Colors.fg2, fontWeight: FontWeight.medium },
  section: { marginBottom: 28 },
  friendsScroll: { marginHorizontal: -Spacing.xl, paddingHorizontal: Spacing.xl },
  friendItem: { alignItems: 'center', marginRight: 16, width: 60, gap: 4 },
  friendName: { fontSize: FontSize.xs, color: Colors.fg2, textAlign: 'center' },
  friendGame: { fontSize: 9, color: Colors.orb, textAlign: 'center', fontWeight: FontWeight.medium },
  roomCard: {
    width: 150,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    padding: 14,
    marginRight: 10,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    borderLeftWidth: 3,
    gap: 3,
  },
  roomGame: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold },
  roomName: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, color: Colors.fg1 },
  roomMeta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  roomPlayers: { fontSize: FontSize.xs, color: Colors.fg3 },
  roomCode: { fontSize: FontSize.xs, color: Colors.fg3, fontFamily: 'Courier', marginTop: 2 },
  gameGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  gameTileWrapper: { width: TILE_WIDTH, marginBottom: 12 },
  upsellCard: { padding: 0, overflow: 'hidden' },
  upsellGradient: { padding: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  upsellLeft: { gap: 2 },
  upsellBadge: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, color: Colors.gold, letterSpacing: 1 },
  upsellTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  upsellDesc: { fontSize: FontSize.sm, color: Colors.fg2 },
});
