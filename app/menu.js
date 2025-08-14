import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  ImageBackground,
  Dimensions,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

const menuItems = [
  { id: 1, title: 'NOVA JORNADA', subtitle: 'Iniciar nova aventura', route: '/game', icon: '⚔️' },
  { id: 2, title: 'ARMAS', subtitle: 'Arsenal de Kratos', route: '/weapons', icon: '🪓' },
  { id: 3, title: 'PERSONAGENS', subtitle: 'Heróis e inimigos', route: '/characters', icon: '👤' },
  { id: 4, title: 'CONQUISTAS', subtitle: 'Feitos épicos', route: '/achievements', icon: '🏆' },
  { id: 5, title: 'CONFIGURAÇÕES', subtitle: 'Opções do jogo', route: '/settings', icon: '⚙️' },
];

export default function MenuScreen() {
  const [selectedItem, setSelectedItem] = useState(null);
  const backgroundAnimation = useRef(new Animated.Value(0)).current;
  const titleAnimation = useRef(new Animated.Value(-50)).current;
  const menuAnimations = useRef(
    menuItems.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // Animação de entrada
    Animated.sequence([
      Animated.timing(backgroundAnimation, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(titleAnimation, {
        toValue: 0,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.stagger(
        150,
        menuAnimations.map((anim) =>
          Animated.spring(anim, {
            toValue: 1,
            tension: 80,
            friction: 8,
            useNativeDriver: true,
          })
        )
      ),
    ]).start();
  }, []);

  const handleMenuPress = (item) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedItem(item.id);
    
    // Animação de saída
    Animated.timing(backgroundAnimation, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      router.push(item.route);
    });
  };

  const handleBackPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1578323851363-eec0746eb3ea?w=800&h=1200&fit=crop',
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
            colors={['rgba(0,0,0,0.7)', 'rgba(139,0,0,0.5)', 'rgba(0,0,0,0.8)']}
            style={styles.gradient}
          />
        </Animated.View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <Animated.View
            style={[
              styles.header,
              {
                transform: [{ translateY: titleAnimation }],
              },
            ]}
          >
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackPress}
              activeOpacity={0.7}
            >
              <Text style={styles.backButtonText}>← VOLTAR</Text>
            </TouchableOpacity>
            
            <Text style={styles.title}>MENU PRINCIPAL</Text>
            <View style={styles.titleUnderline} />
          </Animated.View>

          {/* Menu Items */}
          <View style={styles.menuContainer}>
            {menuItems.map((item, index) => (
              <Animated.View
                key={item.id}
                style={[
                  styles.menuItemContainer,
                  {
                    transform: [
                      {
                        translateX: menuAnimations[index].interpolate({
                          inputRange: [0, 1],
                          outputRange: [-width, 0],
                        }),
                      },
                      {
                        scale: selectedItem === item.id ? 0.95 : 1,
                      },
                    ],
                    opacity: menuAnimations[index],
                  },
                ]}
              >
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => handleMenuPress(item)}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={[
                      'rgba(139,0,0,0.3)',
                      'rgba(220,20,60,0.2)',
                      'rgba(139,0,0,0.3)',
                    ]}
                    style={styles.menuItemGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <View style={styles.menuItemContent}>
                      <View style={styles.iconContainer}>
                        <Text style={styles.menuIcon}>{item.icon}</Text>
                      </View>
                      
                      <View style={styles.textContainer}>
                        <Text style={styles.menuTitle}>{item.title}</Text>
                        <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                      </View>
                      
                      <View style={styles.arrowContainer}>
                        <Text style={styles.arrow}>→</Text>
                      </View>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          {/* Footer */}
          <Animated.View
            style={[
              styles.footer,
              {
                opacity: backgroundAnimation,
              },
            ]}
          >
            <Text style={styles.footerText}>
              "A vingança é um prato que se serve frio"
            </Text>
            <Text style={styles.footerSubtext}>- Kratos</Text>
          </Animated.View>
        </ScrollView>

        {/* Efeitos visuais */}
        <View style={styles.effectsContainer}>
          {[...Array(15)].map((_, index) => (
            <FloatingEmber key={index} index={index} />
          ))}
        </View>
      </ImageBackground>
    </View>
  );
}

// Componente de brasas flutuantes
function FloatingEmber({ index }) {
  const emberAnimation = useRef(new Animated.Value(0)).current;
  const opacityAnimation = useRef(new Animated.Value(0)).current;
  const scaleAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateEmber = () => {
      Animated.loop(
        Animated.parallel([
          Animated.timing(emberAnimation, {
            toValue: 1,
            duration: 4000 + index * 300,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(opacityAnimation, {
              toValue: 0.8,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(opacityAnimation, {
              toValue: 0,
              duration: 3000,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.spring(scaleAnimation, {
              toValue: 1,
              tension: 50,
              friction: 4,
              useNativeDriver: true,
            }),
            Animated.timing(scaleAnimation, {
              toValue: 0,
              duration: 1000,
              useNativeDriver: true,
            }),
          ]),
        ])
      ).start();
    };

    setTimeout(animateEmber, index * 200);
  }, []);

  const translateY = emberAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 50, -100],
  });

  const translateX = emberAnimation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, Math.sin(index) * 50, Math.cos(index) * 30],
  });

  return (
    <Animated.View
      style={[
        styles.ember,
        {
          left: Math.random() * width,
          transform: [
            { translateY },
            { translateX },
            { scale: scaleAnimation },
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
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
    width: 150,
    height: 3,
    backgroundColor: '#DC143C',
    marginTop: 10,
  },
  menuContainer: {
    paddingHorizontal: 20,
  },
  menuItemContainer: {
    marginBottom: 15,
  },
  menuItem: {
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#DC143C',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  menuItemGradient: {
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 0, 0, 0.3)',
    borderRadius: 25,
    marginRight: 15,
  },
  menuIcon: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
  },
  menuTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    letterSpacing: 1,
  },
  menuSubtitle: {
    color: '#CCC',
    fontSize: 14,
  },
  arrowContainer: {
    paddingLeft: 10,
  },
  arrow: {
    color: '#DC143C',
    fontSize: 20,
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    marginTop: 40,
    paddingHorizontal: 20,
  },
  footerText: {
    color: '#DC143C',
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 5,
  },
  footerSubtext: {
    color: '#888',
    fontSize: 14,
  },
  effectsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  ember: {
    position: 'absolute',
    width: 4,
    height: 4,
    backgroundColor: '#FF4500',
    borderRadius: 2,
  },
});
