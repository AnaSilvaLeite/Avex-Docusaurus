import React from "react";
import styles from "./styles.module.css";

const membros = [
    {
    nome: "Ana Beatriz Lacerda Hilário",
    cargo: "Full-Stack - UI/UX",
    foto: "/img/AnaB.jpeg",
    github: "https://github.com/AnaBeatrizLacerda",
    linkedin: "https://www.linkedin.com/in/ana-beatriz-lacerda-hilario-59b2b2384/",
  },
  {
    nome: "Ana Paula da Silva Leite",
    cargo: "Front-End - UI/UX",
    foto: "/img/AnaP.jpeg",
    github: "https://github.com/AnaSilvaLeite",
    linkedin: "https://www.linkedin.com/in/ana-paula-da-silva-leite-969395381/",
  },
  {
    nome: "Gabrielly Sampaio Martins",
    cargo: "Back-End e Banco de Dados",
    foto: "/img/Gabrielly.jpeg",
    github: "https://github.com/gaby-mart",
    linkedin: "https://www.linkedin.com/in/gabrielly-martins-130231346/",
  },
];

export default function Team() {
  return (
    <div className={styles.container}>
      {membros.map((membro, index) => (
        <div key={index} className={styles.card}>
          <img
            src={membro.foto}
            alt={membro.nome}
            className={styles.foto}
          />

          <h3>{membro.nome}</h3>

          <p>{membro.cargo}</p>

          <div className={styles.links}>
            <a href={membro.github}>GitHub</a>
            <a href={membro.linkedin}>LinkedIn</a>
          </div>
        </div>
      ))}
    </div>
  );
}