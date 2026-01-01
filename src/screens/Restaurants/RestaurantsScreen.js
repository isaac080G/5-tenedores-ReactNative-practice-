import { Button } from "@rneui/themed";
import { Text, View } from 'react-native';
import { screen } from "../../utils";


export  function RestaurantsScreen(props) {

  const {navigation}= props;

  const goToAddRestaurant=()=>{
    navigation.navigate(screen.restaurant.AddRestaurants);
    //navigation.navigate(screen.account.tab, {screen: screen.account.Account});
  }

  const createRestaurant=()=>{
    console.log("Ir a a la creacion de Restaurantes");
    goToAddRestaurant();

  }
  return (
    <View>
      <Text>RestaurantsScreen</Text>
      <Button title={"Crear Restaurante"} onPress={createRestaurant}></Button>
    </View>
  )
}