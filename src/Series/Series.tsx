import { Series, getRemotionEnvironment } from "remotion";
import { Logo } from "../HelloWorld/Logo";


export default function SeriesSequnc() {
    const remotionEnvironment = getRemotionEnvironment()
    console.log(remotionEnvironment)
    return (
        <Series>
            <Series.Sequence durationInFrames={30}>
                <Logo logoColor1="#fff883" logoColor2="#998883" />
            </Series.Sequence>
            <Series.Sequence durationInFrames={30}>
                <Logo logoColor1="#333383" logoColor2="#873fff" />
            </Series.Sequence>
            <Series.Sequence durationInFrames={30}>
                <Logo logoColor1="#348383" logoColor2="#932fff" />
            </Series.Sequence>
            <Series.Sequence durationInFrames={30}>
                <Logo logoColor1="#839383" logoColor2="#029fff" />
            </Series.Sequence>
        </Series>
    )
}
