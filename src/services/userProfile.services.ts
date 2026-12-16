import axios from "axios";
import { baseUrl } from "../constant/environment";




export async function getUserData(token:string){



    const { data } = await axios.get(`${baseUrl}/users/profile-data`,{
        headers: {
            Authorization: `Bearer ${token}`,
        }
    })

    return data;
}