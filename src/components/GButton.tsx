import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Radius, FontSize, FontWeight } from '../theme';

export type GButtonVariant = 'primary' | 'orb' | 'danger' | 'secondary' | 'ghost' | 'outline';
export type GButtonSize = 'sm' | 'md' | 'lg';

interface GButtonProps {
  label: string;
  onPress: () => void;
  variant?: GButtonVariant;
  size?: GButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

const sizeConfig: Record<GButtonSize, { height: number; fontSize: number; paddingH: number; radius: number }> = {
  sm: { height: 36, fontSize: FontSize.sm, paddingH: 14, radius: Radius.md },
  md: { height: 48, fontSize: FontSize.md, paddingH: 20, radius: Radius.lg },
  lg: { height: 56, fontSize: FontSize.lg, paddingH: 28, radius: Radius.xl },
};

export const GButton: React.FC<GButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconRight,
  style,
  textStyle,
  fullWidth = false,
}) => {
  const config = sizeConfig[size];
  const isDisabled = disabled || loading;

  const containerStyle: ViewStyle = {
    height: config.height,
    borderRadius: config.radius,
    paddingHorizontal: config.paddingH,
    alignSelf: fullWidth ? 'stretch' : 'auto',
    opacity: isDisabled ? 0.5 : 1,
  };

  const textColor = (): string => {
    switch (variant) {
      case 'primary': return Colors.bgVoid;
      case 'orb': return Colors.bgVoid;
      case 'danger': return Colors.fg1;
      case 'secondary': return Colors.fg1;
      case 'ghost': return Colors.orb;
      case 'outline': return Colors.fg1;
    }
  };

  const labelStyle: TextStyle = {
    fontSize: config.fontSize,
    fontWeight: FontWeight.semibold,
    color: textColor(),
    letterSpacing: 0.3,
  };

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[containerStyle, style]}>
        <LinearGradient
          colors={['#FFD76B', Colors.gold, '#E8A800']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.inner, { borderRadius: config.radius }]}>
          {loading ? (
            <ActivityIndicator color={Colors.bgVoid} size="small" />
          ) : (
            <View style={styles.row}>
              {icon && <View style={styles.iconLeft}>{icon}</View>}
              <Text style={[labelStyle, textStyle]}>{label}</Text>
              {iconRight && <View style={styles.iconRight}>{iconRight}</View>}
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'orb') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[containerStyle, style]}>
        <LinearGradient
          colors={[Colors.orb, Colors.orbMid, Colors.orbDeep]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.inner, { borderRadius: config.radius }]}>
          {loading ? (
            <ActivityIndicator color={Colors.bgVoid} size="small" />
          ) : (
            <View style={styles.row}>
              {icon && <View style={styles.iconLeft}>{icon}</View>}
              <Text style={[labelStyle, textStyle]}>{label}</Text>
              {iconRight && <View style={styles.iconRight}>{iconRight}</View>}
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  const bgColors: Record<string, string> = {
    danger: Colors.loss + 'CC',
    secondary: Colors.borderDefault,
    ghost: 'transparent',
    outline: 'transparent',
  };

  const borderConfig: Partial<Record<string, { borderWidth: number; borderColor: string }>> = {
    outline: { borderWidth: 1.5, borderColor: Colors.borderDefault },
    secondary: { borderWidth: 1, borderColor: Colors.borderSubtle },
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
      style={[
        containerStyle,
        styles.inner,
        {
          backgroundColor: bgColors[variant],
          borderRadius: config.radius,
          ...borderConfig[variant],
        },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={Colors.fg1} size="small" />
      ) : (
        <View style={styles.row}>
          {icon && <View style={styles.iconLeft}>{icon}</View>}
          <Text style={[labelStyle, { color: textColor() }, textStyle]}>{label}</Text>
          {iconRight && <View style={styles.iconRight}>{iconRight}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});
