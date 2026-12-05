import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';

export default function RiderInspectionScreen() {
  const { orderId } = useLocalSearchParams();
  const [tamperChecked, setTamperChecked] = useState(false);
  const [tempChecked, setTempChecked] = useState(false);
  const [iceChecked, setIceChecked] = useState(false);
  const [tiltChecked, setTiltChecked] = useState(false);

  const allVerified = tamperChecked && tempChecked && iceChecked && tiltChecked;

  const handleToggle = (setter: React.Dispatch<React.SetStateAction<boolean>>, current: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setter(!current);
  };

  const handleUnlockRoute = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.replace('/(customer)');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FDF9F1' }} contentContainerStyle={{ padding: 24, paddingTop: 60 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <Text style={{ fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#1C1C17' }}>
          Cake Handover Audit
        </Text>
        <Text style={{ backgroundColor: '#FFD9DC', color: '#971739', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 9999, fontWeight: '700', fontSize: 11 }}>
          #{orderId || 'CP-9042'}
        </Text>
      </View>

      <Text style={{ fontSize: 13, color: '#584143', marginBottom: 24 }}>
        Mandatory 4-point fragile cake audit before unlocking cold-chain route transit.
      </Text>

      {/* Audit Checklist Items */}
      <View style={{ gap: 12, marginBottom: 28 }}>
        {[
          { label: 'Box Tamper Seal & Ribbon Intact', checked: tamperChecked, setter: setTamperChecked },
          { label: 'Thermal Bag Chamber Temp: 16.4°C (Safe 10-18°C)', checked: tempChecked, setter: setTempChecked },
          { label: 'Subterranean Dry Ice Packs Verified', checked: iceChecked, setter: setIceChecked },
          { label: 'Carriage Plate Level Check: 0.0° Tilt Verified', checked: tiltChecked, setter: setTiltChecked },
        ].map((item, index) => (
          <Pressable
            key={index}
            onPress={() => handleToggle(item.setter, item.checked)}
            style={{
              padding: 16,
              borderRadius: 16,
              borderWidth: 1.5,
              borderColor: item.checked ? '#3C6848' : '#DFBFC1',
              backgroundColor: item.checked ? '#BDEEC6' : '#FFFFFF',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text style={{ fontWeight: '600', fontSize: 13, color: '#1C1C17', flex: 1 }}>{item.label}</Text>
            <Text style={{ fontSize: 18 }}>{item.checked ? '✓' : '○'}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        disabled={!allVerified}
        onPress={handleUnlockRoute}
        style={{
          height: 52,
          borderRadius: 9999,
          backgroundColor: allVerified ? '#3C6848' : '#ECE8E0',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ color: allVerified ? '#FFFFFF' : '#8B7073', fontWeight: '700', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>
          {allVerified ? 'Unlock Route & Start Transit →' : 'Complete All 4 Verifications'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}
