import React, { useEffect, useMemo, useRef } from 'react';
import { FlatList, Image, ScrollView, PanResponder, Pressable, Share, Text, View, useWindowDimensions } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { pageImages } from '../data/pages';
import { Block, Stotram, blockText, getStotram, stotramText, stotrams } from '../data';
import { useSettings } from '../context/settings';
import { FONT } from '../theme/colors';
import { copyText } from '../util/feedback';
import { Ornament } from './Ornament';

export function StotramScreen({ id }: { id: string }) {
  const s = getStotram(id) as Stotram;
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const winW = useWindowDimensions().width - 28;
  const { colors, fontSize, reading, favorites, toggleFavorite, bumpFont, update } = useSettings();
  const idx = stotrams.findIndex((x) => x.id === id);
  const prev = idx > 0 ? stotrams[idx - 1] : null;
  const next = idx < stotrams.length - 1 ? stotrams[idx + 1] : null;
  const fav = favorites.includes(id);

  useEffect(() => {
    update({ last: id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Swipe left -> next stotram, swipe right -> previous. Refs keep the handler current.
  const nav = useRef({ prev, next });
  nav.current = { prev, next };
  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy) * 2,
        onPanResponderRelease: (_e, g) => {
          if (g.dx < -70 && nav.current.next) router.replace(`/stotram/${nav.current.next.id}` as never);
          else if (g.dx > 70 && nav.current.prev) router.replace(`/stotram/${nav.current.prev.id}` as never);
        },
      }),
    [router],
  );

  const lh = fontSize * 1.8;
  const base = { fontFamily: FONT.regular, fontSize, lineHeight: lh, color: colors.text, textAlign: 'center' as const };

  const header = (
    <View style={{ alignItems: 'center', paddingTop: 12 }}>
      <Text style={{ fontFamily: FONT.medium, fontSize: 15, lineHeight: 26, color: colors.gold }}>॥ స్వామియే శరణం అయ్యప్పా ॥</Text>
      <View style={{ borderWidth: 2, borderColor: colors.gold, borderRadius: 18, padding: 4, marginTop: 6, alignSelf: 'stretch' }}>
        <View style={{ borderWidth: 1, borderColor: colors.primary, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 10, backgroundColor: colors.card }}>
          <Text style={{ fontFamily: FONT.bold, fontSize: Math.max(22, fontSize * 0.95), lineHeight: Math.max(22, fontSize * 0.95) * 1.7, color: colors.text, textAlign: 'center' }}>
            {s.title}
          </Text>
          {s.subtitle ? (
            <Text style={{ fontFamily: FONT.bold, fontSize: Math.max(16, fontSize * 0.7), lineHeight: Math.max(16, fontSize * 0.7) * 1.8, color: colors.accent, textAlign: 'center' }}>
              {s.subtitle}
            </Text>
          ) : null}
        </View>
      </View>
      <Ornament />
    </View>
  );

  const renderBlock = ({ item }: { item: Block }) => {
    switch (item.t) {
      case 'intro':
        return <Text style={[base, { fontSize: Math.max(14, fontSize * 0.62), lineHeight: Math.max(14, fontSize * 0.62) * 1.9, color: colors.sub, marginBottom: 8 }]}>{item.text}</Text>;
      case 'name':
        return (
          <Pressable onLongPress={() => copyText(blockText(item))} style={{ flexDirection: 'row', justifyContent: 'center', paddingVertical: 2 }}>
            <Text style={[base, { color: colors.accent, fontFamily: FONT.bold, fontSize: fontSize * 0.8 }]}>{item.n}. </Text>
            <Text style={base} selectable>{item.text}</Text>
          </Pressable>
        );
      case 'pair':
        return (
          <Pressable onLongPress={() => copyText(blockText(item))} style={{ paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <Text style={[base, { color: colors.accent, fontFamily: FONT.bold, fontSize: fontSize * 0.8 }]}>{item.n}.</Text>
            <Text style={base} selectable>{item.a}</Text>
            <Text style={base} selectable>{item.b}</Text>
          </Pressable>
        );
      case 'verse':
        return (
          <View style={{ marginBottom: 14, paddingVertical: 10, paddingHorizontal: 8, borderRadius: 14, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}>
            {item.lines.map((l, i) => (
              <Text key={i} style={base} selectable>{l}</Text>
            ))}
            <Pressable hitSlop={10} onPress={() => copyText(blockText(item))} accessibilityLabel="Copy verse" style={{ position: 'absolute', right: 8, top: 6 }}>
              <MaterialCommunityIcons name="content-copy" size={18} color={colors.sub} />
            </Pressable>
          </View>
        );
      case 'closing':
        return (
          <View style={{ marginTop: 6, marginBottom: 6 }}>
            {item.lines.map((l, i) => (
              <Text key={i} style={[base, { color: colors.sub }]} selectable>{l}</Text>
            ))}
          </View>
        );
      case 'page': {
        const src = pageImages[item.page];
        const a = Image.resolveAssetSource(src);
        const w = Math.round(winW * Math.min(3, Math.max(1, fontSize / 24)));
        return (
          <ScrollView horizontal nestedScrollEnabled showsHorizontalScrollIndicator style={{ marginVertical: 6 }}>
            <Image source={src} style={{ width: w, height: a && a.width ? (w * (a.height ?? 0)) / a.width : w * 1.4, backgroundColor: '#fff' }} resizeMode="contain" />
          </ScrollView>
        );
      }
      case 'hara':
        return <Text style={[base, { fontFamily: FONT.bold, color: colors.primary, marginTop: 10 }]}>{item.text}</Text>;
    }
  };

  const footer = (
    <View style={{ alignItems: 'center', paddingVertical: 12 }}>
      <Ornament />
      <Text style={{ fontFamily: FONT.medium, fontSize: 14, lineHeight: 26, color: colors.gold }}>॥ స్వామియే శరణం అయ్యప్పా ॥</Text>
    </View>
  );

  const barBtn = { padding: 8, borderRadius: 10 };
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }} {...pan.panHandlers}>
      <Stack.Screen
        options={{
          headerShown: !reading,
          headerTitle: () => (
            <Text numberOfLines={1} style={{ fontFamily: FONT.bold, fontSize: 16, lineHeight: 30, color: colors.text, maxWidth: 230 }}>
              {s.tocTitle}
            </Text>
          ),
          headerRight: () => (
            <View style={{ flexDirection: 'row' }}>
              <Pressable style={barBtn} onPress={() => toggleFavorite(id)} accessibilityLabel="Bookmark">
                <MaterialCommunityIcons name={fav ? 'heart' : 'heart-outline'} size={24} color={colors.primary} />
              </Pressable>
              <Pressable style={barBtn} onPress={() => Share.share({ message: stotramText(s) })} accessibilityLabel="Share">
                <MaterialCommunityIcons name="share-variant" size={24} color={colors.primary} />
              </Pressable>
            </View>
          ),
        }}
      />
      <FlatList
        data={s.blocks}
        keyExtractor={(_b, i) => `${id}-${i}`}
        renderItem={renderBlock}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 24, paddingTop: reading ? insets.top + 8 : 0 }}
        initialNumToRender={24}
        showsVerticalScrollIndicator
      />
      {reading ? (
        <Pressable
          onPress={() => update({ reading: false })}
          accessibilityLabel="Exit reading mode"
          style={{ position: 'absolute', right: 12, top: insets.top + 6, backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 8, opacity: 0.9 }}
        >
          <MaterialCommunityIcons name="eye-off" size={20} color={colors.primary} />
        </Pressable>
      ) : (
        <View style={{ backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border, paddingBottom: insets.bottom + 6, paddingTop: 2 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, marginTop: 6 }}>
            <Pressable
              disabled={!prev}
              onPress={() => prev && router.replace(`/stotram/${prev.id}` as never)}
              accessibilityLabel="Previous stotram"
              style={{ flexDirection: 'row', alignItems: 'center', opacity: prev ? 1 : 0.3, padding: 6 }}
            >
              <MaterialCommunityIcons name="chevron-left" size={26} color={colors.primary} />
              <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: colors.primary }}>Prev</Text>
            </Pressable>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Pressable style={barBtn} onPress={() => bumpFont(-2)} accessibilityLabel="Decrease font size">
                <MaterialCommunityIcons name="format-font-size-decrease" size={24} color={colors.primary} />
              </Pressable>
              <Pressable style={barBtn} onPress={() => bumpFont(2)} accessibilityLabel="Increase font size">
                <MaterialCommunityIcons name="format-font-size-increase" size={24} color={colors.primary} />
              </Pressable>
              <Pressable style={barBtn} onPress={() => update({ reading: true })} accessibilityLabel="Reading mode">
                <MaterialCommunityIcons name="eye" size={24} color={colors.primary} />
              </Pressable>
              <Pressable style={barBtn} onPress={() => router.push('/contents' as never)} accessibilityLabel="Table of contents">
                <MaterialCommunityIcons name="format-list-bulleted" size={24} color={colors.primary} />
              </Pressable>
            </View>
            <Pressable
              disabled={!next}
              onPress={() => next && router.replace(`/stotram/${next.id}` as never)}
              accessibilityLabel="Next stotram"
              style={{ flexDirection: 'row', alignItems: 'center', opacity: next ? 1 : 0.3, padding: 6 }}
            >
              <Text style={{ fontFamily: FONT.medium, fontSize: 12, color: colors.primary }}>Next</Text>
              <MaterialCommunityIcons name="chevron-right" size={26} color={colors.primary} />
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}


