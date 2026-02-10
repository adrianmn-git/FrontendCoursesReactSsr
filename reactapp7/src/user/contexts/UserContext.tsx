"use client";

import React, { createContext, useState } from "react";
import { UserRepository } from "./data/UserRepository";
import { User } from "../entity/User";

type UserContextType = {
  user?: User;
  getUser: () => void;
  createUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: () => void;
  isLoading: boolean
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User>();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getUser = async () => {
    if (user) return;
    const repository = UserRepository.live();
    await repository.get();

    const localUser = await repository.get();
    if (localUser) {
      setUser(localUser);
      return (localUser)
    }
  };

  const deleteUser = async () => {
    const repository = UserRepository.live();
    const localUser = await repository.get();
    if (user && localUser) {
      await repository.delete();

      setIsLoading(true)
      setUser(undefined);
      setIsLoading(false)
    }
  }

  const createUser = async (user: User) => {
    const repository = UserRepository.live();
    await repository.create(user);

    setIsLoading(true)
    setUser(user);
    setIsLoading(false)
  };

  const updateUser = async (user: User) => {
    const repository = UserRepository.live();
    await repository.update(user);

    setIsLoading(true)
    setUser(user);
    setIsLoading(false)
  }

  return <UserContext.Provider value={{ user, getUser, createUser, updateUser, deleteUser, isLoading }}>{children}</UserContext.Provider>;
};

export default UserContext;
