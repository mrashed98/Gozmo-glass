import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Icon } from '../../components/Icon';
import { GButton } from '../../components/GButton';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'JoinRoom'>;

const VALID_CODE_LENGTH = 7; // e.g. "GZM-1234"

const KEYBOARD = [
  ['G', 'Z', 'M'],
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['⌫', '0', '⏎'],
];

export const JoinRoomScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const formattedCode = (): string => {
    const raw = code.replace('-', '');
    if (raw.length <= 3) return raw;
    return raw.slice(0, 3) + '-' + raw.slice(3);
  };

  const rawCode = code.replace('-', '');

  const handleKey = (key: string) => {
    if (key === '⌫') {
      if (rawCode.length > 0) {
        setCode(rawCode.slice(0, -1));
      }
      return;
    }
    if (key === '⏎') {
      handleJoin();
      return;
    }
    if (rawCode.length >= 7) return;
    // Animate press
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.96, duration: 60, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 60, useNativeDriver: true }),
    ]).start();
    setCode(rawCode + key);
  };

  const handleJoin = () => {
    if (rawCode.length < 7) {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 12, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -12, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace('Lobby', { gameId: 'imposter' });
    }, 800);
  };

  const displayedCode = formattedCode();
  const slots = Array(7).fill('');

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.content, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 }]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
            <Icon name="arrowLeft" size={22} color={Colors.fg1} />
          </TouchableOpacity>
          <Text style={styles.title}>Join a Room</Text>
          <View style={{ width: 40 }} />
        </View>

        <Text style={styles.subtitle}>Enter the 7-character room code</Text>

        {/* Code display */}
        <Animated.View style={[styles.codeContainer, { transform: [{ translateX: shakeAnim }] }]}>
          {/* Prefix slots (GZM) */}
          {['G', 'Z', 'M'].map((_, i) => (
            <React.Fragment key={`prefix-${i}`}>
              <View style={[styles.codeSlot, rawCode.length > i && styles.codeSlotFilled]}>
                <Text style={styles.codeChar}>{rawCode[i] || ''}</Text>
                {!rawCode[i] && <View style={styles.codePlaceholder} />}
              </View>
            </React.Fragment>
          ))}
          <Text style={styles.codeDash}>-</Text>
          {/* Suffix slots (1234) */}
          {[3, 4, 5, 6].map((idx) => (
            <View key={`suffix-${idx}`} style={[styles.codeSlot, rawCode.length > idx && styles.codeSlotFilled]}>
              <Text style={styles.codeChar}>{rawCode[idx] || ''}</Text>
              {!rawCode[idx] && <View style={styles.codePlaceholder} />}
            </View>
          ))}
        </Animated.View>

        {/* Keyboard grid */}
        <View style={styles.keyboard}>
          {KEYBOARD.map((row, ri) => (
            <View key={ri} style={styles.keyRow}>
              {row.map(key => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.keyBtn,
                    key === '⏎' && styles.keyBtnEnter,
                    key === '⌫' && styles.keyBtnDelete,
                  ]}
                  onPress={() => handleKey(key)}
                  activeOpacity={0.75}>
                  <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                    {key === '⌫' ? (
                      <Icon name="arrowLeft" size={20} color={Colors.fg2} />
                    ) : key === '⏎' ? (
                      <Icon name="check" size={20} color={Colors.orb} />
                    ) : (
                      <Text style={styles.keyText}>{key}</Text>
                    )}
                  </Animated.View>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>

        {/* Paste option */}
        <TouchableOpacity style={styles.pasteBtn} onPress={() => {}} activeOpacity={0.7}>
          <Icon name="copy" size={16} color={Colors.fg3} />
          <Text style={styles.pasteBtnText}>Paste from clipboard</Text>
        </TouchableOpacity>

        {/* Join CTA */}
        <GButton
          label="Join Room"
          onPress={handleJoin}
          variant="primary"
          size="lg"
          fullWidth
          disabled={rawCode.length < 7}
          loading={loading}
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    gap: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  title: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.fg1 },
  subtitle: { fontSize: FontSize.md, color: Colors.fg2, textAlign: 'center' },
  codeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  codeSlot: {
    width: 40,
    height: 50,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeSlotFilled: {
    borderColor: Colors.orb + '70',
    backgroundColor: Colors.orb + '10',
  },
  codeChar: {
    fontSize: 22,
    fontWeight: FontWeight.extrabold,
    color: Colors.orb,
    fontFamily: 'Courier',
  },
  codePlaceholder: {
    width: 16,
    height: 2,
    backgroundColor: Colors.fg3,
    borderRadius: 1,
  },
  codeDash: {
    fontSize: 24,
    color: Colors.fg3,
    fontWeight: FontWeight.bold,
  },
  keyboard: { gap: 10 },
  keyRow: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
  keyBtn: {
    width: 88,
    height: 52,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  keyBtnEnter: {
    backgroundColor: Colors.orb + '15',
    borderColor: Colors.orb + '40',
  },
  keyBtnDelete: {
    backgroundColor: Colors.bgRaised,
  },
  keyText: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.fg1,
    fontFamily: 'Courier',
  },
  pasteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  pasteBtnText: { fontSize: FontSize.sm, color: Colors.fg3 },
});
