import Image from "next/image";
import VelocityMarquee from "./motion/VelocityMarquee";

const voci = ["Circomotricità", "Acrobatica aerea", "Palo cinese", "Acrobalance", "Acrobatica a terra", "Circo teatro"];

export default function Band() {
  return (
    <div className="band" aria-label="Le discipline: circomotricità, acrobatica aerea, palo cinese, acrobalance, acrobatica a terra, circo teatro">
      <VelocityMarquee className="mq" speed={2.4}>
        {voci.map((v) => (
          <span className="mq-item" key={v} aria-hidden="true">
            {v}
            <Image src="/img/logo-icon.png" alt="" width={44} height={44} className="mq-icon" />
          </span>
        ))}
      </VelocityMarquee>
    </div>
  );
}
