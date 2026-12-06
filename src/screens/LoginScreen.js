import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '../context/UserContext';
import PrimaryButton from '../components/PrimaryButton';
import { COLORS, FONTS } from '../theme';

// Demo login — any details work. After login, RootNavigator
// automatically moves the user to the RoleSelect onboarding screen.
export default function LoginScreen() {
  const { login } = useUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!name.trim()) return setError('Please enter your name.');
    if (!email.includes('@')) return setError('Please enter a valid email address.');
    if (password.length < 4) return setError('Password must be at least 4 characters.');
    setError('');
    login(name, email);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.badge}>
            <Ionicons name="flower" size={26} color={COLORS.white} />
          </View>
          <Text style={styles.title}>Lavish</Text>
          <Text style={styles.subtitle}>Beautiful things, delivered to you.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Adaeze Okafor"
            placeholderTextColor={COLORS.muted}
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor={COLORS.muted}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor={COLORS.muted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <PrimaryButton title="Sign in" onPress={handleLogin} style={{ marginTop: 10 }} />
          <Text style={styles.note}>Demo mode — any details will work ✨</Text>
        </View>

        <Text style={styles.footer}>Team Lavender · BU-SEN 313 Mobile Application Design</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 26 },
  badge: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: { fontSize: 30, fontFamily: FONTS.serif, color: COLORS.text },
  subtitle: { fontSize: 13, fontFamily: FONTS.body, color: COLORS.muted, marginTop: 6 },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 22,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  label: { fontSize: 12, fontFamily: FONTS.semi, color: COLORS.text, marginBottom: 6, marginTop: 12 },
  input: {
    backgroundColor: COLORS.primaryMist,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontFamily: FONTS.body,
    fontSize: 14,
    color: COLORS.text,
  },
  error: { color: COLORS.danger, fontFamily: FONTS.body, fontSize: 12, marginTop: 12 },
  note: {
    textAlign: 'center',
    color: COLORS.muted,
    fontFamily: FONTS.body,
    fontSize: 12,
    marginTop: 14,
  },
  footer: {
    textAlign: 'center',
    color: COLORS.muted,
    fontFamily: FONTS.body,
    fontSize: 11,
    marginTop: 26,
  },
});
