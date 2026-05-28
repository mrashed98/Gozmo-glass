import React from 'react';
import Svg, { Path, Circle, Rect, Line, Polyline, Polygon } from 'react-native-svg';
import { Colors } from '../theme';

export type IconName =
  | 'home' | 'catalog' | 'users' | 'chat' | 'calendar' | 'user'
  | 'search' | 'bell' | 'settings' | 'arrowRight' | 'arrowLeft'
  | 'chevronR' | 'chevronD' | 'plus' | 'x' | 'check' | 'send'
  | 'mic' | 'trophy' | 'flame' | 'sparkles' | 'star' | 'heart'
  | 'copy' | 'share' | 'qr' | 'globe' | 'lock' | 'play' | 'gift'
  | 'smile' | 'filter' | 'more' | 'eye' | 'fingerprint' | 'zap'
  | 'bolt' | 'pencil' | 'crown' | 'shield' | 'clock' | 'refresh'
  | 'volume' | 'image' | 'gamepad' | 'medal' | 'swords';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = Colors.fg1,
  strokeWidth = 1.8,
}) => {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'home':
      return (
        <Svg {...props}>
          <Path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <Polyline points="9 22 9 12 15 12 15 22" />
        </Svg>
      );
    case 'catalog':
      return (
        <Svg {...props}>
          <Rect x="3" y="3" width="7" height="7" />
          <Rect x="14" y="3" width="7" height="7" />
          <Rect x="14" y="14" width="7" height="7" />
          <Rect x="3" y="14" width="7" height="7" />
        </Svg>
      );
    case 'users':
      return (
        <Svg {...props}>
          <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <Circle cx="9" cy="7" r="4" />
          <Path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <Path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </Svg>
      );
    case 'chat':
      return (
        <Svg {...props}>
          <Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </Svg>
      );
    case 'calendar':
      return (
        <Svg {...props}>
          <Rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <Line x1="16" y1="2" x2="16" y2="6" />
          <Line x1="8" y1="2" x2="8" y2="6" />
          <Line x1="3" y1="10" x2="21" y2="10" />
        </Svg>
      );
    case 'user':
      return (
        <Svg {...props}>
          <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <Circle cx="12" cy="7" r="4" />
        </Svg>
      );
    case 'search':
      return (
        <Svg {...props}>
          <Circle cx="11" cy="11" r="8" />
          <Line x1="21" y1="21" x2="16.65" y2="16.65" />
        </Svg>
      );
    case 'bell':
      return (
        <Svg {...props}>
          <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </Svg>
      );
    case 'settings':
      return (
        <Svg {...props}>
          <Circle cx="12" cy="12" r="3" />
          <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </Svg>
      );
    case 'arrowRight':
      return (
        <Svg {...props}>
          <Line x1="5" y1="12" x2="19" y2="12" />
          <Polyline points="12 5 19 12 12 19" />
        </Svg>
      );
    case 'arrowLeft':
      return (
        <Svg {...props}>
          <Line x1="19" y1="12" x2="5" y2="12" />
          <Polyline points="12 19 5 12 12 5" />
        </Svg>
      );
    case 'chevronR':
      return (
        <Svg {...props}>
          <Polyline points="9 18 15 12 9 6" />
        </Svg>
      );
    case 'chevronD':
      return (
        <Svg {...props}>
          <Polyline points="6 9 12 15 18 9" />
        </Svg>
      );
    case 'plus':
      return (
        <Svg {...props}>
          <Line x1="12" y1="5" x2="12" y2="19" />
          <Line x1="5" y1="12" x2="19" y2="12" />
        </Svg>
      );
    case 'x':
      return (
        <Svg {...props}>
          <Line x1="18" y1="6" x2="6" y2="18" />
          <Line x1="6" y1="6" x2="18" y2="18" />
        </Svg>
      );
    case 'check':
      return (
        <Svg {...props}>
          <Polyline points="20 6 9 17 4 12" />
        </Svg>
      );
    case 'send':
      return (
        <Svg {...props}>
          <Line x1="22" y1="2" x2="11" y2="13" />
          <Polygon points="22 2 15 22 11 13 2 9 22 2" />
        </Svg>
      );
    case 'mic':
      return (
        <Svg {...props}>
          <Path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <Path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <Line x1="12" y1="19" x2="12" y2="23" />
          <Line x1="8" y1="23" x2="16" y2="23" />
        </Svg>
      );
    case 'trophy':
      return (
        <Svg {...props}>
          <Polyline points="8 11.5 8 3 16 3 16 11.5" />
          <Path d="M8 11.5C8 14.538 9.79 17 12 17s4-2.462 4-5.5" />
          <Path d="M5 3H3v5l5 3" />
          <Path d="M19 3h2v5l-5 3" />
          <Line x1="9" y1="21" x2="15" y2="21" />
          <Line x1="12" y1="17" x2="12" y2="21" />
        </Svg>
      );
    case 'flame':
      return (
        <Svg {...props}>
          <Path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
        </Svg>
      );
    case 'sparkles':
      return (
        <Svg {...props}>
          <Path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
          <Path d="M5 3v4" />
          <Path d="M19 17v4" />
          <Path d="M3 5h4" />
          <Path d="M17 19h4" />
        </Svg>
      );
    case 'star':
      return (
        <Svg {...props}>
          <Polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </Svg>
      );
    case 'heart':
      return (
        <Svg {...props}>
          <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </Svg>
      );
    case 'copy':
      return (
        <Svg {...props}>
          <Rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <Path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </Svg>
      );
    case 'share':
      return (
        <Svg {...props}>
          <Circle cx="18" cy="5" r="3" />
          <Circle cx="6" cy="12" r="3" />
          <Circle cx="18" cy="19" r="3" />
          <Line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <Line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </Svg>
      );
    case 'qr':
      return (
        <Svg {...props}>
          <Rect x="3" y="3" width="7" height="7" />
          <Rect x="14" y="3" width="7" height="7" />
          <Rect x="14" y="14" width="7" height="7" />
          <Rect x="3" y="14" width="3" height="3" />
          <Rect x="8" y="14" width="3" height="3" />
          <Rect x="3" y="19" width="3" height="3" />
          <Rect x="8" y="19" width="3" height="3" />
        </Svg>
      );
    case 'globe':
      return (
        <Svg {...props}>
          <Circle cx="12" cy="12" r="10" />
          <Line x1="2" y1="12" x2="22" y2="12" />
          <Path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </Svg>
      );
    case 'lock':
      return (
        <Svg {...props}>
          <Rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <Path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </Svg>
      );
    case 'play':
      return (
        <Svg {...props}>
          <Polygon points="5 3 19 12 5 21 5 3" />
        </Svg>
      );
    case 'gift':
      return (
        <Svg {...props}>
          <Polyline points="20 12 20 22 4 22 4 12" />
          <Rect x="2" y="7" width="20" height="5" />
          <Line x1="12" y1="22" x2="12" y2="7" />
          <Path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
          <Path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </Svg>
      );
    case 'smile':
      return (
        <Svg {...props}>
          <Circle cx="12" cy="12" r="10" />
          <Path d="M8 13s1.5 2 4 2 4-2 4-2" />
          <Line x1="9" y1="9" x2="9.01" y2="9" />
          <Line x1="15" y1="9" x2="15.01" y2="9" />
        </Svg>
      );
    case 'filter':
      return (
        <Svg {...props}>
          <Polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </Svg>
      );
    case 'more':
      return (
        <Svg {...props}>
          <Circle cx="12" cy="12" r="1" />
          <Circle cx="19" cy="12" r="1" />
          <Circle cx="5" cy="12" r="1" />
        </Svg>
      );
    case 'eye':
      return (
        <Svg {...props}>
          <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <Circle cx="12" cy="12" r="3" />
        </Svg>
      );
    case 'fingerprint':
      return (
        <Svg {...props}>
          <Path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 4" />
          <Path d="M5 19.5C5.5 18 6 15 6 12c0-.7.12-1.37.34-2" />
          <Path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
          <Path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
          <Path d="M8.65 22c.21-.66.45-1.32.57-2" />
          <Path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
          <Path d="M2 16h.01" />
          <Path d="M21.8 16c.2-2 .131-5.354 0-6" />
          <Path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
        </Svg>
      );
    case 'zap':
    case 'bolt':
      return (
        <Svg {...props}>
          <Polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </Svg>
      );
    case 'pencil':
      return (
        <Svg {...props}>
          <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </Svg>
      );
    case 'crown':
      return (
        <Svg {...props}>
          <Path d="M2 20h20" />
          <Path d="m4 20 2-10 6 6 4-12 4 16" />
        </Svg>
      );
    case 'shield':
      return (
        <Svg {...props}>
          <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </Svg>
      );
    case 'clock':
      return (
        <Svg {...props}>
          <Circle cx="12" cy="12" r="10" />
          <Polyline points="12 6 12 12 16 14" />
        </Svg>
      );
    case 'refresh':
      return (
        <Svg {...props}>
          <Polyline points="23 4 23 10 17 10" />
          <Polyline points="1 20 1 14 7 14" />
          <Path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </Svg>
      );
    case 'volume':
      return (
        <Svg {...props}>
          <Polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <Path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <Path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </Svg>
      );
    case 'image':
      return (
        <Svg {...props}>
          <Rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <Circle cx="8.5" cy="8.5" r="1.5" />
          <Polyline points="21 15 16 10 5 21" />
        </Svg>
      );
    case 'gamepad':
      return (
        <Svg {...props}>
          <Line x1="6" y1="12" x2="10" y2="12" />
          <Line x1="8" y1="10" x2="8" y2="14" />
          <Line x1="15" y1="13" x2="15.01" y2="13" />
          <Line x1="18" y1="11" x2="18.01" y2="11" />
          <Rect x="2" y="6" width="20" height="12" rx="2" />
        </Svg>
      );
    case 'medal':
      return (
        <Svg {...props}>
          <Circle cx="12" cy="15" r="5" />
          <Path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.11" />
          <Path d="M15 7a3 3 0 1 0-6 0" />
          <Path d="M9 7H5l1 5h12l1-5h-4" />
        </Svg>
      );
    case 'swords':
      return (
        <Svg {...props}>
          <Polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
          <Line x1="13" y1="19" x2="19" y2="13" />
          <Line x1="16" y1="16" x2="20" y2="20" />
          <Line x1="19" y1="21" x2="21" y2="19" />
          <Polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5" />
          <Line x1="5" y1="14" x2="9" y2="18" />
          <Line x1="7" y1="17" x2="3" y2="21" />
          <Line x1="3" y1="21" x2="5" y2="23" />
        </Svg>
      );
    default:
      return (
        <Svg {...props}>
          <Circle cx="12" cy="12" r="10" />
        </Svg>
      );
  }
};
