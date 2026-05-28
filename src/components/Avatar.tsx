import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../theme';

interface AvatarProps {
  name: string;
  size?: number;
  color?: string;
  status?: 'online' | 'in-game' | 'offline' | null;
  style?: ViewStyle;
  fontSize?: number;
}

const GRADIENT_COLORS = [
  '#4EEBC8', '#F7C44A', '#F87171', '#20C997',
  '#8B5CF6', '#3B82F6', '#EC4899', '#34D399',
  '#FBBF24', '#60A5FA', '#A78BFA', '#F472B6',
];

function getDeterministicColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return GRADIENT_COLORS[Math.abs(hash) % GRADIENT_COLORS.length];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

const statusColors: Record<string, string> = {
  online: Colors.gain,
  'in-game': Colors.gold,
  offline: Colors.fg3,
};

export const Avatar: React.FC<AvatarProps> = ({
  name,
  size = 40,
  color,
  status,
  style,
  fontSize,
}) => {
  const bgColor = color || getDeterministicColor(name);
  const initials = getInitials(name);
  const dotSize = size * 0.28;
  const textSize = fontSize || size * 0.38;

  return (
    <View style={[style, { position: 'relative', width: size, height: size }]}>
      <View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: bgColor + '30',
            borderColor: bgColor + '60',
            borderWidth: 1.5,
          },
        ]}>
        <Text style={[styles.initials, { fontSize: textSize, color: bgColor }]}>
          {initials}
        </Text>
      </View>
      {status && (
        <View
          style={[
            styles.statusDot,
            {
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: statusColors[status] || Colors.fg3,
              bottom: 0,
              right: 0,
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  statusDot: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: Colors.bgBase,
  },
});
