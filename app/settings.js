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
  Switch,
  Slider,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

export default function SettingsScreen() {
  // Estados das configurações
  const [settings, setSettings] = useState({
    soundEffects: true,
    music: true,
    hapticFeedback: true,
    autoSave: true,
    difficulty: 'normal',
    language: 'pt-br',
    graphicsQuality: 'high',
    bloodEffects: true,
    subtitles: true,
    cinematicMode: false,
  });

  const [volumes, setVolumes] = useState({
    master: 0.8,
    music: 0.7,
    effects: 0.9,
    voice: 0.8,
  });

  const fadeAnimation = useRef(new Animated.Value(0)).current;
  const settingsAnimations = useRef(
    Array.from({ length: 15 }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // Animação de entrada
    Animated.sequence([
      Animated.timing(fadeAnimation, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.stagger(
        100,
        settingsAnimations.map((anim) =>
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

  const handleToggle = (setting) => {
    if (settings.hapticFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting],
    }));
  };

  const handleVolumeChange = (volumeType, value) => {
    setVolumes(prev => ({
      ...prev,
      [volumeType]: value,
    }));
  };

  const handleDifficultyChange = (difficulty) => {
    if (settings.hapticFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    setSettings(prev => ({ ...prev, difficulty }));
  };

  const handleLanguageChange = (language) => {
    if (settings.hapticFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSettings(prev => ({ ...prev, language }));
  };

  const handleGraphicsChange = (quality) => {
    if (settings.hapticFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSettings(prev => ({ ...prev, graphicsQuality: quality }));
  };

  const resetSettings = () => {
    Alert.alert(
      'Resetar Configurações',
      'Deseja restaurar todas as configurações para o padrão?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Resetar',
          style: 'destructive',
          onPress: () => {
            if (settings.hapticFeedback) {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            }
            setSettings({
              soundEffects: true,
              music: true,
              hapticFeedback: true,
              autoSave: true,
              difficulty: 'normal',
              language: 'pt-br',
              graphicsQuality: 'high',
              bloodEffects: true,
              subtitles: true,
              cinematicMode: false,
            });
            setVolumes({
              master: 0.8,
              music: 0.7,
              effects: 0.9,
              voice: 0.8,
            });
          },
        },
      ]
    );
  };

  const SettingRow = ({ 
    title, 
    subtitle, 
    value, 
    onToggle, 
    animationIndex,
    children 
  }) => (
    <Animated.View
      style={[
        styles.settingRow,
        {
          transform: [
            {
              translateX: settingsAnimations[animationIndex]?.interpolate({
                inputRange: [0, 1],
                outputRange: [-width, 0],
              }) || 0,
            },
          ],
          opacity: settingsAnimations[animationIndex] || 1,
        },
      ]}
    >
      <LinearGradient
        colors={['rgba(139,0,0,0.2)', 'rgba(220,20,60,0.1)', 'rgba(139,0,0,0.2)']}
        style={styles.settingGradient}
      >
        <View style={styles.settingContent}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>{title}</Text>
            {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
          </View>
          {children || (
            <Switch
              value={value}
              onValueChange={onToggle}
              trackColor={{ false: '#767577', true: '#DC143C' }}
              thumbColor={value ? '#FFF' : '#f4f3f4'}
              ios_backgroundColor="#3e3e3e"
            />
          )}
        </View>
      </LinearGradient>
    </Animated.View>
  );

  const VolumeSlider = ({ title, value, onChange, animationIndex }) => (
    <Animated.View
      style={[
        styles.volumeContainer,
        {
          transform: [
            {
              translateX: settingsAnimations[animationIndex]?.interpolate({
                inputRange: [0, 1],
                outputRange: [-width, 0],
              }) || 0,
            },
          ],
          opacity: settingsAnimations[animationIndex] || 1,
        },
      ]}
    >
      <Text style={styles.volumeTitle}>{title}</Text>
      <View style={styles.sliderContainer}>
        <Text style={styles.volumeValue}>0</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={1}
          value={value}
          onValueChange={onChange}
          minimumTrackTintColor="#DC143C"
          maximumTrackTintColor="rgba(255,255,255,0.3)"
          thumbStyle={styles.sliderThumb}
        />
        <Text style={styles.volumeValue}>100</Text>
      </View>
      <Text style={styles.currentVolumeValue}>
        {Math.round(value * 100)}%
      </Text>
    </Animated.View>
  );

  const OptionButton = ({ title, isSelected, onPress }) => (
    <TouchableOpacity
      style={[styles.optionButton, isSelected && styles.selectedOption]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.optionText, isSelected && styles.selectedOptionText]}>
        {title}
      </Text>
    </TouchableOpacity>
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
        <Animated.View
          style={[
            styles.overlay,
            {
              opacity: fadeAnimation,
            },
          ]}
        >
          <LinearGradient
            colors={['rgba(0,0,0,0.8)', 'rgba(139,0,0,0.6)', 'rgba(0,0,0,0.9)']}
            style={styles.gradient}
          />
        </Animated.View>

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Text style={styles.backButtonText}>← VOLTAR</Text>
          </TouchableOpacity>
          
          <Text style={styles.title}>CONFIGURAÇÕES</Text>
          <View style={styles.titleUnderline} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Seção de Áudio */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🔊 ÁUDIO</Text>
            
            <VolumeSlider
              title="Volume Geral"
              value={volumes.master}
              onChange={(value) => handleVolumeChange('master', value)}
              animationIndex={0}
            />
            
            <VolumeSlider
              title="Música"
              value={volumes.music}
              onChange={(value) => handleVolumeChange('music', value)}
              animationIndex={1}
            />
            
            <VolumeSlider
              title="Efeitos Sonoros"
              value={volumes.effects}
              onChange={(value) => handleVolumeChange('effects', value)}
              animationIndex={2}
            />
            
            <VolumeSlider
              title="Vozes"
              value={volumes.voice}
              onChange={(value) => handleVolumeChange('voice', value)}
              animationIndex={3}
            />

            <SettingRow
              title="Efeitos Sonoros"
              subtitle="Ativar sons de interface e combate"
              value={settings.soundEffects}
              onToggle={() => handleToggle('soundEffects')}
              animationIndex={4}
            />

            <SettingRow
              title="Música de Fundo"
              subtitle="Trilha sonora do jogo"
              value={settings.music}
              onToggle={() => handleToggle('music')}
              animationIndex={5}
            />
          </View>

          {/* Seção de Jogabilidade */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🎮 JOGABILIDADE</Text>
            
            <SettingRow
              title="Vibração"
              subtitle="Feedback tátil durante o jogo"
              value={settings.hapticFeedback}
              onToggle={() => handleToggle('hapticFeedback')}
              animationIndex={6}
            />

            <SettingRow
              title="Salvamento Automático"
              subtitle="Salvar progresso automaticamente"
              value={settings.autoSave}
              onToggle={() => handleToggle('autoSave')}
              animationIndex={7}
            />

            <Animated.View
              style={[
                styles.settingRow,
                {
                  transform: [
                    {
                      translateX: settingsAnimations[8]?.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-width, 0],
                      }) || 0,
                    },
                  ],
                  opacity: settingsAnimations[8] || 1,
                },
              ]}
            >
              <LinearGradient
                colors={['rgba(139,0,0,0.2)', 'rgba(220,20,60,0.1)', 'rgba(139,0,0,0.2)']}
                style={styles.settingGradient}
              >
                <View style={styles.settingContent}>
                  <View style={styles.settingInfo}>
                    <Text style={styles.settingTitle}>Dificuldade</Text>
                    <Text style={styles.settingSubtitle}>Nível de desafio do jogo</Text>
                  </View>
                </View>
                <View style={styles.optionsRow}>
                  <OptionButton
                    title="Fácil"
                    isSelected={settings.difficulty === 'easy'}
                    onPress={() => handleDifficultyChange('easy')}
                  />
                  <OptionButton
                    title="Normal"
                    isSelected={settings.difficulty === 'normal'}
                    onPress={() => handleDifficultyChange('normal')}
                  />
                  <OptionButton
                    title="Difícil"
                    isSelected={settings.difficulty === 'hard'}
                    onPress={() => handleDifficultyChange('hard')}
                  />
                </View>
              </LinearGradient>
            </Animated.View>
          </View>

          {/* Seção Visual */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>👁️ VISUAL</Text>
            
            <Animated.View
              style={[
                styles.settingRow,
                {
                  transform: [
                    {
                      translateX: settingsAnimations[9]?.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-width, 0],
                      }) || 0,
                    },
                  ],
                  opacity: settingsAnimations[9] || 1,
                },
              ]}
            >
              <LinearGradient
                colors={['rgba(139,0,0,0.2)', 'rgba(220,20,60,0.1)', 'rgba(139,0,0,0.2)']}
                style={styles.settingGradient}
              >
                <View style={styles.settingContent}>
                  <View style={styles.settingInfo}>
                    <Text style={styles.settingTitle}>Qualidade Gráfica</Text>
                    <Text style={styles.settingSubtitle}>Nível de detalhes visuais</Text>
                  </View>
                </View>
                <View style={styles.optionsRow}>
                  <OptionButton
                    title="Baixa"
                    isSelected={settings.graphicsQuality === 'low'}
                    onPress={() => handleGraphicsChange('low')}
                  />
                  <OptionButton
                    title="Média"
                    isSelected={settings.graphicsQuality === 'medium'}
                    onPress={() => handleGraphicsChange('medium')}
                  />
                  <OptionButton
                    title="Alta"
                    isSelected={settings.graphicsQuality === 'high'}
                    onPress={() => handleGraphicsChange('high')}
                  />
                </View>
              </LinearGradient>
            </Animated.View>

            <SettingRow
              title="Efeitos de Sangue"
              subtitle="Mostrar violência gráfica"
              value={settings.bloodEffects}
              onToggle={() => handleToggle('bloodEffects')}
              animationIndex={10}
            />

            <SettingRow
              title="Legendas"
              subtitle="Exibir texto dos diálogos"
              value={settings.subtitles}
              onToggle={() => handleToggle('subtitles')}
              animationIndex={11}
            />

            <SettingRow
              title="Modo Cinemático"
              subtitle="Ocultar interface durante cutscenes"
              value={settings.cinematicMode}
              onToggle={() => handleToggle('cinematicMode')}
              animationIndex={12}
            />
          </View>

          {/* Seção de Sistema */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>⚙️ SISTEMA</Text>
            
            <Animated.View
              style={[
                styles.settingRow,
                {
                  transform: [
                    {
                      translateX: settingsAnimations[13]?.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-width, 0],
                      }) || 0,
                    },
                  ],
                  opacity: settingsAnimations[13] || 1,
                },
              ]}
            >
              <LinearGradient
                colors={['rgba(139,0,0,0.2)', 'rgba(220,20,60,0.1)', 'rgba(139,0,0,0.2)']}
                style={styles.settingGradient}
              >
                <View style={styles.settingContent}>
                  <View style={styles.settingInfo}>
                    <Text style={styles.settingTitle}>Idioma</Text>
                    <Text style={styles.settingSubtitle}>Idioma da interface</Text>
                  </View>
                </View>
                <View style={styles.optionsRow}>
                  <OptionButton
                    title="PT-BR"
                    isSelected={settings.language === 'pt-br'}
                    onPress={() => handleLanguageChange('pt-br')}
                  />
                  <OptionButton
                    title="EN"
                    isSelected={settings.language === 'en'}
                    onPress={() => handleLanguageChange('en')}
                  />
                  <OptionButton
                    title="ES"
                    isSelected={settings.language === 'es'}
                    onPress={() => handleLanguageChange('es')}
                  />
                </View>
              </LinearGradient>
            </Animated.View>

            <Animated.View
              style={[
                styles.resetContainer,
                {
                  transform: [
                    {
                      translateX: settingsAnimations[14]?.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-width, 0],
                      }) || 0,
                    },
                  ],
                  opacity: settingsAnimations[14] || 1,
                },
              ]}
            >
              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetSettings}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#8B0000', '#DC143C', '#8B0000']}
                  style={styles.resetButtonGradient}
                >
                  <Text style={styles.resetButtonText}>RESETAR CONFIGURAÇÕES</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              "Personalize sua jornada épica."
            </Text>
          </View>
        </ScrollView>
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
    width: 220,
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
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textShadowColor: 'rgba(139, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  settingRow: {
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
  },
  settingGradient: {
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingSubtitle: {
    color: '#CCC',
    fontSize: 12,
  },
  volumeContainer: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: 'rgba(139, 0, 0, 0.2)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  volumeTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  slider: {
    flex: 1,
    height: 40,
    marginHorizontal: 10,
  },
  sliderThumb: {
    backgroundColor: '#DC143C',
    width: 20,
    height: 20,
  },
  volumeValue: {
    color: '#CCC',
    fontSize: 12,
    width: 30,
    textAlign: 'center',
  },
  currentVolumeValue: {
    color: '#DC143C',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  optionButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  selectedOption: {
    backgroundColor: 'rgba(220, 20, 60, 0.3)',
    borderColor: '#DC143C',
  },
  optionText: {
    color: '#CCC',
    fontSize: 12,
    fontWeight: '600',
  },
  selectedOptionText: {
    color: '#FFF',
  },
  resetContainer: {
    marginTop: 20,
  },
  resetButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  resetButtonGradient: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  resetButtonText: {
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
});
