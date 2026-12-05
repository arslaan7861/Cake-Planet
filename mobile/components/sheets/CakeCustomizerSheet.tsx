import React, { useMemo, useRef, forwardRef, useImperativeHandle } from 'react';
import { View, Text, Pressable, TextInput } from 'react-native';
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import * as Haptics from 'expo-haptics';
import { formatINR } from '@cake-planet/shared/utils';
import { calculateCustomizerPrice } from '@cake-planet/shared/customizer';

export interface CakeCustomizerSheetRef {
  open: () => void;
  close: () => void;
}

interface Props {
  basePrice?: number;
  cakeName?: string;
  onAddToCart?: (weightKg: number, inscription: string) => void;
}

export const CakeCustomizerSheet = forwardRef<CakeCustomizerSheetRef, Props>(({
  basePrice = 1850,
  cakeName = 'Belgian Truffle Noire',
  onAddToCart
}, ref) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['50%', '85%'], []);
  const [selectedWeight, setSelectedWeight] = React.useState<number>(1.0);
  const [inscription, setInscription] = React.useState<string>('');

  useImperativeHandle(ref, () => ({
    open: () => bottomSheetRef.current?.snapToIndex(0),
    close: () => bottomSheetRef.current?.close(),
  }));

  const totalPrice = calculateCustomizerPrice(basePrice, selectedWeight);

  const handleSelectWeight = (weight: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedWeight(weight);
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: '#FDF9F1', borderRadius: 32 }}
      handleIndicatorStyle={{ backgroundColor: '#DFBFC1', width: 44, height: 4 }}
      backdropComponent={(props) => (
        <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} opacity={0.6} />
      )}
    >
      <BottomSheetView style={{ padding: 24, flex: 1, justifyContent: 'space-between' }}>
        <View>
          <Text style={{ fontFamily: 'PlayfairDisplay-Bold', fontSize: 22, color: '#1C1C17' }}>
            Customize Tier: {cakeName}
          </Text>
          <Text style={{ fontSize: 13, color: '#584143', marginTop: 4 }}>
            Baked fresh at Bandra Flagship kitchen. Choose tier weight & custom inscription.
          </Text>

          {/* Size Pills */}
          <Text style={{ fontSize: 11, fontWeight: '700', textTransform: 'uppercase', color: '#584143', marginTop: 20, marginBottom: 8, letterSpacing: 1 }}>
            Select Cake Size
          </Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {[0.5, 1.0, 1.5, 2.0].map((weight) => {
              const isSelected = selectedWeight === weight;
              return (
                <Pressable
                  key={weight}
                  onPress={() => handleSelectWeight(weight)}
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    borderRadius: 14,
                    alignItems: 'center',
                    borderWidth: 1.5,
                    borderColor: isSelected ? '#971739' : '#DFBFC1',
                    backgroundColor: isSelected ? '#FFD9DC' : '#FFFFFF',
                  }}
                >
                  <Text style={{ fontWeight: '700', fontSize: 13, color: isSelected ? '#971739' : '#1C1C17' }}>
                    {weight} kg
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Fondant Pipe Message Input */}
          <Text style={{ fontSize: 11, fontWeight: '700', textTransform: 'uppercase', color: '#584143', marginTop: 20, marginBottom: 8, letterSpacing: 1 }}>
            Fondant Message Inscription (Max 35 chars)
          </Text>
          <TextInput
            value={inscription}
            onChangeText={setInscription}
            maxLength={35}
            placeholder="e.g. Happy 30th Birthday Aria!"
            placeholderTextColor="#8B7073"
            style={{
              height: 48,
              paddingHorizontal: 16,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: '#DFBFC1',
              backgroundColor: '#FFFFFF',
              color: '#1C1C17',
              fontSize: 13,
            }}
          />
        </View>

        {/* Action Button */}
        <Pressable
          onPress={() => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            onAddToCart?.(selectedWeight, inscription);
            bottomSheetRef.current?.close();
          }}
          style={{
            height: 52,
            borderRadius: 9999,
            backgroundColor: '#971739',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: '#971739',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 4,
          }}
        >
          <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 14, textTransform: 'uppercase', letterSpacing: 1 }}>
            Add to Bag • {formatINR(totalPrice)}
          </Text>
        </Pressable>
      </BottomSheetView>
    </BottomSheet>
  );
});

CakeCustomizerSheet.displayName = 'CakeCustomizerSheet';
