import React, { } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import './styles.css';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function App() {
  return (
    
    <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
      
        <SwiperSlide>
            <img className='w-full h-96' src="https://i.ibb.co.com/0prhHwpx/close-up-photography-light-bulb.jpg" alt="" />
            <h2 className='text-3xl font-bold pt-2 pb-2'>DESCO</h2>
            <p className='text-xl  pt-2 pb-2'>Electricity Bill from DESCO - Payment Due by March 22, 2025</p>
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-96' src="https://i.ibb.co.com/jkfYX3z7/kwon-junho-Cd-W4-DAF5i7-Q-unsplash.jpg" alt="" />
            <h2 className='text-3xl font-bold pt-2 pb-2'>TITAS</h2>
            <p className='text-xl  pt-2 pb-2'>Monthly Gas Bill from TITAS - Please Pay by March 25, 2025</p>
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-96' src="https://i.ibb.co.com/sZfr5gp/fresh-water-texture-background-transparent-liquid.jpg" alt="" />
            <h2 className='text-3xl font-bold pt-2 pb-2'>WASA</h2>
            <p className='text-xl  pt-2 pb-2'>Water Supply Bill from WASA - Due Date: March 26, 2025</p>
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-96' src="https://i.ibb.co.com/MkMnBcbP/laptop-wooden-table.jpg" alt="" />
            <h2 className='text-3xl font-bold pt-2 pb-2'>Link3</h2>
            <p className='text-xl  pt-2 pb-2'>Home Internet Bill from Link3 - Pay Before March 20, 2025</p>
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-96' src="https://i.ibb.co.com/3mkjNrHs/istockphoto-1603700869-1024x1024.jpg" alt="" />
            <h2 className='text-3xl font-bold pt-2 pb-2'>Skynet</h2>
            <p className='text-xl  pt-2 pb-2'>Cable TV Subscription from Skynet - Payment Due by March 24, 2025</p>
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-96' src="https://i.ibb.co.com/wvY51m6/woman-desk-with-laptop-credit-card.jpg" alt="" />
            <h2 className='text-3xl font-bold pt-2 pb-2'>Dhaka College - Semester Fee</h2>
            <p className='text-xl  pt-2 pb-2'>Semester Fee for Dhaka College - Please Pay by April 1, 2025</p>
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-96' src="https://i.ibb.co.com/msFgmpg/front-view-young-female-student-red-shirt-wearing-backpack-holding-files-copybook-blue-background.jpg" alt="" />
            <h2 className='text-3xl font-bold pt-2 pb-2'>Scholars School - Tuition</h2>
            <p className='text-xl  pt-2 pb-2'>Monthly Tuition Fee - Scholars School - Pay by April 5, 2025</p>
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-96' src="https://i.ibb.co.com/84mM5tVV/front-view-male-student-red-checkered-shirt-with-backpack-holding-copybook-files-with-phone-blue-wal.jpg" alt="" />
            <h2 className='text-3xl font-bold pt-2 pb-2'>NSU - Lab Fee</h2>
            <p className='text-xl  pt-2 pb-2'>Lab Fee for NSU - North South University - Due April 3, 2025</p>
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-96' src="https://i.ibb.co.com/QFsb9sTR/matthew-henry-y-ETqk-Lnhs-UI-unsplash.jpg" alt="" />
            <h2 className='text-3xl font-bold pt-2 pb-2'>REB</h2>
            <p className='text-xl  pt-2 pb-2'>Electricity Bill from REB (Rural Electrification Board) - Pay by March 27, 2025</p>
            <button className='btn btn-secondary '>Learn More</button>
        </SwiperSlide>
        {/* <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
        <SwiperSlide>Slide 5</SwiperSlide>
        <SwiperSlide>Slide 6</SwiperSlide>
        <SwiperSlide>Slide 7</SwiperSlide>
        <SwiperSlide>Slide 8</SwiperSlide>
        <SwiperSlide>Slide 9</SwiperSlide> */}
      </Swiper>
    </>
  );
}
