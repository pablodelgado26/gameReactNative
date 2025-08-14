import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Animated,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const logoAnimation = useRef(new Animated.Value(0)).current;
  const backgroundAnimation = useRef(new Animated.Value(0)).current;
  const buttonAnimation = useRef(new Animated.Value(0)).current;
  const titleAnimation = useRef(new Animated.Value(-100)).current;
  const subtitleAnimation = useRef(new Animated.Value(100)).current;

  useEffect(() => {
    // Animação sequencial de entrada
    Animated.sequence([
      Animated.timing(backgroundAnimation, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.spring(logoAnimation, {
          toValue: 1,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(titleAnimation, {
          toValue: 0,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(subtitleAnimation, {
          toValue: 0,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(buttonAnimation, {
        toValue: 1,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Animação contínua do logo
    const logoLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(logoAnimation, {
          toValue: 1.1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(logoAnimation, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    logoLoop.start();

    return () => logoLoop.stop();
  }, []);

  const handleStartGame = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    router.push('/menu');
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=1200&fit=crop',
        }}
        style={styles.background}
        resizeMode="cover"
      >
        <Animated.View
          style={[
            styles.overlay,
            {
              opacity: backgroundAnimation,
            },
          ]}
        >
          <LinearGradient
            colors={['rgba(0,0,0,0.8)', 'rgba(139,0,0,0.6)', 'rgba(0,0,0,0.9)']}
            style={styles.gradient}
          />
        </Animated.View>

        <View style={styles.content}>
          {/* Logo animado */}
          <Animated.View
            style={[
              styles.logoContainer,
              {
                transform: [
                  {
                    scale: logoAnimation,
                  },
                  {
                    rotate: logoAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0deg', '2deg'],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={styles.logo}>⚔️</Text>
          </Animated.View>

          {/* Título principal */}
          <Animated.View
            style={[
              styles.titleContainer,
              {
                transform: [
                  {
                    translateY: titleAnimation,
                  },
                ],
              },
            ]}
          >
            <Text style={styles.mainTitle}>GOD OF WAR</Text>
            <View style={styles.titleUnderline} />
          </Animated.View>

          {/* Subtítulo */}
          <Animated.View
            style={[
              styles.subtitleContainer,
              {
                transform: [
                  {
                    translateY: subtitleAnimation,
                  },
                ],
              },
            ]}
          >
            <Text style={styles.subtitle}>RAGNARÖK</Text>
          </Animated.View>

          {/* Botão de início */}
          <Animated.View
            style={[
              styles.buttonContainer,
              {
                transform: [
                  {
                    scale: buttonAnimation,
                  },
                ],
                opacity: buttonAnimation,
              },
            ]}
          >
            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartGame}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#8B0000', '#DC143C', '#8B0000']}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.buttonText}>INICIAR JOGO</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Versão */}
          <Animated.View
            style={[
              styles.versionContainer,
              {
                opacity: buttonAnimation,
              },
            ]}
          >
            <Text style={styles.versionText}>v1.0.0</Text>
          </Animated.View>
        </View>

        {/* Partículas animadas */}
        <View style={styles.particlesContainer}>
          {[...Array(20)].map((_, index) => (
            <AnimatedParticle key={index} index={index} />
          ))}
        </View>
      </ImageBackground>
    </View>
  );
}

// Componente de partícula animada
function AnimatedParticle({ index }) {
  const particleAnimation = useRef(new Animated.Value(0)).current;
  const opacityAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateParticle = () => {
      Animated.loop(
        Animated.parallel([
          Animated.timing(particleAnimation, {
            toValue: 1,
            duration: 3000 + index * 200,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(opacityAnimation, {
              toValue: 1,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(opacityAnimation, {
              toValue: 0,
              duration: 2000,
              useNativeDriver: true,
            }),
          ]),
        ])
      ).start();
    };

    setTimeout(animateParticle, index * 100);
  }, []);

  const translateY = particleAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [height, -50],
  });

  const translateX = particleAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [Math.random() * width, Math.random() * width],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          left: Math.random() * width,
          transform: [
            { translateY },
            { translateX: translateX },
          ],
          opacity: opacityAnimation,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  background: {
    flex: 1,
    width: width,
    height: height,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    marginBottom: 30,
  },
  logo: {
    fontSize: 80,
    textAlign: 'center',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  mainTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    textShadowColor: 'rgba(139, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
    letterSpacing: 3,
  },
  titleUnderline: {
    width: 200,
    height: 3,
    backgroundColor: '#DC143C',
    marginTop: 10,
  },
  subtitleContainer: {
    marginBottom: 50,
  },
  subtitle: {
    fontSize: 24,
    color: '#DC143C',
    textAlign: 'center',
    fontWeight: '600',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  buttonContainer: {
    marginBottom: 30,
  },
  startButton: {
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#DC143C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonGradient: {
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,
  },
  versionContainer: {
    position: 'absolute',
    bottom: 50,
  },
  versionText: {
    color: '#888',
    fontSize: 14,
  },
  particlesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  particle: {
    position: 'absolute',
    width: 3,
    height: 3,
    backgroundColor: '#DC143C',
    borderRadius: 1.5,
  },
});
