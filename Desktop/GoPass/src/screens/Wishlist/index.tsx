import React, { useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Texto from "../../components/Texto";
import listaEventos from "../../mocks/listaEventos";

export default function Wishlist() {
  const [saved, setSaved] = useState(
    listaEventos.itens.lista.slice(0, 3)
  );

  const removeItem = (id: number) => {
    setSaved((prev) => prev.filter((e) => e.id !== id));
  };

  const empty = saved.length === 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <View style={styles.header}>
        <Texto style={styles.title}>Lista de Desejos</Texto>
        <Texto style={styles.subtitle}>
          {saved.length} {saved.length === 1 ? "show salvo" : "shows salvos"}
        </Texto>
      </View>

      {empty ? (
        <View style={styles.emptyState}>
          <Ionicons name="heart-outline" size={64} color="#2D2D40" />
          <Texto style={styles.emptyTitle}>Nenhum show salvo</Texto>
          <Texto style={styles.emptyText}>
            Adicione shows à sua lista de desejos para não perder nenhum evento.
          </Texto>
        </View>
      ) : (
        <FlatList
          data={saved}
          keyExtractor={(item) => String(item.id)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={item.imagem}
                style={styles.image}
                resizeMode="cover"
              />
              <View style={styles.info}>
                <View style={styles.topRow}>
                  <View style={styles.badge}>
                    <Texto style={styles.badgeText}>{item.categoria}</Texto>
                  </View>
                  <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => removeItem(item.id)}
                  >
                    <Ionicons name="heart" size={18} color="#7C3AED" />
                  </TouchableOpacity>
                </View>
                <Texto style={styles.artist}>{item.artista}</Texto>
                <Texto style={styles.show}>{item.show}</Texto>
                <Texto style={styles.venue}>{item.local}</Texto>
                <View style={styles.footer}>
                  <View style={styles.dateRow}>
                    <Ionicons name="calendar-outline" size={12} color="#64748B" />
                    <Texto style={styles.date}>{item.data}</Texto>
                  </View>
                  <Texto style={styles.price}>{item.preco}</Texto>
                </View>
              </View>
            </View>
          )}
          ListFooterComponent={<View style={{ height: 100 }} />}
        />
      )}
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
    paddingBottom: 20,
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
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 24,
  },
  emptyText: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 22,
  },
  list: {
    paddingHorizontal: 20,
    gap: 12,
  },
  card: {
    backgroundColor: "#111118",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1E1E2E",
  },
  image: {
    width: "100%",
    height: 140,
  },
  info: {
    padding: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  badge: {
    backgroundColor: "#2D1B69",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#4C1D95",
  },
  badgeText: {
    fontSize: 10,
    color: "#A78BFA",
    fontFamily: "Inter-Bold",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    lineHeight: 14,
  },
  removeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#1E1E2E",
    justifyContent: "center",
    alignItems: "center",
  },
  artist: {
    fontSize: 17,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    lineHeight: 22,
  },
  show: {
    fontSize: 13,
    color: "#94A3B8",
    fontFamily: "Inter-Regular",
    lineHeight: 18,
  },
  venue: {
    fontSize: 12,
    color: "#475569",
    fontFamily: "Inter-Regular",
    marginTop: 2,
    lineHeight: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  date: {
    fontSize: 12,
    color: "#64748B",
    fontFamily: "Inter-Regular",
    lineHeight: 16,
  },
  price: {
    fontSize: 15,
    color: "#A78BFA",
    fontFamily: "Inter-Bold",
    lineHeight: 20,
  },
});
