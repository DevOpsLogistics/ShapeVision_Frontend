import styles from "./quiz.module.css";
import { Trophy, Clock, CheckCircle2 } from "lucide-react";

export default function QuizWorkspace() {
  return (
    <div className={styles.workspace}>
      {/* Topbar */}
      <header className={styles.topbar}>
        <h1 className={styles.title}>ShapeVision Geometry Quiz Workspace</h1>
      </header>

      <div className={styles.mainLayout}>
        {/* Left Sidebar */}
        <aside className={styles.sidebar}>
          
          {/* Card 1: Session Status */}
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Session Status</h2>
            <div className={styles.statusRow}>
              <span className={styles.iconTrophy}>🏆</span>
              <span className={styles.statusText}>Score: 450</span>
            </div>
            <div className={styles.statusRow}>
              <Clock size={20} color="#5B7C99" strokeWidth={2} />
              <span className={styles.statusText} style={{color: '#5B7C99'}}>Time: 45s</span>
            </div>
          </div>

          {/* Card 2: Question */}
          <div className={styles.card}>
            <p className={styles.questionText}>
              <strong>Đề bài:</strong> Hãy vẽ một hình thang cân.
            </p>
          </div>

          {/* Card 3: History */}
          <div className={styles.card}>
            <h3 className={styles.historyTitle}>History of Completed Challenges</h3>
            <ul className={styles.historyList}>
              <li className={styles.historyItem}>
                <CheckCircle2 size={16} color="#188038" strokeWidth={2.5} className={styles.checkIcon} />
                <span>Câu 1: Hình vuông - Đúng (100 điểm)</span>
              </li>
              <div className={styles.divider}></div>
              <li className={styles.historyItem}>
                <CheckCircle2 size={16} color="#188038" strokeWidth={2.5} className={styles.checkIcon} />
                <span>Câu 2: Hình tròn - Đúng (80 điểm)</span>
              </li>
            </ul>
          </div>

          {/* Spacer to push button to bottom or leave it flowing */}
          <div style={{flex: 1}}></div>

          <button className={styles.submitButton}>
            Nộp bài
          </button>
        </aside>

        {/* Main Canvas Area */}
        <main className={styles.canvasArea}>
          <div className={styles.canvasGrid}></div>
          
          <div className={styles.drawingContainer}>
            {/* Hand-drawn Isosceles Trapezoid Mockup */}
            <svg viewBox="0 0 400 300" className={styles.drawingSvg}>
              {/* Hand-drawn style path using curves instead of straight lines */}
              <path 
                d="M 120,80 
                   Q 200,85 280,80 
                   Q 300,160 320,240 
                   Q 200,235 80,240 
                   Q 100,160 120,80 Z" 
                fill="none" 
                stroke="#2a6ca6" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>

            {/* AI Feedback Tooltip */}
            <div className={styles.feedbackBox}>
              Matching Score: 88% - Cạnh bên trái hơi lệch so với cạnh bên phải.
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
