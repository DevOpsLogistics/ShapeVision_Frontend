import styles from "./draw.module.css";
import { MousePointer2, Move, PenTool, Circle, Square, Triangle, Type, Download, Settings, Layers, Hash } from "lucide-react";

export default function WorkspaceDraw() {
  return (
    <div className={styles.workspace}>
      {/* Top Navigation / Toolbar */}
      <header className={styles.topbar}>
        <div className={styles.topbarLeft}>
          <div className={styles.logo}>ShapeVision</div>
          <div className={styles.divider}></div>
          <div className={styles.documentName}>Untitled Project.geom</div>
        </div>
        
        <div className={styles.topbarCenter}>
          <div className={styles.toolGroup}>
            <button className={`${styles.toolBtn} ${styles.active}`}><MousePointer2 size={18} strokeWidth={1.5} /></button>
            <button className={styles.toolBtn}><Move size={18} strokeWidth={1.5} /></button>
          </div>
          <div className={styles.toolGroup}>
            <button className={styles.toolBtn}><PenTool size={18} strokeWidth={1.5} /></button>
            <button className={styles.toolBtn}><Square size={18} strokeWidth={1.5} /></button>
            <button className={styles.toolBtn}><Circle size={18} strokeWidth={1.5} /></button>
            <button className={styles.toolBtn}><Triangle size={18} strokeWidth={1.5} /></button>
            <button className={styles.toolBtn}><Type size={18} strokeWidth={1.5} /></button>
          </div>
        </div>
        
        <div className={styles.topbarRight}>
          <button className={styles.actionBtn}>
            <Download size={16} strokeWidth={2} />
            <span>Xuất file</span>
          </button>
          <button className={styles.iconBtn}><Settings size={18} strokeWidth={1.5} /></button>
        </div>
      </header>

      <div className={styles.mainLayout}>
        {/* Left Sidebar - Layers & Objects */}
        <aside className={styles.leftSidebar}>
          <div className={styles.sidebarHeader}>
            <Layers size={16} strokeWidth={1.5} />
            <span>Layers</span>
          </div>
          <div className={styles.layerList}>
            <div className={styles.layerItem}>
              <Triangle size={14} strokeWidth={1.5} color="#5F6368" />
              <span className={styles.layerName}>Triangle 1</span>
              <span className={styles.layerVisibility}>👁</span>
            </div>
            <div className={`${styles.layerItem} ${styles.layerActive}`}>
              <Circle size={14} strokeWidth={1.5} color="#1A73E8" />
              <span className={styles.layerName}>Circle A</span>
              <span className={styles.layerVisibility}>👁</span>
            </div>
          </div>
        </aside>

        {/* Central Canvas */}
        <main className={styles.canvasArea}>
          <div className={styles.canvasGrid}></div>
          <div className={styles.axisX}></div>
          <div className={styles.axisY}></div>
          
          {/* Sample drawn object */}
          <svg className={styles.drawingLayer}>
            <circle cx="50%" cy="50%" r="100" stroke="#1A73E8" strokeWidth="2" fill="transparent" />
            <circle cx="50%" cy="50%" r="4" fill="#1A73E8" />
            
            {/* Coordinate Tooltip Example */}
            <g transform="translate(calc(50% + 10px), calc(50% - 20px))">
              <rect width="64" height="24" rx="4" fill="#1A1A1A" />
              <text x="8" y="16" fill="#FFFFFF" fontSize="12" fontFamily="var(--font-jetbrains-mono)">0, 0</text>
            </g>
          </svg>
        </main>

        {/* Right Sidebar - Properties */}
        <aside className={styles.rightSidebar}>
          <div className={styles.sidebarHeader}>
            <Hash size={16} strokeWidth={1.5} />
            <span>Properties</span>
          </div>
          
          <div className={styles.propertySection}>
            <div className={styles.sectionTitle}>TRANSFORM</div>
            <div className={styles.propertyGrid}>
              <div className={styles.inputGroup}>
                <label>X</label>
                <input type="text" value="0.00" readOnly />
              </div>
              <div className={styles.inputGroup}>
                <label>Y</label>
                <input type="text" value="0.00" readOnly />
              </div>
              <div className={styles.inputGroup}>
                <label>W</label>
                <input type="text" value="200.00" readOnly />
              </div>
              <div className={styles.inputGroup}>
                <label>H</label>
                <input type="text" value="200.00" readOnly />
              </div>
            </div>
          </div>
          
          <div className={styles.propertySection}>
            <div className={styles.sectionTitle}>GEOMETRY ANALYSIS</div>
            <div className={styles.analysisRow}>
              <span>Type:</span>
              <span className={styles.analysisValue}>Circle</span>
            </div>
            <div className={styles.analysisRow}>
              <span>Radius:</span>
              <span className={styles.analysisValue}>100 units</span>
            </div>
            <div className={styles.analysisRow}>
              <span>Area:</span>
              <span className={styles.analysisValue}>31415.93</span>
            </div>
            <div className={styles.analysisRow}>
              <span>Circumference:</span>
              <span className={styles.analysisValue}>628.32</span>
            </div>
          </div>
          
          <div className={styles.propertySection}>
            <div className={styles.sectionTitle}>STYLE</div>
            <div className={styles.styleRow}>
              <span>Stroke</span>
              <div className={styles.colorPicker}>
                <div className={styles.colorBox} style={{backgroundColor: '#1A73E8'}}></div>
                <span>#1A73E8</span>
              </div>
            </div>
            <div className={styles.styleRow}>
              <span>Weight</span>
              <div className={styles.weightSelector}>
                <input type="text" value="2px" readOnly />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
