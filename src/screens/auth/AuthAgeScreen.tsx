import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Icon } from '../../components/Icon';
import { GButton } from '../../components/GButton';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'AuthAge'>;

export const AuthAgeScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [year, setYear] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const dayRef = useRef<TextInput>(null);
  const yearRef = useRef<TextInput>(null);

  const validateAge = (): boolean => {
    const m = parseInt(month, 10);
    const d = parseInt(day, 10);
    const y = parseInt(year, 10);

    if (!m || !d || !y || m > 12 || d > 31 || y < 1900) {
      setError('Please enter a valid date of birth');
      return false;
    }

    const birthDate = new Date(y, m - 1, d);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const actualAge = monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ? age - 1
      : age;

    if (actualAge < 13) {
      setError('You must be at least 13 years old to use Gozmo');
      return false;
    }

    setError('');
    return true;
  };

  const handleContinue = () => {
    if (!validateAge()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('AuthUsername');
    }, 500);
  };

  const isComplete = month.length >= 1 && day.length >= 1 && year.length === 4;

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <View style={[styles.content, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32 }]}>
          {/* Back */}
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
            <Icon name="arrowLeft" size={22} color={Colors.fg1} />
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.emoji}>🎂</Text>
            <Text style={styles.title}>When's your birthday?</Text>
            <Text style={styles.subtitle}>
              We use this to keep Gozmo safe and age-appropriate for everyone
            </Text>
          </View>

          {/* Date fields */}
          <View style={styles.dateRow}>
            {/* Month */}
            <View style={styles.fieldWrap}>
              <Text style={styles.fieldLabel}>MM</Text>
              <TextInput
                style={[styles.dateInput, month.length > 0 && styles.dateInputFilled]}
                placeholder="MM"
                placeholderTextColor={Colors.fg3}
                value={month}
                onChangeText={t => {
                  const cleaned = t.replace(/\D/g, '').slice(0, 2);
                  setMonth(cleaned);
                  setError('');
                  if (cleaned.length === 2) dayRef.current?.focus();
                }}
                keyboardType="number-pad"
                maxLength={2}
                returnKeyType="next"
                textAlign="center"
                autoFocus
              />
            </View>

            <Text style={styles.dateSep}>/</Text>

            {/* Day */}
            <View style={styles.fieldWrap}>
              <Text style={styles.fieldLabel}>DD</Text>
              <TextInput
                ref={dayRef}
                style={[styles.dateInput, day.length > 0 && styles.dateInputFilled]}
                placeholder="DD"
                placeholderTextColor={Colors.fg3}
                value={day}
                onChangeText={t => {
                  const cleaned = t.replace(/\D/g, '').slice(0, 2);
                  setDay(cleaned);
                  setError('');
                  if (cleaned.length === 2) yearRef.current?.focus();
                }}
                keyboardType="number-pad"
                maxLength={2}
                textAlign="center"
              />
            </View>

            <Text style={styles.dateSep}>/</Text>

            {/* Year */}
            <View style={[styles.fieldWrap, { flex: 2 }]}>
              <Text style={styles.fieldLabel}>YYYY</Text>
              <TextInput
                ref={yearRef}
                style={[styles.dateInput, year.length === 4 && styles.dateInputFilled]}
                placeholder="YYYY"
                placeholderTextColor={Colors.fg3}
                value={year}
                onChangeText={t => {
                  const cleaned = t.replace(/\D/g, '').slice(0, 4);
                  setYear(cleaned);
                  setError('');
                }}
                keyboardType="number-pad"
                maxLength={4}
                textAlign="center"
              />
            </View>
          </View>

          {/* Error */}
          {error ? (
            <View style={styles.errorRow}>
              <Icon name="x" size={14} color={Colors.loss} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* Privacy note */}
          <View style={styles.privacyRow}>
            <Icon name="lock" size={14} color={Colors.fg3} />
            <Text style={styles.privacyText}>
              Your birthday is never shown to other players
            </Text>
          </View>

          {/* CTA */}
          <View style={styles.cta}>
            <GButton
              label="Continue"
              onPress={handleContinue}
              variant="primary"
              size="lg"
              fullWidth
              disabled={!isComplete}
              loading={loading}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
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
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  header: { gap: 10, alignItems: 'center' },
  emoji: { fontSize: 48 },
  title: {
    fontSize: 28,
    fontWeight: FontWeight.bold,
    color: Colors.fg1,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.fg2,
    lineHeight: 22,
    textAlign: 'center',
    maxWidth: 300,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    marginTop: 8,
  },
  fieldWrap: {
    flex: 1,
    gap: 6,
    alignItems: 'center',
  },
  fieldLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.fg3,
    letterSpacing: 1,
  },
  dateInput: {
    width: '100%',
    height: 64,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    borderColor: Colors.borderDefault,
    fontSize: 24,
    fontWeight: FontWeight.bold,
    color: Colors.fg1,
  },
  dateInputFilled: {
    borderColor: Colors.orb + '60',
    backgroundColor: Colors.orb + '08',
  },
  dateSep: {
    fontSize: 28,
    color: Colors.fg3,
    marginBottom: 8,
    fontWeight: FontWeight.bold,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.loss + '15',
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.loss + '30',
  },
  errorText: {
    fontSize: FontSize.sm,
    color: Colors.loss,
    flex: 1,
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    justifyContent: 'center',
  },
  privacyText: {
    fontSize: FontSize.sm,
    color: Colors.fg3,
  },
  cta: { marginTop: 'auto' as any },
});
