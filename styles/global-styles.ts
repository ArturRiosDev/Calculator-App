import { Colors } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
   background: {
      backgroundColor: Colors.background,
      flex: 1,
   }

   ,
   calculatorContainer: {
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'flex-end',
      paddingBottom: 20
   },

   mainResult: {
      color: Colors.textPrimary,
      fontSize: 60,
      textAlign: 'right',
      fontWeight: 'bold',
   },

   subResult: {
      color: Colors.textSecondary,
      fontSize: 40,
      textAlign: 'right',
      fontWeight: 'bold',
   },

   row: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginBottom: 18,
      paddingHorizontal: 10,
   },

 button: {
      height: 80,
      width: 80, 
      backgroundColor: Colors.darkGray,
      borderRadius: 100,
      justifyContent: 'center',
      marginHorizontal: 10,
   },

   buttonText: {
      fontSize: 30,
      color: Colors.textPrimary,
      padding: 10,
      textAlign: 'center',
      fontWeight: '300',
   }

});