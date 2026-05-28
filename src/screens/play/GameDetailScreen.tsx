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
import { GameArt } from '../../components/GameArt';
import { GButton } from '../../components/GButton';
import { GlassCard } from '../../components/GlassCard';
import { Icon } from '../../components/Icon';
import { Avatar } from '../../components/Avatar';
import { Colors, FontSize, FontWeight, Spacing, Radius, CategoryColors } from '../../theme';
import { getGameById } from '../../data';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { FRIENDS } from '../../data';

type Props = NativeStackScreenProps<RootStackParamList, 'GameDetail'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const GameDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { gameId } = route.params;
  const game = getGameById(gameId);

  if (!game) {
    return (
      <View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ color: Colors.fg1 }}>Game not found</Text>
      </View>
    );
  }

  const catColor = CategoryColors[game.cat] || Colors.orb;
  const onlineFriends = FRIENDS.filter(f => f.status !== 'offline').slice(0, 4);

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Back button (floating) */}
      <TouchableOpacity
        style={[styles.backBtn, { top: insets.top + 12 }]}
        onPress={() => navigation.goBack()}
        activeOpacity={0.8}>
        <Icon name="arrowLeft" size={22} color={Colors.fg1} />
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        {/* Hero art */}
        <View style={styles.hero}>
          <GameArt category={game.cat} width={SCREEN_WIDTH} height={240} />
          <LinearGradient
            colors={['transparent', Colors.bgVoid]}
            style={styles.heroFade}
            pointerEvents="none"
          />
          {/* Category badge */}
          <View style={[styles.catBadge, { backgroundColor: catColor + '25', borderColor: catColor + '60' }]}>
            <Text style={[styles.catText, { color: catColor }]}>{game.tag}</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title row */}
          <View style={styles.titleSection}>
            <View style={styles.titleRow}>
              <Text style={styles.title}>{game.name}</Text>
              {game.hot && <Text style={styles.hotBadge}>🔥 HOT</Text>}
              {game.new && <Text style={styles.newBadge}>✨ NEW</Text>}
            </View>
            <Text style={styles.description}>{game.description}</Text>

            {/* Meta chips */}
            <View style={styles.metaRow}>
              <View style={styles.metaChip}>
                <Icon name="users" size={14} color={Colors.fg2} />
                <Text style={styles.metaText}>{game.players} players</Text>
              </View>
              <View style={styles.metaChip}>
                <Icon name="clock" size={14} color={Colors.fg2} />
                <Text style={styles.metaText}>{game.minutes} min</Text>
              </View>
              <View style={[styles.metaChip, { backgroundColor: catColor + '15', borderColor: catColor + '40' }]}>
                <Text style={[styles.metaText, { color: catColor }]}>
                  {game.mode === 'both' ? 'Online & Local' : game.mode === 'online' ? 'Online' : 'Pass & Play'}
                </Text>
              </View>
            </View>
          </View>

          {/* How it works */}
          {game.howItWorks && (
            <GlassCard style={styles.howCard}>
              <Text style={styles.sectionTitle}>How it works</Text>
              {game.howItWorks.map((step, i) => (
                <View key={i} style={styles.stepRow}>
                  <View style={[styles.stepNumber, { backgroundColor: catColor + '20', borderColor: catColor + '40' }]}>
                    <Text style={[styles.stepNumText, { color: catColor }]}>{i + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}
            </GlassCard>
          )}

          {/* Mode cards */}
          <View style={styles.modeSection}>
            <Text style={styles.sectionTitle}>Choose mode</Text>
            <View style={styles.modeCards}>
              {(game.mode === 'online' || game.mode === 'both') && (
                <GlassCard style={styles.modeCard} padding={16}>
                  <Icon name="globe" size={28} color={Colors.orb} />
                  <Text style={styles.modeName}>Online</Text>
                  <Text style={styles.modeDesc}>Play with friends anywhere in the world</Text>
                  <View style={styles.friendsPreview}>
                    {onlineFriends.map((f, i) => (
                      <View key={f.id} style={[styles.friendAvatar, { left: i * 18, zIndex: 10 - i }]}>
                        <Avatar name={f.displayName} size={28} color={f.avatarColor} />
                      </View>
                    ))}
                  </View>
                  <Text style={styles.friendCount}>{onlineFriends.length} friends online</Text>
                </GlassCard>
              )}
              {(game.mode === 'local' || game.mode === 'both') && (
                <GlassCard style={styles.modeCard} padding={16}>
                  <Icon name="users" size={28} color={Colors.gold} />
                  <Text style={styles.modeName}>Pass & Play</Text>
                  <Text style={styles.modeDesc}>Take turns on the same device</Text>
                  <Text style={styles.modeDesc} />
                  <Text style={styles.friendCount}>Perfect for in-person parties</Text>
                </GlassCard>
              )}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Fixed bottom CTAs */}
      <View style={[styles.bottomCTA, { paddingBottom: insets.bottom + 16 }]}>
        <GButton
          label="Create Room"
          onPress={() => navigation.navigate('Lobby', { gameId: game.id })}
          variant="primary"
          size="lg"
          style={{ flex: 1 }}
        />
        <GButton
          label="Join Room"
          onPress={() => navigation.navigate('JoinRoom')}
          variant="orb"
          size="lg"
          style={{ flex: 1 }}
        />
      </View>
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
  hero: { position: 'relative', height: 240 },
  heroFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  catBadge: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  catText: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold },
  content: { paddingHorizontal: Spacing.xl, gap: 24, paddingBottom: 100 },
  titleSection: { gap: 10, marginTop: 8 },
  titleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
  title: { fontSize: 32, fontWeight: FontWeight.extrabold, color: Colors.fg1, letterSpacing: -0.8 },
  hotBadge: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, color: Colors.loss },
  newBadge: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, color: Colors.orb },
  description: { fontSize: FontSize.md, color: Colors.fg2, lineHeight: 24 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  metaText: { fontSize: FontSize.sm, color: Colors.fg2, fontWeight: FontWeight.medium },
  howCard: { gap: 14 },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    flexShrink: 0,
  },
  stepNumText: { fontSize: FontSize.sm, fontWeight: FontWeight.bold },
  stepText: { flex: 1, fontSize: FontSize.md, color: Colors.fg2, lineHeight: 22, paddingTop: 3 },
  modeSection: { gap: 12 },
  modeCards: { flexDirection: 'row', gap: 12 },
  modeCard: { flex: 1, gap: 6 },
  modeName: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.fg1 },
  modeDesc: { fontSize: FontSize.xs, color: Colors.fg2, lineHeight: 18 },
  friendsPreview: { flexDirection: 'row', marginTop: 4, height: 28, position: 'relative', width: 80 },
  friendAvatar: { position: 'absolute' },
  friendCount: { fontSize: FontSize.xs, color: Colors.fg3, marginTop: 2 },
  bottomCTA: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: Spacing.xl,
    paddingTop: 16,
    backgroundColor: Colors.bgVoid + 'E0',
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
});
