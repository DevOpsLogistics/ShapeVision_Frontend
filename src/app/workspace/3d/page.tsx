import styles from "./3d.module.css";
import { RefreshCw } from "lucide-react";

export default function Workspace3D() {
  return (
    <div className={styles.workspace}>
      {/* Topbar */}
      <header className={styles.topbar}>
        <div className={styles.logo}>
          ShapeVision 3D Workspace
        </div>
      </header>

      <div className={styles.mainLayout}>
        {/* Left Panel: Information & Form */}
        <aside className={styles.leftPanel}>
          <h2 className={styles.panelTitle}>Shape 3D: Hình Lăng Trụ Lục Giác</h2>
          
          {/* Math Formulas */}
          <div className={styles.formulaSection}>
            <div className={styles.formulaRow}>
              <span className={styles.textLabel}>Thể tích:</span>
              <span className={styles.mathFormula}>V = A<sub className={styles.sub}>b</sub> × h</span>
            </div>
            <div className={styles.formulaRow}>
              <span className={styles.textLabel}>Diện tích toàn phần:</span>
              <span className={styles.mathFormula}>S<sub className={styles.sub}>tp</sub> = 2A<sub className={styles.sub}>b</sub> + S<sub className={styles.sub}>xq</sub></span>
            </div>
          </div>

          {/* Input Form */}
          <div className={styles.formSection}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Cạnh đáy</label>
              <input type="text" className={styles.input} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Chiều cao</label>
              <input type="text" className={styles.input} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Bán kính</label>
              <input type="text" className={styles.input} />
            </div>
          </div>

          <button className={styles.calcButton}>
            Tính toán
          </button>
        </aside>

        {/* Right Panel: 3D Visualization */}
        <main className={styles.rightPanel}>
          <div className={styles.card3d}>
            {/* Rotate/Refresh Icon */}
            <button className={styles.rotateBtn}>
              <RefreshCw size={24} strokeWidth={1.5} color="#1c1b1b" />
            </button>

            {/* 3D Canvas Mockup via SVG */}
            <div className={styles.canvas3d}>
              <svg viewBox="0 0 400 400" className={styles.svg3d}>
                {/* Isometric Grid Background */}
                <g stroke="#e5e2e1" strokeWidth="1" className={styles.gridLines}>
                  {/* Y-axis lines (vertical) */}
                  <line x1="200" y1="50" x2="200" y2="350" stroke="#c1c6d6" strokeWidth="1.5" />
                  <text x="200" y="40" className={styles.axisLabel} textAnchor="middle">Z</text>
                  
                  {/* X-axis lines (diagonal down-left) */}
                  <line x1="200" y1="200" x2="50" y2="286.6" stroke="#c1c6d6" strokeWidth="1.5" />
                  <text x="40" y="296" className={styles.axisLabel} textAnchor="middle">X</text>
                  
                  {/* Y-axis lines (diagonal down-right) */}
                  <line x1="200" y1="200" x2="350" y2="286.6" stroke="#c1c6d6" strokeWidth="1.5" />
                  <text x="360" y="296" className={styles.axisLabel} textAnchor="middle">Y</text>

                  {/* Some background grid lines to simulate 3D space */}
                  {/* Horizontal-ish lines parallel to X and Y */}
                  <line x1="200" y1="170" x2="80" y2="239.2" />
                  <line x1="200" y1="170" x2="320" y2="239.2" />
                  <line x1="200" y1="140" x2="110" y2="191.9" />
                  <line x1="200" y1="140" x2="290" y2="191.9" />
                  <line x1="200" y1="110" x2="140" y2="144.6" />
                  <line x1="200" y1="110" x2="260" y2="144.6" />
                  
                  {/* Vertical lines */}
                  <line x1="160" y1="73" x2="160" y2="273" />
                  <line x1="120" y1="96" x2="120" y2="296" />
                  <line x1="240" y1="73" x2="240" y2="273" />
                  <line x1="280" y1="96" x2="280" y2="296" />
                </g>

                {/* Hexagonal Prism */}
                <g transform="translate(0, -20)">
                  {/* Back faces (semi-transparent) */}
                  <polygon points="170,120 230,120 260,137 230,154 170,154 140,137" fill="rgba(26, 115, 232, 0.05)" stroke="#5B7C99" strokeWidth="1" />
                  <polygon points="170,240 230,240 260,257 230,274 170,274 140,257" fill="rgba(26, 115, 232, 0.05)" stroke="#5B7C99" strokeWidth="1" />
                  
                  {/* Vertical back edges */}
                  <line x1="170" y1="120" x2="170" y2="240" stroke="#5B7C99" strokeWidth="1" />
                  <line x1="230" y1="120" x2="230" y2="240" stroke="#5B7C99" strokeWidth="1" />
                  
                  {/* Front faces (more opaque) */}
                  {/* Top Hexagon */}
                  <polygon points="170,120 230,120 260,137 230,154 170,154 140,137" fill="rgba(26, 115, 232, 0.1)" stroke="#1a3258" strokeWidth="2" strokeLinejoin="round" />
                  
                  {/* Bottom Hexagon */}
                  <polygon points="170,240 230,240 260,257 230,274 170,274 140,257" fill="rgba(26, 115, 232, 0.15)" stroke="#1a3258" strokeWidth="2" strokeLinejoin="round" />
                  
                  {/* Front Vertical Edges */}
                  <line x1="140" y1="137" x2="140" y2="257" stroke="#1a3258" strokeWidth="2" />
                  <line x1="170" y1="154" x2="170" y2="274" stroke="#1a3258" strokeWidth="2" />
                  <line x1="230" y1="154" x2="230" y2="274" stroke="#1a3258" strokeWidth="2" />
                  <line x1="260" y1="137" x2="260" y2="257" stroke="#1a3258" strokeWidth="2" />
                  
                  {/* Front Faces fill */}
                  <polygon points="140,137 170,154 170,274 140,257" fill="rgba(26, 115, 232, 0.1)" />
                  <polygon points="170,154 230,154 230,274 170,274" fill="rgba(26, 115, 232, 0.15)" />
                  <polygon points="230,154 260,137 260,257 230,274" fill="rgba(26, 115, 232, 0.1)" />
                </g>
              </svg>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
