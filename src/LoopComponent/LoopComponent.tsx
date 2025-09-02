import { Loop } from 'remotion'
import { Logo } from '../HelloWorld/Logo'

export default function LoopComponent() {
    return (
        <Loop durationInFrames={40} times={2}>
            <Logo logoColor1="#fff883" logoColor2="#998883" />
        </Loop>
    )
}
