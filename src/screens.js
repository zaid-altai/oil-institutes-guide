/** @format */

import React, { useEffect, useState } from "react";
import { View, Text, TextInput, FlatList, StyleSheet } from "react-native";
import { C } from "./theme";
import { getGlossaries } from "./firebase";
import Loader from "./Loader";
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg, padding: 12 },
  search: {
    backgroundColor: C.card,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    textAlign: "right",
  },
  card: {
    backgroundColor: C.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: C.primary,
    textAlign: "right",
  },
  sub: { color: C.sub, marginTop: 2, textAlign: "right" },
  body: { marginTop: 8, color: C.text, lineHeight: 22, textAlign: "right" },
  h: {
    fontSize: 20,
    fontWeight: "800",
    color: C.primary,
    textAlign: "right",
    marginBottom: 10,
  },
  btn: {
    backgroundColor: C.primary,
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
});

export function ListScreen() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(null);
  useEffect(() => {
    getGlossaries()
      .then((data) => {
        setItems(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  const shown = items.filter((i) =>
    (i.term + " " + i.meaning)
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  return (
    <View style={s.screen}>
      <TextInput
        style={s.search}
        placeholder='ابحث...'
        placeholderTextColor='#000206'
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={shown}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 14,
              marginBottom: 10,
              borderLeftWidth: 4,
              borderLeftColor: C.accent,
              shadowColor: "#000",
              shadowOpacity: 0.07,
              shadowRadius: 8,
              elevation: 3,
            }}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                backgroundColor: C.primary,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}>
              <Text
                style={{ color: C.accent, fontSize: 20, fontWeight: "800" }}>
                {(item.term || "?").charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 17,
                  fontWeight: "800",
                  color: C.primary,
                  textAlign: "left",
                }}>
                {item.term}
              </Text>
              <View
                style={{
                  height: 1,
                  backgroundColor: "#EAECF0",
                  marginVertical: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 15,
                  color: "#344054",
                  lineHeight: 24,
                  textAlign: "right",
                }}>
                {item.meaning}
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          search === "" ?
            <Loader fullScreen />
          : <Text style={s.sub}>لا توجد نتائج</Text>
        }
      />
    </View>
  );
}
