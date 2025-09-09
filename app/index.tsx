import { StyleSheet, View } from "react-native";
import CustomButton from "../components/CustomButton";

export default function Index() {
  return (
    <View style= {styles.container} >
      <CustomButton buttonText='Click me'></CustomButton>
    </View>
  );
}

const styles = StyleSheet.create({
 container : {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#8C89F2"
 },

 title : {
   color: 'white',
   fontWeight: 'bold',
   fontSize: 300,
 }

});