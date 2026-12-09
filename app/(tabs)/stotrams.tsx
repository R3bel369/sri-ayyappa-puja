import React, { useMemo, useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { englishNames, stotrams } from '../../data';
import { StotramRow } from '../../components/StotramRow';
import { useSettings } from '../../context/settings';
import { FONT } from '../../theme/colors';

export default function StotramsTab() {
  const { colors } = useSettings();
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return stotrams;
    return stotrams.filter((s) =>
      [s.title, s.tocTitle, s.tocLine ?? '', englishNames[s.id], s.id].join(' ').toLowerCase().includes(t),
    );
  }, [q]);
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', margin: 12, paddingHorizontal: 12, backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 14 }}>
        <MaterialCommunityIcons name="magnify" size={22} color={colors.sub} />
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="స్తోత్రం పేరు వెతకండి · Search"
          placeholderTextColor={colors.sub}
          style={{ flex: 1, paddingVertical: 10, paddingHorizontal: 8, fontFamily: FONT.regular, fontSize: 15, color: colors.text }}
        />
      </View>
      <FlatList
        data={list}
        keyExtractor={(s) => s.id}
        renderItem={({ item }) => <StotramRow s={item} />}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={{ fontFamily: FONT.regular, fontSize: 15, lineHeight: 28, color: colors.sub, textAlign: 'center', marginTop: 40 }}>ఏ స్తోత్రమూ కనబడలేదు · No results</Text>}
      />
    </View>
  );
}
