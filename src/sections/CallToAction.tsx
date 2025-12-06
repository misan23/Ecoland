import ArrowRight from '@/assets/arrow-right.svg';
import starImage from '@/assets/star.png';
import springImage from '@/assets/spring.png';
import Image from 'next/image';


export const CallToAction = () => {
  return (
    <section className="bg-gradient-to-b from-white to-[#D2DCFF] py-24 overflow-x-clip">
      <div className="container">
        <div className="section-heading relative">
        <h2 className="section-title">Sign Up for Free today</h2>
        <p className="section-description mt-5">
          Celebrate and enjoy the joy of riding in your zero emission
          futuristic vehicles, get your logistics right with us and 
          manage your fleet, rent EVs at your convinience at lower
          prices, and enjoy our park experience while being part of the evolution
        </p>
        <Image src={starImage} alt="star" width={360} className="absolute -left-[350px] -top-[137px]"/>
        <Image src={springImage} alt="spring" width={360} className="absolute -right-[350px] -bottom-[137px]"/>
        </div>
        <div className="flex gap-2 mt-10 justify-center">
          <button className="btn btn-primary">Get for free</button>
          <button className="btn btn-text gap-1"><span>Learn more</span>
          <ArrowRight className="h-5 w-5" /></button>
        </div>
      </div>
    </section>
  );
};
