import React, { useState } from "react";
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  Dimensions,
} from "react-native";
import { Card } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import Texto from "../../components/Texto";

const { width } = Dimensions.get("window");

export default function EventCard({ item }: any) {
  const [statusModal, acaoAbreFecha] = useState(false);

  return (
    <View style={styles.wrapper}>
      <Card mode="elevated" style={styles.card}>
        <Card.Cover source={item.imagem} style={styles.imagem} />
        <Card.Content style={styles.content}>
          <View style={styles.categoryRow}>
            <View style={styles.categoryBadge}>
              <Texto style={styles.categoryText}>{item.categoria}</Texto>
            </View>
            <Texto style={styles.date}>{item.data}</Texto>
          </View>
          <Texto style={styles.artist}>{item.artista}</Texto>
          <Texto style={styles.show}>{item.show}</Texto>
          <Texto style={styles.venue}>
            {item.local} · {item.cidade}
          </Texto>
          <View style={styles.footer}>
            <Texto style={styles.price}>{item.preco}</Texto>
          </View>
        </Card.Content>
        <Card.Actions style={styles.actions}>
          <TouchableOpacity
            style={styles.detailBtn}
            onPress={() => acaoAbreFecha(true)}
          >
            <Ionicons name="information-circle-outline" size={15} color="#FFFFFF" />
            <Texto style={styles.detailBtnText}>Detalhes</Texto>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buyBtn}>
            <Texto style={styles.buyBtnText}>Comprar ingresso</Texto>
          </TouchableOpacity>
        </Card.Actions>
      </Card>

      {/* Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={statusModal}
        onRequestClose={() => acaoAbreFecha(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalCard}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Image
                source={item.imagem}
                style={styles.modalImage}
                resizeMode="cover"
              />
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <View style={styles.categoryBadge}>
                    <Texto style={styles.categoryText}>{item.categoria}</Texto>
                  </View>
                  <TouchableOpacity
                    onPress={() => acaoAbreFecha(false)}
                    style={styles.closeBtn}
                  >
                    <Ionicons name="close" size={22} color="#94A3B8" />
                  </TouchableOpacity>
                </View>
                <Texto style={styles.modalArtist}>{item.artista}</Texto>
                <Texto style={styles.modalShow}>{item.show}</Texto>

                <View style={styles.infoGrid}>
                  <View style={styles.infoBlock}>
                    <Ionicons name="calendar-outline" size={16} color="#7C3AED" />
                    <Texto style={styles.infoLabel}>Data</Texto>
                    <Texto style={styles.infoValue}>{item.data}</Texto>
                  </View>
                  <View style={styles.infoBlock}>
                    <Ionicons name="time-outline" size={16} color="#7C3AED" />
                    <Texto style={styles.infoLabel}>Horario</Texto>
                    <Texto style={styles.infoValue}>{item.hora}</Texto>
                  </View>
                  <View style={styles.infoBlock}>
                    <Ionicons name="location-outline" size={16} color="#7C3AED" />
                    <Texto style={styles.infoLabel}>Local</Texto>
                    <Texto style={styles.infoValue}>{item.local}</Texto>
                  </View>
                  <View style={styles.infoBlock}>
                    <Ionicons name="ticket-outline" size={16} color="#7C3AED" />
                    <Texto style={styles.infoLabel}>Ingresso</Texto>
                    <Texto style={styles.infoValue}>{item.preco}</Texto>
                  </View>
                </View>

                <View style={styles.divider} />

                <Texto style={styles.descTitle}>Sobre o show</Texto>
                <Texto style={styles.descText}>{item.descricao}</Texto>

                <TouchableOpacity style={styles.modalBuyBtn}>
                  <Texto style={styles.modalBuyText}>Garantir meu ingresso</Texto>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 20,
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#111118",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1E1E2E",
  },
  imagem: {
    height: 180,
    borderRadius: 0,
  },
  content: {
    paddingTop: 14,
    paddingBottom: 6,
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  categoryBadge: {
    backgroundColor: "#2D1B69",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#4C1D95",
  },
  categoryText: {
    fontSize: 10,
    color: "#A78BFA",
    fontFamily: "Inter-Bold",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    textAlign: "left",
    lineHeight: 14,
  },
  date: {
    fontSize: 12,
    color: "#64748B",
    fontFamily: "Inter-Regular",
    textAlign: "right",
    lineHeight: 16,
  },
  artist: {
    fontSize: 20,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    lineHeight: 26,
  },
  show: {
    fontSize: 13,
    color: "#94A3B8",
    fontFamily: "Inter-Regular",
    marginBottom: 4,
    lineHeight: 18,
  },
  venue: {
    fontSize: 12,
    color: "#475569",
    fontFamily: "Inter-Regular",
    lineHeight: 16,
  },
  footer: {
    marginTop: 10,
  },
  price: {
    fontSize: 18,
    color: "#A78BFA",
    fontFamily: "Inter-Bold",
    lineHeight: 24,
  },
  actions: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    paddingTop: 4,
    gap: 10,
    justifyContent: "flex-start",
  },
  detailBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: "#1E1E2E",
    borderWidth: 1,
    borderColor: "#2D2D40",
  },
  detailBtnText: {
    color: "#FFFFFF",
    fontFamily: "Inter-Bold",
    fontSize: 13,
    lineHeight: 18,
  },
  buyBtn: {
    flex: 1,
    backgroundColor: "#7C3AED",
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: "center",
  },
  buyBtnText: {
    color: "#FFFFFF",
    fontFamily: "Inter-Bold",
    fontSize: 13,
    lineHeight: 18,
    textAlign: "center",
  },
  // Modal
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.85)",
  },
  modalCard: {
    backgroundColor: "#0F0F1A",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1E1E2E",
  },
  modalImage: {
    width: "100%",
    height: 220,
  },
  modalContent: {
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#1E1E2E",
    justifyContent: "center",
    alignItems: "center",
  },
  modalArtist: {
    fontSize: 26,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    lineHeight: 32,
  },
  modalShow: {
    fontSize: 15,
    color: "#94A3B8",
    fontFamily: "Inter-Regular",
    marginBottom: 20,
    lineHeight: 20,
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 20,
  },
  infoBlock: {
    width: (width - 60) / 2,
    backgroundColor: "#111118",
    borderRadius: 12,
    padding: 12,
    gap: 4,
    borderWidth: 1,
    borderColor: "#1E1E2E",
  },
  infoLabel: {
    fontSize: 10,
    color: "#64748B",
    fontFamily: "Inter-Regular",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    lineHeight: 14,
  },
  infoValue: {
    fontSize: 13,
    color: "#E2E8F0",
    fontFamily: "Inter-Bold",
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: "#1E1E2E",
    marginBottom: 16,
  },
  descTitle: {
    fontSize: 15,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    marginBottom: 8,
    lineHeight: 20,
  },
  descText: {
    fontSize: 14,
    color: "#94A3B8",
    lineHeight: 22,
    marginBottom: 24,
  },
  modalBuyBtn: {
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 10,
  },
  modalBuyText: {
    color: "#FFFFFF",
    fontFamily: "Inter-Bold",
    fontSize: 16,
    lineHeight: 22,
    textAlign: "center",
  },
});
