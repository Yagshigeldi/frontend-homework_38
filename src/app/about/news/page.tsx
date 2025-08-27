import Image from 'next/image';
import { memo } from 'react';
import photo from "@/assets/photo_2025-08-27_21-00-20.jpg"

const News = () => {
  return (
    <div className="News">
      <h2>News page</h2>
      <Image src={photo} alt=''/>
      <Image src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGF8FwEQcN76kLjRHfGta7dnHHM0BgeFQ7Wg&s" width={400} height={800} alt=''/>
    </div> 
  );
};

export default memo(News);