import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GozmoOrb } from '../components/GozmoOrb';
import { GButton } from '../components/GButton';
import { Colors, FontSize, FontWeight, Spacing } from '../theme';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SLIDES = [
  {
    mood: 'idle' as const,
    title: 'Play Together',
    subtitle: 'From social deduction to trivia — party games for every vibe, any place.',
    orbSize: 140,
  },
  {
    mood: 'excited' as const,
    title: 'Compete & Win',
    subtitle: 'Climb leaderboards, join tournaments, and earn exclusive rewards with friends.',
    orbSize: 160,
  },
  {
    mood: 'idle' as const,
    title: 'Your Crew, Always',
    subtitle: 'Create clubs, host rooms, and stay connected with your game night squad.',
    orbSize: 130,
  },
];

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const handleScroll = (e: any) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setActiveIndex(index);
  };

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({ x: (activeIndex + 1) * SCREEN_WIDTH, animated: true });
    } else {
      navigation.replace('AuthWelcome');
    }
  };

  const handleSkip = () => {
    navigation.replace('AuthWelcome');
  };

  return (
    <LinearGradient
      colors={[Colors.bgVoid, Colors.bgBase, '#081E34']}
      style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bgVoid} />

      {/* Skip button */}
      <TouchableOpacity
        style={[styles.skipBtn, { top: insets.top + 16 }]}
        onPress={handleSkip}
        activeOpacity={0.7}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}>
        {SLIDES.map((slide, index) => (
          <View key={index} style={[styles.slide, { width: SCREEN_WIDTH }]}>
            {/* Orb */}
            <View style={styles.orbContainer}>
              <GozmoOrb size={slide.orbSize} mood={slide.mood} animate={activeIndex === index} />
            </View>

            {/* Text */}
            <View style={styles.textContainer}>
              <Text style={styles.title}>{slide.title}</Text>
              <Text style={styles.subtitle}>{slide.subtitle}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom controls */}
      <View style={[styles.bottom, { paddingBottom: insets.bottom + 24 }]}>
        {/* Dots */}
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => {
                scrollRef.current?.scrollTo({ x: i * SCREEN_WIDTH, animated: true });
              }}
              activeOpacity={0.7}>
              <View
                style={[
                  styles.dot,
                  {
                    width: i === activeIndex ? 24 : 8,
                    backgroundColor: i === activeIndex ? Colors.orb : Colors.fg3,
                  },
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* CTA */}
        <View style={styles.ctaRow}>
          <GButton
            label={activeIndex === SLIDES.length - 1 ? 'Get Started' : 'Continue'}
            onPress={handleNext}
            variant="primary"
            size="lg"
            fullWidth
          />
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipBtn: {
    position: 'absolute',
    right: 24,
    zIndex: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  skipText: {
    fontSize: FontSize.md,
    color: Colors.fg2,
    fontWeight: FontWeight.medium,
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  orbContainer: {
    marginBottom: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
    gap: 14,
  },
  title: {
    fontSize: 38,
    fontWeight: FontWeight.extrabold,
    color: Colors.fg1,
    letterSpacing: -1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FontSize.lg,
    color: Colors.fg2,
    textAlign: 'center',
    lineHeight: 26,
    maxWidth: 300,
  },
  bottom: {
    paddingHorizontal: 24,
    gap: 20,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  ctaRow: {
    gap: 12,
  },
});
