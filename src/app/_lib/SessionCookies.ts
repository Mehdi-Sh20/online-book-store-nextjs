

"use server"
import { IUserType } from "../../components/ProductItem"
import { cookies } from "next/headers"


export const setSession = async (users: IUserType) => {
    (await cookies()).set("session", JSON.stringify(users), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24,
        path: "/"
    })
};

export const getSession = async (): Promise<IUserType | null> => {
    try {
        const session = (await cookies()).get("session")?.value;
        if(!session) return null;
        const user = JSON.parse(session) as IUserType;
        return user;

    }
    catch (error) {
        console.log("Failed to parse session cookie:", error);
        return null;
    }
};

export const deleteSession = async () => {
    const cookieStore = await cookies();
    cookieStore.delete("session");
};
