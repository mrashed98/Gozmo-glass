import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Share,
  Clipboard,
  Switch,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Avatar } from '../../components/Avatar';
import { GButton } from '../../components/GButton';
import { GlassCard } from '../../components/GlassCard';
import { Icon } from '../../components/Icon';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { getGameById, FRIENDS } from '../../data';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Lobby'>;

const ROOM_CODE = 'GZM-4829';

const LOBBY_PLAYERS = [
  { id: 'me', name: 'Player One', ready: true, isHost: true },
  { id: '1', name: 'Alex G', ready: true, isHost: false },
  { id: '2', name: 'Maya P', ready: false, isHost: false },
  { id: '3', name: 'Zach', ready: true, isHost: false },
  { id: '4', name: 'Sara J', ready: false, isHost: false },
];

export const LobbyScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { gameId } = route.params;
  const game = getGameById(gameId);
  const [spectatorsEnabled, setSpectatorsEnabled] = useState(false);
  const [roundCount, setRoundCount] = useState(3);
  const [timeLimit, setTimeLimit] = useState(90);
  const readyCount = LOBBY_PLAYERS.filter(p => p.ready).length;

  const handleCopy = () => {
    Clipboard.setString(ROOM_CODE);
    Alert.alert('Copied!', 'Room code copied to clipboard');
  };

  const handleShare = () => {
    Share.share({
      message: `Join my ${game?.name || 'game'} room on Gozmo! Code: ${ROOM_CODE}`,
      title: 'Join Gozmo Room',
    });
  };

  const handleStart = () => {
    if (game?.id === 'imposter' || game?.id === 'mafia') {
      navigation.replace('ImposterGame', { gameId: gameId || 'imposter', phase: 'reveal' });
    }
  };

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 32 },
        ]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
            <Icon name="arrowLeft" size={22} color={Colors.fg1} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Game Lobby</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Now playing card */}
        <GlassCard style={styles.nowPlayingCard} accentColor={Colors.orb}>
          <View style={styles.nowPlayingRow}>
            <View>
              <Text style={styles.nowPlayingLabel}>NOW PLAYING</Text>
              <Text style={styles.nowPlayingGame}>{game?.name || 'Unknown Game'}</Text>
              <Text style={styles.nowPlayingTag}>{game?.tag}</Text>
            </View>
            <TouchableOpacity
              style={styles.changeBtn}
              onPress={() => navigation.goBack()}
              activeOpacity={0.7}>
              <Text style={styles.changeBtnText}>Change</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>

        {/* Room code */}
        <GlassCard style={styles.roomCodeCard} padding={20}>
          <Text style={styles.roomCodeLabel}>Room Code</Text>
          <Text style={styles.roomCode}>{ROOM_CODE}</Text>
          <Text style={styles.roomCodeHint}>Share this code so friends can join</Text>
          <View style={styles.codeActions}>
            <TouchableOpacity style={styles.codeActionBtn} onPress={handleCopy} activeOpacity={0.8}>
              <Icon name="copy" size={16} color={Colors.fg2} />
              <Text style={styles.codeActionText}>Copy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.codeActionBtn} onPress={handleShare} activeOpacity={0.8}>
              <Icon name="share" size={16} color={Colors.fg2} />
              <Text style={styles.codeActionText}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.codeActionBtn} onPress={() => {}} activeOpacity={0.8}>
              <Icon name="qr" size={16} color={Colors.fg2} />
              <Text style={styles.codeActionText}>QR Code</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>

        {/* Players grid */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Players</Text>
            <Text style={styles.sectionMeta}>{readyCount}/{LOBBY_PLAYERS.length} ready</Text>
          </View>
          <View style={styles.playersGrid}>
            {LOBBY_PLAYERS.map((player, i) => (
              <View key={player.id} style={styles.playerSlot}>
                <View style={styles.playerAvatarWrap}>
                  <Avatar name={player.name} size={50} status={player.id === 'me' ? 'online' : 'online'} />
                  {player.isHost && (
                    <View style={styles.hostBadge}>
                      <Text style={styles.hostBadgeText}>👑</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.playerName} numberOfLines={1}>
                  {player.id === 'me' ? 'You' : player.name.split(' ')[0]}
                </Text>
                <View style={[styles.readyBadge, { backgroundColor: player.ready ? Colors.gain + '20' : Colors.fg3 + '20' }]}>
                  <Text style={[styles.readyText, { color: player.ready ? Colors.gain : Colors.fg3 }]}>
                    {player.ready ? 'Ready' : 'Wait...'}
                  </Text>
                </View>
              </View>
            ))}
            {/* Empty slots */}
            {Array(Math.max(0, 8 - LOBBY_PLAYERS.length)).fill(0).map((_, i) => (
              <View key={`empty-${i}`} style={[styles.playerSlot, styles.emptySlot]}>
                <View style={styles.emptyAvatarCircle}>
                  <Icon name="plus" size={20} color={Colors.fg3} />
                </View>
                <Text style={styles.emptySlotText}>Empty</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Game settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <GlassCard style={styles.settingsCard} padding={0}>
            {/* Rounds */}
            <View style={[styles.settingRow, styles.settingRowBorder]}>
              <Text style={styles.settingLabel}>Rounds</Text>
              <View style={styles.stepper}>
                <TouchableOpacity
                  onPress={() => setRoundCount(Math.max(1, roundCount - 1))}
                  style={styles.stepBtn}
                  activeOpacity={0.7}>
                  <Text style={styles.stepBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.stepValue}>{roundCount}</Text>
                <TouchableOpacity
                  onPress={() => setRoundCount(Math.min(10, roundCount + 1))}
                  style={styles.stepBtn}
                  activeOpacity={0.7}>
                  <Text style={styles.stepBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* Time */}
            <View style={[styles.settingRow, styles.settingRowBorder]}>
              <Text style={styles.settingLabel}>Time limit (s)</Text>
              <View style={styles.stepper}>
                <TouchableOpacity
                  onPress={() => setTimeLimit(Math.max(30, timeLimit - 15))}
                  style={styles.stepBtn}
                  activeOpacity={0.7}>
                  <Text style={styles.stepBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.stepValue}>{timeLimit}s</Text>
                <TouchableOpacity
                  onPress={() => setTimeLimit(Math.min(300, timeLimit + 15))}
                  style={styles.stepBtn}
                  activeOpacity={0.7}>
                  <Text style={styles.stepBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* Spectators */}
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Allow Spectators</Text>
              <Switch
                value={spectatorsEnabled}
                onValueChange={setSpectatorsEnabled}
                trackColor={{ false: Colors.bgRaised, true: Colors.orb + '60' }}
                thumbColor={spectatorsEnabled ? Colors.orb : Colors.fg3}
              />
            </View>
          </GlassCard>
        </View>
      </ScrollView>

      {/* Start button */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
        <GButton
          label={`Start Game · ${readyCount}/${LOBBY_PLAYERS.length} Ready`}
          onPress={handleStart}
          variant="primary"
          size="lg"
          fullWidth
          disabled={readyCount < 2}
        />
      </View>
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
  headerTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  nowPlayingCard: { marginBottom: 14 },
  nowPlayingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  nowPlayingLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, color: Colors.orb, letterSpacing: 1 },
  nowPlayingGame: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.fg1, marginTop: 2 },
  nowPlayingTag: { fontSize: FontSize.sm, color: Colors.fg2 },
  changeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: Colors.bgRaised,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  changeBtnText: { fontSize: FontSize.sm, color: Colors.fg2, fontWeight: FontWeight.medium },
  roomCodeCard: { marginBottom: 20, alignItems: 'center', gap: 6 },
  roomCodeLabel: { fontSize: FontSize.sm, color: Colors.fg3, fontWeight: FontWeight.semibold, letterSpacing: 1 },
  roomCode: {
    fontSize: 36,
    fontWeight: FontWeight.extrabold,
    color: Colors.orb,
    letterSpacing: 4,
    fontFamily: 'Courier',
  },
  roomCodeHint: { fontSize: FontSize.sm, color: Colors.fg3 },
  codeActions: { flexDirection: 'row', gap: 8, marginTop: 8 },
  codeActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.bgRaised,
    borderRadius: Radius.md,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  codeActionText: { fontSize: FontSize.sm, color: Colors.fg2 },
  section: { marginBottom: 20 },
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  sectionMeta: { fontSize: FontSize.sm, color: Colors.fg3 },
  playersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  playerSlot: { width: '22%', alignItems: 'center', gap: 5 },
  playerAvatarWrap: { position: 'relative' },
  hostBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hostBadgeText: { fontSize: 12 },
  playerName: { fontSize: FontSize.xs, color: Colors.fg2, textAlign: 'center', fontWeight: FontWeight.medium },
  readyBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: Radius.full },
  readyText: { fontSize: 9, fontWeight: FontWeight.bold },
  emptySlot: { opacity: 0.3 },
  emptyAvatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.bgSurface,
    borderWidth: 1.5,
    borderColor: Colors.borderDefault,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptySlotText: { fontSize: FontSize.xs, color: Colors.fg3 },
  settingsCard: {},
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingRowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.borderSubtle },
  settingLabel: { fontSize: FontSize.md, color: Colors.fg1, fontWeight: FontWeight.medium },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepBtn: {
    width: 32,
    height: 32,
    backgroundColor: Colors.bgRaised,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  stepBtnText: { fontSize: 18, color: Colors.fg1, lineHeight: 22 },
  stepValue: { fontSize: FontSize.md, color: Colors.fg1, fontWeight: FontWeight.semibold, minWidth: 40, textAlign: 'center' },
  bottomBar: {
    paddingHorizontal: Spacing.xl,
    paddingTop: 16,
    backgroundColor: Colors.bgVoid + 'F0',
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
});
