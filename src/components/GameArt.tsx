import React from 'react';
import Svg, { Defs, RadialGradient, Stop, Circle, Rect, Path, Polygon, Ellipse } from 'react-native-svg';
import { GameCategory } from '../data/games';
import { CategoryColors } from '../theme';

interface GameArtProps {
  category: GameCategory;
  width?: number;
  height?: number;
}

export const GameArt: React.FC<GameArtProps> = ({ category, width = 160, height = 100 }) => {
  const color = CategoryColors[category];

  switch (category) {
    case 'imposter':
      return (
        <Svg width={width} height={height} viewBox="0 0 160 100">
          <Defs>
            <RadialGradient id="igBg" cx="50%" cy="50%" r="70%">
              <Stop offset="0%" stopColor={color} stopOpacity="0.2" />
              <Stop offset="100%" stopColor={color} stopOpacity="0.0" />
            </RadialGradient>
          </Defs>
          <Rect width="160" height="100" fill="url(#igBg)" />
          {/* Multiple silhouettes */}
          <Ellipse cx="28" cy="62" rx="11" ry="14" fill={color} fillOpacity="0.5" />
          <Circle cx="28" cy="42" r="8" fill={color} fillOpacity="0.5" />
          <Ellipse cx="56" cy="62" rx="11" ry="14" fill={color} fillOpacity="0.5" />
          <Circle cx="56" cy="42" r="8" fill={color} fillOpacity="0.5" />
          <Ellipse cx="84" cy="62" rx="11" ry="14" fill={color} fillOpacity="0.7" />
          <Circle cx="84" cy="42" r="8" fill={color} fillOpacity="0.7" />
          {/* Imposter with eye */}
          <Ellipse cx="112" cy="62" rx="12" ry="15" fill={color} fillOpacity="1" />
          <Circle cx="112" cy="40" r="9" fill={color} fillOpacity="1" />
          <Circle cx="115" cy="39" r="3" fill="rgba(0,0,0,0.7)" />
          <Circle cx="116" cy="38" r="1" fill="white" fillOpacity="0.9" />
          {/* Shadow/question mark */}
          <Path d="M136 35 Q140 28 144 35 Q148 42 142 46 L142 50" stroke={color} strokeWidth="3" fill="none" strokeOpacity="0.6" />
          <Circle cx="142" cy="54" r="2" fill={color} fillOpacity="0.6" />
        </Svg>
      );

    case 'drawing':
      return (
        <Svg width={width} height={height} viewBox="0 0 160 100">
          <Defs>
            <RadialGradient id="drBg" cx="50%" cy="50%" r="70%">
              <Stop offset="0%" stopColor={color} stopOpacity="0.15" />
              <Stop offset="100%" stopColor={color} stopOpacity="0.0" />
            </RadialGradient>
          </Defs>
          <Rect width="160" height="100" fill="url(#drBg)" />
          {/* Canvas/board */}
          <Rect x="20" y="15" width="90" height="65" rx="4" fill="rgba(255,255,255,0.07)" stroke={color} strokeWidth="1.5" strokeOpacity="0.5" />
          {/* Drawing strokes */}
          <Path d="M30 60 Q50 30 70 50 Q90 70 110 40" stroke={color} strokeWidth="2.5" fill="none" strokeOpacity="0.8" />
          <Path d="M35 70 Q55 50 80 65" stroke={color} strokeWidth="2" fill="none" strokeOpacity="0.5" />
          {/* Pencil */}
          <Rect x="120" y="20" width="10" height="55" rx="2" fill={color} fillOpacity="0.8" transform="rotate(-20, 125, 47)" />
          <Polygon points="120,68 130,68 125,80" fill="#EEF3FF" fillOpacity="0.9" transform="rotate(-20, 125, 74)" />
        </Svg>
      );

    case 'quiz':
      return (
        <Svg width={width} height={height} viewBox="0 0 160 100">
          <Defs>
            <RadialGradient id="qzBg" cx="50%" cy="50%" r="70%">
              <Stop offset="0%" stopColor={color} stopOpacity="0.15" />
              <Stop offset="100%" stopColor={color} stopOpacity="0.0" />
            </RadialGradient>
          </Defs>
          <Rect width="160" height="100" fill="url(#qzBg)" />
          {/* Quiz card */}
          <Rect x="15" y="15" width="130" height="70" rx="6" fill="rgba(255,255,255,0.07)" stroke={color} strokeWidth="1.5" strokeOpacity="0.4" />
          {/* Question mark */}
          <Path d="M70 30 Q80 20 90 30 Q96 38 86 46 L86 55" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
          <Circle cx="86" cy="62" r="3" fill={color} />
          {/* Answer options */}
          <Circle cx="30" cy="38" r="5" fill="rgba(255,255,255,0.08)" stroke={color} strokeWidth="1.2" strokeOpacity="0.5" />
          <Circle cx="30" cy="55" r="5" fill={color} fillOpacity="0.7" />
          <Circle cx="30" cy="72" r="5" fill="rgba(255,255,255,0.08)" stroke={color} strokeWidth="1.2" strokeOpacity="0.5" />
          <Rect x="40" y="35" width="60" height="6" rx="3" fill={color} fillOpacity="0.2" />
          <Rect x="40" y="52" width="70" height="6" rx="3" fill={color} fillOpacity="0.6" />
          <Rect x="40" y="69" width="50" height="6" rx="3" fill={color} fillOpacity="0.2" />
          {/* Check mark */}
          <Path d="M120 48 L127 56 L140 40" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'headsup':
      return (
        <Svg width={width} height={height} viewBox="0 0 160 100">
          <Defs>
            <RadialGradient id="huBg" cx="50%" cy="50%" r="70%">
              <Stop offset="0%" stopColor={color} stopOpacity="0.15" />
              <Stop offset="100%" stopColor={color} stopOpacity="0.0" />
            </RadialGradient>
          </Defs>
          <Rect width="160" height="100" fill="url(#huBg)" />
          {/* Phone held up */}
          <Rect x="62" y="5" width="36" height="65" rx="6" fill="rgba(255,255,255,0.08)" stroke={color} strokeWidth="2" strokeOpacity="0.7" />
          <Rect x="68" y="12" width="24" height="45" rx="3" fill={color} fillOpacity="0.2" />
          <Circle cx="80" cy="63" r="2.5" fill={color} fillOpacity="0.6" />
          {/* Word on screen */}
          <Rect x="71" y="18" width="18" height="5" rx="2" fill={color} fillOpacity="0.7" />
          <Rect x="73" y="27" width="14" height="4" rx="2" fill={color} fillOpacity="0.5" />
          <Rect x="71" y="35" width="18" height="4" rx="2" fill={color} fillOpacity="0.5" />
          {/* Person silhouette */}
          <Ellipse cx="80" cy="87" rx="14" ry="9" fill={color} fillOpacity="0.5" />
          <Circle cx="80" cy="78" r="6" fill={color} fillOpacity="0.5" />
          {/* Arrow indicating tilt */}
          <Path d="M30 50 L15 35 L30 20" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeOpacity="0.6" />
          <Path d="M130 50 L145 35 L130 20" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeOpacity="0.6" />
        </Svg>
      );

    case 'number':
      return (
        <Svg width={width} height={height} viewBox="0 0 160 100">
          <Defs>
            <RadialGradient id="nmBg" cx="50%" cy="50%" r="70%">
              <Stop offset="0%" stopColor={color} stopOpacity="0.15" />
              <Stop offset="100%" stopColor={color} stopOpacity="0.0" />
            </RadialGradient>
          </Defs>
          <Rect width="160" height="100" fill="url(#nmBg)" />
          {/* Big number */}
          <Path d="M68 20 L75 15 L75 55 M65 55 L85 55" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.9" />
          {/* Arrow hints */}
          <Path d="M100 30 L115 22 L115 38 Z" fill={color} fillOpacity="0.7" />
          <Rect x="88" y="29" width="25" height="3" rx="1.5" fill={color} fillOpacity="0.7" />
          <Path d="M100 60 L115 68 L115 52 Z" fill={color} fillOpacity="0.3" />
          <Rect x="88" y="59" width="25" height="3" rx="1.5" fill={color} fillOpacity="0.3" />
          {/* Range dots */}
          <Circle cx="20" cy="50" r="3" fill={color} fillOpacity="0.5" />
          <Circle cx="30" cy="50" r="3" fill={color} fillOpacity="0.7" />
          <Circle cx="40" cy="50" r="3" fill={color} fillOpacity="1" />
          <Circle cx="50" cy="50" r="3" fill={color} fillOpacity="0.7" />
          <Circle cx="60" cy="50" r="3" fill={color} fillOpacity="0.3" />
        </Svg>
      );

    case 'party':
    default:
      return (
        <Svg width={width} height={height} viewBox="0 0 160 100">
          <Defs>
            <RadialGradient id="ptBg" cx="50%" cy="50%" r="70%">
              <Stop offset="0%" stopColor={color} stopOpacity="0.15" />
              <Stop offset="100%" stopColor={color} stopOpacity="0.0" />
            </RadialGradient>
          </Defs>
          <Rect width="160" height="100" fill="url(#ptBg)" />
          {/* Party confetti */}
          <Rect x="20" y="20" width="8" height="8" rx="1" fill={color} fillOpacity="0.8" transform="rotate(30,24,24)" />
          <Rect x="55" y="12" width="7" height="7" rx="1" fill="#F87171" fillOpacity="0.7" transform="rotate(-20,58,15)" />
          <Rect x="90" y="25" width="9" height="9" rx="1" fill="#F7C44A" fillOpacity="0.8" transform="rotate(45,94,29)" />
          <Rect x="130" y="15" width="7" height="7" rx="1" fill={color} fillOpacity="0.6" transform="rotate(10,133,18)" />
          <Rect x="140" y="55" width="8" height="8" rx="1" fill="#F87171" fillOpacity="0.5" transform="rotate(-30,144,59)" />
          <Rect x="25" y="65" width="7" height="7" rx="1" fill="#F7C44A" fillOpacity="0.7" transform="rotate(15,28,68)" />
          {/* Speech bubble with "?" */}
          <Path d="M60 35 Q80 25 100 35 Q112 42 100 56 Q90 62 80 58 L70 68 L72 58 Q55 55 60 35 Z" fill="rgba(255,255,255,0.07)" stroke={color} strokeWidth="1.5" strokeOpacity="0.6" />
          <Circle cx="80" cy="43" r="3" fill={color} fillOpacity="0.8" />
          <Path d="M76 36 Q80 30 84 36 Q86 40 82 43" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeOpacity="0.8" />
          {/* People */}
          <Circle cx="32" cy="78" r="7" fill={color} fillOpacity="0.4" />
          <Circle cx="52" cy="75" r="7" fill={color} fillOpacity="0.6" />
          <Circle cx="108" cy="75" r="7" fill={color} fillOpacity="0.6" />
          <Circle cx="128" cy="78" r="7" fill={color} fillOpacity="0.4" />
        </Svg>
      );
  }
};
