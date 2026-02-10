'use client';

import React, { useEffect } from "react";
import { TextField, Button } from "@mui/material";
import { useState } from "react";
import { User } from "@/user/entity/User";
import { useRouter } from "next/navigation";
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';

const UserLoginForm = ({ onSubmit }: { onSubmit: (user: User) => void }) => {
    const router = useRouter();

    const [formData, setFormData] = useState<User>({
        id: '',
        username: '',
        email: '',
        inscriptedCourses: [],
        createdCourses: [],
        ratings: [],
        completedCourses: [],
    });

    useEffect(() => {
        const userLocal = localStorage.getItem('user');
        if (userLocal) {
            router.push("/home_page");
        }
    }, [router]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.username || !formData.email) {
            alert("Omple tots els camps.");
            return;
        }
        onSubmit(formData);
    };

    async function goRegister(e: React.FormEvent) {
            e.preventDefault()
            router.push('/')
        }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-96 flex flex-col items-center">
                <h1 className="text-2xl font-bold mb-6">LOGIN</h1>
                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
                    <TextField
                        label="Username"
                        variant="outlined"
                        fullWidth
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    />
                    <TextField
                        type="email"
                        label="Email"
                        variant="outlined"
                        fullWidth
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <Button
                        type="submit"
                        sx={{
                            backgroundColor: '#344494',
                            color: 'white',
                            borderRadius: '25px',
                            padding: '10px',
                            textTransform: 'none',
                            fontWeight: 'bold',
                            marginTop: '30px'
                        }}
                        fullWidth
                    >
                        Login
                    </Button>
                    <Button sx={{ fontWeight: 700, color: 'white', backgroundColor: '#344494', paddingX: 4, display: 'flex', alignItems: 'center', gap: 1, borderRadius: 25 }} onClick={goRegister}>
                        FER REGISTRE
                        <LogoutRoundedIcon sx={{ color: 'white', fontSize: 20 }}></LogoutRoundedIcon>
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default UserLoginForm;
