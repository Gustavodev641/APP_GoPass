import React from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from "react-native";
import Texto from "../../components/Texto";
import listaEventos from "../../mocks/listaEventos";

const { width } = Dimensions.get("window");

export default function Home({ navigation }: any) {
  const destaques = listaEventos.itens.lista.filter((e) => e.destaque);
  const proximos = listaEventos.itens.lista.filter((e) => !e.destaque).slice(0, 4);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Texto style={styles.greeting}>Boa noite</Texto>
            <Texto style={styles.headerTitle}>GoPass</Texto>
          </View>
          <View style={styles.badge}>
            <Texto style={styles.badgeText}>2</Texto>
          </View>
        </View>

        {/* Categoria pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContent}
        >
          {["Todos", "Pop", "Rock", "R&B", "Metal", "Indie"].map((cat, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.catPill, i === 0 && styles.catPillActive]}
            >
              <Texto style={[styles.catText, i === 0 && styles.catTextActive]}>
                {cat}
              </Texto>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Destaques */}
        <Texto style={styles.sectionTitle}>Em destaque</Texto>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredList}
        >
          {destaques.map((evento) => (
            <TouchableOpacity
              key={evento.id}
              style={styles.featuredCard}
              onPress={() => navigation.navigate("Detalhes", { evento })}
              activeOpacity={0.85}
            >
              <Image
                source={evento.imagem}
                style={styles.featuredImage}
                resizeMode="cover"
              />
              <View style={styles.featuredOverlay}>
                <View style={styles.featuredBadge}>
                  <Texto style={styles.featuredBadgeText}>{evento.categoria}</Texto>
                </View>
                <Texto style={styles.featuredArtist}>{evento.artista}</Texto>
                <Texto style={styles.featuredShow}>{evento.show}</Texto>
                <View style={styles.featuredMeta}>
                  <Texto style={styles.featuredDate}>{evento.data}</Texto>
                  <Texto style={styles.featuredPrice}>{evento.preco}</Texto>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Proximos shows */}
        <View style={styles.sectionRow}>
          <Texto style={styles.sectionTitle}>Proximos shows</Texto>
          <TouchableOpacity onPress={() => navigation.navigate("Events")}>
            <Texto style={styles.seeAll}>Ver todos</Texto>
          </TouchableOpacity>
        </View>

        {proximos.map((evento) => (
          <TouchableOpacity
            key={evento.id}
            style={styles.listCard}
            onPress={() => navigation.navigate("Detalhes", { evento })}
            activeOpacity={0.85}
          >
            <Image
              source={evento.imagem}
              style={styles.listImage}
              resizeMode="cover"
            />
            <View style={styles.listInfo}>
              <Texto style={styles.listArtist}>{evento.artista}</Texto>
              <Texto style={styles.listShow}>{evento.show}</Texto>
              <Texto style={styles.listVenue}>
                {evento.local} · {evento.cidade}
              </Texto>
              <View style={styles.listBottom}>
                <Texto style={styles.listDate}>{evento.data}</Texto>
                <Texto style={styles.listPrice}>{evento.preco}</Texto>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  greeting: {
    fontSize: 13,
    color: "#94A3B8",
    fontFamily: "Inter-Regular",
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    letterSpacing: -0.5,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#FFFFFF",
    fontFamily: "Inter-Bold",
    fontSize: 14,
  },
  categoriesScroll: {
    marginBottom: 8,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  catPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#1E1E2E",
    borderWidth: 1,
    borderColor: "#2D2D40",
  },
  catPillActive: {
    backgroundColor: "#7C3AED",
    borderColor: "#7C3AED",
  },
  catText: {
    fontSize: 13,
    color: "#94A3B8",
    fontFamily: "Inter-Regular",
  },
  catTextActive: {
    color: "#FFFFFF",
    fontFamily: "Inter-Bold",
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 14,
    letterSpacing: -0.3,
  },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 20,
  },
  seeAll: {
    fontSize: 13,
    color: "#7C3AED",
    fontFamily: "Inter-Bold",
  },
  featuredList: {
    paddingHorizontal: 20,
    gap: 14,
  },
  featuredCard: {
    width: width * 0.72,
    height: 230,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#1E1E2E",
  },
  featuredImage: {
    width: "100%",
    height: "100%",
  },
  featuredOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "rgba(0,0,0,0.65)",
  },
  featuredBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#7C3AED",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
  },
  featuredBadgeText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontFamily: "Inter-Bold",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  featuredArtist: {
    fontSize: 18,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    lineHeight: 22,
  },
  featuredShow: {
    fontSize: 12,
    color: "#CBD5E1",
    fontFamily: "Inter-Regular",
    marginBottom: 8,
  },
  featuredMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  featuredDate: {
    fontSize: 12,
    color: "#94A3B8",
    fontFamily: "Inter-Regular",
  },
  featuredPrice: {
    fontSize: 13,
    color: "#A78BFA",
    fontFamily: "Inter-Bold",
  },
  listCard: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginBottom: 12,
    backgroundColor: "#111118",
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1E1E2E",
  },
  listImage: {
    width: 90,
    height: 90,
  },
  listInfo: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },
  listArtist: {
    fontSize: 15,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    lineHeight: 20,
  },
  listShow: {
    fontSize: 12,
    color: "#94A3B8",
    fontFamily: "Inter-Regular",
  },
  listVenue: {
    fontSize: 11,
    color: "#64748B",
    fontFamily: "Inter-Regular",
    marginTop: 2,
  },
  listBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  listDate: {
    fontSize: 11,
    color: "#64748B",
    fontFamily: "Inter-Regular",
  },
  listPrice: {
    fontSize: 12,
    color: "#A78BFA",
    fontFamily: "Inter-Bold",
  },
});
