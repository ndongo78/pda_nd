import FormDateInput from "components/FormDateInput";
import FormInputText from "components/FormInputText";
import { XIcon } from "lucide-react-native";
import React, { useState } from "react";
import { View, Text, Pressable, FlatList, Alert , Modal} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EmployeesScreen() {
  const [employees, setEmployees] = useState([
    { id: "1", name: "Habibou ndongo", role: "Monteur machine", salary: 2500 },
    { id: "2", name: "Ousmane traore", role: "Chargeur machine", salary: 2000 },
    { id: "3", name: "Samba kadia ndongo", role: "Chargeur machine", salary: 2000 },
  ]);
  const [modalVisible, setModalVisible] = useState(false);
  

  const addEmployee = () => {
    setModalVisible(true);
  };

  const editEmployee = (id) => {
    // TODO: ouvrir un modal/formulaire pré-rempli
    const emp = employees.find((e) => e.id === id);
    Alert.alert("Modifier", `Éditer ${emp?.name}`);
  };

  const deleteEmployee = (id) => {
    Alert.alert("Supprimer", "Confirmer la suppression ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: () => setEmployees((prev) => prev.filter((e) => e.id !== id)),
      },
    ]);
  };

  const Card = ({ item }) => (
    <View
      className="bg-white rounded-2xl p-4 mb-4 shadow-md border border-borderColor"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      <Text className="text-gray-900">
        <Text className="font-semibold">Nom : </Text>{item.name}
      </Text>
      <Text className="text-gray-900 mt-1">
        <Text className="font-semibold">Rôle : </Text>{item.role}
      </Text>
      <Text className="text-gray-900 mt-1">
        <Text className="font-semibold">Salaire journalier : </Text>
        {item.salary} CFA
      </Text>

      <View className="flex-row mt-3 space-x-3 gap-x-3">
        <Pressable
          onPress={() => editEmployee(item.id)}
          className="px-4 py-2 rounded-lg bg-yellow-500"
        >
          <Text className="text-white font-medium">Modifier</Text>
        </Pressable>
        <Pressable
          onPress={() => deleteEmployee(item.id)}
          className="px-4 py-2 rounded-lg bg-red-600"
        >
          <Text className="text-white font-medium">Supprimer</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-bgColor">
    <View className="flex-1 bg-bgColor px-4 py-5">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-3xl font-bold text-gray-900">Employés</Text>
        <Pressable
          onPress={addEmployee}
          className="px-4 py-2 rounded-lg"
          style={{
            backgroundColor: "#5b61ff", // violet doux
          }}
        >
          <Text className="text-white font-semibold">Ajouter un employé</Text>
        </Pressable>
      </View>

      <Text className="text-gray-600 mb-3 text-xl font-semibold">Liste des Employés</Text>

      <FlatList
        data={employees}
        keyExtractor={(item) => item.id}
        renderItem={Card}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
      <ExampleModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </View>
    
    </SafeAreaView>
  );
}

const ExampleModal=({ visible, onClose }) =>{
  const [isSelectDate, setIsSelectDate] = useState(false);
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      {/* --- Overlay semi-transparent --- */}
      <View className="flex-1 bg-black/50 justify-center items-center w-full">
        {/* --- Contenu du modal --- */}
        <View className="bg-white w-11/12 rounded-2xl p-5 items-center">
         <View className="flex-row justify-between  mb-4 w-full">
           <Text className="text-lg font-bold mb-4 text-gray-800">
            Nouvel Employé
          </Text>
          <XIcon onPress={onClose} className="" />
         </View>
        <View className="bg-white  rounded-2xl p-5 w-full ">
            <FormInputText 
            label="Nom complet"
            placeholder="Entrez le nom complet"
            className="w-full"
          />
          <FormInputText 
            label="Rôle"
            placeholder="Entrez le rôle"
            className="w-full"
          />
          <FormInputText 
            label="Salaire journalier (CFA)"
            placeholder="Entrez le salaire"
            keyboardType="numeric"
            className="w-full"
          />
          {/* date d'embauche */}
         <Pressable
         onPress={()=>setIsSelectDate(!isSelectDate)}
          className="border border-gray-300 rounded-lg px-3 py-2 mb-4">
          <Text className="text-gray-700 mb-1">Date d'embauche :</Text>
           <Pressable 
            onPress={()=>setIsSelectDate(!isSelectDate)}
           >
            { isSelectDate && (<FormDateInput />)}
           </Pressable>
         </Pressable>
          {/* --- Bouton Fermer --- */}
          <Pressable
            onPress={onClose}
            className="bg-blue-600 px-4 py-2 rounded-lg w-full mt-4 items-center"
          >
            <Text className="text-white font-semibold">Ajouter</Text>
          </Pressable>
        </View>

          
        </View>
      </View>
    </Modal>
  );
}