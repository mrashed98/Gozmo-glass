import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Icon } from '../../components/Icon';
import { GameTile } from '../../components/GameTile';
import { GlassCard } from '../../components/GlassCard';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { GAMES, Game } from '../../data';
import { MainTabParamList } from '../../navigation/TabNavigator';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Catalog'>,
  NativeStackScreenProps<RootStackParamList>
>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TILE_WIDTH = (SCREEN_WIDTH - 48 - 12) / 2;

const FILTER_CHIPS = [
  { id: 'all', label: 'All Games' },
  { id: 'online', label: 'Online' },
  { id: 'local', label: 'Pass & Play' },
  { id: 'hot', label: '🔥 Hot' },
  { id: 'new', label: '✨ New' },
];

const PLAYER_CHIPS = ['Any', '2+', '4+', '6+', '8+', '10+'];

const PACKS = [
  { id: '1', name: 'Halloween Pack', desc: '5 spooky themes', color: Colors.catImposter, emoji: '🎃' },
  { id: '2', name: 'Sports Edition', desc: '4 trivia packs', color: Colors.catQuiz, emoji: '⚽' },
  { id: '3', name: 'Office Party', desc: 'Work-safe fun', color: Colors.catParty, emoji: '💼' },
];

export const CatalogScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [playerFilter, setPlayerFilter] = useState('Any');

  const filteredGames = useMemo(() => {
    let results = GAMES;

    if (search.trim()) {
      results = results.filter(g =>
        g.name.toLowerCase().includes(search.toLowerCase()) ||
        g.tag.toLowerCase().includes(search.toLowerCase()),
      );
    }

    switch (activeFilter) {
      case 'online':
        results = results.filter(g => g.mode === 'online' || g.mode === 'both');
        break;
      case 'local':
        results = results.filter(g => g.mode === 'local' || g.mode === 'both');
        break;
      case 'hot':
        results = results.filter(g => g.hot);
        break;
      case 'new':
        results = results.filter(g => g.new);
        break;
    }

    if (playerFilter !== 'Any') {
      const minPlayers = parseInt(playerFilter, 10);
      results = results.filter(g => {
        const maxP = parseInt(g.players.split('–')[1] || '999', 10);
        return maxP >= minPlayers;
      });
    }

    return results;
  }, [search, activeFilter, playerFilter]);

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
        <View style={styles.titleRow}>
          <Text style={styles.title}>Game Catalog</Text>
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => {}}
            activeOpacity={0.7}>
            <Icon name="filter" size={18} color={Colors.fg2} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <Icon name="search" size={18} color={Colors.fg3} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search games..."
            placeholderTextColor={Colors.fg3}
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')} activeOpacity={0.7}>
              <Icon name="x" size={16} color={Colors.fg3} />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipsScroll}
          contentContainerStyle={styles.chipsContent}>
          {FILTER_CHIPS.map(chip => (
            <TouchableOpacity
              key={chip.id}
              onPress={() => setActiveFilter(chip.id)}
              style={[styles.chip, activeFilter === chip.id && styles.chipActive]}
              activeOpacity={0.7}>
              <Text style={[styles.chipText, activeFilter === chip.id && styles.chipTextActive]}>
                {chip.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Player count chips */}
        <View style={styles.playerChipsRow}>
          <Icon name="users" size={14} color={Colors.fg3} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.playerChipsContent}>
            {PLAYER_CHIPS.map(p => (
              <TouchableOpacity
                key={p}
                onPress={() => setPlayerFilter(p)}
                style={[styles.playerChip, playerFilter === p && styles.playerChipActive]}
                activeOpacity={0.7}>
                <Text style={[styles.playerChipText, playerFilter === p && styles.playerChipTextActive]}>
                  {p}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Packs */}
        <View style={styles.packsSection}>
          <Text style={styles.sectionTitle}>Content Packs</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {PACKS.map(pack => (
              <TouchableOpacity key={pack.id} activeOpacity={0.8}>
                <GlassCard
                  style={[styles.packCard, { borderLeftColor: pack.color }]}
                  accentColor={pack.color}
                  padding={14}>
                  <Text style={styles.packEmoji}>{pack.emoji}</Text>
                  <Text style={styles.packName}>{pack.name}</Text>
                  <Text style={styles.packDesc}>{pack.desc}</Text>
                  <View style={[styles.packChip, { backgroundColor: pack.color + '20' }]}>
                    <Text style={[styles.packChipText, { color: pack.color }]}>Premium</Text>
                  </View>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Results count */}
        <View style={styles.resultsRow}>
          <Text style={styles.resultsText}>
            {filteredGames.length} game{filteredGames.length !== 1 ? 's' : ''}
          </Text>
        </View>

        {/* Game grid */}
        {filteredGames.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🎮</Text>
            <Text style={styles.emptyTitle}>No games found</Text>
            <Text style={styles.emptySubtitle}>Try changing your search or filters</Text>
          </View>
        ) : (
          <View style={styles.gameGrid}>
            {filteredGames.map((game, i) => (
              <View
                key={game.id}
                style={[styles.gameTileWrapper, i % 2 === 0 ? { marginRight: 6 } : { marginLeft: 6 }]}>
                <GameTile
                  game={game}
                  onPress={g => (navigation as any).navigate('GameDetail', { gameId: g.id })}
                  width={TILE_WIDTH}
                />
              </View>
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.fg1, letterSpacing: -0.5 },
  filterBtn: {
    width: 40,
    height: 40,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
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
    marginBottom: 12,
  },
  searchInput: { flex: 1, fontSize: FontSize.md, color: Colors.fg1 },
  chipsScroll: { marginHorizontal: -Spacing.xl, marginBottom: 10 },
  chipsContent: { paddingHorizontal: Spacing.xl, gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radius.full,
    backgroundColor: Colors.bgSurface,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  chipActive: {
    backgroundColor: Colors.orb + '20',
    borderColor: Colors.orb + '60',
  },
  chipText: { fontSize: FontSize.sm, color: Colors.fg2, fontWeight: FontWeight.medium },
  chipTextActive: { color: Colors.orb, fontWeight: FontWeight.semibold },
  playerChipsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 },
  playerChipsContent: { gap: 6 },
  playerChip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radius.full,
    backgroundColor: Colors.bgSurface,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  playerChipActive: {
    backgroundColor: Colors.gold + '20',
    borderColor: Colors.gold + '60',
  },
  playerChipText: { fontSize: FontSize.xs, color: Colors.fg3, fontWeight: FontWeight.medium },
  playerChipTextActive: { color: Colors.gold, fontWeight: FontWeight.semibold },
  packsSection: { marginBottom: 24, gap: 12 },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  packCard: {
    width: 140,
    marginRight: 10,
    borderLeftWidth: 3,
    gap: 4,
  },
  packEmoji: { fontSize: 24 },
  packName: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, color: Colors.fg1, marginTop: 2 },
  packDesc: { fontSize: FontSize.xs, color: Colors.fg2 },
  packChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    marginTop: 4,
  },
  packChipText: { fontSize: 10, fontWeight: FontWeight.semibold },
  resultsRow: { marginBottom: 12 },
  resultsText: { fontSize: FontSize.sm, color: Colors.fg3 },
  gameGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  gameTileWrapper: { width: TILE_WIDTH, marginBottom: 12 },
  emptyState: { alignItems: 'center', paddingVertical: 60, gap: 12 },
  emptyEmoji: { fontSize: 48 },
  emptyTitle: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.fg1 },
  emptySubtitle: { fontSize: FontSize.md, color: Colors.fg2 },
});
