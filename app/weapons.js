import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  ScrollView,
  ImageBackground,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

const weapons = [
  {
    id: 1,
    name: 'LEVIATÃ',
    description: 'Machado mágico de gelo forjado pelos anões',
    damage: 85,
    speed: 70,
    magic: 90,
    icon: '🪓',
    rarity: 'Lendária',
    abilities: ['Congelamento', 'Retorno Mágico', 'Explosão de Gelo'],
  },
  {
    id: 2,
    name: 'LÂMINAS DO CAOS',
    description: 'Armas amaldiçoadas ligadas aos braços de Kratos',
    damage: 95,
    speed: 85,
    magic: 75,
    icon: '⚔️',
    rarity: 'Mítica',
    abilities: ['Chamas Infernais', 'Correntes Extensíveis', 'Fúria Ardente'],
  },
  {
    id: 3,
    name: 'ESCUDO GUARDIÃO',
    description: 'Escudo resistente feito de madeira de Yggdrasil',
    damage: 30,
    speed: 95,
    magic: 60,
    icon: '🛡️',
    rarity: 'Épica',
    abilities: ['Bloqueio Perfeito', 'Contra-ataque', 'Proteção Rúnica'],
  },
  {
    id: 4,
    name: 'PUNHOS DE FERRO',
    description: 'Luvas reforçadas para combate corpo a corpo',
    damage: 70,
    speed: 90,
    magic: 40,
    icon: '👊',
    rarity: 'Rara',
    abilities: ['Atordoamento', 'Combo Rápido', 'Quebra-Guarda'],
  },
  {
    id: 5,
    name: 'ARCO DE TALON',
    description: 'Arco élfico encantado com precisão mortal',
    damage: 80,
    speed: 75,
    magic: 85,
    icon: '🏹',
    rarity: 'Épica',
    abilities: ['Tiro Perfurante', 'Chuva de Flechas', 'Marca do Caçador'],
  },
  {
    id: 6,
    name: 'MARTELO DE THOR',
    description: 'Mjöllnir - O martelo do deus do trovão',
    damage: 100,
    speed: 50,
    magic: 95,
    icon: '🔨',
    rarity: 'Divina',
    abilities: ['Trovão Devastador', 'Voo Retornável', 'Tempestade'],
  },
];

export default function WeaponsScreen() {
  const [selectedWeapon, setSelectedWeapon] = useState(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const weaponAnimations = useRef(
    weapons.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // Animação de entrada das armas
    Animated.stagger(
      100,
      weaponAnimations.map((anim) =>
        Animated.spring(anim, {
          toValue: 1,
          tension: 80,
          friction: 8,
          useNativeDriver: true,
        })
      )
    ).start();
  }, []);

  const handleWeaponPress = (weapon) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedWeapon(selectedWeapon?.id === weapon.id ? null : weapon);
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'Divina': return '#FFD700';
      case 'Mítica': return '#E91E63';
      case 'Lendária': return '#FF9800';
      case 'Épica': return '#9C27B0';
      case 'Rara': return '#2196F3';
      default: return '#FFF';
    }
  };

  const StatBar = ({ label, value, color }) => (
    <View style={styles.statContainer}>
      <Text style={styles.statLabel}>{label}</Text>
      <View style={styles.statBarBackground}>
        <Animated.View
          style={[
            styles.statBar,
            {
              width: `${value}%`,
              backgroundColor: color,
            },
          ]}
        />
      </View>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1578323851363-eec0746eb3ea?w=800&h=1200&fit=crop',
        }}
        style={styles.background}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.8)', 'rgba(139,0,0,0.6)', 'rgba(0,0,0,0.9)']}
          style={styles.gradient}
        />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Text style={styles.backButtonText}>← VOLTAR</Text>
          </TouchableOpacity>
          
          <Text style={styles.title}>ARSENAL</Text>
          <View style={styles.titleUnderline} />
        </View>

        <Animated.ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false }
          )}
          scrollEventThrottle={16}
        >
          {weapons.map((weapon, index) => (
            <Animated.View
              key={weapon.id}
              style={[
                styles.weaponCard,
                {
                  transform: [
                    {
                      translateY: weaponAnimations[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [50, 0],
                      }),
                    },
                    {
                      scale: selectedWeapon?.id === weapon.id ? 1.02 : 1,
                    },
                  ],
                  opacity: weaponAnimations[index],
                },
              ]}
            >
              <TouchableOpacity
                onPress={() => handleWeaponPress(weapon)}
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={[
                    'rgba(139,0,0,0.4)',
                    'rgba(220,20,60,0.3)',
                    'rgba(139,0,0,0.4)',
                  ]}
                  style={styles.cardGradient}
                >
                  <View style={styles.weaponHeader}>
                    <View style={styles.weaponIconContainer}>
                      <Text style={styles.weaponIcon}>{weapon.icon}</Text>
                    </View>
                    
                    <View style={styles.weaponInfo}>
                      <Text style={styles.weaponName}>{weapon.name}</Text>
                      <Text
                        style={[
                          styles.weaponRarity,
                          { color: getRarityColor(weapon.rarity) },
                        ]}
                      >
                        {weapon.rarity}
                      </Text>
                    </View>

                    <Text style={styles.expandIcon}>
                      {selectedWeapon?.id === weapon.id ? '−' : '+'}
                    </Text>
                  </View>

                  <Text style={styles.weaponDescription}>
                    {weapon.description}
                  </Text>

                  {selectedWeapon?.id === weapon.id && (
                    <Animated.View style={styles.weaponDetails}>
                      {/* Stats */}
                      <View style={styles.statsSection}>
                        <Text style={styles.sectionTitle}>ATRIBUTOS</Text>
                        <StatBar label="DANO" value={weapon.damage} color="#FF4444" />
                        <StatBar label="VELOCIDADE" value={weapon.speed} color="#44FF44" />
                        <StatBar label="MAGIA" value={weapon.magic} color="#4444FF" />
                      </View>

                      {/* Abilities */}
                      <View style={styles.abilitiesSection}>
                        <Text style={styles.sectionTitle}>HABILIDADES</Text>
                        {weapon.abilities.map((ability, abilityIndex) => (
                          <View key={abilityIndex} style={styles.abilityItem}>
                            <Text style={styles.abilityBullet}>•</Text>
                            <Text style={styles.abilityText}>{ability}</Text>
                          </View>
                        ))}
                      </View>

                      {/* Action Button */}
                      <TouchableOpacity
                        style={styles.equipButton}
                        onPress={() => {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                          // Lógica para equipar arma
                        }}
                      >
                        <LinearGradient
                          colors={['#8B0000', '#DC143C', '#8B0000']}
                          style={styles.equipButtonGradient}
                        >
                          <Text style={styles.equipButtonText}>EQUIPAR</Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </Animated.View>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          ))}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              "As armas não fazem o guerreiro. O guerreiro faz as armas."
            </Text>
          </View>
        </Animated.ScrollView>

        {/* Floating particles */}
        <View style={styles.particlesContainer}>
          {[...Array(10)].map((_, index) => (
            <FloatingRune key={index} index={index} />
          ))}
        </View>
      </ImageBackground>
    </View>
  );
}

// Componente de runas flutuantes
function FloatingRune({ index }) {
  const runeAnimation = useRef(new Animated.Value(0)).current;
  const rotationAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateRune = () => {
      Animated.loop(
        Animated.parallel([
          Animated.timing(runeAnimation, {
            toValue: 1,
            duration: 8000 + index * 500,
            useNativeDriver: true,
          }),
          Animated.timing(rotationAnimation, {
            toValue: 1,
            duration: 4000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    setTimeout(animateRune, index * 300);
  }, []);

  const translateY = runeAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 50, -100],
  });

  const rotate = rotationAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const opacity = runeAnimation.interpolate({
    inputRange: [0, 0.2, 0.8, 1],
    outputRange: [0, 0.6, 0.6, 0],
  });

  return (
    <Animated.View
      style={[
        styles.rune,
        {
          left: Math.random() * (width - 30),
          transform: [
            { translateY },
            { rotate },
          ],
          opacity,
        },
      ]}
    >
      <Text style={styles.runeText}>ᚱ</Text>
    </Animated.View>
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
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  backButtonText: {
    color: '#DC143C',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    textShadowColor: 'rgba(139, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    letterSpacing: 2,
  },
  titleUnderline: {
    width: 120,
    height: 3,
    backgroundColor: '#DC143C',
    marginTop: 10,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  weaponCard: {
    marginBottom: 20,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#DC143C',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  cardGradient: {
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  weaponHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  weaponIconContainer: {
    width: 60,
    height: 60,
    backgroundColor: 'rgba(139, 0, 0, 0.3)',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  weaponIcon: {
    fontSize: 30,
  },
  weaponInfo: {
    flex: 1,
  },
  weaponName: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
    letterSpacing: 1,
  },
  weaponRarity: {
    fontSize: 14,
    fontWeight: '600',
  },
  expandIcon: {
    color: '#DC143C',
    fontSize: 24,
    fontWeight: 'bold',
  },
  weaponDescription: {
    color: '#CCC',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  weaponDetails: {
    marginTop: 15,
  },
  statsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    letterSpacing: 1,
  },
  statContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statLabel: {
    color: '#CCC',
    fontSize: 12,
    width: 80,
  },
  statBarBackground: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    marginHorizontal: 10,
  },
  statBar: {
    height: '100%',
    borderRadius: 4,
  },
  statValue: {
    color: '#FFF',
    fontSize: 12,
    width: 30,
    textAlign: 'right',
  },
  abilitiesSection: {
    marginBottom: 20,
  },
  abilityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  abilityBullet: {
    color: '#DC143C',
    fontSize: 16,
    marginRight: 8,
  },
  abilityText: {
    color: '#CCC',
    fontSize: 14,
    flex: 1,
  },
  equipButton: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  equipButtonGradient: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  equipButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  footer: {
    alignItems: 'center',
    marginTop: 30,
    paddingHorizontal: 20,
  },
  footerText: {
    color: '#DC143C',
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  particlesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  rune: {
    position: 'absolute',
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  runeText: {
    color: '#DC143C',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
