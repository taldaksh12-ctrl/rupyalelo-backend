import LogoLoop from './LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';


// Alternative with image sources
const imageLogos = [
  { src: "/emp/e1.webp", alt: "Company 1", href: "/", name:"something", designation:"something" },
  { src: "/emp/e2.webp", alt: "Company 2", href: "/", name:"something", designation:"something" },
  { src: "/emp/e3.webp", alt: "Company 3", href: "/" , name:"something", designation:"something"},
  { src: "/emp/e4.webp", alt: "Company 4", href: "/" , name:"something", designation:"something"},
  { src: "/emp/e5.webp", alt: "Company 5", href: "/" , name:"something", designation:"something"},
  { src: "/emp/e6.webp", alt: "Company 6", href: "/" , name:"something", designation:"something"},
  { src: "/emp/e7.webp", alt: "Company 7", href: "/" , name:"something", designation:"something"},
];

export default function JoinUsRevolver() {
  return (
    <div style={{ height: '200px', position: 'relative', overflow: 'hidden'}}>
      {/* Basic horizontal loop */}
      <LogoLoop
        logos={imageLogos}
        speed={100}
        direction="right"
        logoHeight={180}
        gap={60}
        hoverSpeed={0}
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