import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import Image from 'next/image';
import { useRouter } from "next/navigation";
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CategoryIcon from '@mui/icons-material/Category';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import { Card, CardContent, IconButton } from '@mui/material';

type CourseProps = {
  id: string;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

export default function Course({ id, title, price, description, category, image, rating }: CourseProps) {
  const router = useRouter();

  async function goDetailsCourse(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/coursedetails_page/${id}`);
  }

  return (
    <div className="flex flex-col p-2 rounded-xl border-1 border-solid w-full bg-[#fbf9f9] relative">
      <div className="flex items-center gap-4">
        <div className="flex flex-col text-left">
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: '#666' }}>
            {description}
          </Typography>
        </div>
      </div>

      <CardContent sx={{ paddingX: 0, paddingBottom: 0 }}>
        <div className="flex flex-col mt-2 gap-1 text-sm text-gray-800">
          <div className="flex items-center gap-1 text-[#344494]">
            <AttachMoneyIcon fontSize="small" />
            <span className="font-semibold">{price}</span>
          </div>
          <div className="flex items-center gap-1 text-[#344494]">
            <CategoryIcon fontSize="small" />
            <span>{category}</span>
          </div>
          <div className="flex items-center gap-1 text-[#344494]">
            <StarRoundedIcon fontSize="small" />
            <Rating value={rating.rate} precision={0.1} size="small" readOnly />
            <Typography variant="caption">({rating.count})</Typography>
          </div>
        </div>
      </CardContent>

      <IconButton
        onClick={goDetailsCourse}
        sx={{
          position: 'absolute',
          bottom: 15,
          right: 15,
          backgroundColor: '#344494',
          color: 'white',
        }}
      >
        <InfoRoundedIcon />
      </IconButton>
    </div>
  );
}
