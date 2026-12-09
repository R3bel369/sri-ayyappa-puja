import React from 'react';
import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSettings } from '../../context/settings';
import { FONT } from '../../theme/colors';

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];
const icon = (name: IconName, outline: IconName) =>
  ({ color, focused, size }: { color: any; focused: boolean; size: number }) => (
    <MaterialCommunityIcons name={focused ? name : outline} size={size} color={color} />
  );

export default function TabsLayout() {
  const { colors } = useSettings();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.sub,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
        tabBarLabelStyle: { fontFamily: FONT.medium, fontSize: 11 },
        headerStyle: { backgroundColor: colors.card },
        headerTitleStyle: { fontFamily: FONT.bold, color: colors.text },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', headerShown: false, tabBarIcon: icon('home', 'home-outline') }} />
      <Tabs.Screen name="stotrams" options={{ title: 'Stotrams', headerTitle: 'స్తోత్రాలు', tabBarIcon: icon('book-open-variant', 'book-open-outline') }} />
      <Tabs.Screen name="favorites" options={{ title: 'Favorites', headerTitle: 'ఇష్టమైనవి', tabBarIcon: icon('heart', 'heart-outline') }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', headerTitle: 'సెట్టింగ్స్', tabBarIcon: icon('cog', 'cog-outline') }} />
    </Tabs>
  );
}
