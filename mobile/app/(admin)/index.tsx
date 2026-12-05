import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

export default function AdminScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FDF9F1' }} contentContainerStyle={{ padding: 20 }}>
      {/* Header */}
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#2A1E17' }}>
          Live Atelier Production Desk
        </Text>
        <Text style={{ fontSize: 13, color: '#786557', marginTop: 4 }}>
          Bandra Flagship Planetary Kitchen
        </Text>
      </View>

      {/* Metrics Card */}
      <Card className="mb-6">
        <CardHeader>
          <Badge variant="fulfillment" className="self-start mb-2">
            Cold-Chain Active (3.8°C)
          </Badge>
          <CardTitle>Baking Pipeline</CardTitle>
          <CardDescription>28 Gateaux scheduled for chilled courier dispatch today.</CardDescription>
        </CardHeader>
        <CardContent>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
            <View>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#971739' }}>14</Text>
              <Text style={{ fontSize: 11, color: '#786557' }}>Assembling</Text>
            </View>
            <View>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#B5882D' }}>8</Text>
              <Text style={{ fontSize: 11, color: '#786557' }}>Inscribing</Text>
            </View>
            <View>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#3C6848' }}>6</Text>
              <Text style={{ fontSize: 11, color: '#786557' }}>Dispatched</Text>
            </View>
          </View>
        </CardContent>
      </Card>

      {/* Action Button */}
      <Button variant="default" size="default">
        Summon Express Backup Rider
      </Button>
    </ScrollView>
  );
}
