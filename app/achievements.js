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

const achievements = [
  {
    id: 1,
    title: 'PRIMEIRA VITÓRIA',
    description: 'Derrote seu primeiro inimigo',
    points: 100,
    icon: '⚔️',
    rarity: 'Bronze',
    unlocked: true,
    progress: 100,
    requirement: 'Vencer 1 combate',
  },
  {
    id: 2,
    title: 'GUERREIRO IMPLACÁVEL',
    description: 'Derrote 50 inimigos',
    points: 500,
    icon: '🏆',
    rarity: 'Prata',
    unlocked: true,
    progress: 100,
    requirement: 'Vencer 50 combates',
  },
  {
    id: 3,
    title: 'MESTRE DAS ARMAS',
    description: 'Colete todas as armas lendárias',
    points: 1000,
    icon: '🗡️',
    rarity: 'Ouro',
    unlocked: false,
    progress: 66,
    requirement: 'Coletar 6/6 armas',
  },
  {
    id: 4,
    title: 'LENDA NÓRDICA',
    description: 'Complete a jornada principal',
    points: 2000,
    icon: '👑',
    rarity: 'Platina',
    unlocked: false,
    progress: 85,
    requirement: 'Finalizar história principal',
  },
  {
    id: 5,
    title: 'COMBO MASTER',
    description: 'Execute um combo de 100 ataques',
    points: 750,
    icon: '💥',
    rarity: 'Prata',
    unlocked: false,
    progress: 45,
    requirement: 'Combo de 100 ataques',
  },
  {
    id: 6,
    title: 'SEM MISERICÓRDIA',
    description: 'Vença uma batalha sem tomar dano',
    points: 1500,
    icon: '🛡️',
    rarity: 'Ouro',
    unlocked: false,
    progress: 0,
    requirement: 'Vitória com vida cheia',
  },
  {
    id: 7,
    title: 'EXPLORADOR',
    description: 'Descubra todos os locais secretos',
    points: 800,
    icon: '🗺️',
    rarity: 'Prata',
    unlocked: false,
    progress: 20,
    requirement: 'Explorar 10/10 locais',
  },
  {
    id: 8,
    title: 'DEUS DA GUERRA',
    description: 'Alcance o poder máximo',
    points: 5000,
    icon: '⚡',
    rarity: 'Diamante',
    unlocked: false,
    progress: 10,
    requirement: 'Nível máximo alcançado',
  },
];

export default function AchievementsScreen() {
  const [filter, setFilter] = useState('all');
  const [totalPoints, setTotalPoints] = useState(0);
  const scrollY = useRef(new Animated.Value(0)).current;
  const achievementAnimations = useRef(
    achievements.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // Calcular pontos totais
    const points = achievements
      .filter(achievement => achievement.unlocked)
      .reduce((sum, achievement) => sum + achievement.points, 0);
    setTotalPoints(points);

    // Animação de entrada
    Animated.stagger(
      100,
      achievementAnimations.map((anim) =>
        Animated.spring(anim, {
          toValue: 1,
          tension: 80,
          friction: 8,
          useNativeDriver: true,
        })
      )
    ).start();
  }, []);

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'Bronze': return '#CD7F32';
      case 'Prata': return '#C0C0C0';
      case 'Ouro': return '#FFD700';
      case 'Platina': return '#E5E4E2';
      case 'Diamante': return '#B9F2FF';
      default: return '#FFF';
    }
  };

  const filteredAchievements = achievements.filter(achievement => {
    if (filter === 'all') return true;
    if (filter === 'unlocked') return achievement.unlocked;
    if (filter === 'locked') return !achievement.unlocked;
    return achievement.rarity === filter;
  });

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const completionPercentage = Math.round((unlockedCount / achievements.length) * 100);

  const FilterButton = ({ title, filterKey, isActive, onPress }) => (
    <TouchableOpacity
      style={[styles.filterButton, isActive && styles.activeFilter]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.filterText, isActive && styles.activeFilterText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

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
          
          <Text style={styles.title}>CONQUISTAS</Text>
          <View style={styles.titleUnderline} />
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{unlockedCount}</Text>
            <Text style={styles.statLabel}>DESBLOQUEADAS</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{completionPercentage}%</Text>
            <Text style={styles.statLabel}>PROGRESSO</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{totalPoints}</Text>
            <Text style={styles.statLabel}>PONTOS</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>Progresso Geral</Text>
          <View style={styles.progressBarBackground}>
            <Animated.View
              style={[
                styles.progressBar,
                {
                  width: `${completionPercentage}%`,
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {unlockedCount} de {achievements.length} conquistas
          </Text>
        </View>

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContent}
          >
            <FilterButton
              title="TODAS"
              filterKey="all"
              isActive={filter === 'all'}
              onPress={() => setFilter('all')}
            />
            <FilterButton
              title="DESBLOQUEADAS"
              filterKey="unlocked"
              isActive={filter === 'unlocked'}
              onPress={() => setFilter('unlocked')}
            />
            <FilterButton
              title="BLOQUEADAS"
              filterKey="locked"
              isActive={filter === 'locked'}
              onPress={() => setFilter('locked')}
            />
            <FilterButton
              title="BRONZE"
              filterKey="Bronze"
              isActive={filter === 'Bronze'}
              onPress={() => setFilter('Bronze')}
            />
            <FilterButton
              title="PRATA"
              filterKey="Prata"
              isActive={filter === 'Prata'}
              onPress={() => setFilter('Prata')}
            />
            <FilterButton
              title="OURO"
              filterKey="Ouro"
              isActive={filter === 'Ouro'}
              onPress={() => setFilter('Ouro')}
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
          {filteredAchievements.map((achievement, index) => (
            <Animated.View
              key={achievement.id}
              style={[
                styles.achievementCard,
                {
                  transform: [
                    {
                      translateY: achievementAnimations[index]?.interpolate({
                        inputRange: [0, 1],
                        outputRange: [50, 0],
                      }) || 0,
                    },
                  ],
                  opacity: achievementAnimations[index] || 1,
                },
              ]}
            >
              <TouchableOpacity
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={
                    achievement.unlocked
                      ? ['rgba(139,0,0,0.4)', 'rgba(220,20,60,0.3)', 'rgba(139,0,0,0.4)']
                      : ['rgba(50,50,50,0.4)', 'rgba(100,100,100,0.3)', 'rgba(50,50,50,0.4)']
                  }
                  style={styles.cardGradient}
                >
                  <View style={styles.achievementHeader}>
                    <View style={[
                      styles.achievementIconContainer,
                      { opacity: achievement.unlocked ? 1 : 0.5 }
                    ]}>
                      <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                      {achievement.unlocked && (
                        <View style={styles.unlockedBadge}>
                          <Text style={styles.unlockedBadgeText}>✓</Text>
                        </View>
                      )}
                    </View>
                    
                    <View style={styles.achievementInfo}>
                      <Text style={[
                        styles.achievementTitle,
                        { opacity: achievement.unlocked ? 1 : 0.7 }
                      ]}>
                        {achievement.title}
                      </Text>
                      <Text style={[
                        styles.achievementDescription,
                        { opacity: achievement.unlocked ? 1 : 0.6 }
                      ]}>
                        {achievement.description}
                      </Text>
                      <Text
                        style={[
                          styles.achievementRarity,
                          { color: getRarityColor(achievement.rarity) },
                        ]}
                      >
                        {achievement.rarity} • {achievement.points} pts
                      </Text>
                    </View>

                    <View style={styles.progressInfo}>
                      <Text style={styles.progressPercentage}>
                        {achievement.progress}%
                      </Text>
                      {!achievement.unlocked && (
                        <View style={styles.lockIcon}>
                          <Text style={styles.lockIconText}>🔒</Text>
                        </View>
                      )}
                    </View>
                  </View>

                  {/* Progress bar */}
                  <View style={styles.achievementProgressContainer}>
                    <View style={styles.achievementProgressBackground}>
                      <Animated.View
                        style={[
                          styles.achievementProgressBar,
                          {
                            width: `${achievement.progress}%`,
                            backgroundColor: achievement.unlocked 
                              ? '#4CAF50' 
                              : getRarityColor(achievement.rarity),
                          },
                        ]}
                      />
                    </View>
                    <Text style={styles.requirementText}>
                      {achievement.requirement}
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          ))}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              "A verdadeira conquista não está na vitória, mas na jornada."
            </Text>
          </View>
        </Animated.ScrollView>

        {/* Floating trophies */}
        <View style={styles.effectsContainer}>
          {[...Array(6)].map((_, index) => (
            <FloatingTrophy key={index} index={index} />
          ))}
        </View>
      </ImageBackground>
    </View>
  );
}

// Componente de troféus flutuantes
function FloatingTrophy({ index }) {
  const trophyAnimation = useRef(new Animated.Value(0)).current;
  const rotationAnimation = useRef(new Animated.Value(0)).current;
  const trophies = ['🏆', '🥇', '🎖️', '👑', '⭐', '💎'];

  useEffect(() => {
    const animateTrophy = () => {
      Animated.loop(
        Animated.parallel([
          Animated.timing(trophyAnimation, {
            toValue: 1,
            duration: 12000 + index * 1000,
            useNativeDriver: true,
          }),
          Animated.timing(rotationAnimation, {
            toValue: 1,
            duration: 8000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    setTimeout(animateTrophy, index * 500);
  }, []);

  const translateY = trophyAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 50, -100],
  });

  const rotate = rotationAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const opacity = trophyAnimation.interpolate({
    inputRange: [0, 0.1, 0.9, 1],
    outputRange: [0, 0.8, 0.8, 0],
  });

  return (
    <Animated.View
      style={[
        styles.trophy,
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
      <Text style={styles.trophyText}>
        {trophies[index % trophies.length]}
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#CCC',
    fontSize: 12,
    marginTop: 5,
  },
  progressContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  progressLabel: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    marginBottom: 5,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  progressText: {
    color: '#CCC',
    fontSize: 12,
  },
  filtersContainer: {
    marginBottom: 20,
  },
  filtersContent: {
    paddingHorizontal: 20,
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  activeFilter: {
    backgroundColor: 'rgba(220, 20, 60, 0.3)',
    borderColor: '#DC143C',
  },
  filterText: {
    color: '#CCC',
    fontSize: 12,
    fontWeight: '600',
  },
  activeFilterText: {
    color: '#FFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  achievementCard: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  cardGradient: {
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  achievementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  achievementIconContainer: {
    width: 50,
    height: 50,
    backgroundColor: 'rgba(139, 0, 0, 0.3)',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    position: 'relative',
  },
  achievementIcon: {
    fontSize: 24,
  },
  unlockedBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    width: 20,
    height: 20,
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unlockedBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  achievementDescription: {
    color: '#CCC',
    fontSize: 12,
    marginBottom: 4,
  },
  achievementRarity: {
    fontSize: 12,
    fontWeight: '600',
  },
  progressInfo: {
    alignItems: 'center',
  },
  progressPercentage: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  lockIcon: {
    marginTop: 5,
  },
  lockIconText: {
    fontSize: 16,
  },
  achievementProgressContainer: {
    marginTop: 10,
  },
  achievementProgressBackground: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 3,
    marginBottom: 5,
  },
  achievementProgressBar: {
    height: '100%',
    borderRadius: 3,
  },
  requirementText: {
    color: '#999',
    fontSize: 11,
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
  trophy: {
    position: 'absolute',
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trophyText: {
    fontSize: 20,
  },
});
