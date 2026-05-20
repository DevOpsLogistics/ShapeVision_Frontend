import styles from "./active.module.css";
import { User, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

export default function ActiveLearningWorkspace() {
  return (
    <div className={styles.workspace}>
      {/* Topbar */}
      <header className={styles.topbar}>
        <div className={styles.logoGroup}>
          <div className={styles.logoIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#1A73E8"/>
              <path d="M2 17L12 22L22 17" stroke="#1A73E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#1A73E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className={styles.brandName}>ShapeVision</span>
          <div className={styles.divider}></div>
          <span className={styles.workspaceName}>Active Learning Workspace</span>
        </div>
        <div className={styles.topbarRight}>
          <div className={styles.userProfile}>
            <div className={styles.avatar}>
              <User size={16} color="#5F6368" />
            </div>
            <span>Logout</span>
          </div>
        </div>
      </header>

      <div className={styles.mainLayout}>
        {/* Left Column: Review Queue */}
        <main className={styles.leftCol}>
          <h1 className={styles.pageTitle}>Review Queue: Low-Confidence Recognition Cases</h1>
          
          <div className={styles.queueList}>
            {/* Queue Item 1 */}
            <div className={styles.queueCard}>
              <div className={styles.thumbnail}>
                <svg viewBox="0 0 100 100" className={styles.thumbnailSvg}>
                  {/* Hand drawn square mockup */}
                  <path d="M20,20 L80,22 L82,80 L18,78 Z" fill="none" stroke="#1c1b1b" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M22,22 L78,20 L80,82 L20,80 Z" fill="none" stroke="#1c1b1b" strokeWidth="1" strokeLinejoin="round" opacity="0.5" />
                </svg>
              </div>
              <div className={styles.predictionInfo}>
                <div className={styles.predTitle}>Hình chữ nhật</div>
                <div className={styles.predConf}>(Confidence: 61%)</div>
              </div>
              <div className={styles.dropdownContainer}>
                {/* Simulated open dropdown */}
                <div className={`${styles.dropdownBox} ${styles.dropdownActive}`}>
                  <span>Select Label đúng</span>
                  <ChevronDown size={16} color="#5F6368" />
                </div>
                <div className={styles.dropdownMenu}>
                  <div className={styles.dropdownItemActive}>Hình vuông</div>
                  <div className={styles.dropdownItem}>Hình tròn</div>
                  <div className={styles.dropdownItem}>Hình tam giác</div>
                </div>
              </div>
              <button className={styles.submitBtn}>
                Xác nhận & Gửi
              </button>
            </div>

            {/* Queue Item 2 */}
            <div className={styles.queueCard}>
              <div className={styles.thumbnail}>
                <svg viewBox="0 0 100 100" className={styles.thumbnailSvg}>
                  {/* Hand drawn circle/ellipse mockup */}
                  <path d="M50,20 C75,20 85,45 80,70 C70,90 30,90 20,65 C10,40 25,20 50,20" fill="none" stroke="#1c1b1b" strokeWidth="2" />
                </svg>
              </div>
              <div className={styles.predictionInfo}>
                <div className={styles.predTitle}>Hình elip</div>
                <div className={styles.predConf}>(Confidence: 58%)</div>
              </div>
              <div className={styles.dropdownContainer}>
                <div className={styles.dropdownBox}>
                  <span>Select Label đúng</span>
                  <ChevronDown size={16} color="#5F6368" />
                </div>
              </div>
              <button className={styles.submitBtn}>
                Xác nhận & Gửi
              </button>
            </div>

            {/* Queue Item 3 */}
            <div className={styles.queueCard}>
              <div className={styles.thumbnail}>
                <svg viewBox="0 0 100 100" className={styles.thumbnailSvg}>
                  {/* Hand drawn triangle mockup */}
                  <path d="M50,20 L80,80 L20,80 Z" fill="none" stroke="#1c1b1b" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M48,22 L82,78 L18,82 Z" fill="none" stroke="#1c1b1b" strokeWidth="1" strokeLinejoin="round" opacity="0.5" />
                </svg>
              </div>
              <div className={styles.predictionInfo}>
                <div className={styles.predTitle}>Hình tam giác</div>
                <div className={styles.predConf}>(Confidence: 70%)</div>
              </div>
              <div className={styles.dropdownContainer}>
                <div className={styles.dropdownBox}>
                  <span>Select Label đúng</span>
                  <ChevronDown size={16} color="#5F6368" />
                </div>
              </div>
              <button className={styles.submitBtn}>
                Xác nhận & Gửi
              </button>
            </div>
          </div>

          {/* Pagination */}
          <div className={styles.pagination}>
            <button className={styles.pageBtn} disabled><ChevronLeft size={16} /></button>
            <span className={styles.pageText}>Page 1 of 5</span>
            <button className={styles.pageBtn}><ChevronRight size={16} /></button>
          </div>
        </main>

        {/* Right Column: Widgets */}
        <aside className={styles.rightCol}>
          
          {/* Widget 1: User Contribution Stats */}
          <div className={styles.widgetCard}>
            <div className={styles.widgetHeader}>
              User Contribution Stats
            </div>
            <div className={styles.widgetBody}>
              <div className={styles.statLarge}>Số lượt đóng góp: 124</div>
              
              <div className={styles.progressHeader}>
                <span>Daily Goal (80/100)</span>
                <span>80%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{width: '80%'}}></div>
              </div>
            </div>
          </div>

          {/* Widget 2: Model Improvement Preview */}
          <div className={styles.widgetCard}>
            <div className={styles.widgetHeader}>
              Model Improvement Preview
            </div>
            <div className={styles.widgetBody}>
              <div className={styles.improvementViz}>
                
                {/* Bar Chart Section */}
                <div className={styles.barChart}>
                  <div className={styles.barColumn}>
                    <div className={styles.barValueText} style={{visibility: 'hidden'}}>0</div>
                    <div className={styles.barBox} style={{height: '60px', backgroundColor: '#e5e2e1'}}></div>
                    <div className={styles.barLabel}>Current Model</div>
                  </div>
                  <div className={styles.barColumn}>
                    <div className={styles.barValueTextHighlight}>+2.4%</div>
                    <div className={styles.barBox} style={{height: '100px', backgroundColor: '#1A73E8'}}></div>
                    <div className={styles.barLabel}>Next Version</div>
                  </div>
                </div>

                {/* Line Chart Section */}
                <div className={styles.trendSection}>
                  <div className={styles.trendLabel}>Accuracy<br/>Improvement</div>
                  <div className={styles.trendSvgContainer}>
                    <svg viewBox="0 0 100 50" className={styles.trendSvg}>
                      {/* Gradient fill below line */}
                      <defs>
                        <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#1A73E8" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#1A73E8" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M0,40 L30,20 L60,30 L100,5" fill="none" stroke="#1A73E8" strokeWidth="2" />
                      <path d="M0,40 L30,20 L60,30 L100,5 L100,50 L0,50 Z" fill="url(#trendGradient)" />
                    </svg>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </aside>
      </div>
    </div>
  );
}
