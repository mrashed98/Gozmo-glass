import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GozmoLogo } from '../../components/GozmoLogo';
import { GozmoOrb } from '../../components/GozmoOrb';
import { GButton } from '../../components/GButton';
import { Icon } from '../../components/Icon';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'AuthWelcome'>;

export const AuthWelcomeScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={[Colors.bgVoid, Colors.bgBase, '#081E34']}
      style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bgVoid} />

      <View style={[styles.content, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 32 }]}>
        {/* Logo + Orb */}
        <View style={styles.hero}>
          <GozmoOrb size={100} mood="idle" animate />
          <View style={styles.logoRow}>
            <GozmoLogo size="lg" />
          </View>
          <Text style={styles.tagline}>Your ultimate party game hub</Text>
        </View>

        {/* Auth options */}
        <View style={styles.authButtons}>
          <Text style={styles.signInLabel}>Sign in or create an account</Text>

          {/* Apple */}
          <TouchableOpacity
            style={styles.socialBtn}
            activeOpacity={0.8}
            onPress={() => {}}>
            <View style={styles.socialBtnInner}>
              <View style={styles.socialIcon}>
                <Text style={styles.appleIcon}></Text>
              </View>
              <Text style={styles.socialBtnText}>Continue with Apple</Text>
            </View>
          </TouchableOpacity>

          {/* Google */}
          <TouchableOpacity
            style={[styles.socialBtn, styles.socialBtnGoogle]}
            activeOpacity={0.8}
            onPress={() => {}}>
            <View style={styles.socialBtnInner}>
              <View style={styles.socialIcon}>
                <Icon name="globe" size={20} color={Colors.fg1} />
              </View>
              <Text style={styles.socialBtnText}>Continue with Google</Text>
            </View>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Phone */}
          <GButton
            label="Continue with Phone"
            onPress={() => navigation.navigate('AuthPhone')}
            variant="orb"
            size="lg"
            fullWidth
            icon={<Icon name="fingerprint" size={18} color={Colors.bgVoid} />}
          />

          {/* Email */}
          <GButton
            label="Continue with Email"
            onPress={() => navigation.navigate('AuthEmail')}
            variant="outline"
            size="lg"
            fullWidth
            icon={<Icon name="send" size={18} color={Colors.fg1} />}
          />
        </View>

        {/* Terms */}
        <Text style={styles.terms}>
          By continuing, you agree to our{' '}
          <Text style={styles.termsLink}>Terms of Service</Text>
          {' '}and{' '}
          <Text style={styles.termsLink}>Privacy Policy</Text>
        </Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    justifyContent: 'space-between',
  },
  hero: {
    alignItems: 'center',
    gap: 16,
    paddingTop: 20,
  },
  logoRow: {
    marginTop: 8,
  },
  tagline: {
    fontSize: FontSize.md,
    color: Colors.fg2,
    textAlign: 'center',
  },
  authButtons: {
    gap: 12,
  },
  signInLabel: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.fg1,
    textAlign: 'center',
    marginBottom: 4,
  },
  socialBtn: {
    height: 54,
    borderRadius: Radius.lg,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialBtnGoogle: {
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  socialBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  socialIcon: {
    width: 24,
    alignItems: 'center',
  },
  appleIcon: {
    fontSize: 20,
    color: Colors.fg1,
  },
  socialBtnText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.fg1,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 4,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.borderDefault,
  },
  dividerText: {
    fontSize: FontSize.sm,
    color: Colors.fg3,
  },
  terms: {
    fontSize: FontSize.xs,
    color: Colors.fg3,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: Colors.orb,
  },
});
