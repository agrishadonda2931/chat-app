// pages/order.tsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

const Order = () => {
  const router = useRouter();
  const[userName,setUsername] = useState();
  const[userType,setUserType] = useState();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('user_name');
    const type = localStorage.getItem('user_type')
    if (!token) {
        
      router.push('/login');
    }
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mt-20 text-center">Welcome to {userName} Order Page{userType}</h1>
    </div>
  );
};

export default Order;
