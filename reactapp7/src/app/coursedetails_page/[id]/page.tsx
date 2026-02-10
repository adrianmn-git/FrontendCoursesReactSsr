'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Course } from '@/course/entity/Course';
import {
  Button,
  Rating,
  TextField,
  Typography,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import { joinCourse, completeCourse } from '@/user/components/UserActions';
import { updateRating } from '@/course/components/CourseActions';
import { useUser } from '@/user/hooks/useUser';
import { useCourse } from '@/course/hooks/useCourse';

export default function CourseDetailsPage() {
  const router = useRouter();
  const { id } = useParams();
  const { user, getUser, updateUser } = useUser();
  const { getCourse, updateCourse } = useCourse();

  const [course, setCourse] = useState<Course | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [ratingValue, setRatingValue] = useState<number | null>(null);
  const [comment, setComment] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      await getUser();
      if (!user) router.push('/');

      if (id && typeof id === 'string') {
        const result = await getCourse(id);
        setCourse(result);
      }
    };

    fetchData();
  }, [id, getCourse, getUser]);

  const handleRate = async () => {
    if (!course || ratingValue === null || !user) return;

    const updatedCourse = updateRating(course, ratingValue, comment);
    const updatedUser = completeCourse(user, updatedCourse, {
      rate: ratingValue,
      count: 1,
      comment,
    });

    await updateUser(updatedUser);
    await updateCourse(updatedCourse);
    setCourse(updatedCourse);

    setIsCompleted(false);
    setRatingValue(null);
    setComment('');
  };

  if (!course) return <div className="text-center mt-10">NO CARGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA..</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#eaeaea]">
      <div className="flex flex-col w-[1000px] bg-[#f5f5f5] rounded-2xl p-12 gap-6 border-4 border-[#344494] items-center text-center">
        <Typography variant="h4" fontWeight={700}>
          {course.title}
        </Typography>
        <Typography variant="body1">{course.description}</Typography>
        <Typography variant="body2" color="text.secondary">
          Categoria: {course.category}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Preu: {course.price} €
        </Typography>

        <div className="flex items-center gap-2 mt-2">
          <Rating value={course.rating.rate} readOnly precision={0.5} />
          <Typography variant="body2" color="text.secondary">
            {course.rating.rate.toFixed(1)} / 5 ({course.rating.count} valoracions)
          </Typography>
        </div>

        <Button
          variant="contained"
          sx={{
            backgroundColor: '#344494',
            color: 'white',
            borderRadius: '25px',
            padding: '10px',
            textTransform: 'none',
            fontWeight: 'bold',
            marginTop: '30px',
          }}
          onClick={() => updateUser(joinCourse(user, course))}
          fullWidth
        >
          Inscriure's
        </Button>

        {user?.inscriptedCourses?.some((c) => c.id === course.id) && !isCompleted && (
          <Button
            variant="outlined"
            sx={{
              borderRadius: '25px',
              padding: '10px',
              textTransform: 'none',
              fontWeight: 'bold',
              marginTop: '30px',
            }}
            onClick={() => setIsCompleted(true)}
            fullWidth
          >
            Completar curs
          </Button>
        )}

        {isCompleted && (
          <div className="mt-6 w-full">
            <Typography variant="h6" gutterBottom>
              Deixa la teva valoració
            </Typography>
            <Rating
              value={ratingValue}
              onChange={(_, newValue) => setRatingValue(newValue)}
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder="Comentari..."
              sx={{ mt: 2 }}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <Button
              variant="contained"
              sx={{
                backgroundColor: '#344494',
                color: 'white',
                borderRadius: '25px',
                padding: '10px',
                textTransform: 'none',
                fontWeight: 'bold',
                marginTop: '30px',
              }}
              onClick={handleRate}
              disabled={ratingValue === null}
              fullWidth
            >
              Enviar valoració
            </Button>
          </div>
        )}

        {course.rating?.comment?.length > 0 && (
          <div className="mt-10 w-full">
            <Divider sx={{ mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Comentaris dels alumnes
            </Typography>
            <div className="space-y-4 mt-4">
              {course.rating.comment.map((c, i) => (
                <Card key={i} variant="outlined">
                  <CardContent>
                    <Typography variant="body2" color="text.secondary">
                      {c}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
