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

const characters = [
  {
    id: 1,
    name: 'KRATOS',
    title: 'O Fantasma de Esparta',
    description: 'Ex-deus da guerra grego, agora vive em Midgard com seu filho Atreus. Busca redenção por seus crimes passados.',
    strength: 95,
    wisdom: 70,
    speed: 80,
    magic: 85,
    icon: '⚔️',
    faction: 'Protagonista',
    abilities: ['Fúria Espartana', 'Força Divina', 'Resistência Lendária'],
    quote: 'O passado não pode ser mudado, mas o futuro está em nossas mãos.',
  },
  {
    id: 2,
    name: 'ATREUS',
    title: 'Loki',
    description: 'Filho de Kratos, meio deus com sangue gigante. Está aprendendo sobre seus poderes e destino.',
    strength: 60,
    wisdom: 85,
    speed: 90,
    magic: 95,
    icon: '🏹',
    faction: 'Protagonista',
    abilities: ['Tiro Certeiro', 'Invocação Animal', 'Runas Mágicas'],
    quote: 'Eu sou melhor do que isso.',
  },
  {
    id: 3,
    name: 'FREYA',
    title: 'A Rainha Bruxa',
    description: 'Poderosa deusa Vanir, ex-esposa de Odin. Mestra da magia seidr e protetora de Midgard.',
    strength: 70,
    wisdom: 95,
    speed: 75,
    magic: 100,
    icon: '🔮',
    faction: 'Aliada',
    abilities: ['Magia Seidr', 'Cura Divina', 'Proteção Rúnica'],
    quote: 'A magia flui através de todas as coisas vivas.',
  },
  {
    id: 4,
    name: 'BALDUR',
    title: 'O Invulnerável',
    description: 'Filho de Odin amaldiçoado com invulnerabilidade, mas incapaz de sentir qualquer coisa.',
    strength: 90,
    wisdom: 60,
    speed: 85,
    magic: 80,
    icon: '❄️',
    faction: 'Antagonista',
    abilities: ['Invulnerabilidade', 'Força Divina', 'Manipulação Elemental'],
    quote: 'Eu não posso sentir nada!',
  },
  {
    id: 5,
    name: 'ODIN',
    title: 'O Pai de Todos',
    description: 'Governante supremo de Asgard. Obcecado por conhecimento e em prevenir o Ragnarök.',
    strength: 85,
    wisdom: 100,
    speed: 70,
    magic: 95,
    icon: '👁️',
    faction: 'Antagonista',
    abilities: ['Onisciência', 'Magia Rúnica', 'Manipulação Mental'],
    quote: 'Conhecimento é poder, e poder é tudo.',
  },
  {
    id: 6,
    name: 'THOR',
    title: 'O Deus do Trovão',
    description: 'Filho de Odin, brutalmente forte e implacável. Porta o martelo Mjöllnir.',
    strength: 100,
    wisdom: 50,
    speed: 75,
    magic: 85,
    icon: '⚡',
    faction: 'Antagonista',
    abilities: ['Controle do Trovão', 'Força Titânica', 'Mjöllnir'],
    quote: 'O trovão ecoa através dos nove reinos.',
  },
  {
    id: 7,
    name: 'MIMIR',
    title: 'O Mais Sábio',
    description: 'Cabeça falante de um antigo deus, fonte de conhecimento infinito.',
    strength: 10,
    wisdom: 100,
    speed: 20,
    magic: 90,
    icon: '🗣️',
    faction: 'Aliado',
    abilities: ['Conhecimento Infinito', 'Visão Verdadeira', 'Memórias Antigas'],
    quote: 'Ah, que história temos para contar!',
  },
  {
    id: 8,
    name: 'JÖRMUNGANDR',
    title: 'A Serpente do Mundo',
    description: 'Gigantesca serpente que circunda Midgard, filho de Loki do futuro.',
    strength: 100,
    wisdom: 80,
    speed: 60,
    magic: 85,
    icon: '🐍',
    faction: 'Neutro',
    abilities: ['Tamanho Colossal', 'Veneno Mortal', 'Viagem Temporal'],
    quote: '*Sibila em idioma antigo*',
  },
];

export default function CharactersScreen() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const scrollY = useRef(new Animated.Value(0)).current;
  const characterAnimations = useRef(
    characters.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // Animação de entrada dos personagens
    Animated.stagger(
      80,
      characterAnimations.map((anim) =>
        Animated.spring(anim, {
          toValue: 1,
          tension: 80,
          friction: 8,
          useNativeDriver: true,
        })
      )
    ).start();
  }, []);

  const handleCharacterPress = (character) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedCharacter(selectedCharacter?.id === character.id ? null : character);
  };

  const getFactionColor = (faction) => {
    switch (faction) {
      case 'Protagonista': return '#4CAF50';
      case 'Aliado': return '#2196F3';
      case 'Aliada': return '#2196F3';
      case 'Antagonista': return '#F44336';
      case 'Neutro': return '#FF9800';
      default: return '#FFF';
    }
  };

  const filteredCharacters = characters.filter(character => {
    if (activeTab === 'all') return true;
    return character.faction.toLowerCase().includes(activeTab);
  });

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

  const TabButton = ({ title, key, isActive, onPress }) => (
    <TouchableOpacity
      style={[styles.tabButton, isActive && styles.activeTab]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.tabText, isActive && styles.activeTabText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=1200&fit=crop',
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
          
          <Text style={styles.title}>PERSONAGENS</Text>
          <View style={styles.titleUnderline} />
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsContent}
          >
            <TabButton
              title="TODOS"
              isActive={activeTab === 'all'}
              onPress={() => setActiveTab('all')}
            />
            <TabButton
              title="HERÓIS"
              isActive={activeTab === 'protagonista'}
              onPress={() => setActiveTab('protagonista')}
            />
            <TabButton
              title="ALIADOS"
              isActive={activeTab === 'aliado'}
              onPress={() => setActiveTab('aliado')}
            />
            <TabButton
              title="INIMIGOS"
              isActive={activeTab === 'antagonista'}
              onPress={() => setActiveTab('antagonista')}
            />
          </ScrollView>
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
          {filteredCharacters.map((character, index) => (
            <Animated.View
              key={character.id}
              style={[
                styles.characterCard,
                {
                  transform: [
                    {
                      translateY: characterAnimations[index]?.interpolate({
                        inputRange: [0, 1],
                        outputRange: [50, 0],
                      }) || 0,
                    },
                    {
                      scale: selectedCharacter?.id === character.id ? 1.02 : 1,
                    },
                  ],
                  opacity: characterAnimations[index] || 1,
                },
              ]}
            >
              <TouchableOpacity
                onPress={() => handleCharacterPress(character)}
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
                  <View style={styles.characterHeader}>
                    <View style={styles.characterIconContainer}>
                      <Text style={styles.characterIcon}>{character.icon}</Text>
                    </View>
                    
                    <View style={styles.characterInfo}>
                      <Text style={styles.characterName}>{character.name}</Text>
                      <Text style={styles.characterTitle}>{character.title}</Text>
                      <Text
                        style={[
                          styles.characterFaction,
                          { color: getFactionColor(character.faction) },
                        ]}
                      >
                        {character.faction}
                      </Text>
                    </View>

                    <Text style={styles.expandIcon}>
                      {selectedCharacter?.id === character.id ? '−' : '+'}
                    </Text>
                  </View>

                  <Text style={styles.characterDescription}>
                    {character.description}
                  </Text>

                  {selectedCharacter?.id === character.id && (
                    <Animated.View style={styles.characterDetails}>
                      {/* Stats */}
                      <View style={styles.statsSection}>
                        <Text style={styles.sectionTitle}>ATRIBUTOS</Text>
                        <StatBar label="FORÇA" value={character.strength} color="#FF4444" />
                        <StatBar label="SABEDORIA" value={character.wisdom} color="#44FF44" />
                        <StatBar label="VELOCIDADE" value={character.speed} color="#4444FF" />
                        <StatBar label="MAGIA" value={character.magic} color="#FF44FF" />
                      </View>

                      {/* Abilities */}
                      <View style={styles.abilitiesSection}>
                        <Text style={styles.sectionTitle}>HABILIDADES</Text>
                        {character.abilities.map((ability, abilityIndex) => (
                          <View key={abilityIndex} style={styles.abilityItem}>
                            <Text style={styles.abilityBullet}>•</Text>
                            <Text style={styles.abilityText}>{ability}</Text>
                          </View>
                        ))}
                      </View>

                      {/* Quote */}
                      <View style={styles.quoteSection}>
                        <Text style={styles.quoteText}>"{character.quote}"</Text>
                        <Text style={styles.quoteAuthor}>- {character.name}</Text>
                      </View>
                    </Animated.View>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          ))}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              "Em um mundo cheio de deuses e monstros, são as escolhas que fazem o herói."
            </Text>
          </View>
        </Animated.ScrollView>

        {/* Floating effects */}
        <View style={styles.effectsContainer}>
          {[...Array(8)].map((_, index) => (
            <FloatingSymbol key={index} index={index} />
          ))}
        </View>
      </ImageBackground>
    </View>
  );
}

// Componente de símbolos flutuantes
function FloatingSymbol({ index }) {
  const symbolAnimation = useRef(new Animated.Value(0)).current;
  const rotationAnimation = useRef(new Animated.Value(0)).current;
  const symbols = ['ᚦ', 'ᚱ', 'ᚨ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ', 'ᛈ'];

  useEffect(() => {
    const animateSymbol = () => {
      Animated.loop(
        Animated.parallel([
          Animated.timing(symbolAnimation, {
            toValue: 1,
            duration: 10000 + index * 800,
            useNativeDriver: true,
          }),
          Animated.timing(rotationAnimation, {
            toValue: 1,
            duration: 6000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    setTimeout(animateSymbol, index * 400);
  }, []);

  const translateY = symbolAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 50, -100],
  });

  const rotate = rotationAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const opacity = symbolAnimation.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.7, 0.7, 0],
  });

  return (
    <Animated.View
      style={[
        styles.symbol,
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
      <Text style={styles.symbolText}>
        {symbols[index % symbols.length]}
      </Text>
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
    marginBottom: 20,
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
    width: 180,
    height: 3,
    backgroundColor: '#DC143C',
    marginTop: 10,
  },
  tabsContainer: {
    marginBottom: 20,
  },
  tabsContent: {
    paddingHorizontal: 20,
  },
  tabButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  activeTab: {
    backgroundColor: 'rgba(220, 20, 60, 0.3)',
    borderColor: '#DC143C',
  },
  tabText: {
    color: '#CCC',
    fontSize: 12,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  characterCard: {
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
  characterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  characterIconContainer: {
    width: 60,
    height: 60,
    backgroundColor: 'rgba(139, 0, 0, 0.3)',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  characterIcon: {
    fontSize: 30,
  },
  characterInfo: {
    flex: 1,
  },
  characterName: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
    letterSpacing: 1,
  },
  characterTitle: {
    color: '#DC143C',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  characterFaction: {
    fontSize: 12,
    fontWeight: '600',
  },
  expandIcon: {
    color: '#DC143C',
    fontSize: 24,
    fontWeight: 'bold',
  },
  characterDescription: {
    color: '#CCC',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  characterDetails: {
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
  quoteSection: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#DC143C',
  },
  quoteText: {
    color: '#FFF',
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: 5,
  },
  quoteAuthor: {
    color: '#DC143C',
    fontSize: 12,
    textAlign: 'right',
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
  effectsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  symbol: {
    position: 'absolute',
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  symbolText: {
    color: '#DC143C',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
