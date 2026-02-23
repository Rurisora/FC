import { Text, View, TouchableOpacity, SafeAreaViewBase } from "react-native";

export default function Index() {
  return (
    <SafeAreaViewBase>
      <TouchableOpacity>
        <Text>Choose a Deck</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text>Continue Last Deck</Text>
      </TouchableOpacity>
      
      <TouchableOpacity>
        <Text>Stats</Text>
      </TouchableOpacity>

    </SafeAreaViewBase>
  );
}
