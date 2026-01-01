import { useNavigation } from '@react-navigation/native'
import { Button, Image, Text } from '@rneui/themed'
import { ScrollView } from 'react-native'
import { screen } from "../../../utils"
import { styles } from "./UserGuestScreen.Styles"




export function UserGuestScreen() {
  const navigation = useNavigation();
  const goToLogin = () => {
    navigation.navigate(screen.account.login);
  }
  return (
    <ScrollView centerContent={true} style={styles.content}>
      <Image source={require("../../../../assets/img/user-guest.png")} style={styles.Image}>
        
      </Image>
      <Text style={styles.Title}>Consultar tu pedido de  tenedores</Text>
      <Text style={styles.description}>
        ¿Como describirias tu mejor restaurante? Busca y visualiza los mejores
        restaurantes de una forma sencilla, vota cual te ha gustado mas y
        comenta como ha sido tu experiencia.
      </Text>
      
      <Button Title={"Ver tu perfil"}
      onPress={goToLogin}
      buttonStyle={styles.btnStyle}
      >
      </Button>
    </ScrollView>
  )
}