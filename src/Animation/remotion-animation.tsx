import React from 'react';
import { downloadAndParseMedia } from '@remotion/media-parser';
import { nodeWriter } from '@remotion/media-parser/node-writer';

// Mock Remotion hooks for demonstration
const useCurrentFrame = () => {
    const [frame, setFrame] = React.useState(0);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setFrame(prev => (prev + 1) % 180); // Loop every 6 seconds at 30fps
        }, 33); // ~30fps

        return () => clearInterval(interval);
    }, []);

    return frame;
};

const useVideoConfig = () => ({
    fps: 30,
    durationInFrames: 180, // 6 seconds
    width: 800,
    height: 600
});

const RemotionAnimation = () => {
    const frame = useCurrentFrame();
    const { fps, durationInFrames } = useVideoConfig();

    // Animation calculations
    const progress = frame / durationInFrames; // 0 to 1
    const halfDuration = durationInFrames / 2;

    // Text animations
    const textOpacity = Math.min(frame / 30, 1); // Fade in over 1 second
    const textTranslateX = frame < 60 ? (60 - frame) * 5 : 0; // Slide in from right
    const textScale = 1 + Math.sin(frame * 0.1) * 0.1; // Pulsing effect

    // Card animations
    const cardRotate = frame * 2; // 2 degrees per frame
    const cardTranslateY = Math.sin(frame * 0.05) * 20; // Floating effect
    const cardSkewX = Math.sin(frame * 0.08) * 5; // Subtle skew animation
    const cardScale = frame > halfDuration ?
        1 + ((frame - halfDuration) / halfDuration) * 0.3 : 1; // Grow in second half

    // Background color animation
    const hue = (frame * 2) % 360; // Color cycle

    // downloadAndParseMedia({
    //     src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    //     writer: nodeWriter('output.mp4'),
    // });
    return (
        <div style={{
            width: '100%',
            height: '100%',
            background: `linear-gradient(45deg, hsl(${hue}, 70%, 60%), hsl(${hue + 60}, 70%, 40%))`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Arial, sans-serif',
            overflow: 'hidden'
        }}>

            {/* Animated Title */}
            <h1 style={{
                fontSize: '4rem',
                color: 'white',
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                margin: '2rem 0',
                opacity: textOpacity,
                transform: `
          translateX(${textTranslateX}px) 
          scale(${textScale})
          rotate(${Math.sin(frame * 0.03) * 3}deg)
        `,
                transition: 'none'
            }}>
                Creative Studio
            </h1>

            {/* Animated Card */}
            <div style={{
                width: '300px',
                height: '200px',
                background: 'rgba(255, 255, 255, 0.9)',
                borderRadius: '20px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `
          translateY(${cardTranslateY}px)
          rotate(${cardRotate}deg)
          scale(${cardScale})
          skewX(${cardSkewX}deg)
        `,
                transformOrigin: 'center',
                opacity: frame > 30 ? 1 : frame / 30 // Fade in after title
            }}>

                {/* Card Content */}
                <h2 style={{
                    fontSize: '2rem',
                    color: '#333',
                    margin: '0 0 1rem 0',
                    transform: `rotateY(${frame * 3}deg)`, // 3D flip effect
                    transformStyle: 'preserve-3d'
                }}>
                    Welcome
                </h2>

                <p style={{
                    fontSize: '1rem',
                    color: '#666',
                    textAlign: 'center',
                    margin: 0,
                    transform: `scaleX(${1 + Math.sin(frame * 0.1) * 0.2})` // Horizontal stretch
                }}>
                    Professional Video Production
                </p>

                {/* Animated Progress Bar */}
                <div style={{
                    width: '200px',
                    height: '8px',
                    background: 'rgba(0,0,0,0.1)',
                    borderRadius: '4px',
                    marginTop: '1rem',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        width: `${progress * 100}%`,
                        height: '100%',
                        background: `hsl(${hue + 120}, 80%, 50%)`,
                        borderRadius: '4px',
                        transition: 'none',
                        transform: `scaleY(${1 + Math.sin(frame * 0.2) * 0.5})` // Pulsing height
                    }} />
                </div>
            </div>

            {/* Floating Elements */}
            {[...Array(3)].map((_, i) => (
                <div
                    key={i}
                    style={{
                        position: 'absolute',
                        width: '60px',
                        height: '60px',
                        background: `hsla(${hue + i * 120}, 70%, 70%, 0.7)`,
                        borderRadius: '50%',
                        left: `${20 + i * 30}%`,
                        top: '20%',
                        transform: `
              translateX(${Math.sin((frame + i * 60) * 0.05) * 100}px)
              translateY(${Math.cos((frame + i * 40) * 0.04) * 80}px)
              rotate(${frame * (1 + i)}deg)
              scale(${0.5 + Math.sin((frame + i * 30) * 0.08) * 0.3})
            `,
                        opacity: Math.sin((frame + i * 45) * 0.03) * 0.3 + 0.7
                    }}
                />
            ))}

            {/* Info Text */}
            <p style={{
                position: 'absolute',
                bottom: '2rem',
                color: 'rgba(255,255,255,0.8)',
                fontSize: '2rem',
                opacity: frame > 60 ? (frame - 60) / 30 : 0, // Fade in after 2 seconds
                transform: `translateY(${frame > 60 ? 0 : 50}px)` // Slide up
            }}>
                Bringing Your Vision to Life with Motion Graphics - Hikmat
            </p>
        </div>
    );
};

export default RemotionAnimation;