import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AddRestaurantsScreen } from "../screens/Restaurants/AddRestaurantsScreen";
import { RestaurantsScreen } from "../screens/Restaurants/RestaurantsScreen";
import { screen } from "../utils/screenName";

const Stack=createNativeStackNavigator();

export function RestaurantsStacks(){
    return(
        <Stack.Navigator>
            <Stack.Screen name={screen.restaurant.Restaurants} component={RestaurantsScreen} options={{title:"Restaurantes"}}></Stack.Screen>
            <Stack.Screen name={screen.restaurant.AddRestaurants} component={AddRestaurantsScreen} options={{title:"Agregar Restaurante"}}></Stack.Screen>
        
        </Stack.Navigator>
    )
}