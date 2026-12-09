import React from 'react';
import { ImageBackground, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cover, getStotram, stotrams } from '../../data';
import { useSettings } from '../../context/settings';
import { FONT } from '../../theme/colors';
import { Ornament } from '../../components/Ornament';

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { colors, last } = useSettings();
  const lastS = getStotram(last ?? undefined);
  const gap = 12;
  const cardW = (width - 16 * 2 - gap) / 2;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ paddingBottom: 24 }}>
      <ImageBackground source={require('../../assets/images/cover.jpg')} resizeMode="cover" style={{ height: 470 }} imageStyle={{ opacity: 1 }}>
        <LinearGradient colors={['rgba(40,10,0,0.75)', 'rgba(40,10,0,0.05)', 'rgba(40,10,0,0.85)']} style={{ flex: 1, paddingTop: insets.top + 8, alignItems: 'center', justifyContent: 'space-between', paddingBottom: 14, paddingHorizontal: 12 }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 20, lineHeight: 34, color: '#FFD76A' }}>{cover.om}</Text>
            <Text style={{ fontFamily: FONT.bold, fontSize: 19, lineHeight: 34, color: '#FFF3D6', textAlign: 'center' }}>{cover.temple}</Text>
            <Text style={{ fontFamily: FONT.bold, fontSize: 16, lineHeight: 28, color: '#FFD76A' }}>{cover.place}</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: 32, lineHeight: 52, color: '#FFFFFF', textAlign: 'center' }}>{cover.title}</Text>
            <Text style={{ fontFamily: FONT.medium, fontSize: 18, color: '#FFE9B0', letterSpacing: 1 }}>Sri Ayyappa Puja</Text>
            <Text style={{ fontFamily: FONT.regular, fontSize: 14, lineHeight: 26, color: '#FFF3D6', textAlign: 'center' }}>{cover.subtitle}</Text>
          </View>
        </LinearGradient>
      </ImageBackground>

      <View style={{ paddingHorizontal: 16 }}>
        <Ornament />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {lastS ? (
            <Pressable onPress={() => router.push(`/stotram/${lastS.id}` as never)} style={{ flex: 1, backgroundColor: colors.primary, borderRadius: 14, padding: 12 }}>
              <Text style={{ fontFamily: FONT.bold, fontSize: 12, color: colors.onPrimary }}>కొనసాగించు · Continue</Text>
              <Text numberOfLines={2} style={{ fontFamily: FONT.medium, fontSize: 13, lineHeight: 24, color: colors.onPrimary }}>{lastS.tocTitle}</Text>
            </Pressable>
          ) : null}
          <Pressable onPress={() => router.push('/contents' as never)} style={{ flex: lastS ? 0.6 : 1, backgroundColor: colors.card, borderColor: colors.gold, borderWidth: 1.5, borderRadius: 14, padding: 12, alignItems: 'center', justifyContent: 'center' }}>
            <MaterialCommunityIcons name="format-list-bulleted" size={22} color={colors.primary} />
            <Text style={{ fontFamily: FONT.bold, fontSize: 14, lineHeight: 26, color: colors.text }}>విషయ సూచిక</Text>
          </Pressable>
        </View>

        <Text style={{ fontFamily: FONT.bold, fontSize: 20, lineHeight: 36, color: colors.text, marginTop: 16, marginBottom: 8, textAlign: 'center' }}>స్తోత్రాలు</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
          {stotrams.map((s) => (
            <Pressable
              key={s.id}
              onPress={() => router.push(`/stotram/${s.id}` as never)}
              accessibilityRole="button"
              accessibilityLabel={s.tocTitle}
              style={({ pressed }) => ({
                width: cardW, minHeight: 150, backgroundColor: colors.card, borderRadius: 18, borderWidth: 1.5, borderColor: colors.gold,
                padding: 10, alignItems: 'center', opacity: pressed ? 0.85 : 1,
                shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, shadowOffset: { width: 0, height: 3 }, elevation: 3,
              })}
            >
              <View style={{ position: 'absolute', top: 6, left: 8, minWidth: 22, height: 22, borderRadius: 11, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 11, color: colors.onPrimary }}>{s.order}</Text>
              </View>
              <View style={{ width: 54, height: 54, borderRadius: 27, backgroundColor: colors.soft, borderColor: colors.gold, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginTop: 4 }}>
                <MaterialCommunityIcons name={s.icon as IconName} size={30} color={colors.primary} />
              </View>
              <Text style={{ fontFamily: FONT.bold, fontSize: 14, lineHeight: 26, color: colors.text, textAlign: 'center', marginTop: 6 }}>{s.tocTitle}</Text>
            </Pressable>
          ))}
        </View>

        <Ornament />
        <Text style={{ fontFamily: FONT.regular, fontSize: 14, lineHeight: 26, color: colors.sub, textAlign: 'center' }}>{cover.guru}</Text>
        <Text style={{ fontFamily: FONT.bold, fontSize: 17, lineHeight: 30, color: colors.text, textAlign: 'center' }}>{cover.gurName}</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 14, lineHeight: 26, color: colors.sub, textAlign: 'center' }}>{cover.phone}</Text>
        <Text style={{ fontFamily: FONT.regular, fontSize: 12, lineHeight: 22, color: colors.sub, textAlign: 'center', marginTop: 10 }}>{cover.note}</Text>
      </View>
    </ScrollView>
  );
}
