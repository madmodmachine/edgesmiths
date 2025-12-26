'use client'

import Image from "next/image";
import { Parallax, ParallaxLayer } from "@react-spring/parallax";

export default function Home() {
  return (
    <div>
      <Parallax pages={6}>
        <ParallaxLayer
          // factor={1}
          style={{
            backgroundImage: "url(e_graphic.png)",
            backgroundSize: 'cover',
            backgroundColor: "#9CC5DE80",
          }}
        >
          <Image src="Edgesmiths_Title.svg" alt="Edgesmiths" width={1340} height={258}/>
          <body>Get Optimal Scale & Smooth Exit</body>
        </ParallaxLayer>

        <ParallaxLayer
          offset={1}
        ></ParallaxLayer>

        <ParallaxLayer
          offset={2}
          style={{
            backgroundColor: "#9CC5DE80",
          }}  
        ></ParallaxLayer>

        <ParallaxLayer
          offset={3}
          style={{
            backgroundColor: "#0F3760",
          }}
        ></ParallaxLayer>

        <ParallaxLayer
          offset={4}
          style={{
            backgroundColor: "#0F3760",
          }}
        ></ParallaxLayer>

        <ParallaxLayer
          offset={5}
          style={{
            backgroundColor: "#0F3760",
          }}
        ></ParallaxLayer>
      
      </Parallax>

    </div>
  );
}
