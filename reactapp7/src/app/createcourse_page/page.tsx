'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import CreateCourseForm from '@/components/CourseCreateForm';
import { useUser } from '@/user/hooks/useUser';
import { Course } from '@/course/entity/Course';

export default function CreateCoursePage() {

    const router = useRouter();
    const { user, getUser, updateUser } = useUser();

    useEffect(() => {
        getUser();
    }, [getUser]);

    const handleCreateCourse = async (newCourse: Course) => {
        if (!user) {
            return;
        }

        const updatedUser = {
            ...user,
            createdCourses: [...user.createdCourses, newCourse],
        };

        updateUser(updatedUser);
        router.push("/home_page");
    };

    return (
        <div className="flex flex-col justify-center items-center min-h-screen">
            <CreateCourseForm onSubmit={handleCreateCourse} />
        </div>
    );
}