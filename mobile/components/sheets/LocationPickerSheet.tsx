import React, { useMemo, useRef, forwardRef, useImperativeHandle, useState } from 'react';
import { View, Text, Pressable, TextInput, StyleSheet, ScrollView } from 'react-native';
import BottomSheet, { BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import * as Haptics from 'expo-haptics';
import { Search, Navigation, Compass, Check, ShieldCheck, Clock } from 'lucide-react-native';
import { DESTINATION_HUBS, type HubLocation } from '@cake-planet/shared/location';

export interface LocationPickerSheetRef {
  open: () => void;
  close: () => void;
}

interface Props {
  selectedHub?: HubLocation;
  onSelectHub?: (hub: HubLocation) => void;
}

export const LocationPickerSheet = forwardRef<LocationPickerSheetRef, Props>(({
  selectedHub = DESTINATION_HUBS[0],
  onSelectHub,
}, ref) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['70%', '92%'], []);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentHub, setCurrentHub] = useState<HubLocation>(selectedHub);

  useImperativeHandle(ref, () => ({
    open: () => bottomSheetRef.current?.snapToIndex(0),
    close: () => bottomSheetRef.current?.close(),
  }));

  const filteredHubs = useMemo(() => {
    if (!searchQuery.trim()) return DESTINATION_HUBS;
    const q = searchQuery.toLowerCase().trim();
    return DESTINATION_HUBS.filter(
      (hub) =>
        hub.city.toLowerCase().includes(q) ||
        hub.name.toLowerCase().includes(q) ||
        hub.address.toLowerCase().includes(q) ||
        hub.pincodePrefix.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleSelect = (hub: HubLocation) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCurrentHub(hub);
    onSelectHub?.(hub);
  };

  const handleConfirm = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onSelectHub?.(currentHub);
    bottomSheetRef.current?.close();
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: '#FDFBF7', borderRadius: 32 }}
      handleIndicatorStyle={{ backgroundColor: '#DFBFC1', width: 44, height: 4 }}
      backdropComponent={(props) => (
        <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} opacity={0.6} />
      )}
    >
      <View style={styles.container}>
        {/* Header Title Section */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Compass size={14} color="#B5882D" />
            <Text style={styles.brandSub}>
              Haute Pâtisserie Dispatch Network
            </Text>
          </View>
          <Text style={styles.title}>
            Select Your Atelier Hub
          </Text>
          <Text style={styles.subtitle}>
            To preserve structural ganache integrity, menu items calibrate to the nearest climate-controlled kitchen.
          </Text>

          {/* Search Bar */}
          <View style={styles.searchBox}>
            <Search size={16} color="#786557" />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search city, area, or pincode..."
              placeholderTextColor="#786557"
              style={styles.searchInput}
            />
          </View>

          {/* Auto-detect Location Button */}
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              handleSelect(DESTINATION_HUBS[0]);
            }}
            style={styles.gpsButton}
          >
            <Navigation size={14} color="#971739" />
            <Text style={styles.gpsText}>
              Auto-Detect Nearest Hub (GPS)
            </Text>
          </Pressable>
        </View>

        {/* Hubs Scroll List */}
        <ScrollView contentContainerStyle={styles.scrollList} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionHeader}>
            Primary Flagship Kitchens ({filteredHubs.length})
          </Text>

          {filteredHubs.map((hub) => {
            const isSelected = currentHub.id === hub.id;
            return (
              <Pressable
                key={hub.id}
                onPress={() => handleSelect(hub)}
                style={[
                  styles.hubCard,
                  isSelected && styles.hubCardSelected,
                ]}
              >
                <View style={styles.cardContent}>
                  <View style={styles.cardInfo}>
                    <View style={styles.cityRow}>
                      <Text style={[styles.cityName, isSelected && styles.cityNameSelected]}>
                        {hub.city}
                      </Text>
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>
                          {hub.hubType}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.hubName}>
                      {hub.name}
                    </Text>
                    <Text style={styles.hubAddress}>
                      {hub.address} • PIN {hub.pincodePrefix}
                    </Text>

                    <View style={styles.metaRow}>
                      <View style={styles.metaItem}>
                        <Clock size={12} color="#786557" />
                        <Text style={styles.metaText}>
                          {hub.deliverySpeed}
                        </Text>
                      </View>
                      <View style={styles.metaItem}>
                        <ShieldCheck size={12} color="#3C6848" />
                        <Text style={styles.coldChainText}>
                          {hub.transitTemperature} Cold-Chain
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.checkCircle,
                      isSelected && styles.checkCircleSelected,
                    ]}
                  >
                    {isSelected && <Check size={14} color="#FFFFFF" strokeWidth={3} />}
                  </View>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Sticky Confirmation Bar */}
        <View style={styles.footer}>
          <View>
            <Text style={styles.footerLabel}>
              Active Hub
            </Text>
            <Text style={styles.footerHub}>
              {currentHub.city} — {currentHub.name}
            </Text>
          </View>

          <Pressable onPress={handleConfirm} style={styles.confirmButton}>
            <Text style={styles.confirmButtonText}>
              Confirm Hub
            </Text>
          </Pressable>
        </View>
      </View>
    </BottomSheet>
  );
});
LocationPickerSheet.displayName = 'LocationPickerSheet';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(69,52,41,0.08)',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  brandSub: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: '#B5882D',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C17',
  },
  subtitle: {
    fontSize: 12,
    color: '#584143',
    marginTop: 4,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(69,52,41,0.15)',
    paddingHorizontal: 14,
    height: 42,
    marginTop: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: '#1C1C17',
  },
  gpsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#ECE8E0',
    borderRadius: 20,
    paddingVertical: 9,
    marginTop: 10,
  },
  gpsText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#971739',
  },
  scrollList: {
    padding: 24,
    gap: 12,
    paddingBottom: 90,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: '#786557',
  },
  hubCard: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(69,52,41,0.12)',
    padding: 16,
  },
  hubCardSelected: {
    backgroundColor: '#FFFFFF',
    borderColor: '#971739',
    shadowColor: '#971739',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardInfo: {
    flex: 1,
    marginRight: 12,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  cityName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1C1C17',
  },
  cityNameSelected: {
    color: '#971739',
  },
  badge: {
    backgroundColor: '#E8F5EE',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#1E7E4E',
  },
  hubName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1C1C17',
  },
  hubAddress: {
    fontSize: 11,
    color: '#584143',
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: '#584143',
    fontWeight: '500',
  },
  coldChainText: {
    fontSize: 11,
    color: '#3C6848',
    fontWeight: '500',
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: 'rgba(69,52,41,0.2)',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleSelected: {
    borderColor: '#971739',
    backgroundColor: '#971739',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FDFBF7',
    borderTopWidth: 1,
    borderTopColor: 'rgba(69,52,41,0.08)',
    paddingHorizontal: 24,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerLabel: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#786557',
    letterSpacing: 0.5,
  },
  footerHub: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1C1C17',
  },
  confirmButton: {
    backgroundColor: '#971739',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#971739',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
