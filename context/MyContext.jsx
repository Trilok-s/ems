import { createContext,useState } from "react";

export const myContext = createContext();

export default function MyConytext({children}){
    const[user,setUser] = useState(null)
    const initialState = {user,setUser}

    return(
        <myContext.Provider value= {initialState}>{children}</myContext.Provider>
    )
}