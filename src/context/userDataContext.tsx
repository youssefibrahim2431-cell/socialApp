import { createContext, useContext} from "react";
import { getUserData } from "../services/userProfile.services";
import { authContext } from "./AuthContext";
import type { IuserData } from "../types/userType";
import { useQuery } from "@tanstack/react-query";

type UserTypeContext = { 
    userData: IuserData | null; }


export const UserContext = createContext<UserTypeContext>({
    userData: null,
});



export function UserContextProvider({children}:{children:React.ReactNode}) {

    const { userToken }  = useContext(authContext);

    async function getData(){
        if(userToken){
            const response = await getUserData(userToken);
            return response.data.user;
        }
    }


    const { data:userData } = useQuery({
        queryFn: getData,
        enabled: !!userToken,
        queryKey: ['userData'],

    });

    return <UserContext.Provider value={{ userData }}>

        {children}
    </UserContext.Provider>
}
    