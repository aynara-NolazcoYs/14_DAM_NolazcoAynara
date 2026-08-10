import React from 'react';
import { StyleSheet, Text, View, Alert, SafeAreaView, TouchableOpacity, StatusBar } from 'react-native';

export default function Index() {
  const mostrarSaludo = () => {
    Alert.alert("¡Hola!", "¡Bienvenido a mi primera aplicación en React Native!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f0e17" />

      {/* Tarjeta Principal */}
      <View style={styles.card}>
        {/* Línea decorativa superior */}
        <View style={styles.cardAccent} />

        {/* Emoji de personalidad */}
        <View style={styles.emojiContainer}>
          <Text style={styles.emoji}>👨‍💻</Text>
        </View>

        {/* Saludo inicial */}
        <Text style={styles.titulo}>Hola Mundo</Text>

        {/* Nombre completo */}
        <Text style={styles.nombre}>Aynara Nolazco Yataco</Text>

        {/* Carrera */}
        <Text style={styles.carrera}>Análisis de Sistemas</Text>

        {/* Badges para Ciclo y Edad */}
        <View style={styles.infoRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>📚 4.° Ciclo</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🎂 18 años</Text>
          </View>
        </View>

        {/* Botón Saludar personalizado */}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={mostrarSaludo}
        >
          <Text style={styles.buttonText}>Saludar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0e17',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#1a1926',
    borderRadius: 24,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    borderWidth: 1,
    borderColor: '#2d2b42',
    position: 'relative',
    overflow: 'hidden',
    elevation: 12,
    shadowColor: '#a855f7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
  },
  cardAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: '#a855f7',
  },
  emojiContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#27253b',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#3b3759',
  },
  emoji: {
    fontSize: 48,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#c084fc',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  nombre: {
    fontSize: 20,
    fontWeight: '700',
    color: '#f3f4f6',
    textAlign: 'center',
    marginBottom: 6,
  },
  carrera: {
    fontSize: 15,
    fontWeight: '500',
    color: '#9ca3af',
    marginBottom: 18,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  badge: {
    backgroundColor: '#27253b',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3b3759',
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#e5e7eb',
  },
  button: {
    backgroundColor: '#a855f7',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#a855f7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});