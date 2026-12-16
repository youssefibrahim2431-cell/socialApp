import { createContext, useState } from "react";


type authTypeContext = {
    userToken: string | null;
    setToken: React.Dispatch<React.SetStateAction<string | null>>;
};

export const authContext = createContext<authTypeContext >({
    userToken: '',
    setToken: () => undefined
});


export function AuthContextProvider({children}:{children:React.ReactNode}) {
    
    const [userToken,setToken] = useState<string | null>(()=>{
        return localStorage.getItem('token');

    })



    return <authContext.Provider value={{userToken,setToken}}>

        {children}
    </authContext.Provider>
}