import React from 'react';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { FONT_MAX, FONT_MIN, ThemeMode, useSettings } from '../../context/settings';
import { FONT } from '../../theme/colors';
import { cover } from '../../data';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const THEMES: { id: ThemeMode; label: string }[] = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];

export default function Settings() {
  const { colors, theme, fontSize, reading, update, bumpFont } = useSettings();
  const card = { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 16, padding: 14, marginBottom: 14 } as const;
  const h = { fontFamily: FONT.bold, fontSize: 15, lineHeight: 26, color: colors.text, marginBottom: 8 } as const;
  const round = { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' } as const;
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: 14 }}>
      <View style={card}>
        <Text style={h}>Theme · థీమ్</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {THEMES.map((t) => (
            <Pressable key={t.id} onPress={() => update({ theme: t.id })} style={{ flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center', backgroundColor: theme === t.id ? colors.primary : colors.soft, borderColor: colors.gold, borderWidth: 1 }}>
              <Text style={{ fontFamily: FONT.medium, color: theme === t.id ? colors.onPrimary : colors.text }}>{t.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={card}>
        <Text style={h}>Font size · అక్షర పరిమాణం ({fontSize})</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
          <Pressable disabled={fontSize <= FONT_MIN} onPress={() => bumpFont(-2)} style={[round, { opacity: fontSize <= FONT_MIN ? 0.4 : 1 }]} accessibilityLabel="Decrease font size">
            <MaterialCommunityIcons name="minus" size={26} color={colors.onPrimary} />
          </Pressable>
          <Pressable disabled={fontSize >= FONT_MAX} onPress={() => bumpFont(2)} style={[round, { opacity: fontSize >= FONT_MAX ? 0.4 : 1 }]} accessibilityLabel="Increase font size">
            <MaterialCommunityIcons name="plus" size={26} color={colors.onPrimary} />
          </Pressable>
        </View>
        <Text style={{ fontFamily: FONT.regular, fontSize, lineHeight: fontSize * 1.8, color: colors.text, textAlign: 'center', marginTop: 10 }}>ఓం నమః శివాయ</Text>
      </View>

      <View style={[card, { flexDirection: 'row', alignItems: 'center' }]}>
        <View style={{ flex: 1, paddingRight: 10 }}>
          <Text style={h}>Reading mode · చదువు మోడ్</Text>
          <Text style={{ fontSize: 12, color: colors.sub }}>Hides the header and controls while you read. Turn off with the eye icon on the puja screen.</Text>
        </View>
        <Switch value={reading} onValueChange={(v) => update({ reading: v })} trackColor={{ true: colors.primary, false: colors.border }} thumbColor={colors.card} />
      </View>

      <View style={card}>
        <Text style={h}>About · గురించి</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 14, lineHeight: 26, color: colors.text }}>శ్రీ అయ్యప్ప పూజ · Sri Ayyappa Puja</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 14, lineHeight: 26, color: colors.sub }}>{cover.temple}, {cover.place}</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 14, lineHeight: 26, color: colors.sub }}>{cover.gurName} · {cover.phone}</Text>
        <Text style={{ fontSize: 12, color: colors.sub, marginTop: 6 }}>All content is stored in the app and works fully offline. Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
}
