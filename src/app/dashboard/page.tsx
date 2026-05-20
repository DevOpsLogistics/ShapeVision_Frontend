import styles from "./dashboard.module.css";
import { Search, FolderGit2, PenTool, Image as ImageIcon, CheckCircle, Trash2, Clock } from "lucide-react";

export default function Dashboard() {
  return (
    <div className={styles.container}>
      {/* Topbar */}
      <header className={styles.topbar}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="8" r="4" fill="#5F6368"/>
              <path d="M4 20C4 16.6863 6.68629 14 10 14H14C17.3137 14 20 16.6863 20 20" fill="#5F6368"/>
            </svg>
          </div>
          <div className={styles.greeting}>
            <span className={styles.greetingText}>Chào buổi sáng,</span>
            <span className={styles.userName}>User</span>
          </div>
        </div>
        
        <div className={styles.searchBar}>
          <Search size={18} color="#5F6368" />
          <input type="text" placeholder="Tìm kiếm dự án..." className={styles.searchInput} />
        </div>
        
        <button className={styles.primaryButton}>
          Tạo Workspace mới
        </button>
      </header>

      <div className={styles.mainLayout}>
        {/* Left Sidebar */}
        <aside className={styles.sidebar}>
          <nav className={styles.navMenu}>
            <a href="#" className={`${styles.navItem} ${styles.active}`}>
              <FolderGit2 size={18} />
              Tất cả dự án
            </a>
            <div className={styles.navDivider}></div>
            <a href="#" className={styles.navItem}>
              <PenTool size={18} />
              Bản vẽ tay
            </a>
            <div className={styles.navDivider}></div>
            <a href="#" className={styles.navItem}>
              <ImageIcon size={18} />
              Ảnh đã tải
            </a>
            <div className={styles.navDivider}></div>
            <a href="#" className={styles.navItem}>
              <CheckCircle size={18} />
              Kết quả Quiz
            </a>
            <div className={styles.navDivider}></div>
            <a href="#" className={styles.navItem}>
              <Trash2 size={18} />
              Thùng rác
            </a>
          </nav>
        </aside>

        {/* Main Content (Project Grid) */}
        <main className={styles.content}>
          <div className={styles.projectGrid}>
            
            {/* Card 1: 2D Drawing */}
            <div className={styles.card}>
              <div className={styles.cardThumbnail}>
                <div className={styles.gridBg}></div>
                <span className={`${styles.badge} ${styles.badgeGreen}`}>2D Drawing</span>
                <svg className={styles.graphic} viewBox="0 0 100 100">
                  <polygon points="20,80 50,20 80,80" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                </svg>
              </div>
              <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>Bài tập Hình thang cân #1</h3>
                <div className={styles.cardTime}>
                  <Clock size={12} /> 3 giờ trước
                </div>
              </div>
            </div>

            {/* Card 2: 3D Model */}
            <div className={styles.card}>
              <div className={styles.cardThumbnail}>
                <div className={styles.gridBg}></div>
                <span className={`${styles.badge} ${styles.badgeBlue}`}>3D Model</span>
                <svg className={styles.graphic} viewBox="0 0 100 100">
                  {/* Sphere wireframe mockup */}
                  <circle cx="50" cy="50" r="35" stroke="#1c1b1b" strokeWidth="1" fill="none" />
                  <ellipse cx="50" cy="50" rx="35" ry="10" stroke="#1c1b1b" strokeWidth="1" fill="none" />
                  <ellipse cx="50" cy="50" rx="10" ry="35" stroke="#1c1b1b" strokeWidth="1" fill="none" />
                  <ellipse cx="50" cy="50" rx="35" ry="20" stroke="#1c1b1b" strokeWidth="1" fill="none" />
                  <ellipse cx="50" cy="50" rx="20" ry="35" stroke="#1c1b1b" strokeWidth="1" fill="none" />
                </svg>
              </div>
              <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>Phân tích ảnh 12/05</h3>
                <div className={styles.cardTime}>
                  <Clock size={12} /> 21:45, hôm qua
                </div>
              </div>
            </div>

            {/* Card 3: Hand-drawn */}
            <div className={styles.card}>
              <div className={styles.cardThumbnail}>
                <div className={styles.gridBg}></div>
                <span className={`${styles.badge} ${styles.badgePurple}`}>Hand-drawn</span>
                <svg className={styles.graphic} viewBox="0 0 100 100">
                  {/* Hand drawn circle mockup (wobbly line) */}
                  <path d="M50,20 C70,18 85,35 80,55 C75,75 55,85 35,75 C15,65 15,40 30,25 C40,15 48,22 50,20" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                </svg>
              </div>
              <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>Bản vẽ tay Luyện tập</h3>
                <div className={styles.cardTime}>
                  <Clock size={12} /> 5 ngày trước
                </div>
              </div>
            </div>

            {/* Card 4: Quiz Result */}
            <div className={styles.card}>
              <div className={styles.cardThumbnail}>
                <div className={styles.gridBg}></div>
                <span className={`${styles.badge} ${styles.badgeYellow}`}>Quiz Result</span>
                <svg className={styles.graphic} viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="25" stroke="#5F6368" strokeWidth="2" fill="none" />
                  <text x="50" y="58" fontSize="24" fill="#5F6368" textAnchor="middle" fontFamily="var(--font-inter)">?</text>
                </svg>
              </div>
              <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>Kết quả bài kiểm tra Hình học không gian</h3>
                <div className={styles.cardTime}>
                  <Clock size={12} /> 10:00 AM, 24/05/2024
                </div>
              </div>
            </div>

            {/* Card 5: 2D Drawing Cube */}
            <div className={styles.card}>
              <div className={styles.cardThumbnail}>
                <div className={styles.gridBg}></div>
                <span className={`${styles.badge} ${styles.badgeGreen}`}>2D Drawing</span>
                <svg className={styles.graphic} viewBox="0 0 100 100">
                  {/* Cube */}
                  <polygon points="35,65 65,65 65,35 35,35" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                  <polygon points="45,25 75,25 75,55 65,65 65,35 35,35 45,25" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                  <line x1="75" y1="25" x2="65" y2="35" stroke="#1c1b1b" strokeWidth="2" />
                  <line x1="75" y1="55" x2="65" y2="65" stroke="#1c1b1b" strokeWidth="2" />
                </svg>
              </div>
              <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>Bài tập Hình thang cân #1</h3>
                <div className={styles.cardTime}>
                  <Clock size={12} /> 3 giờ trước
                </div>
              </div>
            </div>

            {/* Card 6: 3D Model Hexagon */}
            <div className={styles.card}>
              <div className={styles.cardThumbnail}>
                <div className={styles.gridBg}></div>
                <span className={`${styles.badge} ${styles.badgeBlue}`}>3D Model</span>
                <svg className={styles.graphic} viewBox="0 0 100 100">
                  {/* Hexagon */}
                  <polygon points="50,20 75,35 75,65 50,80 25,65 25,35" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                </svg>
              </div>
              <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>Bài tập Hình thang cân 12/05</h3>
                <div className={styles.cardTime}>
                  <Clock size={12} /> 21:45, hôm qua
                </div>
              </div>
            </div>

            {/* Card 7: Hand-drawn Cone */}
            <div className={styles.card}>
              <div className={styles.cardThumbnail}>
                <div className={styles.gridBg}></div>
                <span className={`${styles.badge} ${styles.badgePurple}`}>Hand-drawn</span>
                <svg className={styles.graphic} viewBox="0 0 100 100">
                  <path d="M50,25 L30,70" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                  <path d="M50,25 L70,70" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                  <ellipse cx="50" cy="70" rx="20" ry="6" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                </svg>
              </div>
              <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>Bản vẽ tay Luyện tập</h3>
                <div className={styles.cardTime}>
                  <Clock size={12} /> 5 ngày trước
                </div>
              </div>
            </div>

            {/* Card 8: Quiz Result Cone */}
            <div className={styles.card}>
              <div className={styles.cardThumbnail}>
                <div className={styles.gridBg}></div>
                <span className={`${styles.badge} ${styles.badgeYellow}`}>Quiz Result</span>
                <svg className={styles.graphic} viewBox="0 0 100 100">
                  <path d="M50,25 L30,70" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                  <path d="M50,25 L70,70" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                  <ellipse cx="50" cy="70" rx="20" ry="6" stroke="#1c1b1b" strokeWidth="2" fill="none" />
                  {/* Dashed back line of ellipse */}
                  <path d="M30,70 A20,6 0 0,1 70,70" stroke="#5F6368" strokeWidth="1" strokeDasharray="3 3" fill="none" />
                </svg>
              </div>
              <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>Kết quả bài kiểm tra Hình học không gian</h3>
                <div className={styles.cardTime}>
                  <Clock size={12} /> 10:00 AM, 24/05/2024
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
