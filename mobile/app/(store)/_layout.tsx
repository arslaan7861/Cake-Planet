import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function CustomerTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FDF9F1',
          borderTopColor: '#DFBFC1',
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#971739',
        tabBarInactiveTintColor: '#584143',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Atelier',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🎂</Text>,
        }}
      />
    </Tabs>
  );
}
