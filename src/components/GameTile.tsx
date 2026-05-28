import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Game } from '../data/games';
import { GameArt } from './GameArt';
import { Colors, CategoryColors, Radius, FontSize, FontWeight } from '../theme';

interface GameTileProps {
  game: Game;
  onPress: (game: Game) => void;
  width?: number;
}

const modeLabels: Record<string, string> = {
  online: 'Online',
  local: 'Pass & Play',
  both: 'Online & Local',
};

const modeColors: Record<string, string> = {
  online: Colors.orb,
  local: Colors.gold,
  both: Colors.gain,
};

export const GameTile: React.FC<GameTileProps> = ({ game, onPress, width }) => {
  const catColor = CategoryColors[game.cat] || Colors.orb;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress(game)}
      style={[styles.tile, width ? { width } : {}]}>
      {/* Hero art */}
      <View style={[styles.artContainer, { borderBottomColor: catColor + '40' }]}>
        <GameArt category={game.cat} width={width ? width - 2 : 158} height={90} />
        {/* Category badge */}
        <View style={[styles.catBadge, { backgroundColor: catColor + '20', borderColor: catColor + '50' }]}>
          <Text style={[styles.catText, { color: catColor }]}>{game.tag}</Text>
        </View>
        {/* Hot / New badges */}
        <View style={styles.badgesRow}>
          {game.hot && (
            <View style={styles.hotBadge}>
              <Text style={styles.hotText}>🔥 HOT</Text>
            </View>
          )}
          {game.new && (
            <View style={styles.newBadge}>
              <Text style={styles.newText}>NEW</Text>
            </View>
          )}
        </View>
      </View>
      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.gameName} numberOfLines={1}>{game.name}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>👥 {game.players}</Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.metaText}>⏱ {game.minutes}m</Text>
        </View>
        <View style={[styles.modeBadge, { backgroundColor: modeColors[game.mode] + '18' }]}>
          <Text style={[styles.modeText, { color: modeColors[game.mode] }]}>
            {modeLabels[game.mode]}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  tile: {
    backgroundColor: 'rgba(255,255,255,0.045)',
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    overflow: 'hidden',
    flex: 1,
  },
  artContainer: {
    position: 'relative',
    borderBottomWidth: 1,
    overflow: 'hidden',
  },
  catBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  catText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    letterSpacing: 0.3,
  },
  badgesRow: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    gap: 4,
  },
  hotBadge: {
    backgroundColor: Colors.loss + '25',
    borderRadius: Radius.full,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: Colors.loss + '50',
  },
  hotText: {
    fontSize: 9,
    fontWeight: FontWeight.bold,
    color: Colors.loss,
  },
  newBadge: {
    backgroundColor: Colors.orb + '25',
    borderRadius: Radius.full,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: Colors.orb + '50',
  },
  newText: {
    fontSize: 9,
    fontWeight: FontWeight.bold,
    color: Colors.orb,
  },
  info: {
    padding: 12,
    gap: 4,
  },
  gameName: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.fg1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: FontSize.xs,
    color: Colors.fg2,
  },
  dot: {
    fontSize: FontSize.xs,
    color: Colors.fg3,
  },
  modeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    marginTop: 2,
  },
  modeText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
  },
});
