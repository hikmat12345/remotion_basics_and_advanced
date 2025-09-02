import { AbsoluteFill, Img, Video, staticFile } from 'remotion'

export default function VideoComponent() {
    const staticVideoFile = staticFile('/test-video.mp4')

    return (
        <AbsoluteFill>

            <Video src={staticVideoFile} />

            {/* <Video src={staticVideoFile} style={{ mixBlendMode: "screen" }} />   */}
            {/* <OffthreadVideo src={staticVideoFile} /> */}
        </AbsoluteFill>
    )
}
