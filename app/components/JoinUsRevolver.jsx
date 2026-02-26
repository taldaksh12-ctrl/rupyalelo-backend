import LogoLoop from './LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

import { useScreenSize } from "@/app/hooks/useScreenSize";

// Alternative with image sources
const imageLogos = [
  { src: "/emp/e1.webp", alt: "Company 1", href: "/", name:"Samridhi Khurana", designation:"LEGAL-MANAGER" },
  { src: "/emp/e2.webp", alt: "Company 2", href: "/", name:"Anil Verma", designation:"SALES-HEAD" },
  { src: "/emp/e3.webp", alt: "Company 3", href: "/" , name:"Rajiv Mohan", designation:"VP-PROJECTS"},
  { src: "/emp/e4.jpg", alt: "Company 4", href: "/" , name:"Ajeet Srivastav", designation:"MARKETING-HEAD"},
  { src: "/emp/e5.webp", alt: "Company 5", href: "/" , name:"Amit Mittal", designation:"MD/CEO"},
  { src: "/emp/e7.webp", alt: "Company 7", href: "/" , name:"Hitesh Sharma", designation:"COLLECTION-HEAD"},
];

export default function JoinUsRevolver() {
  const screenSize = useScreenSize();
  const fovMap = {
      "xs":90,
    }
  return (
    <div className='h-fit w-full'>
      {/* Basic horizontal loop */}
      <LogoLoop
        logos={imageLogos}
        speed={100}
        direction="right"
        logoHeight={fovMap[screenSize]||180}
        gap={screenSize=='xs'?20:60}
        hoverSpeed={2}
        scaleOnHover
        // fadeOut
        fadeOutColor=""
        ariaLabel="Technology partners"
      />
      
      {/* Vertical loop with deceleration on hover */}
      {/* <LogoLoop
        logos={techLogos}
        speed={100}
        direction="left"
        logoHeight={60}
        gap={60}
        hoverSpeed={0}
        fadeOut
  useCustomRender={false}
/> */}
    </div>
  );
}