import React, { useState } from 'react';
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
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Icon } from '../../components/Icon';
import { GButton } from '../../components/GButton';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'AuthPhone'>;

const COUNTRY_CODES = [
  { code: '+1', flag: '🇺🇸', name: 'United States' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
];

export const AuthPhoneScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRY_CODES[0]);
  const [showPicker, setShowPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const isValid = phone.replace(/\D/g, '').length >= 10;

  const handleSend = () => {
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('AuthOTP', { phone: selectedCountry.code + phone });
    }, 1000);
  };

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32 },
          ]}
          keyboardShouldPersistTaps="handled">
          {/* Back */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            activeOpacity={0.7}>
            <Icon name="arrowLeft" size={22} color={Colors.fg1} />
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Enter your phone</Text>
            <Text style={styles.subtitle}>
              We'll send you a one-time code to verify your number
            </Text>
          </View>

          {/* Phone input */}
          <View style={styles.inputRow}>
            {/* Country code picker */}
            <TouchableOpacity
              style={styles.countryBtn}
              onPress={() => setShowPicker(!showPicker)}
              activeOpacity={0.8}>
              <Text style={styles.flag}>{selectedCountry.flag}</Text>
              <Text style={styles.countryCode}>{selectedCountry.code}</Text>
              <Icon name="chevronD" size={14} color={Colors.fg2} />
            </TouchableOpacity>

            {/* Number input */}
            <TextInput
              style={styles.phoneInput}
              placeholder="(555) 000-0000"
              placeholderTextColor={Colors.fg3}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              maxLength={15}
              autoFocus
            />
          </View>

          {/* Country picker dropdown */}
          {showPicker && (
            <View style={styles.pickerDropdown}>
              {COUNTRY_CODES.map(c => (
                <TouchableOpacity
                  key={c.code}
                  style={styles.pickerItem}
                  onPress={() => {
                    setSelectedCountry(c);
                    setShowPicker(false);
                  }}
                  activeOpacity={0.7}>
                  <Text style={styles.flag}>{c.flag}</Text>
                  <Text style={styles.pickerName}>{c.name}</Text>
                  <Text style={styles.pickerCode}>{c.code}</Text>
                  {c.code === selectedCountry.code && (
                    <Icon name="check" size={16} color={Colors.orb} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Info */}
          <View style={styles.infoRow}>
            <Icon name="lock" size={14} color={Colors.fg3} />
            <Text style={styles.infoText}>
              Your number is never shared with other players
            </Text>
          </View>

          {/* CTA */}
          <View style={styles.ctaContainer}>
            <GButton
              label="Send Code"
              onPress={handleSend}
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
    gap: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  header: { gap: 8, marginTop: 8 },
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
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  countryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  flag: { fontSize: 18 },
  countryCode: {
    fontSize: FontSize.md,
    color: Colors.fg1,
    fontWeight: FontWeight.medium,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    color: Colors.fg1,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.medium,
  },
  pickerDropdown: {
    backgroundColor: Colors.bgRaised,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    overflow: 'hidden',
  },
  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
  },
  pickerName: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.fg1,
  },
  pickerCode: {
    fontSize: FontSize.sm,
    color: Colors.fg3,
    marginRight: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    fontSize: FontSize.sm,
    color: Colors.fg3,
  },
  ctaContainer: {
    marginTop: 8,
  },
});
