
"use server";
import axios from "axios";
import { IUserType } from '../../components/ProductItem'
import { setSession } from '../_lib/SessionCookies'
import { deleteSession } from '../_lib/SessionCookies'

const API_URL = "http://localhost:3001";

export const loginAction = async (formData: FormData) => {
  console.log("FormData: ", formData);

  try {
    const response = await axios
      .get(`${API_URL}/users?email=${formData.get("email")}&password=${formData.get("password")}`
    );
    const user: IUserType = response.data[0];

    if(!user) throw new Error("Invalid Credential!");

    await setSession({ 
      name: user.name, 
      email: user.email, 
      id: user.id
    });
    
    return { success: true };
  } 
  catch(error) {
    console.error("Login failed:", error);
    throw error; 
  }
};

export const logoutAction = async () => {
  await deleteSession();
};
