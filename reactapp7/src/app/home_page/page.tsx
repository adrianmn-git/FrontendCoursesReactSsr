'use client'

import { useEffect, useState } from "react";
import { Button, MenuItem, Select, SelectChangeEvent } from "@mui/material";
import React from "react";
import { useRouter } from "next/navigation";
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import InfoRoundedIcon from '@mui/icons-material/Info';
import AddRoundedIcon from '@mui/icons-material/Add';
import Course from '@/components/Course';
import { useUser } from "@/user/hooks/useUser";
import { useCourse } from "@/course/hooks/useCourse";

const categoryMap: Record<string, string> = {
    "electronics": "Programació",
    "jewelery": "Disseny",
    "men's clothing": "Màrqueting",
    "women's clothing": "Altres"
};

export default function Home() {
    const router = useRouter();

    const { user, getUser, updateUser, deleteUser } = useUser();
    const { courses, getCourses } = useCourse();

    const [selectedCategory, setSelectedCategory] = useState<string>("Tots");
    const [currentPage, setCurrentPage] = useState(1);
    const coursesPerPage = 4;

    const filteredCourses = selectedCategory === "Tots"
        ? courses
        : courses.filter(course => categoryMap[course.category] === selectedCategory);

    const indexOfLastCourse = currentPage * coursesPerPage;
    const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
    const currentCourses = filteredCourses.slice(indexOfFirstCourse, indexOfLastCourse);
    const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);

    useEffect(() => {
        const checkUser = async () => {
            await getUser();
            if (user) {
                router.push("/home_page");
            } else {
                router.push("/");
            }
        };

        const checkCourses = async () => {
            await getCourses();
            if (courses) {
                router.push("/home_page")
            }
        };

        checkCourses();
        checkUser();
    }, [user, getUser, router]);

    async function createCourse(e: React.FormEvent) {
        e.preventDefault();
        router.push('/createcourse_page');
    }

    async function accountDetails(e: React.FormEvent) {
        e.preventDefault();
        router.push('/accountdetails_page');
    }

    async function goLoginOrRegister(goLogin: boolean) {
        deleteUser();
        if (goLogin) {
            router.push('/login_page')
        } else {
            router.push('/');
        }
    }

    const handleFilterChange = (event: SelectChangeEvent) => {
        setSelectedCategory(event.target.value);
        setCurrentPage(1);
    };

    return (
        <div>
            <div className="w-full h-40 p-16 items-center justify-items-center bg-[#344494]">
                <h1 className="text-5xl mx-16 mb-24 font-bold text-white">CURSOS ONLINE</h1>
            </div>

            <div className="flex flex-col items-center justify-items-center p-8 pt-4 pb-20 gap-8 sm:p-20 font-[family-name:var(--font-geist-sans)]">

                <div className="flex flex-col w-[1000px] bg-[#f5f5f5] rounded-2xl p-4 gap-8 border-solid border-4 border-[#344494] items-center justify-items-center text-center">
                    <h1 className="text-3xl font-bold mb-2">COMPTE</h1>
                    <div className="w-full flex flex-row items-center gap-4 p-4 rounded-xl bg-white border-2 text-center">
                        Id: {user?.id} / Username: {user?.username} / Email: {user?.email}
                    </div>
                    <div className="w-full flex flex-row gap-4 justify-center">
                        <Button sx={{ fontWeight: 700, color: 'white', backgroundColor: '#344494', paddingX: 4, borderRadius: 25, gap: 1 }} onClick={() => goLoginOrRegister(true)}>
                            Login <LoginRoundedIcon sx={{ color: 'white', fontSize: 20 }} />
                        </Button>
                        <Button sx={{ fontWeight: 700, color: 'white', backgroundColor: '#344494', paddingX: 4, borderRadius: 25, gap: 1 }} onClick={() => goLoginOrRegister(false)}>
                            Registre <LogoutRoundedIcon sx={{ color: 'white', fontSize: 20 }} />
                        </Button>
                        <Button sx={{ fontWeight: 700, color: 'white', backgroundColor: '#344494', paddingX: 4, borderRadius: 25, gap: 1 }} onClick={accountDetails}>
                            Info compte <InfoRoundedIcon sx={{ color: 'white', fontSize: 20 }} />
                        </Button>
                    </div>
                </div>

                <div className="flex flex-col w-[1000px] bg-[#f5f5f5] rounded-2xl p-4 gap-8 border-solid border-4 border-[#344494] items-center justify-items-center text-center">
                    <h1 className="text-3xl font-bold mb-2">CURSOS</h1>
                    {filteredCourses.length > coursesPerPage && (
                        <div className="flex gap-4 justify-center mt-4">
                            <Button
                                sx={{ fontWeight: 700, color: 'white', backgroundColor: '#344494', paddingX: 4, borderRadius: 25 }}
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage((prev) => prev - 1)}
                            >
                                Anterior
                            </Button>
                            <span className="text-lg font-semibold">
                                Página {currentPage} de {totalPages}
                            </span>
                            <Button
                                sx={{ fontWeight: 700, color: 'white', backgroundColor: '#344494', paddingX: 4, borderRadius: 25 }}
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage((prev) => prev + 1)}
                            >
                                Siguiente
                            </Button>
                        </div>
                    )}
                    <div className="w-full flex flex-row gap-4 justify-center items-center">
                        <Button sx={{ fontWeight: 700, color: 'white', backgroundColor: '#344494', paddingX: 4, paddingY: 2, borderRadius: 25, gap: 1 }} onClick={createCourse}>
                            Afegir curs <AddRoundedIcon sx={{ color: 'white', fontSize: 25 }} />
                        </Button>

                        <Select
                            value={selectedCategory}
                            onChange={handleFilterChange}
                            sx={{ width: 180, fontWeight: 700, color: 'white', backgroundColor: '#344494', paddingX: 2, borderRadius: 25 }}
                        >
                            <MenuItem value="Tots">Tots</MenuItem>
                            <MenuItem value="Programació">Programació</MenuItem>
                            <MenuItem value="Disseny">Disseny</MenuItem>
                            <MenuItem value="Màrqueting">Màrqueting</MenuItem>
                            <MenuItem value="Altres">Altres</MenuItem>
                        </Select>
                    </div>

                    <div className="text-xl mt-2">
                        Filtre actiu: <span className="font-bold text-2xl">{selectedCategory}</span>
                    </div>

                    <div className="w-full flex flex-row items-center gap-4 p-4 rounded-xl bg-white border-2 text-center">
                        {currentCourses.length !== 0 ? (
                            <div className="flex flex-wrap gap-4 w-full justify-center">
                                {currentCourses.map((course) => (
                                    <Course
                                        key={course.id}
                                        id={course.id}
                                        title={course.title}
                                        price={course.price}
                                        description={course.description}
                                        category={course.category}
                                        image={course.image}
                                        rating={course.rating}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="flex justify-center items-center w-full">
                                <span>No hi han cursos disponibles</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
