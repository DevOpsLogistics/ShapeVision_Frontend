"use client";

import { useState } from "react";
import OnboardingModal from "../../components/OnboardingModal";
import Link from "next/link";
import styles from "./workspace.module.css";

export default function WorkspacePage() {
  const [showOnboarding, setShowOnboarding] = useState(true);

  return (
    <div className={styles.workspaceContainer}>
      <header className={styles.header}>
        <div className={styles.logo}>ShapeVision</div>
        <div className={styles.nav}>
          <span className={styles.navItem}>Học tập</span>
          <span className={styles.navItem}>Thử thách</span>
          <span className={styles.navItem}>Tài khoản</span>
        </div>
      </header>

      <main className={styles.mainContent}>
        {/* Placeholder UI matching the background of Image 6 */}
        <div className={styles.heroBanner}>
          <div className={styles.bannerText}>
            <h1>Học tập cùng ShapeVision</h1>
            <p>Hãy thử vẽ một hình khối cơ bản hoặc tham gia thử thách Quiz để rèn luyện kỹ năng.</p>
            <button className={styles.primaryButton}>Bắt đầu ngay</button>
          </div>
          <div className={styles.bannerGraphics}>
            {/* Abstract geometric background elements */}
          </div>
        </div>

        <div className={styles.cardsGrid}>
          <div className={styles.card}>
            <div className={styles.cardIcon}>✏️</div>
            <div className={styles.cardText}>
              <h3>Học thử vẽ</h3>
              <p>Hãy thử vẽ một hình khối học tập.</p>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.cardIcon}>🏆</div>
            <div className={styles.cardText}>
              <h3>Thử thách trực tuyến</h3>
              <p>Tham gia giải đố cùng cộng đồng.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Onboarding Modal Overlay */}
      <OnboardingModal isOpen={showOnboarding} onClose={() => setShowOnboarding(false)} />
    </div>
  );
}
