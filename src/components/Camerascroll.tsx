import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import img from "../assets/Maincam.png"
gsap.registerPlugin(ScrollTrigger)

export default function CameraScroll() {
  useEffect(() => {
  gsap.fromTo(
    ".camera",
    { rotate: 0, scale: 2, }, 
    { y: 40, rotate: 25, scale: 2,  duration: 1.5, delay: 0.2, ease: "power2.out" }
  )

  ScrollTrigger.matchMedia({
    "(min-width: 1024px)": function() {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero",  
          start: "top top",
          endTrigger: ".collections", 
          end: "top top",
          scrub: true,  
        },
      })
      
      tl.to(".camera", 
        { x: -50, y: 0, rotate: 100, scale: 2.3 }
      )
      .to(".camera", {
        x: -100, y: 0, rotate: 50, scale: 2.1,
      })
      .to(".camera", {
        x: -30, y: 20, rotate: 0, scale: 2.3,
      })
      .to(".camera", {
        x: 50, y: 50, rotate: 0, scale: 1.7,
      });
    },

    "(min-width: 1280px)": function() {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero",  
          start: "top top",
          endTrigger: ".collections", 
          end: "top top",
          scrub: true,  
        },
      })
      
      tl.to(".camera", 
        { x: -50, y: 0, rotate: 100, scale: 2.3 }
      )
      .to(".camera", {
        x: -100, y: 0, rotate: 50, scale: 2.1,
      })
      .to(".camera", {
        x: -30, y: 20, rotate: 0, scale: 2.7,
      })
      .to(".camera", {
        x: 80, y: 90, rotate: 0, scale: 2,
      });
    },

    "(min-width: 1536px)": function () {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            endTrigger: ".collections",
            end: "top top",
            scrub: true,
          },
        })

      tl.to(".camera", 
        { x: -50, y: 0, rotate: 100, scale: 2.5 }
      )
      .to(".camera", {
        x: -100, y: 0, rotate: 50, scale: 2.3,
      })
      .to(".camera", {
        x: -30, y: 20, rotate: 0, scale: 3.1,
      })
      .to(".camera", {
        x: 80, y: 110, rotate: 0, scale: 2.3,
      });
    }
  })
}, [])


  return (
    <div className="camera-wrap fixed top-1/3 left-1/2 -translate-x-1/2 z-50">
      <img src={img} className="camera w-80" />
    </div>
  )
}
