import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Animated,
  PanResponder,
  ScrollView,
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

type Props = NativeStackScreenProps<RootStackParamList, 'ImposterGame'>;

type Phase = 'reveal' | 'discuss' | 'vote' | 'result';

const GAME_WORD = 'Coffee Shop';
const IS_IMPOSTER = false;

const PLAYERS = [
  { id: 'me', name: 'Player One', eliminated: false, votes: 0 },
  { id: '1', name: 'Alex G', eliminated: false, votes: 2 },
  { id: '2', name: 'Maya P', eliminated: false, votes: 1 },
  { id: '3', name: 'Zach', eliminated: false, votes: 0 },
  { id: '4', name: 'Sara J', eliminated: true, votes: 3 },
];

const HINTS = [
  { id: '1', player: 'Alex G', hint: 'warm' },
  { id: '2', player: 'Maya P', hint: 'social' },
  { id: '3', player: 'Zach', hint: 'morning ritual' },
  { id: '4', player: 'Sara J', hint: 'aromatic' },
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const ImposterGameScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { phase: initialPhase } = route.params;
  const [phase, setPhase] = useState<Phase>(initialPhase as Phase || 'reveal');
  const [revealed, setRevealed] = useState(false);
  const [holdProgress] = useState(new Animated.Value(0));
  const [timer, setTimer] = useState(90);
  const [selectedVote, setSelectedVote] = useState<string | null>(null);
  const [voted, setVoted] = useState(false);
  const holdRef = useRef<any>(null);
  const revealAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (phase !== 'discuss') return;
    const interval = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          clearInterval(interval);
          setPhase('vote');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  const startHold = () => {
    holdRef.current = Animated.timing(holdProgress, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: false,
    });
    holdRef.current.start(({ finished }: { finished: boolean }) => {
      if (finished) {
        setRevealed(true);
        Animated.timing(revealAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
      }
    });
  };

  const stopHold = () => {
    if (holdRef.current) holdRef.current.stop();
    if (!revealed) {
      Animated.timing(holdProgress, { toValue: 0, duration: 200, useNativeDriver: false }).start();
    }
  };

  const handleVote = () => {
    if (!selectedVote) return;
    setVoted(true);
    setTimeout(() => setPhase('result'), 1000);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  // ── REVEAL phase ──
  if (phase === 'reveal') {
    const holdSize = holdProgress.interpolate({ inputRange: [0, 1], outputRange: [160, 180] });
    const holdBg = holdProgress.interpolate({
      inputRange: [0, 1],
      outputRange: ['rgba(78,235,200,0.1)', 'rgba(78,235,200,0.4)'],
    });

    return (
      <LinearGradient colors={[Colors.bgVoid, '#061828']} style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={[styles.phaseContent, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 32 }]}>
          <Text style={styles.phaseLabel}>YOUR ROLE</Text>
          <Text style={styles.revealTitle}>Hold to reveal</Text>
          <Text style={styles.revealHint}>Keep holding until the card flips</Text>

          {/* Hold button */}
          <TouchableOpacity
            onPressIn={startHold}
            onPressOut={stopHold}
            activeOpacity={1}
            style={styles.holdBtnWrap}>
            <Animated.View
              style={[
                styles.holdBtn,
                { width: holdSize, height: holdSize, borderRadius: 90, backgroundColor: holdBg },
              ]}>
              {!revealed ? (
                <>
                  <Icon name="fingerprint" size={48} color={Colors.orb} />
                  <Text style={styles.holdLabel}>Hold</Text>
                </>
              ) : null}
            </Animated.View>
          </TouchableOpacity>

          {/* Reveal card */}
          {revealed && (
            <Animated.View style={[styles.revealCard, { opacity: revealAnim }]}>
              <GlassCard style={styles.roleCard} accentColor={IS_IMPOSTER ? Colors.loss : Colors.orb} padding={28}>
                <View style={styles.roleContent}>
                  <Text style={styles.roleEmoji}>{IS_IMPOSTER ? '🕵️' : '👤'}</Text>
                  <Text style={[styles.roleTitle, { color: IS_IMPOSTER ? Colors.loss : Colors.orb }]}>
                    {IS_IMPOSTER ? 'You are the Imposter!' : 'You are a Crewmate'}
                  </Text>
                  {!IS_IMPOSTER && (
                    <>
                      <Text style={styles.wordLabel}>Your word is</Text>
                      <Text style={styles.wordText}>{GAME_WORD}</Text>
                    </>
                  )}
                  {IS_IMPOSTER && (
                    <Text style={styles.roleDesc}>
                      Blend in, give clues, don't get caught. Try to guess the word!
                    </Text>
                  )}
                </View>
              </GlassCard>
              <GButton
                label="Ready — Start Game"
                onPress={() => setPhase('discuss')}
                variant={IS_IMPOSTER ? 'danger' : 'primary'}
                size="lg"
                fullWidth
              />
            </Animated.View>
          )}

          {/* Progress ring */}
          {!revealed && (
            <Animated.View style={styles.holdProgressRing}>
              <Animated.View
                style={[
                  styles.holdProgressFill,
                  {
                    width: holdProgress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
                    backgroundColor: Colors.orb,
                  },
                ]}
              />
            </Animated.View>
          )}
        </View>
      </LinearGradient>
    );
  }

  // ── DISCUSS phase ──
  if (phase === 'discuss') {
    const timerColor = timer < 20 ? Colors.loss : timer < 40 ? Colors.warning : Colors.orb;
    return (
      <LinearGradient colors={[Colors.bgVoid, '#061828']} style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={[styles.discussContainer, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 24 }]}>
          {/* Timer */}
          <View style={[styles.timerBadge, { borderColor: timerColor + '60' }]}>
            <Icon name="clock" size={16} color={timerColor} />
            <Text style={[styles.timerText, { color: timerColor }]}>{formatTime(timer)}</Text>
          </View>

          <Text style={styles.discussTitle}>Discussion Phase</Text>
          <Text style={styles.discussSubtitle}>Give one-word hints. Find the imposter!</Text>

          {/* Active speaker */}
          <View style={styles.speakerRing}>
            <LinearGradient
              colors={[Colors.orb, Colors.orbMid]}
              style={styles.speakerGrad}>
              <Avatar name="Alex G" size={64} />
            </LinearGradient>
            <Text style={styles.speakerName}>Alex G is speaking...</Text>
          </View>

          {/* Hint log */}
          <GlassCard style={styles.hintLog} padding={0}>
            <Text style={styles.hintLogTitle}>Hints given</Text>
            {HINTS.map(h => (
              <View key={h.id} style={styles.hintRow}>
                <Avatar name={h.player} size={28} />
                <Text style={styles.hintPlayer}>{h.player}</Text>
                <Text style={styles.hintWord}>"{h.hint}"</Text>
              </View>
            ))}
          </GlassCard>

          {/* Call vote CTA */}
          <GButton
            label="Call a Vote"
            onPress={() => setPhase('vote')}
            variant="danger"
            size="lg"
            fullWidth
          />
        </View>
      </LinearGradient>
    );
  }

  // ── VOTE phase ──
  if (phase === 'vote') {
    return (
      <LinearGradient colors={[Colors.bgVoid, '#061828']} style={styles.container}>
        <StatusBar barStyle="light-content" />
        <ScrollView
          contentContainerStyle={[
            styles.voteContainer,
            { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 },
          ]}>
          <Text style={styles.voteTitle}>Vote the Imposter</Text>
          <Text style={styles.voteSubtitle}>Tap to select, then lock in your vote</Text>

          <View style={styles.voteGrid}>
            {PLAYERS.filter(p => !p.eliminated).map(player => (
              <TouchableOpacity
                key={player.id}
                onPress={() => !voted && setSelectedVote(player.id)}
                style={[
                  styles.voteCard,
                  selectedVote === player.id && styles.voteCardSelected,
                  player.id === 'me' && styles.voteCardMe,
                ]}
                disabled={voted || player.id === 'me'}
                activeOpacity={0.8}>
                <Avatar name={player.name} size={52} status="online" />
                <Text style={styles.votePlayerName}>{player.id === 'me' ? 'You' : player.name}</Text>
                {player.votes > 0 && (
                  <View style={styles.voteCountBadge}>
                    <Text style={styles.voteCount}>{player.votes}</Text>
                  </View>
                )}
                {selectedVote === player.id && (
                  <View style={styles.voteCheck}>
                    <Icon name="check" size={14} color={Colors.bgVoid} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>

          <GButton
            label={voted ? 'Vote cast!' : 'Lock In Vote'}
            onPress={handleVote}
            variant="danger"
            size="lg"
            fullWidth
            disabled={!selectedVote || voted}
          />
        </ScrollView>
      </LinearGradient>
    );
  }

  // ── RESULT phase ──
  const win = !IS_IMPOSTER;
  return (
    <LinearGradient
      colors={win ? [Colors.bgVoid, Colors.orbDeep + '30'] : [Colors.bgVoid, Colors.loss + '20']}
      style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.resultContainer, { paddingTop: insets.top + 32, paddingBottom: insets.bottom + 32 }]}>
        <Text style={styles.resultEmoji}>{win ? '🎉' : '😤'}</Text>
        <Text style={[styles.resultTitle, { color: win ? Colors.gain : Colors.loss }]}>
          {win ? 'You Win!' : 'Busted!'}
        </Text>
        <Text style={styles.resultSubtitle}>
          {win ? 'The imposter was caught!' : 'The crewmates found you'}
        </Text>

        {/* Imposter reveal */}
        <GlassCard style={styles.imposterReveal} accentColor={Colors.loss} padding={20}>
          <Text style={styles.imposterLabel}>The Imposter was</Text>
          <Avatar name="Sara J" size={64} />
          <Text style={styles.imposterName}>Sara J</Text>
          <Text style={styles.imposterWord}>The word was: <Text style={{ color: Colors.orb }}>{GAME_WORD}</Text></Text>
        </GlassCard>

        {/* Score row */}
        <View style={styles.scoreRow}>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreValue}>{win ? '+120' : '+40'}</Text>
            <Text style={styles.scoreLabel}>XP Earned</Text>
          </View>
          <View style={styles.scoreDivider} />
          <View style={styles.scoreItem}>
            <Text style={styles.scoreValue}>🥇 2nd</Text>
            <Text style={styles.scoreLabel}>Your rank</Text>
          </View>
          <View style={styles.scoreDivider} />
          <View style={styles.scoreItem}>
            <Text style={styles.scoreValue}>{win ? '+25' : '+8'}</Text>
            <Text style={styles.scoreLabel}>Goz coins</Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.resultActions}>
          <GButton
            label="Back to Lobby"
            onPress={() => navigation.replace('Lobby', { gameId: 'imposter' })}
            variant="orb"
            size="lg"
            fullWidth
          />
          <GButton
            label="Leave Room"
            onPress={() => navigation.popToTop()}
            variant="ghost"
            size="lg"
            fullWidth
          />
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  // Reveal styles
  phaseContent: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    gap: 20,
  },
  phaseLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.orb,
    letterSpacing: 2,
  },
  revealTitle: { fontSize: 28, fontWeight: FontWeight.bold, color: Colors.fg1, letterSpacing: -0.5 },
  revealHint: { fontSize: FontSize.md, color: Colors.fg2 },
  holdBtnWrap: { marginTop: 20 },
  holdBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.orb + '40',
    gap: 8,
  },
  holdLabel: { fontSize: FontSize.md, color: Colors.orb, fontWeight: FontWeight.semibold },
  revealCard: { width: '100%', gap: 16 },
  roleCard: { alignItems: 'center' },
  roleContent: { alignItems: 'center', gap: 10 },
  roleEmoji: { fontSize: 48 },
  roleTitle: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, textAlign: 'center' },
  wordLabel: { fontSize: FontSize.sm, color: Colors.fg2, marginTop: 4 },
  wordText: { fontSize: 28, fontWeight: FontWeight.extrabold, color: Colors.fg1 },
  roleDesc: { fontSize: FontSize.md, color: Colors.fg2, textAlign: 'center', lineHeight: 22 },
  holdProgressRing: {
    width: 160,
    height: 6,
    backgroundColor: Colors.bgSurface,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 16,
  },
  holdProgressFill: { height: 6, borderRadius: 3 },
  // Discuss styles
  discussContainer: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    gap: 18,
    alignItems: 'center',
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    backgroundColor: Colors.bgSurface,
  },
  timerText: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, fontFamily: 'Courier' },
  discussTitle: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.fg1, letterSpacing: -0.5 },
  discussSubtitle: { fontSize: FontSize.md, color: Colors.fg2, textAlign: 'center' },
  speakerRing: { alignItems: 'center', gap: 10 },
  speakerGrad: {
    padding: 3,
    borderRadius: 40,
  },
  speakerName: { fontSize: FontSize.sm, color: Colors.fg2 },
  hintLog: { width: '100%', gap: 0 },
  hintLogTitle: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.fg1, padding: 14, paddingBottom: 8 },
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  hintPlayer: { fontSize: FontSize.sm, color: Colors.fg2, flex: 1 },
  hintWord: { fontSize: FontSize.md, color: Colors.orb, fontWeight: FontWeight.semibold },
  // Vote styles
  voteContainer: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xl,
    gap: 20,
  },
  voteTitle: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.fg1, letterSpacing: -0.5 },
  voteSubtitle: { fontSize: FontSize.md, color: Colors.fg2 },
  voteGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  voteCard: {
    width: (Dimensions.get('window').width - 64) / 2,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    borderColor: Colors.borderDefault,
    padding: 16,
    alignItems: 'center',
    gap: 8,
    position: 'relative',
  },
  voteCardSelected: {
    borderColor: Colors.loss,
    backgroundColor: Colors.loss + '15',
  },
  voteCardMe: { opacity: 0.4 },
  votePlayerName: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold, color: Colors.fg1 },
  voteCountBadge: {
    backgroundColor: Colors.warning + '30',
    borderRadius: Radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  voteCount: { fontSize: FontSize.xs, color: Colors.warning, fontWeight: FontWeight.bold },
  voteCheck: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.loss,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Result styles
  resultContainer: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    gap: 20,
  },
  resultEmoji: { fontSize: 64 },
  resultTitle: { fontSize: 40, fontWeight: FontWeight.extrabold, letterSpacing: -1 },
  resultSubtitle: { fontSize: FontSize.md, color: Colors.fg2 },
  imposterReveal: { width: '100%', alignItems: 'center', gap: 8 },
  imposterLabel: { fontSize: FontSize.sm, color: Colors.fg3, letterSpacing: 0.5 },
  imposterName: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.fg1 },
  imposterWord: { fontSize: FontSize.md, color: Colors.fg2 },
  scoreRow: {
    flexDirection: 'row',
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    overflow: 'hidden',
    width: '100%',
  },
  scoreItem: { flex: 1, alignItems: 'center', paddingVertical: 16, gap: 4 },
  scoreValue: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.fg1 },
  scoreLabel: { fontSize: FontSize.xs, color: Colors.fg3 },
  scoreDivider: { width: 1, backgroundColor: Colors.borderSubtle },
  resultActions: { width: '100%', gap: 10 },
});
