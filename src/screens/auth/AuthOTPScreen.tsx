import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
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

type Props = NativeStackScreenProps<RootStackParamList, 'AuthOTP'>;

const OTP_LENGTH = 6;

export const AuthOTPScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { phone } = route.params;
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [activeIndex, setActiveIndex] = useState(0);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>(Array(OTP_LENGTH).fill(null));
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(t => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (text: string, index: number) => {
    const digit = text.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
      setActiveIndex(index + 1);
    }

    if (newOtp.every(d => d !== '') && newOtp.join('').length === OTP_LENGTH) {
      handleVerify(newOtp.join(''));
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setActiveIndex(index - 1);
    }
  };

  const handleVerify = (code?: string) => {
    const finalCode = code || otp.join('');
    if (finalCode.length < OTP_LENGTH) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('AuthAge');
    }, 800);
  };

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const handleResend = () => {
    if (timer > 0) return;
    setOtp(Array(OTP_LENGTH).fill(''));
    setTimer(30);
    setActiveIndex(0);
    inputRefs.current[0]?.focus();
  };

  const displayPhone = phone.length > 6
    ? phone.slice(0, phone.length - 4) + '••••'
    : phone;

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.content, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32 }]}>
        {/* Back */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
          <Icon name="arrowLeft" size={22} color={Colors.fg1} />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Check your texts</Text>
          <Text style={styles.subtitle}>
            We sent a 6-digit code to{'\n'}
            <Text style={styles.phone}>{displayPhone}</Text>
          </Text>
        </View>

        {/* OTP Slots */}
        <Animated.View style={[styles.otpRow, { transform: [{ translateX: shakeAnim }] }]}>
          {Array(OTP_LENGTH).fill(0).map((_, i) => (
            <TextInput
              key={i}
              ref={el => { inputRefs.current[i] = el; }}
              style={[
                styles.otpSlot,
                i === activeIndex && styles.otpSlotActive,
                otp[i] ? styles.otpSlotFilled : {},
              ]}
              value={otp[i]}
              onChangeText={text => handleChange(text, i)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
              keyboardType="number-pad"
              maxLength={1}
              onFocus={() => setActiveIndex(i)}
              textAlign="center"
              caretHidden
            />
          ))}
        </Animated.View>

        {/* Resend */}
        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Didn't get it? </Text>
          <TouchableOpacity onPress={handleResend} disabled={timer > 0} activeOpacity={0.7}>
            <Text style={[styles.resendBtn, timer > 0 && styles.resendDisabled]}>
              {timer > 0 ? `Resend in ${timer}s` : 'Resend code'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Verify */}
        <View style={styles.cta}>
          <GButton
            label="Verify"
            onPress={() => handleVerify()}
            variant="primary"
            size="lg"
            fullWidth
            disabled={otp.join('').length < OTP_LENGTH}
            loading={loading}
          />
        </View>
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
    lineHeight: 24,
  },
  phone: {
    color: Colors.orb,
    fontWeight: FontWeight.semibold,
  },
  otpRow: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    marginTop: 8,
  },
  otpSlot: {
    width: 46,
    height: 58,
    borderRadius: Radius.md,
    backgroundColor: Colors.bgSurface,
    borderWidth: 1.5,
    borderColor: Colors.borderDefault,
    fontSize: 24,
    fontWeight: FontWeight.bold,
    color: Colors.fg1,
    textAlign: 'center',
  },
  otpSlotActive: {
    borderColor: Colors.orb,
    backgroundColor: Colors.orb + '10',
  },
  otpSlotFilled: {
    borderColor: Colors.orb + '80',
  },
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resendText: {
    fontSize: FontSize.sm,
    color: Colors.fg2,
  },
  resendBtn: {
    fontSize: FontSize.sm,
    color: Colors.orb,
    fontWeight: FontWeight.semibold,
  },
  resendDisabled: {
    color: Colors.fg3,
  },
  cta: {
    marginTop: 8,
  },
});
