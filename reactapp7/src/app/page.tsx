'use client';

import { useEffect } from 'react';
import React from 'react';
import { useRouter } from 'next/navigation';
import UserRegisterForm from "../components/UserRegisterForm";
import { User } from '@/user/entity/User';
import { useUser } from '@/user/hooks/useUser';

export default function Register() {

  const router = useRouter();
  const { user, getUser, createUser } = useUser();

  useEffect(() => {
    const checkMascota = async () => {
      await getUser();
      if (user) {
        router.push("/home_page");
      }
    };

    checkMascota();
  }, [user, getUser, router]);

  const handleUserSubmit = (user: User) => {
    createUser(user);
    router.push("/home_page");
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <UserRegisterForm onSubmit={handleUserSubmit} />
    </div>
  );
}
