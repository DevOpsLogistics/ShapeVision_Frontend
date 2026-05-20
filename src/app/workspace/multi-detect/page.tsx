import styles from "./multi.module.css";
import { User, Settings, Edit2, Trash2, PlusSquare, Hand, Triangle, Square, Circle, ChevronDown } from "lucide-react";

export default function MultiDetectWorkspace() {
  return (
    <div className={styles.workspace}>
      {/* Blue Topbar */}
      <header className={styles.topbar}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#FFFFFF"/>
              <path d="M2 17L12 22L22 17" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          ShapeVision <span className={styles.topbarSubtitle}>Multi-Detection Workspace</span>
        </div>
        <div className={styles.topbarRight}>
          <button className={styles.iconBtn}><User size={20} strokeWidth={1.5} /></button>
          <button className={styles.iconBtn}><Settings size={20} strokeWidth={1.5} /></button>
        </div>
      </header>

      <div className={styles.mainLayout}>
        {/* Left Sidebar */}
        <aside className={styles.sidebar}>
          <h2 className={styles.sidebarTitle}>Detected Shape Groups</h2>

          {/* Polygons Group */}
          <div className={styles.accordionGroup}>
            <div className={styles.accordionHeader}>
              <ChevronDown size={14} strokeWidth={2} />
              <span>Nhóm Đa giác (3 hình)</span>
            </div>
            <div className={styles.accordionContent}>
              <div className={styles.shapeItem}>
                <Triangle size={16} color="#5B7C99" fill="#D3DDE6" strokeWidth={1} />
                <span>#1: Tam giác đều (x: 120, y: 340)</span>
              </div>
              <div className={styles.shapeItem}>
                <Square size={16} color="#5B7C99" fill="#D3DDE6" strokeWidth={1} />
                <span>#2: Hình vuông (x: 450, y: 120)</span>
              </div>
            </div>
          </div>

          {/* Circles Group */}
          <div className={styles.accordionGroup}>
            <div className={styles.accordionHeader}>
              <ChevronDown size={14} strokeWidth={2} />
              <span>Nhóm Hình tròn (2 hình)</span>
            </div>
            <div className={styles.accordionContent}>
              <div className={styles.shapeItem}>
                <Circle size={16} color="#5B7C99" fill="#D3DDE6" strokeWidth={1} />
                <span>#3: Hình tròn (Bán kính: 45px)</span>
              </div>
            </div>
          </div>

          {/* Shape Distribution */}
          <h2 className={styles.sidebarTitle} style={{marginTop: '24px'}}>Shape Distribution</h2>
          
          <div className={styles.distributionContainer}>
            {/* Pie Chart SVG */}
            <svg viewBox="0 0 32 32" className={styles.pieChart}>
              <circle r="16" cx="16" cy="16" fill="#8DA3B8" /> {/* Circles 40% */}
              <circle r="16" cx="16" cy="16" fill="#5B7C99" 
                      strokeDasharray="60 100" 
                      className={styles.pieSegment} /> {/* Polygons 60% */}
              <line x1="16" y1="16" x2="16" y2="0" stroke="#F6F3F2" strokeWidth="0.5" />
              <line x1="16" y1="16" x2="6.5" y2="28" stroke="#F6F3F2" strokeWidth="0.5" />
            </svg>
            
            <div className={styles.legend}>
              <div className={styles.legendItem}>
                <span className={styles.legendColor} style={{backgroundColor: '#5B7C99'}}></span>
                <span>Polygons: 60%</span>
              </div>
              <div className={styles.legendItem}>
                <span className={styles.legendColor} style={{backgroundColor: '#8DA3B8'}}></span>
                <span>Circles: 40%</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Canvas Area */}
        <main className={styles.canvasArea}>
          <div className={styles.canvasGrid}></div>
          
          {/* Floating Toolbar */}
          <div className={styles.floatingToolbar}>
            <div className={styles.toolItem}>
              <button className={styles.toolBtnActive}><Edit2 size={16} strokeWidth={2} /></button>
              <div className={styles.tooltip}>Edit Box</div>
            </div>
            <div className={styles.toolItem}>
              <button className={styles.toolBtn}><Trash2 size={16} strokeWidth={2} /></button>
              <div className={styles.tooltip}>Delete</div>
            </div>
            <div className={styles.toolItem}>
              <button className={styles.toolBtn}><PlusSquare size={16} strokeWidth={2} /></button>
              <div className={styles.tooltip}>Add Point</div>
            </div>
            <div className={styles.toolItem}>
              <button className={styles.toolBtn}><Hand size={16} strokeWidth={2} /></button>
              <div className={styles.tooltip}>Pan</div>
            </div>
          </div>
          
          {/* Canvas Graphics */}
          <div className={styles.canvasContent}>
            <svg width="400" height="300" viewBox="0 0 400 300" className={styles.graphicSvg}>
              {/* Top Left Circle/Square */}
              <g transform="translate(60, 20)">
                <rect width="80" height="80" stroke="#727785" strokeWidth="2" fill="none" />
                <circle cx="40" cy="40" r="40" stroke="#727785" strokeWidth="2" fill="none" />
              </g>

              {/* Top Right Square */}
              <g transform="translate(170, 20)">
                <rect width="110" height="110" stroke="#727785" strokeWidth="2" fill="none" />
              </g>

              {/* Bottom Right Circle/Square */}
              <g transform="translate(190, 150)">
                <rect width="90" height="90" stroke="#727785" strokeWidth="2" fill="none" />
                <circle cx="45" cy="45" r="45" stroke="#727785" strokeWidth="2" fill="none" />
              </g>

              {/* Bottom Left Small Circle/Square */}
              <g transform="translate(130, 170)">
                <rect width="60" height="60" stroke="#727785" strokeWidth="2" fill="none" />
                <circle cx="30" cy="30" r="30" stroke="#727785" strokeWidth="2" fill="none" />
              </g>

              {/* Selected Triangle inside Square Box */}
              <g transform="translate(40, 90)">
                {/* Bounding Box (Square) */}
                <rect width="130" height="110" stroke="#1A73E8" strokeWidth="2" fill="none" />
                {/* Triangle */}
                <polygon points="65,0 0,110 130,110" stroke="#1A73E8" strokeWidth="2" fill="none" />
                
                {/* Anchor Points */}
                <circle cx="0" cy="0" r="4" fill="#FFFFFF" stroke="#1A73E8" strokeWidth="2" />
                <circle cx="65" cy="0" r="4" fill="#FFFFFF" stroke="#1A73E8" strokeWidth="2" />
                <circle cx="130" cy="0" r="4" fill="#FFFFFF" stroke="#1A73E8" strokeWidth="2" />
                
                <circle cx="0" cy="110" r="4" fill="#FFFFFF" stroke="#1A73E8" strokeWidth="2" />
                <circle cx="130" cy="110" r="4" fill="#FFFFFF" stroke="#1A73E8" strokeWidth="2" />
              </g>
            </svg>
          </div>
        </main>
      </div>
    </div>
  );
}
