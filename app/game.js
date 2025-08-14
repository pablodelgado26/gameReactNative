import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  ImageBackground,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

export default function GameScreen() {
  const [playerHealth, setPlayerHealth] = useState(100);
  const [enemyHealth, setEnemyHealth] = useState(100);
  const [isAttacking, setIsAttacking] = useState(false);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);

  // Animações
  const playerAnimation = useRef(new Animated.Value(0)).current;
  const enemyAnimation = useRef(new Animated.Value(0)).current;
  const attackAnimation = useRef(new Animated.Value(0)).current;
  const comboAnimation = useRef(new Animated.Value(0)).current;
  const healthBarAnimation = useRef(new Animated.Value(1)).current;
  const enemyHealthBarAnimation = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Animação de entrada dos personagens
    Animated.parallel([
      Animated.spring(playerAnimation, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(enemyAnimation, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Animação idle do inimigo
    const enemyIdle = Animated.loop(
      Animated.sequence([
        Animated.timing(enemyAnimation, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(enemyAnimation, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    enemyIdle.start();

    return () => enemyIdle.stop();
  }, []);

  // Atualiza barra de vida
  useEffect(() => {
    Animated.timing(healthBarAnimation, {
      toValue: playerHealth / 100,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [playerHealth]);

  useEffect(() => {
    Animated.timing(enemyHealthBarAnimation, {
      toValue: enemyHealth / 100,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [enemyHealth]);

  const performAttack = (attackType) => {
    if (isAttacking) return;

    setIsAttacking(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    // Animação de ataque
    Animated.sequence([
      Animated.timing(attackAnimation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(attackAnimation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    // Animação do jogador atacando
    Animated.sequence([
      Animated.timing(playerAnimation, {
        toValue: 1.2,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.spring(playerAnimation, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Dano no inimigo
    const damage = attackType === 'heavy' ? 25 : attackType === 'special' ? 35 : 15;
    setEnemyHealth(prev => Math.max(0, prev - damage));
    setCombo(prev => prev + 1);
    setScore(prev => prev + damage * 10);

    // Animação de combo
    Animated.sequence([
      Animated.spring(comboAnimation, {
        toValue: 1,
        tension: 100,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(comboAnimation, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => setIsAttacking(false), 500);

    // Contra-ataque do inimigo
    if (enemyHealth > damage) {
      setTimeout(() => {
        enemyCounterAttack();
      }, 800);
    }
  };

  const enemyCounterAttack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Animação do inimigo atacando
    Animated.sequence([
      Animated.timing(enemyAnimation, {
        toValue: 1.15,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(enemyAnimation, {
        toValue: 1,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Dano no jogador
    const damage = Math.floor(Math.random() * 20) + 10;
    setPlayerHealth(prev => Math.max(0, prev - damage));
    setCombo(0); // Reset combo
  };

  const handleGesture = () => {
    // Função removida - usar botões em vez de gestos
  };

  const resetGame = () => {
    setPlayerHealth(100);
    setEnemyHealth(100);
    setCombo(0);
    setScore(0);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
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
        <LinearGradient
          colors={['rgba(0,0,0,0.6)', 'rgba(139,0,0,0.4)', 'rgba(0,0,0,0.7)']}
          style={styles.gradient}
        />

        {/* Header com stats */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Text style={styles.backButtonText}>← MENU</Text>
          </TouchableOpacity>

          <View style={styles.statsContainer}>
            <Text style={styles.scoreText}>PONTUAÇÃO: {score}</Text>
            <Text style={styles.comboText}>COMBO: {combo}x</Text>
          </View>
        </View>

        {/* Barras de vida */}
        <View style={styles.healthContainer}>
          {/* Vida do jogador */}
          <View style={styles.playerHealthSection}>
            <Text style={styles.healthLabel}>KRATOS</Text>
            <View style={styles.healthBarContainer}>
              <View style={styles.healthBarBackground} />
              <Animated.View
                style={[
                  styles.healthBar,
                  styles.playerHealthBar,
                  {
                    width: healthBarAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              />
            </View>
            <Text style={styles.healthText}>{playerHealth}/100</Text>
          </View>

          {/* Vida do inimigo */}
          <View style={styles.enemyHealthSection}>
            <Text style={styles.healthLabel}>DRAUGR</Text>
            <View style={styles.healthBarContainer}>
              <View style={styles.healthBarBackground} />
              <Animated.View
                style={[
                  styles.healthBar,
                  styles.enemyHealthBar,
                  {
                    width: enemyHealthBarAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              />
            </View>
            <Text style={styles.healthText}>{enemyHealth}/100</Text>
          </View>
        </View>

        {/* Arena de combate */}
        <View style={styles.arena}>
            {/* Jogador */}
            <Animated.View
              style={[
                styles.player,
                {
                  transform: [
                    { scale: playerAnimation },
                    {
                      translateX: attackAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, 20],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.playerEmoji}>⚔️</Text>
              <Text style={styles.characterName}>KRATOS</Text>
            </Animated.View>

            {/* Efeitos de ataque */}
            <Animated.View
              style={[
                styles.attackEffect,
                {
                  opacity: attackAnimation,
                  transform: [
                    {
                      scale: attackAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.5, 1.5],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.attackEmoji}>💥</Text>
            </Animated.View>

            {/* Inimigo */}
            <Animated.View
              style={[
                styles.enemy,
                {
                  transform: [
                    { scale: enemyAnimation },
                    {
                      translateX: attackAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, -10],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.enemyEmoji}>🧟</Text>
              <Text style={styles.characterName}>DRAUGR</Text>
            </Animated.View>

            {/* Combo indicator */}
            <Animated.View
              style={[
                styles.comboIndicator,
                {
                  opacity: comboAnimation,
                  transform: [
                    {
                      scale: comboAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.5, 1.2],
                      }),
                    },
                    {
                      translateY: comboAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, -30],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.comboText}>+{combo} COMBO!</Text>
            </Animated.View>
          </View>

        {/* Controles */}
        <View style={styles.controls}>
          <Text style={styles.instructionText}>
            Use os botões para atacar seus inimigos
          </Text>
          
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.attackButton, styles.lightAttack]}
              onPress={() => performAttack('light')}
              disabled={isAttacking}
            >
              <Text style={styles.buttonText}>ATAQUE LEVE</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.attackButton, styles.heavyAttack]}
              onPress={() => performAttack('heavy')}
              disabled={isAttacking}
            >
              <Text style={styles.buttonText}>ATAQUE PESADO</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.attackButton, styles.specialAttack]}
            onPress={() => performAttack('special')}
            disabled={isAttacking}
          >
            <Text style={styles.buttonText}>ATAQUE ESPECIAL</Text>
          </TouchableOpacity>

          {(playerHealth === 0 || enemyHealth === 0) && (
            <TouchableOpacity
              style={styles.resetButton}
              onPress={resetGame}
            >
              <Text style={styles.buttonText}>
                {playerHealth === 0 ? 'TENTAR NOVAMENTE' : 'VITÓRIA! JOGAR NOVAMENTE'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ImageBackground>
    </View>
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
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  backButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  backButtonText: {
    color: '#DC143C',
    fontSize: 16,
    fontWeight: '600',
  },
  statsContainer: {
    alignItems: 'flex-end',
  },
  scoreText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  comboText: {
    color: '#DC143C',
    fontSize: 14,
    fontWeight: 'bold',
  },
  healthContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  playerHealthSection: {
    marginBottom: 15,
  },
  enemyHealthSection: {
    alignItems: 'flex-end',
  },
  healthLabel: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  healthBarContainer: {
    width: 200,
    height: 20,
    position: 'relative',
    borderRadius: 10,
    overflow: 'hidden',
  },
  healthBarBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  healthBar: {
    position: 'absolute',
    height: '100%',
    borderRadius: 10,
  },
  playerHealthBar: {
    backgroundColor: '#00FF00',
  },
  enemyHealthBar: {
    backgroundColor: '#FF0000',
  },
  healthText: {
    color: '#FFF',
    fontSize: 12,
    marginTop: 5,
  },
  arena: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  player: {
    position: 'absolute',
    left: 50,
    alignItems: 'center',
  },
  enemy: {
    position: 'absolute',
    right: 50,
    alignItems: 'center',
  },
  playerEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  enemyEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  characterName: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  attackEffect: {
    position: 'absolute',
  },
  attackEmoji: {
    fontSize: 40,
  },
  comboIndicator: {
    position: 'absolute',
    top: '30%',
  },
  controls: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  instructionText: {
    color: '#CCC',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  attackButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  lightAttack: {
    backgroundColor: '#4CAF50',
    flex: 0.48,
  },
  heavyAttack: {
    backgroundColor: '#FF9800',
    flex: 0.48,
  },
  specialAttack: {
    backgroundColor: '#9C27B0',
  },
  resetButton: {
    backgroundColor: '#DC143C',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 15,
    elevation: 3,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
