import { Course } from "../entity/Course";

export function updateRating(course: Course, newRate: number, newComment: string): Course {
  const currentRating = {
    rate: course.rating?.rate ?? 0,
    count: course.rating?.count ?? 0,
    comment: Array.isArray(course.rating?.comment) ? course.rating.comment : [],
  };

  const total = currentRating.rate * currentRating.count + newRate;
  const newCount = currentRating.count + 1;
  const average = total / newCount;

  return {
    ...course,
    rating: {
      rate: parseFloat(average.toFixed(2)),  // EL TO FIXED LO HE MIRADO CON EL GPT, ES PARA REDONDEAR DECIMALES
      count: newCount,
      comment: [...currentRating.comment, newComment],
    },
  };
}


