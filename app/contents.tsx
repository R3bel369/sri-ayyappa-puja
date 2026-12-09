import React from 'react';
import { FlatList, View } from 'react-native';
import { stotrams } from '../data';
import { StotramRow } from '../components/StotramRow';
import { Ornament } from '../components/Ornament';
import { useSettings } from '../context/settings';

export default function Contents() {
  const { colors } = useSettings();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <FlatList
        data={stotrams}
        keyExtractor={(s) => s.id}
        renderItem={({ item }) => <StotramRow s={item} showHeart={false} />}
        ListHeaderComponent={<Ornament />}
        contentContainerStyle={{ padding: 12 }}
      />
    </View>
  );
}
