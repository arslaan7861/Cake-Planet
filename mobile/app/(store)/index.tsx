import React, { useRef, useState } from 'react';
import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { CakeCustomizerSheet, CakeCustomizerSheetRef } from '../../components/sheets/CakeCustomizerSheet';
import { LocationPickerSheet, LocationPickerSheetRef } from '../../components/sheets/LocationPickerSheet';
import { DESTINATION_HUBS, type HubLocation } from '@cake-planet/shared/location';
import { formatINR } from '@cake-planet/shared/utils';
import { MapPin, ChevronDown } from 'lucide-react-native';

export default function CustomerHomeScreen() {
  const sheetRef = useRef<CakeCustomizerSheetRef>(null);
  const locationSheetRef = useRef<LocationPickerSheetRef>(null);
  const [currentHub, setCurrentHub] = useState<HubLocation>(DESTINATION_HUBS[0]);

  return (
    <View style={{ flex: 1, backgroundColor: '#FDF9F1' }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 60 }}>
        {/* Brand Header & City Selector */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <View>
            <Text style={{ fontFamily: 'PlayfairDisplay-Bold', fontSize: 26, color: '#971739' }}>Cake Planet</Text>
            <Text style={{ fontSize: 10, letterSpacing: 1.5, color: '#584143', textTransform: 'uppercase', fontWeight: '700' }}>
              Haute Pâtisserie & Atelier
            </Text>
          </View>
          <View style={{ backgroundColor: '#BDEEC6', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 9999 }}>
            <Text style={{ color: '#244F32', fontSize: 10, fontWeight: '700' }}>{currentHub.deliverySpeed}</Text>
          </View>
        </View>

        {/* Location Dispatch Pill Button */}
        <Pressable
          onPress={() => locationSheetRef.current?.open()}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            paddingHorizontal: 14,
            paddingVertical: 10,
            borderWidth: 1,
            borderColor: 'rgba(69,52,41,0.12)',
            marginBottom: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.04,
            shadowRadius: 4,
            elevation: 1,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <MapPin size={16} color="#971739" />
            <View>
              <Text style={{ fontSize: 9, fontWeight: '700', textTransform: 'uppercase', color: '#584143', letterSpacing: 1 }}>
                Delivering to {currentHub.city}
              </Text>
              <Text style={{ fontSize: 12, fontWeight: '700', color: '#1C1C17' }}>
                {currentHub.name}
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: '#971739' }}>Change</Text>
            <ChevronDown size={14} color="#971739" />
          </View>
        </Pressable>

        {/* Featured Vitrine Card */}
        <Pressable
          onPress={() => sheetRef.current?.open()}
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 28,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: '#DFBFC1',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.08,
            shadowRadius: 16,
            marginBottom: 20,
          }}
        >
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkCqiw4qRNhh5PPfV5WlG3T3Pcv1m5zsxMguUDVbPglHYCMmZ0XecaeGrqHdkdj5c_Ri1WqhjAaGJvoPMLSWP77PVosYBvIz1s-SC04iVt6d0f9xUL7Jwli3csUX6wKOzLmhMzZodDKAfM9mhHf-26o44lDUDCwDp7xMQd0pdkqq2e-3KkLpQvvyubX-CWf4xx9YBgKb3LV5kEvs55amZvJqI6uYLNe31IoUA7yeU' }}
            style={{ width: '100%', height: 240 }}
          />
          <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: '#664800', fontWeight: '700' }}>
              Master Pâtissier's Creation
            </Text>
            <Text style={{ fontFamily: 'PlayfairDisplay-Bold', fontSize: 20, color: '#1C1C17', marginTop: 4 }}>
              Belgian Truffle Noire & Gilded Berry
            </Text>
            <Text style={{ fontSize: 12, color: '#584143', marginTop: 4 }}>
              Callebaut 70% dark chocolate ganache, Valrhona cocoa sponge, fresh raspberries.
            </Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F1EDE6' }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#971739' }}>{formatINR(1850)}</Text>
              <View style={{ backgroundColor: '#971739', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 9999 }}>
                <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 12, textTransform: 'uppercase' }}>
                  Customize Tier →
                </Text>
              </View>
            </View>
          </View>
        </Pressable>
      </ScrollView>

      {/* High-Performance Bottom Sheets */}
      <CakeCustomizerSheet ref={sheetRef} />
      <LocationPickerSheet
        ref={locationSheetRef}
        selectedHub={currentHub}
        onSelectHub={setCurrentHub}
      />
    </View>
  );
}
