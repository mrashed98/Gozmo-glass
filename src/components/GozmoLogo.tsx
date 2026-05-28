import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { Colors } from '../theme';

interface GozmoLogoProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

const sizeMap = {
  sm: { fontSize: 22, orbSize: 22, letterSpacing: 1 },
  md: { fontSize: 32, orbSize: 32, letterSpacing: 1.5 },
  lg: { fontSize: 48, orbSize: 48, letterSpacing: 2 },
};

export const GozmoLogo: React.FC<GozmoLogoProps> = ({
  size = 'md',
  color = Colors.fg1,
}) => {
  const config = sizeMap[size];
  const orbSize = config.orbSize;

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.text,
          {
            fontSize: config.fontSize,
            color,
            letterSpacing: config.letterSpacing,
          },
        ]}>
        g
      </Text>
      {/* The "o" is the orb */}
      <View style={{ width: orbSize, height: orbSize }}>
        <Svg width={orbSize} height={orbSize} viewBox="0 0 100 100">
          <Defs>
            <RadialGradient id="logoOrb" cx="35%" cy="30%" r="65%" fx="35%" fy="30%">
              <Stop offset="0%" stopColor="#AFFFEE" stopOpacity="1" />
              <Stop offset="45%" stopColor={Colors.orb} stopOpacity="1" />
              <Stop offset="100%" stopColor={Colors.orbDeep} stopOpacity="1" />
            </RadialGradient>
            <RadialGradient id="logoShine" cx="35%" cy="25%" r="30%">
              <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
              <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="50" cy="50" r="46" fill="url(#logoOrb)" />
          <Circle cx="50" cy="50" r="46" fill="url(#logoShine)" />
        </Svg>
      </View>
      <Text
        style={[
          styles.text,
          {
            fontSize: config.fontSize,
            color,
            letterSpacing: config.letterSpacing,
          },
        ]}>
        zm
      </Text>
      {/* The second "o" is also special */}
      <View style={{ width: orbSize * 0.85, height: orbSize * 0.85 }}>
        <Svg width={orbSize * 0.85} height={orbSize * 0.85} viewBox="0 0 100 100">
          <Defs>
            <RadialGradient id="logoOrb2" cx="35%" cy="30%" r="65%" fx="35%" fy="30%">
              <Stop offset="0%" stopColor="#FFF0A0" stopOpacity="1" />
              <Stop offset="50%" stopColor={Colors.gold} stopOpacity="1" />
              <Stop offset="100%" stopColor={Colors.goldDim} stopOpacity="1" />
            </RadialGradient>
            <RadialGradient id="logoShine2" cx="35%" cy="25%" r="30%">
              <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
              <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="50" cy="50" r="46" fill="url(#logoOrb2)" />
          <Circle cx="50" cy="50" r="46" fill="url(#logoShine2)" />
        </Svg>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontWeight: '800',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});
