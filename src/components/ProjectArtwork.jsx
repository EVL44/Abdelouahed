import { GiChessKnight, GiDeliveryDrone, GiGraduateCap, GiSoundWaves, GiSprout, GiSteeringWheel, GiWallet } from "react-icons/gi";
import { ScanBarcode, Images } from "lucide-react";
import styles from "./ProjectArtwork.module.css";

const identities = {
  "autonomous-drone": [GiDeliveryDrone, "#8de7eb", "#10333e"],
  "smart-retail": [ScanBarcode, "#ffe58c", "#48351d"],
  "pro-vision": [GiSteeringWheel, "#ffac90", "#402426"],
  optiirrig: [GiSprout, "#b2ed94", "#203e31"],
  "iise-image-analyzer": [Images, "#aecbff", "#273758"],
  filtrum: [GiSoundWaves, "#dab0ff", "#352742"],
  leakd: [GiWallet, "#99e5ca", "#163e3e"],
  "class-management": [GiGraduateCap, "#ffd398", "#493328"],
  evilchess: [GiChessKnight, "#e5d8ff", "#322b49"],
};

export default function ProjectArtwork({ slug }) {
  const [Icon, ink, base] = identities[slug];
  return (
    <div aria-hidden="true" data-project={slug} className={styles.plate}
      style={{"--ink": ink, "--base": base}}>
      <Icon className={styles.mark} />
    </div>
  );
}
