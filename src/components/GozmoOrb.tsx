import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet, ViewStyle } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { Colors } from '../theme';

export type OrbMood = 'idle' | 'excited' | 'danger' | 'quiet';

interface GozmoOrbProps {
  size?: number;
  mood?: OrbMood;
  animate?: boolean;
  style?: ViewStyle;
}

const moodColors: Record<OrbMood, { core: string; mid: string; outer: string; glow: string }> = {
  idle: { core: '#AFFFEE', mid: Colors.orb, outer: Colors.orbDeep, glow: Colors.orb },
  excited: { core: '#FFF0A0', mid: Colors.gold, outer: Colors.goldDim, glow: Colors.gold },
  danger: { core: '#FFAAAA', mid: Colors.loss, outer: '#8B2020', glow: Colors.loss },
  quiet: { core: '#3DCCB0', mid: Colors.orbMid + '80', outer: Colors.orbDeep + '40', glow: Colors.orbDeep },
};

export const GozmoOrb: React.FC<GozmoOrbProps> = ({
  size = 120,
  mood = 'idle',
  animate = true,
  style,
}) => {
  const pulse = useRef(new Animated.Value(1)).current;
  const glow = useRef(new Animated.Value(0.6)).current;
  const colors = moodColors[mood];

  useEffect(() => {
    if (!animate) return;

    const pulseAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.06, duration: 2000, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.96, duration: 2000, useNativeDriver: true }),
      ]),
    );

    const glowAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 1.0, duration: 1800, useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0.5, duration: 1800, useNativeDriver: true }),
      ]),
    );

    pulseAnim.start();
    glowAnim.start();

    return () => {
      pulseAnim.stop();
      glowAnim.stop();
    };
  }, [animate, pulse, glow, mood]);

  const glowSize = size * 1.5;

  return (
    <View style={[{ alignItems: 'center', justifyContent: 'center' }, style]}>
      {/* Glow halo */}
      <Animated.View
        style={[
          styles.glow,
          {
            width: glowSize,
            height: glowSize,
            borderRadius: glowSize / 2,
            backgroundColor: colors.glow + '20',
            opacity: glow,
            position: 'absolute',
          },
        ]}
      />
      {/* Orb body */}
      <Animated.View style={{ transform: [{ scale: pulse }] }}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Defs>
            <RadialGradient id="orbGrad" cx="35%" cy="30%" r="65%" fx="35%" fy="30%">
              <Stop offset="0%" stopColor={colors.core} stopOpacity="1" />
              <Stop offset="45%" stopColor={colors.mid} stopOpacity="1" />
              <Stop offset="100%" stopColor={colors.outer} stopOpacity="1" />
            </RadialGradient>
            <RadialGradient id="shineGrad" cx="35%" cy="25%" r="30%">
              <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
              <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="50" cy="50" r="48" fill="url(#orbGrad)" />
          <Circle cx="50" cy="50" r="48" fill="url(#shineGrad)" />
        </Svg>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  glow: {
    shadowColor: Colors.orb,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 30,
    elevation: 10,
  },
});
