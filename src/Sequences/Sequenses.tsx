import { Sequence, useCurrentFrame } from "remotion"
import { HelloWorld } from "../HelloWorld"

export default function Sequenses() {
    const currentFrame = useCurrentFrame();
    return (
        <>
            <Sequence durationInFrames={50}>
                <HelloWorld
                    titleText="welcome to next js ad"
                    titleColor="#000000"
                    logoColor1="#91EAE4"
                    logoColor2="#86A999"
                />
            </Sequence>

            <Sequence from={50} durationInFrames={50}>
                <div className="w-full h-full bg-amber-700 ">
                    <h2 style={{
                        transform: `translateX(${currentFrame / 10}px)`
                    }}>B</h2>
                </div>
            </Sequence>
        </>
    )
}
