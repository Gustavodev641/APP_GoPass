import React from "react";
import { View, FlatList, StyleSheet, StatusBar, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Texto from "../../components/Texto";
import listaEventos from "../../mocks/listaEventos";
import EventCard from "./EventCard";

export default function Events() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <View style={styles.header}>
        <Texto style={styles.title}>Shows</Texto>
        <Texto style={styles.subtitle}>
          {listaEventos.itens.lista.length} eventos disponíveis
        </Texto>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color="#64748B" />
        <TextInput
          placeholder="Buscar artista ou show..."
          placeholderTextColor="#475569"
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={listaEventos.itens.lista}
        renderItem={({ item }) => <EventCard item={item} />}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Texto style={styles.sectionLabel}>Todos os shows</Texto>
        }
        ListFooterComponent={<View style={{ height: 100 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    letterSpacing: -0.5,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 13,
    color: "#64748B",
    fontFamily: "Inter-Regular",
    marginTop: 2,
    lineHeight: 18,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111118",
    marginHorizontal: 20,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1E1E2E",
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: "#E2E8F0",
    fontSize: 14,
    fontFamily: "Inter-Regular",
  },
  sectionLabel: {
    fontSize: 13,
    color: "#64748B",
    fontFamily: "Inter-Regular",
    paddingHorizontal: 20,
    paddingBottom: 12,
    letterSpacing: 0.3,
    textTransform: "uppercase",
    lineHeight: 18,
  },
  list: {
    paddingTop: 8,
  },
});
