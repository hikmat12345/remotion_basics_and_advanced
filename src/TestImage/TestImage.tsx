import { AbsoluteFill, AnimatedImage, Img, staticFile } from 'remotion'

export default function TestImage() {
    const staticImageFile = staticFile('/kelly-sikkema-YXWoEn5uOvg-unsplash.jpg')

    return (
        <AbsoluteFill>
            <AnimatedImage src={"https://mathiasbynens.be/demo/animated-webp-supported.webp"} />
        </AbsoluteFill>
    )
}
