import commonAPI from "./CommonAPI";
import { ServerUrl } from "./Serverurl";


export const PreloginAPI=async(PhoneNumber)=>{
    return await commonAPI('POST',`/api/Login/PreloginAuthentication?Phonenumber=${PhoneNumber}`)
} 
export const UserloginAPI=async(reqBody)=>{
    return await commonAPI('POST',`/api/Login/UserLogin`,reqBody)
} 