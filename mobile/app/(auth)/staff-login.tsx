import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

export default function StaffLoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    // Automatically routes to rider dispatch suite
    router.replace('/(rider)/inspection/CP-9042');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FDF9F1', justifyContent: 'center', padding: 24 }}>
      <View style={{ alignItems: 'center', marginBottom: 28 }}>
        <Text style={{ fontSize: 36, marginBottom: 8 }}>🛵</Text>
        <Text style={{ fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#971739' }}>
          Cold-Chain Fleet Portal
        </Text>
        <Text style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.5, color: '#584143', fontWeight: '700', marginTop: 4 }}>
          Staff & Dispatch Authentication
        </Text>
      </View>

      <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 24, borderWidth: 1, borderColor: '#DFBFC1' }}>
        <Text style={{ fontSize: 12, fontWeight: '700', color: '#584143', textTransform: 'uppercase', marginBottom: 6 }}>Corporate Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="rider.vikram@cakeplanet.com"
          keyboardType="email-address"
          autoCapitalize="none"
          style={{ height: 48, borderWidth: 1, borderColor: '#DFBFC1', borderRadius: 14, paddingHorizontal: 16, fontSize: 14, marginBottom: 14, color: '#1C1C17' }}
        />

        <Text style={{ fontSize: 12, fontWeight: '700', color: '#584143', textTransform: 'uppercase', marginBottom: 6 }}>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry
          style={{ height: 48, borderWidth: 1, borderColor: '#DFBFC1', borderRadius: 14, paddingHorizontal: 16, fontSize: 14, marginBottom: 20, color: '#1C1C17' }}
        />

        <Pressable
          onPress={handleLogin}
          style={{ height: 48, backgroundColor: '#3C6848', borderRadius: 9999, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>
            Sign In & Open Dispatch Queue
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.back()}
          style={{ marginTop: 16, alignItems: 'center' }}
        >
          <Text style={{ color: '#584143', fontSize: 12 }}>← Back to Customer Sign In</Text>
        </Pressable>
      </View>
    </View>
  );
}
