import React from "react";
import { Text, StyleSheet } from "react-native";

export default function Texto({ children, style }: any) {
  const estilo_padrao = estilos.padrao;
  return <Text style={[estilo_padrao, style]}>{children}</Text>;
}

const estilos = StyleSheet.create({
  padrao: {
    fontFamily: "Inter-Regular",
    fontSize: 15,
    textAlign: "justify",
    lineHeight: 24,
    color: "#E2E8F0",
  },
});
