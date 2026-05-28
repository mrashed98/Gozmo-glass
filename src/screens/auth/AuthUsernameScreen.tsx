import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Icon } from '../../components/Icon';
import { GButton } from '../../components/GButton';
import { Avatar } from '../../components/Avatar';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'AuthUsername'>;

const AVATAR_COLORS = [
  '#4EEBC8', '#F7C44A', '#F87171', '#20C997',
  '#8B5CF6', '#3B82F6', '#EC4899', '#34D399',
];

const TAKEN_USERNAMES = ['gozmo', 'admin', 'player1', 'superstar'];

export const AuthUsernameScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState('');
  const [selectedColor, setSelectedColor] = useState(AVATAR_COLORS[0]);
  const [checking, setChecking] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (username.length < 3) {
      setAvailable(null);
      return;
    }
    setChecking(true);
    const timer = setTimeout(() => {
      setChecking(false);
      setAvailable(!TAKEN_USERNAMES.includes(username.toLowerCase()));
    }, 700);
    return () => clearTimeout(timer);
  }, [username]);

  const isValid = username.length >= 3 && available === true;

  const handleContinue = () => {
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Main');
    }, 600);
  };

  const getStatusIcon = () => {
    if (username.length < 3) return null;
    if (checking) return <ActivityIndicator size="small" color={Colors.fg2} />;
    if (available === true) return <Icon name="check" size={16} color={Colors.gain} />;
    if (available === false) return <Icon name="x" size={16} color={Colors.loss} />;
    return null;
  };

  const getStatusText = () => {
    if (username.length < 3) return null;
    if (checking) return null;
    if (available === true) return { text: '@' + username + ' is available!', color: Colors.gain };
    if (available === false) return { text: '@' + username + ' is taken', color: Colors.loss };
    return null;
  };

  const statusText = getStatusText();

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32 },
          ]}
          keyboardShouldPersistTaps="handled">
          {/* Back */}
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
            <Icon name="arrowLeft" size={22} color={Colors.fg1} />
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Pick your handle</Text>
            <Text style={styles.subtitle}>
              This is how other players will find and know you
            </Text>
          </View>

          {/* Avatar preview */}
          <View style={styles.avatarPreview}>
            <Avatar
              name={username || '?'}
              size={80}
              color={selectedColor}
            />
            {username.length > 0 && (
              <View style={styles.avatarInfo}>
                <Text style={styles.avatarName}>{username}</Text>
                <Text style={styles.avatarHandle}>@{username.toLowerCase()}</Text>
              </View>
            )}
          </View>

          {/* Username input */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Username</Text>
            <View style={[
              styles.inputWrapper,
              available === true && styles.inputValid,
              available === false && styles.inputInvalid,
            ]}>
              <Text style={styles.atSymbol}>@</Text>
              <TextInput
                style={styles.input}
                placeholder="your_handle"
                placeholderTextColor={Colors.fg3}
                value={username}
                onChangeText={t => {
                  const cleaned = t.replace(/[^a-zA-Z0-9_]/g, '').toLowerCase().slice(0, 20);
                  setUsername(cleaned);
                }}
                autoCapitalize="none"
                autoCorrect={false}
                autoFocus
              />
              {getStatusIcon()}
            </View>
            {statusText && (
              <Text style={[styles.statusText, { color: statusText.color }]}>{statusText.text}</Text>
            )}
            <Text style={styles.hint}>Letters, numbers, and underscores only · 3–20 chars</Text>
          </View>

          {/* Color picker */}
          <View style={styles.colorSection}>
            <Text style={styles.label}>Avatar color</Text>
            <View style={styles.colorGrid}>
              {AVATAR_COLORS.map(color => (
                <TouchableOpacity
                  key={color}
                  onPress={() => setSelectedColor(color)}
                  activeOpacity={0.8}
                  style={[
                    styles.colorSwatch,
                    { backgroundColor: color + '30', borderColor: color + '60' },
                    selectedColor === color && { borderColor: color, borderWidth: 2.5 },
                  ]}>
                  <View style={[styles.colorInner, { backgroundColor: color }]} />
                  {selectedColor === color && (
                    <View style={styles.colorCheck}>
                      <Icon name="check" size={10} color={Colors.bgVoid} />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* CTA */}
          <View style={styles.cta}>
            <GButton
              label="Create Account"
              onPress={handleContinue}
              variant="primary"
              size="lg"
              fullWidth
              disabled={!isValid}
              loading={loading}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xl,
    gap: 24,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  header: { gap: 8 },
  title: {
    fontSize: 28,
    fontWeight: FontWeight.bold,
    color: Colors.fg1,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.fg2,
    lineHeight: 22,
  },
  avatarPreview: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  avatarInfo: { alignItems: 'center', gap: 2 },
  avatarName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.fg1,
  },
  avatarHandle: {
    fontSize: FontSize.md,
    color: Colors.fg3,
  },
  fieldGroup: { gap: 6 },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.fg2,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: Colors.borderDefault,
  },
  inputValid: { borderColor: Colors.gain + '60' },
  inputInvalid: { borderColor: Colors.loss + '60' },
  atSymbol: {
    fontSize: FontSize.lg,
    color: Colors.fg3,
    fontWeight: FontWeight.medium,
  },
  input: {
    flex: 1,
    fontSize: FontSize.lg,
    color: Colors.fg1,
    fontWeight: FontWeight.medium,
  },
  statusText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
  },
  hint: {
    fontSize: FontSize.xs,
    color: Colors.fg3,
  },
  colorSection: { gap: 10 },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  colorSwatch: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  colorInner: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
  colorCheck: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.gain,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cta: { marginTop: 8 },
});
