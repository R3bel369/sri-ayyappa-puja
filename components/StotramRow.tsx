import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { englishNames, Stotram } from '../data';
import { useSettings } from '../context/settings';
import { FONT } from '../theme/colors';

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

export function StotramRow({ s, showHeart = true }: { s: Stotram; showHeart?: boolean }) {
  const router = useRouter();
  const { colors, favorites, toggleFavorite } = useSettings();
  const fav = favorites.includes(s.id);
  return (
    <Pressable
      onPress={() => router.push(`/stotram/${s.id}` as never)}
      accessibilityRole="button"
      accessibilityLabel={s.tocTitle}
      style={({ pressed }) => ({
        flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderColor: colors.border,
        borderWidth: 1, borderRadius: 16, padding: 12, marginBottom: 10, opacity: pressed ? 0.85 : 1,
        shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2,
      })}
    >
      <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: colors.soft, borderColor: colors.gold, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' }}>
        <MaterialCommunityIcons name={s.icon as IconName} size={26} color={colors.primary} />
      </View>
      <View style={{ flex: 1, marginHorizontal: 12 }}>
        <Text style={{ fontFamily: FONT.bold, fontSize: 16, lineHeight: 28, color: colors.text }}>
          {s.order}. {s.tocTitle}
        </Text>
        {s.tocLine && s.kind !== 'pairs' ? (
          <Text style={{ fontFamily: FONT.regular, fontSize: 13, lineHeight: 22, color: colors.sub }}>{s.tocLine}</Text>
        ) : null}
        <Text style={{ fontSize: 12, color: colors.sub }}>{englishNames[s.id]}</Text>
      </View>
      {showHeart ? (
        <Pressable hitSlop={10} onPress={() => toggleFavorite(s.id)} accessibilityLabel="Toggle favorite">
          <MaterialCommunityIcons name={fav ? 'heart' : 'heart-outline'} size={24} color={fav ? colors.primary : colors.sub} />
        </Pressable>
      ) : null}
    </Pressable>
  );
}
