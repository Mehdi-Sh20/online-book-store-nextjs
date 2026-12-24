
'use client';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { logoutAction } from '../app/serverAction/Authentication';

export default function LogoutPage() {
  
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logoutAction();
      toast.success('Logged out successfully!');
      router.push('/login');
    } 
    catch (error) {
      console.error('Logout error:', error);
      toast.error('Logout failed!');
    }
  };

  return (
    <div className="col-span-2 flex flex-col sm:flex-row items-center justify-between px-5">
      <span className="text-darkBlue font-specialGothic hidden sm:inline translate-y-[6px]">
        Leaving the page
      </span>
      <button onClick={handleLogout}
        className="text-sm sm:text-base sm:w-auto bg-sky-700 px-3 sm:px-1 py-1 text-white rounded hover:bg-sky-800 transition-colors duration-300 w-full"
      >
        Logout
      </button>
    </div>
  );
}
