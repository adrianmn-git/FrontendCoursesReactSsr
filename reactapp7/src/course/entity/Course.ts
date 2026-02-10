interface Rating {
  rate: number;
  count: number;
  comment: string[];
}

export interface Course {
  id: string;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}