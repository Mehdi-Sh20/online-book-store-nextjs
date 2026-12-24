
import { getSession } from "../SessionCookies";
import { redirect } from "next/navigation";

interface AuthWrapperProps {
  children: React.ReactNode;
}

export default async function AuthWrapper({ children }: AuthWrapperProps) {
  const session = await getSession();

  if (!session?.email) {
    redirect("/login");
  }

  return <>{children}</>;
}
