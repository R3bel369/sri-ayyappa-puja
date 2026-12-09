import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { stotrams } from '../../data';
import { StotramRow } from '../../components/StotramRow';
import { useSettings } from '../../context/settings';
import { FONT } from '../../theme/colors';

export default function Favorites() {
  const { colors, favorites } = useSettings();
  const list = stotrams.filter((s) => favorites.includes(s.id));
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <FlatList
        data={list}
        keyExtractor={(s) => s.id}
        renderItem={({ item }) => <StotramRow s={item} />}
        contentContainerStyle={{ padding: 12, flexGrow: 1 }}
        ListEmptyComponent={
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <MaterialCommunityIcons name="heart-outline" size={56} color={colors.gold} />
            <Text style={{ fontFamily: FONT.medium, fontSize: 16, lineHeight: 30, color: colors.text, textAlign: 'center', marginTop: 8 }}>ఇష్టమైన స్తోత్రాలు ఇంకా లేవు</Text>
            <Text style={{ fontSize: 13, color: colors.sub, textAlign: 'center', marginTop: 4 }}>Tap the heart on any stotram to save it here.</Text>
          </View>
        }
      />
    </View>
  );
}
