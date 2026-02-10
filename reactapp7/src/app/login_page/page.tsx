'use client';

import { useEffect } from 'react';
import React from 'react';
import { useRouter } from 'next/navigation';
import UserLoginForm from "../../components/UserLoginForm";
import { User } from '@/user/entity/User';
import { useUser } from '@/user/hooks/useUser';

export default function Login() {
  const router = useRouter();
  const { user, getUser, createUser } = useUser();

  useEffect(() => {
    const checkLogin = async () => {
      await getUser();
      if (user) {
        router.push("/home_page");
      }
    };

    checkLogin();
  }, [user, getUser, router]);

  const handleUserSubmit = async (formUser: User) => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const users: User[] = await res.json();

    const userLogin = users.find(
      (u) => u.username === formUser.username && u.email === formUser.email
    );

    if (userLogin) {
      const user: User = {
        id: userLogin.id,
        username: userLogin.username,
        email: userLogin.email,
        inscriptedCourses: [],
        createdCourses: [],
        ratings: [],
        completedCourses: [],
      };
      createUser(user);
      router.push('/home_page');
    } else {
      alert("Usuari no trobat. Comprova les teves credencials.");
    }
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <UserLoginForm onSubmit={handleUserSubmit} />
    </div>
  );
}
