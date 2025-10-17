import styles from "../styles/resume/resume.module.css";

import { FaRegFilePdf, FaGithub } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaLinkedinIn } from "react-icons/fa";
import { HiGlobeAmericas } from "react-icons/hi2";

export const metadata = {
  title: "Resume | James Alexander Smith",
  description:
    "Full-Stack Developer & AI Specialist with 6+ years experience building scalable SaaS, AI chatbots, and cloud-native apps.",
  creator: "James Alexander Smith",
  openGraph: {
    title: "Resume | James Alexander Smith",
    description:
      "Full-Stack Developer & AI Specialist with 6+ years experience building scalable SaaS, AI chatbots, and cloud-native apps.",
    url: "https://www.jamesalexandersmith.com/resume",
    siteName: "James Alexander Smith's Resume",
    images: [
      {
        url: "https://www.jamesalexandersmith.com/assets/openGraph/banner.png",
        width: 800,
        height: 600,
        alt: "James Alexander Smith's Resume",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume | James Alexander Smith",
    description:
      "Full-Stack Developer & AI Specialist with 6+ years experience building scalable SaaS, AI chatbots, and cloud-native apps.",
    images: ["https://www.jamesalexandersmith.com/assets/openGraph/banner.png"],
  },
  alternates: {
    canonical: "https://www.jamesalexandersmith.com/resume",
  },
};

export default function Resume() {
  return (
    <div className={styles.resumeContainer}>
      <div className={`content ${styles.resumeContentContainer}`}>
        <div className={styles.intro}>
          <h1 className={styles.name}>
            James Alexander Smith
            <a href="assets/resume/resume.pdf" target="_blank">
              <FaRegFilePdf className={styles.svg} />
            </a>
          </h1>
          <h2 className={styles.title}>Full-Stack Developer & AI Specialist (Age 27)</h2>
          <div className={styles.links}>
            <p className={styles.text}>233 S Wacker Dr, Chicago, IL 60606, USA</p>
            <p className={`${styles.text} ${styles.linkDivider}`}>•</p>
            <p className={styles.text}>+1 720-276-2961</p>
            <p className={`${styles.text} ${styles.linkDivider}`}>•</p>
            <a
              className={`${styles.contact} ${styles.link} ${styles.text} ${styles.underline}`}
              href="mailto:jamesasth@gmail.com"
              target="_blank"
            >
              <IoMdMail />
              jamesasth@gmail.com
            </a>
          </div>
        </div>
        <div className={styles.sectionContainer}>
          <h1 className={styles.sectionHeading}>Summary</h1>
          <hr className={styles.divider} />
          <div className={styles.accomplishmentContainer}>
            <p className={styles.text}>
              Full-stack engineer with 6+ years building scalable SaaS, AI chatbots, and cloud-native apps. Expert in Python, JavaScript/TypeScript, React, Node.js, and modern ML frameworks. Proven delivery of production systems for U.S. and international clients; focused on measurable business impact.
            </p>
          </div>
        </div>
        <div className={`${styles.sectionContainer}`}>
          <h1 className={styles.sectionHeading}>Core Competencies</h1>
          <hr className={styles.divider} />
          <div className={styles.accomplishmentContainer}>
            <div className={styles.accomplishmentTextContainer}>
              <p className={styles.text}>
                <b>Full-Stack:</b> React, Next.js, Node.js, Django, Flask, JavaScript/TypeScript, HTML5/CSS3, Tailwind, React Native, Flutter
              </p>
              <p className={styles.text}>
                <b>AI/ML:</b> OpenAI (GPT), Hugging Face, TensorFlow, PyTorch, Transformers, NLP, Computer Vision
              </p>
              <p className={styles.text}>
                <b>Data/DB:</b> PostgreSQL, MongoDB, MySQL, ETL, Pandas
              </p>
              <p className={styles.text}>
                <b>Cloud/DevOps:</b> AWS, GCP, Docker, Kubernetes, CI/CD
              </p>
              <p className={styles.text}>
                <b>APIs & Practices:</b> REST, GraphQL, WebSockets, Stripe/PayPal/Firebase, Git, Agile/Scrum, MLOps
              </p>
            </div>
          </div>
        </div>
        <div className={styles.sectionContainer}>
          <h1 className={styles.sectionHeading}>Portfolio</h1>
          <hr className={styles.divider} />
          <div className={styles.projectContainer}>
            <div className={styles.project}>
              <div className={styles.projectDetails}>
                <p
                  className={`${styles.text} ${styles.projectHeading} ${styles.projectTitle}`}
                >
                  AI-Powered Chatbot (React + Node + OpenAI): GPT-based customer-support automation — Live:{" "}
                  <a
                    className={`${styles.link} ${styles.underline}`}
                    href="https://demo.chat-sdk.dev/"
                    target="_blank"
                  >
                    https://demo.chat-sdk.dev/
                  </a>
                </p>
              </div>
            </div>
            <div className={styles.project}>
              <div className={styles.projectDetails}>
                <p
                  className={`${styles.text} ${styles.projectHeading} ${styles.projectTitle}`}
                >
                  SaaS Dashboard (Next.js + MongoDB + Tailwind + JWT): Multi-tenant analytics, RBAC, data viz
                </p>
              </div>
            </div>
            <div className={styles.project}>
              <div className={styles.projectDetails}>
                <p
                  className={`${styles.text} ${styles.projectHeading} ${styles.projectTitle}`}
                >
                  Computer Vision App (Python + TensorFlow + Flask): Image classification for defects
                </p>
              </div>
            </div>
            <div className={styles.project}>
              <div className={styles.projectDetails}>
                <p
                  className={`${styles.text} ${styles.projectHeading} ${styles.projectTitle}`}
                >
                  E-commerce Web App (React + Stripe + Node.js): Secure checkout and payments
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.sectionContainer}>
          <h1 className={styles.sectionHeading}>Experience</h1>
          <hr className={styles.divider} />
          <div className={styles.projectContainer}>
            <div className={styles.project}>
              <div className={styles.projectDetails}>
                <p
                  className={`${styles.text} ${styles.projectHeading} ${styles.projectTitle}`}
                >
                  Founder & Freelance Full-Stack Developer / AI Consultant — Toronto, ON (Remote) — Jul 2023 – Present
                </p>
              </div>
              <ul className={`${styles.projectNotes} ${styles.text}`}>
                <li>Shipped 10+ production projects across e-commerce, fintech, healthcare, SaaS</li>
                <li>AI chatbots/NLP cut response times up to 65%</li>
                <li>Cloud microservices (AWS Lambda/ECS) handling 100k+ daily requests</li>
                <li>Recommenders increased conversion ~22%; owned full lifecycle & CI/CD</li>
              </ul>
            </div>
            <div className={styles.project}>
              <div className={styles.projectDetails}>
                <p
                  className={`${styles.text} ${styles.projectHeading} ${styles.projectTitle}`}
                >
                  Software Engineer — Brightwave Technologies Inc. — San Francisco, CA (Remote) — Aug 2019 – Jun 2023
                </p>
              </div>
              <ul className={`${styles.projectNotes} ${styles.text}`}>
                <li>SaaS analytics platform with 50k+ MAU</li>
                <li>Predictive ML increased feature adoption ~40%</li>
                <li>API latency reduced ~70% via Node/PostgreSQL tuning & caching</li>
              </ul>
            </div>
            <div className={styles.project}>
              <div className={styles.projectDetails}>
                <p
                  className={`${styles.text} ${styles.projectHeading} ${styles.projectTitle}`}
                >
                  Senior Full-Stack & AI Developer (Freelance) — 2017 – Present
                </p>
              </div>
              <ul className={`${styles.projectNotes} ${styles.text}`}>
                <li>Delivered 15+ projects (AI, SaaS, FinTech, E-commerce)</li>
                <li>Scalable architectures, LLM integrations, cloud deployments</li>
              </ul>
            </div>
          </div>
        </div>
        <div className={styles.sectionContainer}>
          <h1 className={styles.sectionHeading}>Education</h1>
          <hr className={styles.divider} />
          <div className={styles.accomplishmentContainer}>
            <p className={styles.text}>
              B.Sc., Computer Science (AI & Data Systems) — University of Toronto — 2018. Capstone: Real-time image recognition (TensorFlow) — 91% accuracy.
            </p>
          </div>
        </div>
        <div className={styles.sectionContainer}>
          <h1 className={styles.sectionHeading}>Certifications</h1>
          <hr className={styles.divider} />
          <div className={styles.accomplishmentContainer}>
            <p className={styles.text}>
              Coursera — Machine Learning (Andrew Ng); freeCodeCamp — Full-Stack Development; Udemy — React/Node.js/AI; AWS / GCP — Cloud certifications
            </p>
          </div>
        </div>
        <div className={styles.sectionContainer}>
          <h1 className={styles.sectionHeading}>Selected Projects</h1>
          <hr className={styles.divider} />
          <div className={styles.accomplishmentContainer}>
            <p className={styles.text}>
              AI Healthcare Assistant — admin workload -60%; FinTech Dashboard — 100k+ daily txns; E-commerce Optimizer — conversion +22%
            </p>
          </div>
        </div>
        <div className={styles.sectionContainer}>
          <h1 className={styles.sectionHeading}>Skills (Tags)</h1>
          <hr className={styles.divider} />
          <div className={styles.accomplishmentContainer}>
            <p className={styles.text}>
              Full-Stack Development • AI Development • React.js • Next.js • Node.js • Python • Django • Flask • Machine Learning • TensorFlow • PyTorch • REST APIs • GraphQL • MongoDB • PostgreSQL • Docker • AWS
            </p>
          </div>
        </div>
        <div className={styles.sectionContainer}>
          <h1 className={styles.sectionHeading}>Languages</h1>
          <hr className={styles.divider} />
          <div className={styles.accomplishmentContainer}>
            <p className={styles.text}>
              English (Native) • Spanish (Intermediate)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
