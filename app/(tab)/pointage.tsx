import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
} from "react-native";
import { Checkbox } from 'expo-checkbox';
import { SafeAreaView } from "react-native-safe-area-context";

export default function SuiviActivites() {
  const [machine, setMachine] = useState("1");
  const [village, setVillage] = useState("");
  const [sacs, setSacs] = useState("0");
  const [farine, setFarine] = useState("0");
  const [gazoil, setGazoil] = useState("0");
  const [employes, setEmployes] = useState({
    habibou: false,
    ousmane: false,
    samba: false,
    mamadou: false,
  });

  const total =
    Number(sacs) * 1500 + Number(farine) * 1750;

  const toggleEmploye = (key) => {
    setEmployes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <SafeAreaView className="flex-1 bg-bgColor">
    <ScrollView className="flex-1 bg-bgColor px-4 py-6">
      <View className="bg-bgColor rounded-2xl p-5 shadow-lg border border-borderColor">
        <Text className="text-center text-3xl font-bold mb-5">
          Suivi des Activités
        </Text>

        {/* --- Boutons Machine --- */}
        <View className="flex-row justify-center mb-5">
          <Pressable
            onPress={() => setMachine("1")}
            className={`px-5 py-2 rounded-l-lg ${
              machine === "1" ? "bg-blue-600" : "bg-gray-300"
            }`}
          >
            <Text
              className={`text-white font-semibold ${
                machine === "1" ? "" : "text-gray-700"
              }`}
            >
              Machine 1
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setMachine("2")}
            className={`px-5 py-2 rounded-r-lg ${
              machine === "2" ? "bg-blue-600" : "bg-gray-300"
            }`}
          >
            <Text
              className={`text-white font-semibold ${
                machine === "2" ? "" : "text-gray-700"
              }`}
            >
              Machine 2
            </Text>
          </Pressable>
        </View>

        {/* --- Champ Village --- */}
        <Text className="text-gray-700 mb-1">Village :</Text>
        <TextInput
          value={village}
          onChangeText={setVillage}
          placeholder="Nom du village"
          className="border border-gray-300 rounded-lg px-3 py-2 mb-4"
        />

        {/* --- Sacs --- */}
        <Text className="text-gray-700 mb-1">Nombre de sacs 50kg :</Text>
        <TextInput
          keyboardType="numeric"
          value={sacs}
          onChangeText={setSacs}
          className="border border-gray-300 rounded-lg px-3 py-2 mb-4"
        />

        {/* --- Farine --- */}
        <Text className="text-gray-700 mb-1">
          Nombre de sacs de farine (prix 1750 CFA) :
        </Text>
        <TextInput
          keyboardType="numeric"
          value={farine}
          onChangeText={setFarine}
          className="border border-gray-300 rounded-lg px-3 py-2 mb-4"
        />

        {/* --- Gazoil --- */}
        <Text className="text-gray-700 mb-1">
          Litres de gazoil consommés :
        </Text>
        <TextInput
          keyboardType="numeric"
          value={gazoil}
          onChangeText={setGazoil}
          className="border border-gray-300 rounded-lg px-3 py-2 mb-4"
        />

        {/* --- Employés --- */}
        <Text className="text-gray-700 font-medium mb-2">
          Présence des employés :
        </Text>
        {[
          ["habibou", "Habibou ndongo"],
          ["ousmane", "Ousmane traore"],
          ["samba", "Samba kadia ndongo"],
          ["mamadou", "Mamadou dieng"],
        ].map(([key, label]) => (
          <View key={key} className="flex-row items-center mb-2">
            <Checkbox
              value={employes[key]}
              onValueChange={() => toggleEmploye(key)}
            />
            <Text className="ml-2">{label}</Text>
          </View>
        ))}

        {/* --- Total --- */}
        <Text className="font-semibold text-base mt-4">
          Total (Sacs x 1500 + Sacs de farine x 1750) :{" "}
          <Text className="text-blue-600">{total} FCFA</Text>
        </Text>

        {/* --- Bouton Enregistrer --- */}
        <Pressable className="bg-blue-600 mt-6 py-3 rounded-lg">
          <Text className="text-center text-white font-semibold">
            Enregistrer
          </Text>
        </Pressable>
      </View>
    </ScrollView>
    </SafeAreaView>
  );
}
