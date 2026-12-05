import { Stack } from 'expo-router';
import React from 'react';

export default function AdminLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#FDF9F1' },
        headerTintColor: '#971739',
        headerTitleStyle: { fontFamily: 'PlayfairDisplay-Bold' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Kitchen Control' }} />
    </Stack>
  );
}
