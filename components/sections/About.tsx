// import { CountUp } from '@/components/motion/CountUp';
// import { ImageReveal } from '@/components/motion/ImageReveal';
// import { Reveal } from '@/components/motion/Reveal';
// import { SplitHeading } from '@/components/motion/SplitHeading';
// import { Eyebrow } from '@/components/ui/Eyebrow';
// import type { AboutContent } from '@/content/types';
// import styles from './About.module.css';

// export function About({ content }: { content: AboutContent }) {
//   const [first, second] = content.paragraphs;
//   return (
//     <section className={`frame ${styles.about}`} data-white="">
//       <div className={styles.copy}>
//         <Reveal>
//           <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
//         </Reveal>
//         <SplitHeading className={`heading ${styles.title}`}>{content.title}</SplitHeading>
//         <Reveal className={styles.text}>
//           <p className={styles.lead}>
//             <span aria-hidden="true" className={styles.dropCap}>
//               {first[0]}
//             </span>
//             <span className="sr-only">{first}</span>
//             <span aria-hidden="true" className={styles.leadText}>
//               {first.slice(1)}
//             </span>
//           </p>
//           <p className={styles.second}>{second}</p>
//         </Reveal>
//       </div>
//       <ImageReveal image={content.image} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 660px" className={styles.image} />
//       <Reveal stagger className={styles.stats}>
//         {content.stats.map((stat) => (
//           <div key={stat.label}>
//             <CountUp value={stat.value} suffix={stat.suffix} className={styles.number} />
//             <p>{stat.label}</p>
//           </div>
//         ))}
//       </Reveal>
//     </section>
//   );
// }
import { CountUp } from "@/components/motion/CountUp";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { AboutContent } from "@/content/types";
import styles from "./About.module.css";

export function About({ content }: { content: AboutContent }) {
  const [first, second] = content.paragraphs;
  return (
    <section className={`frame ${styles.about}`} data-white="">
      <div className={styles.copy}>
        <Reveal>
          <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
        </Reveal>
        <SplitHeading className={`heading ${styles.title}`}>
          {content.title}
        </SplitHeading>
      </div>

      <Reveal className={styles.text}>
        <p className={styles.lead}>
          <span aria-hidden="true" className={styles.dropCap}>
            {first[0]}
          </span>
          <span className="sr-only">{first}</span>
          <span aria-hidden="true" className={styles.leadText}>
            {first.slice(1)}
          </span>
        </p>
        <p className={styles.second}>{second}</p>
      </Reveal>

      <ImageReveal
        image={content.image}
        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 660px"
        className={styles.image}
      />

      <Reveal stagger className={styles.stats}>
        {content.stats.map((stat) => (
          <div key={stat.label}>
            <CountUp
              value={stat.value}
              suffix={stat.suffix}
              className={styles.number}
            />
            <p>{stat.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
