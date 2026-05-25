import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Dimensions,
} from "react-native";
import { Card } from "react-native-paper";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";
import Texto from "../../components/Texto";

const { width } = Dimensions.get("window");

export default function Profile() {
  const [facing, setFacing] = useState<CameraType>("front");
  const [permission, requestPermission] = useCameraPermissions();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [cidade, setCidade] = useState("");

  if (!permission) {
    return <View style={styles.container} />;
  }

  function toggleCamera() {
    setFacing((cur) => (cur === "back" ? "front" : "back"));
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Texto style={styles.title}>Perfil</Texto>
          <Texto style={styles.subtitle}>Gerencie suas informações</Texto>
        </View>

        {/* Camera */}
        <View style={styles.cameraSection}>
          {!permission.granted ? (
            <View style={styles.permissionCard}>
              <Ionicons name="camera-outline" size={40} color="#4C1D95" />
              <Texto style={styles.permissionTitle}>Acesso a câmera</Texto>
              <Texto style={styles.permissionText}>
                Permita o acesso para tirar sua foto de perfil.
              </Texto>
              <TouchableOpacity
                style={styles.permissionBtn}
                onPress={requestPermission}
              >
                <Texto style={styles.permissionBtnText}>Permitir acesso</Texto>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.cameraWrapper}>
              <CameraView facing={facing} style={styles.camera}>
                <View style={styles.cameraControls}>
                  <TouchableOpacity
                    style={styles.flipBtn}
                    onPress={toggleCamera}
                  >
                    <Ionicons name="camera-reverse-outline" size={22} color="#FFFFFF" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.snapBtn}>
                    <View style={styles.snapInner} />
                  </TouchableOpacity>
                </View>
              </CameraView>
              <Texto style={styles.cameraLabel}>Foto de perfil</Texto>
            </View>
          )}
        </View>

        {/* Form */}
        <View style={styles.formSection}>
          <Texto style={styles.sectionTitle}>Informações pessoais</Texto>

          <Card style={styles.formCard} mode="elevated">
            <Card.Content style={styles.formContent}>
              <View style={styles.inputGroup}>
                <View style={styles.inputLabelRow}>
                  <Ionicons name="person-outline" size={14} color="#7C3AED" />
                  <Texto style={styles.inputLabel}>Nome completo</Texto>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="Seu nome aqui"
                  placeholderTextColor="#475569"
                  value={nome}
                  onChangeText={setNome}
                />
              </View>

              <View style={styles.divider} />

              <View style={styles.inputGroup}>
                <View style={styles.inputLabelRow}>
                  <Ionicons name="mail-outline" size={14} color="#7C3AED" />
                  <Texto style={styles.inputLabel}>E-mail</Texto>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="seu@email.com"
                  placeholderTextColor="#475569"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              <View style={styles.divider} />

              <View style={styles.inputGroup}>
                <View style={styles.inputLabelRow}>
                  <Ionicons name="logo-whatsapp" size={14} color="#7C3AED" />
                  <Texto style={styles.inputLabel}>WhatsApp</Texto>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="(11) 99999-9999"
                  placeholderTextColor="#475569"
                  keyboardType="numeric"
                  value={whatsapp}
                  onChangeText={setWhatsapp}
                />
              </View>

              <View style={styles.divider} />

              <View style={styles.inputGroup}>
                <View style={styles.inputLabelRow}>
                  <Ionicons name="location-outline" size={14} color="#7C3AED" />
                  <Texto style={styles.inputLabel}>Cidade</Texto>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="Sao Paulo, SP"
                  placeholderTextColor="#475569"
                  value={cidade}
                  onChangeText={setCidade}
                />
              </View>
            </Card.Content>
          </Card>

          <TouchableOpacity style={styles.saveBtn}>
            <Texto style={styles.saveBtnText}>Salvar informações</Texto>
          </TouchableOpacity>

          {/* Stats */}
          <Texto style={styles.sectionTitle}>Minha conta</Texto>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Texto style={styles.statNumber}>3</Texto>
              <Texto style={styles.statLabel}>Ingressos</Texto>
            </View>
            <View style={styles.statCard}>
              <Texto style={styles.statNumber}>8</Texto>
              <Texto style={styles.statLabel}>Shows salvos</Texto>
            </View>
            <View style={styles.statCard}>
              <Texto style={styles.statNumber}>12</Texto>
              <Texto style={styles.statLabel}>Shows vistos</Texto>
            </View>
          </View>
        </View>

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
  cameraSection: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  cameraWrapper: {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1E1E2E",
  },
  camera: {
    width: "100%",
    height: 260,
  },
  cameraControls: {
    position: "absolute",
    bottom: 14,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
  },
  flipBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  snapBtn: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "rgba(255,255,255,0.25)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  snapInner: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
  },
  cameraLabel: {
    textAlign: "center",
    fontSize: 12,
    color: "#64748B",
    fontFamily: "Inter-Regular",
    paddingVertical: 10,
    backgroundColor: "#111118",
    lineHeight: 16,
  },
  permissionCard: {
    backgroundColor: "#111118",
    borderRadius: 16,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E1E2E",
    gap: 10,
  },
  permissionTitle: {
    fontSize: 17,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    lineHeight: 22,
  },
  permissionText: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 20,
  },
  permissionBtn: {
    marginTop: 8,
    backgroundColor: "#7C3AED",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  permissionBtnText: {
    color: "#FFFFFF",
    fontFamily: "Inter-Bold",
    fontSize: 14,
    lineHeight: 20,
  },
  formSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Inter-Bold",
    color: "#FFFFFF",
    marginTop: 20,
    marginBottom: 12,
    letterSpacing: -0.3,
    lineHeight: 22,
  },
  formCard: {
    backgroundColor: "#111118",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1E1E2E",
    elevation: 0,
  },
  formContent: {
    paddingVertical: 8,
  },
  inputGroup: {
    paddingVertical: 12,
  },
  inputLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 11,
    color: "#64748B",
    fontFamily: "Inter-Regular",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    lineHeight: 16,
  },
  input: {
    color: "#E2E8F0",
    fontSize: 15,
    fontFamily: "Inter-Regular",
    backgroundColor: "#0A0A0A",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1E1E2E",
  },
  divider: {
    height: 1,
    backgroundColor: "#1E1E2E",
  },
  saveBtn: {
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 16,
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontFamily: "Inter-Bold",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#111118",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E1E2E",
  },
  statNumber: {
    fontSize: 26,
    fontFamily: "Inter-Bold",
    color: "#A78BFA",
    lineHeight: 32,
  },
  statLabel: {
    fontSize: 11,
    color: "#64748B",
    fontFamily: "Inter-Regular",
    textAlign: "center",
    marginTop: 2,
    lineHeight: 16,
  },
});
