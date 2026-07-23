import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

// --- SEÇÃO DE MÉTRICAS E FUNCIONALIDADES ---
function CustomFeaturesSection() {
  const metrics = [
    { value: '99,71%', label: 'Redução do tempo' },
    { value: '100%', label: 'Assertividade' }
  ];

  const features = [
    {
      title: 'Manuais do Colaborador',
      description:
        'O AVEX disponibiliza manuais do colaborador e materiais de treinamento para download em formato PDF, centralizando o conhecimento sobre os processos de CAPEX.',
      icon: (
        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 20V10M12 20V4M6 20v-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: 'Dashboard',
      description:
        'Tela interativa com filtros por Unidade de Negócio (Business Unit), tipo de investimento e período, permitindo análises detalhadas dos investimentos.',
      icon: (
        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      title: 'ChatBot',
      description:
        'Inteligência Artificial capaz de responder dúvidas com base no contexto dos investimentos e da documentação do sistema, garantindo respostas coerentes e seguras. ',
      icon: (
        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  return (
    <section className="custom-features-section">
      <div className="container">
        {/* Métricas / Estatísticas */}
        <div className="metrics-grid">
          {metrics.map((metric, index) => (
            <div className="metric-item" key={index}>
              <h2 className="metric-value">{metric.value}</h2>
              <p className="metric-label">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Título da Seção */}
        <div className="section-header">
          <h2 className="section-title">Funcionalidades</h2>
          <div className="section-divider"></div>
        </div>

        {/* Grid de Cards de Funcionalidades */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- BANNER PRINCIPAL (HERO) ---
function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <img
          src="/img/Logo_Branca.png"
          alt="Logo AVEX"
          className={styles.logo}
        />
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className={`button button--secondary button--lg ${styles.docButton}`}
            to="/docs/intro">
            Acessar documentação
          </Link>
        </div>
      </div>
    </header>
  );
}

// --- MONTAGEM DA PÁGINA HOME ---
export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <CustomFeaturesSection />
      </main>
    </Layout>
  );
}