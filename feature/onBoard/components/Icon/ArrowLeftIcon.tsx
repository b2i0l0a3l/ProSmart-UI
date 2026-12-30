import Svg, { Path } from "react-native-svg";

interface ArrowLeftIconProps{
  width? : number;
  height? : number;
  color? : string;
}
export default function ArrowLeftIcon({width=24,height=24,color="black"}:ArrowLeftIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.75 8.25 3 12m0 0 3.75 3.75M3 12h18"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}