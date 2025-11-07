import React from "react";
import { View, Text, ScrollView , StyleSheet} from "react-native";

export default function Home() {
  const data = [
    { title: "Total Sacs (Aujourd'hui)", value: "40" },
    { title: "Revenu (CFA)", value: "60000" },
    { title: "Carburant (L)", value: "5" },
    { title: "Capital Total (CFA)", value: "996150" },
  ];

  return (
    <ScrollView className="flex-1 bg-gray-100">
      <View className="mt-5 px-4 gap-y-4">
        {data.map((item, index) => (
          <View
            key={index}
            className="bg-white rounded-2xl p-4 shadow-xl border border-gray-200"
            style={styles.boxShadow}
          >
            <Text className="text-gray-600 text-base">{item.title}</Text>
            <Text className="text-purple-700 font-bold text-2xl mt-1">
              {item.value}
            </Text>
          </View>
        ))}
      </View>
      <View 
      className="bg-white rounded-2xl  shadow-xl mt-4 mx-4 p-4 h-64 border border-gray-200"
      style={styles.boxShadow}>
        <Text className="text-2xl text-grey-600">Statistiques</Text>
        <View className="justify-center items-center h-full">
          <Text className="text-gray-300 text-lg backdrop-blur-2xl">Graphique en cours de construction</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles=StyleSheet.create({
  boxShadow:{
              shadowColor: "#eee",
              shadowOffset: { width: 0, height: 5 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 100,
            }
})