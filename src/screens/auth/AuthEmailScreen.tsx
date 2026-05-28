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

type Props = NativeStackScreenProps<RootStackParamList, 'AuthEmail'>;

export const AuthEmailScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSignIn, setIsSignIn] = useState(false);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password.length >= 8;
  const isValid = isEmailValid && isPasswordValid;

  const passwordStrength = (): { label: string; color: string; width: string } => {
    if (password.length === 0) return { label: '', color: 'transparent', width: '0%' };
    if (password.length < 6) return { label: 'Weak', color: Colors.loss, width: '30%' };
    if (password.length < 10) return { label: 'Fair', color: Colors.warning, width: '60%' };
    return { label: 'Strong', color: Colors.gain, width: '100%' };
  };

  const strength = passwordStrength();

  const handleContinue = () => {
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('AuthAge');
    }, 800);
  };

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
            <Text style={styles.title}>{isSignIn ? 'Welcome back' : 'Create account'}</Text>
            <Text style={styles.subtitle}>
              {isSignIn ? 'Sign in with your email and password' : 'Enter your details to get started'}
            </Text>
          </View>

          {/* Toggle */}
          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[styles.toggleBtn, !isSignIn && styles.toggleBtnActive]}
              onPress={() => setIsSignIn(false)}
              activeOpacity={0.7}>
              <Text style={[styles.toggleText, !isSignIn && styles.toggleTextActive]}>Sign Up</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, isSignIn && styles.toggleBtnActive]}
              onPress={() => setIsSignIn(true)}
              activeOpacity={0.7}>
              <Text style={[styles.toggleText, isSignIn && styles.toggleTextActive]}>Sign In</Text>
            </TouchableOpacity>
          </View>

          {/* Email field */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email address</Text>
            <View style={[styles.inputWrapper, isEmailValid && email.length > 0 && styles.inputValid]}>
              <Icon name="send" size={18} color={Colors.fg3} />
              <TextInput
                style={styles.input}
                placeholder="you@example.com"
                placeholderTextColor={Colors.fg3}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
              {isEmailValid && email.length > 0 && (
                <Icon name="check" size={16} color={Colors.gain} />
              )}
            </View>
          </View>

          {/* Password field */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <Icon name="lock" size={18} color={Colors.fg3} />
              <TextInput
                style={styles.input}
                placeholder={isSignIn ? 'Your password' : 'Min 8 characters'}
                placeholderTextColor={Colors.fg3}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} activeOpacity={0.7}>
                <Icon name="eye" size={18} color={Colors.fg2} />
              </TouchableOpacity>
            </View>
            {!isSignIn && password.length > 0 && (
              <View style={styles.strengthContainer}>
                <View style={styles.strengthBar}>
                  <View style={[styles.strengthFill, { width: strength.width as any, backgroundColor: strength.color }]} />
                </View>
                <Text style={[styles.strengthLabel, { color: strength.color }]}>{strength.label}</Text>
              </View>
            )}
          </View>

          {isSignIn && (
            <TouchableOpacity activeOpacity={0.7} style={styles.forgotRow}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          )}

          {/* CTA */}
          <View style={styles.cta}>
            <GButton
              label={isSignIn ? 'Sign In' : 'Continue'}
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
    gap: 20,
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
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: Radius.md,
  },
  toggleBtnActive: {
    backgroundColor: Colors.orb + '20',
    borderWidth: 1,
    borderColor: Colors.orb + '40',
  },
  toggleText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.fg3,
  },
  toggleTextActive: {
    color: Colors.orb,
    fontWeight: FontWeight.semibold,
  },
  fieldGroup: { gap: 8 },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.fg2,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  inputValid: {
    borderColor: Colors.gain + '50',
    backgroundColor: Colors.gain + '08',
  },
  input: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.fg1,
  },
  strengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.bgRaised,
    borderRadius: 2,
    overflow: 'hidden',
  },
  strengthFill: {
    height: 4,
    borderRadius: 2,
  },
  strengthLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    width: 45,
    textAlign: 'right',
  },
  forgotRow: {
    alignItems: 'flex-end',
    marginTop: -8,
  },
  forgotText: {
    fontSize: FontSize.sm,
    color: Colors.orb,
    fontWeight: FontWeight.medium,
  },
  cta: { marginTop: 4 },
});
