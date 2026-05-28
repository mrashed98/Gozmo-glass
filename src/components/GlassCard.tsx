import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { Colors, Radius } from '../theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  accentColor?: string;
  padding?: number;
  radius?: number;
  noBorder?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  accentColor,
  padding = 16,
  radius = Radius.lg,
  noBorder = false,
}) => {
  return (
    <View
      style={[
        styles.card,
        {
          borderRadius: radius,
          padding,
          borderColor: noBorder ? 'transparent' : Colors.borderDefault,
          borderWidth: noBorder ? 0 : 1,
        },
        style,
      ]}>
      {accentColor && (
        <View
          style={[
            styles.accentStripe,
            {
              backgroundColor: accentColor,
              borderTopLeftRadius: radius,
              borderTopRightRadius: radius,
            },
          ]}
        />
      )}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.045)',
    overflow: 'hidden',
  },
  accentStripe: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
  },
});
