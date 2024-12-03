import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import './HeroBanner.css';

export default function HeroBanner() {
  return (
    <div>
  
      <div className="text">
      <ParallaxProvider> {/* Wrap your content with ParallaxProvider */}
        <div className="container">
          <div className="d-flex flex-column w-full" style={{ justifyContent: "center" }}>
            <div className=" between-text">
              <Parallax speed={-10}> {/* Apply parallax effect */}
                <h2>
                  Time may pass, but memories are forever. We’re here to freeze those fleeting moments and craft images that will remain a testament to your life’s most meaningful journeys.
                </h2>
              </Parallax>
            </div>
            <div className=" between-text2 justify-content-end w-full">
              <p>
                Every event, every laugh, every tear, every milestone—captured with care and crafted into a story you’ll cherish forever. Let us bring your memories to life.
              </p>
            </div>
          </div>
        </div>

        <div className='ourWedding'>
        <h1><span>Great </span> STORY IS A STORY WELL TOLD</h1>
         </div>
        </ParallaxProvider>
      
      </div>

    
    </div>
 
  );
}
