
import AuthWrapper from "../_lib/inquiry-session-guard-page/AuthWrapper";
import DashboardClientPage from "../../components/dashboard/DashboardClientPage";

export default async function DashboardPage() {
  
  return (
    
    <AuthWrapper>
      <DashboardClientPage />
    </AuthWrapper>
    
  );
}
