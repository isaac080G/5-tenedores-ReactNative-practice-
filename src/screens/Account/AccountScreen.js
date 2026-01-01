import { useEffect, useState } from 'react';
import { LoadingModals } from "../../components";

import { UserGuestScreen } from "./UserGuestScreen";
import { UserLoggedScreen } from "./UserLoggedScreen";
// 1. Esto viene de la LIBRERÍA (node_modules)
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from "../../utils/Firebase";

// 2. Esto viene de TU ARCHIVO (el que configuramos con AsyncStorage)


export function AccountScreen() {
  const [hasLogged, setHasLogged] = useState(null);
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      setHasLogged(user ? true : false);
      console.log(user);
    });
  }, []);

  if (hasLogged===null) {
    return <LoadingModals show={true} text="Cargando..." />;
  }
  return (
    hasLogged? <UserLoggedScreen/> : <UserGuestScreen/>
  )
}

