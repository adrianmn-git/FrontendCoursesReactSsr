'use client'

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button, Divider, Rating } from '@mui/material';
import { useUser } from "@/user/hooks/useUser";

export default function AccountDetailsPage() {
  const { user, getUser } = useUser();
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      await getUser();
      if (!user) {
        router.push("/");
      }
    };

    checkUser();
  }, [user, getUser, router]);

  if (!user) return <div className="p-8 text-center">Carregant dades...</div>;

  return (
    <div className="p-8 flex flex-col items-center bg-gray-100 min-h-screen font-sans">
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-300 w-full max-w-3xl">
        <h2 className="text-2xl font-bold mb-4 text-[#344494]">Detalls del compte</h2>

        <div className="space-y-2 text-gray-800">
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>Nom d’usuari:</strong> {user.username}</p>
          <p><strong>Correu electrònic:</strong> {user.email}</p>
        </div>

        <Divider sx={{ my: 4 }} />
        <h3 className="text-xl font-semibold text-[#344494] mb-2">Cursos inscrits</h3>
        {user.inscriptedCourses.length > 0 ? (
          <ul className="list-disc list-inside">
            {user.inscriptedCourses.map((course) => (
              <li key={course.id}>
                <strong>{course.title}</strong> – {course.category}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600">No estàs inscrit a cap curs.</p>
        )}

        <Divider sx={{ my: 4 }} />
        <h3 className="text-xl font-semibold text-[#344494] mb-2">Cursos completats</h3>
        {user.completedCourses.length > 0 ? (
          <ul className="list-disc list-inside">
            {user.completedCourses.map((course) => (
              <li key={course.id}>
                <strong>{course.title}</strong> – {course.category}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600">Encara no has completat cap curs.</p>
        )}

        <Divider sx={{ my: 4 }} />
        <h3 className="text-xl font-semibold text-[#344494] mb-2">Cursos creats</h3>
        {user.createdCourses.length > 0 ? (
          <ul className="list-disc list-inside">
            {user.createdCourses.map((course) => (
              <li key={course.id}>
                <strong>{course.title}</strong> – {course.category}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600">No has creat cap curs.</p>
        )}

        <Divider sx={{ my: 4 }} />
        <h3 className="text-xl font-semibold text-[#344494] mb-2">Valoracions realitzades</h3>
        {user.ratings.length > 0 ? (
          <ul className="space-y-3">
            {user.ratings.map((rating, index) => (
              <li key={index} className="border p-3 rounded-md bg-gray-50">
                <p className="mb-2"><strong>Puntuació:</strong></p>
                <Rating value={rating.rate} precision={0.5} readOnly />
                <p className="mt-2"><strong>Comentari:</strong> {rating.comment}</p>
                <p><strong>Nombre de valoracions:</strong> {rating.count}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600">Encara no has fet cap valoració.</p>
        )}


        <div className="mt-8 text-center">
          <Button variant="contained" sx={{ fontWeight: 700, color: 'white', backgroundColor: '#344494', paddingX: 4, borderRadius: 25, gap: 1 }} onClick={() => router.push('/home_page')}>
            Tornar
          </Button>
        </div>
      </div>
    </div>
  );
}
