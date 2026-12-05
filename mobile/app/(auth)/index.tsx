import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

export default function CustomerAuthScreen() {
  const [phone, setPhone] = useState('');

  const handleRequestOtp = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.replace('/(customer)');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FDF9F1', justifyContent: 'center', padding: 24 }}>
      <View style={{ alignItems: 'center', marginBottom: 32 }}>
        <Text style={{ fontSize: 44, marginBottom: 8 }}>🎂</Text>
        <Text style={{ fontFamily: 'PlayfairDisplay-Bold', fontSize: 28, color: '#971739', textAlign: 'center' }}>
          Cake Planet
        </Text>
        <Text style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: '#584143', fontWeight: '700', marginTop: 4 }}>
          Haute Pâtisserie & Atelier
        </Text>
      </View>

      <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 24, borderWidth: 1, borderColor: '#DFBFC1', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: '700', color: '#1C1C17' }}>Sign In with Mobile</Text>
        <Text style={{ fontSize: 12, color: '#584143', marginTop: 4, marginBottom: 16 }}>
          We will send a 6-digit celebration OTP via WhatsApp or SMS.
        </Text>

        <TextInput
          value={phone}
          onChangeText={setPhone}
          placeholder="+91 98201 00000"
          keyboardType="phone-pad"
          style={{ height: 48, borderWidth: 1, borderColor: '#DFBFC1', borderRadius: 14, paddingHorizontal: 16, fontSize: 14, marginBottom: 16, color: '#1C1C17' }}
        />

        <Pressable
          onPress={handleRequestOtp}
          style={{ height: 48, backgroundColor: '#971739', borderRadius: 9999, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>
            Send WhatsApp OTP
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.push('/(auth)/staff-login')}
          style={{ marginTop: 20, alignItems: 'center' }}
        >
          <Text style={{ color: '#664800', fontSize: 12, fontWeight: '700' }}>
            Delivery Partner or Staff Login →
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
