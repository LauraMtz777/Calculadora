import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function InfoScreen(){
     return (
            <View>
                <Text>Esta es una Calculadora  que  se realizo con fines  didacticos</Text>
                <Text>Con operaciones  basicas Suma, Resta , Multiplicacion, Division </Text>
                <Text>Agosto 2025</Text>
                <Link href="/HomeScreen" >Ir al home</Link>
            </View>
        )
}