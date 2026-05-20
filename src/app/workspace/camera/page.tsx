import styles from "./camera.module.css";
import { Camera } from "lucide-react";

export default function WorkspaceCamera() {
  return (
    <div className={styles.workspace}>
      {/* Topbar */}
      <header className={styles.topbar}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#1A73E8"/>
              <path d="M2 17L12 22L22 17" stroke="#1A73E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#1A73E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          ShapeVision Camera Workspace
        </div>
        <div className={styles.topbarRight}>
          <div className={styles.systemStats}>
            <div>FPS: 30</div>
            <div>Latency: 12ms</div>
          </div>
        </div>
      </header>

      <div className={styles.mainLayout}>
        {/* Left Sidebar */}
        <aside className={styles.sidebar}>
          <h2 className={styles.sidebarTitle}>Khu Vực Làm Việc Camera</h2>

          {/* Camera Device Selection */}
          <div className={styles.controlGroup}>
            <label className={styles.label}>Thiết bị Camera</label>
            <select className={styles.select}>
              <option>Tích hợp Webcam (1080p)</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <button className={styles.primaryButton}>Bắt đầu</button>
            <button className={styles.secondaryButton}>Dừng</button>
          </div>

          {/* Confidence Slider */}
          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <label className={styles.label}>Ngưỡng Tự Tin</label>
              <input type="text" className={styles.valueInput} value="0.80" readOnly />
            </div>
            <div className={styles.sliderTrack}>
              <div className={styles.sliderFill} style={{width: '60%'}}></div>
              <div className={styles.sliderThumb} style={{left: '60%'}}></div>
            </div>
            <div className={styles.sliderLabels}>
              <span>0.50</span>
              <span>0.99</span>
            </div>
          </div>

          {/* FPS Slider */}
          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <label className={styles.label}>Giới hạn FPS</label>
              <input type="text" className={styles.valueInput} value="30" readOnly />
            </div>
            <div className={styles.sliderTrack}>
              <div className={styles.sliderFill} style={{width: '40%'}}></div>
              <div className={styles.sliderThumb} style={{left: '40%'}}></div>
            </div>
            <div className={styles.sliderLabels}>
              <span>10</span>
              <span>60</span>
            </div>
          </div>

          {/* Detection Log */}
          <div className={styles.logGroup}>
            <label className={styles.labelTitle}>Nhật ký Phát hiện</label>
            <div className={styles.logBox}>
              <div>00:02:14 - Phát hiện: Tam giác (91%)</div>
              <div>00:02:16 - Phát hiện: Hình vuông (95%)</div>
              <div>00:02:16 - Phát hiện: Hình vuông (95%)</div>
              <div>00:02:18 - Phát hiện: Hình tròn (89%)</div>
              <div>00:02:19 - Phát hiện: Hình tròn (89%)</div>
              <div>00:02:20 - Phát hiện: Đa giác (92%)</div>
            </div>
          </div>
        </aside>

        {/* Main Canvas Area */}
        <main className={styles.canvasArea}>
          <div className={styles.canvasGrid}></div>
          <div className={styles.axisX}>
            <div className={styles.arrowRight}></div>
          </div>
          <div className={styles.axisY}>
            <div className={styles.arrowTop}></div>
            <div className={styles.arrowBottom}></div>
          </div>
          
          {/* Webcam Feed Wrapper */}
          <div className={styles.webcamWrapper}>
            {/* Mock Webcam Feed Background */}
            <div className={styles.webcamFeed}>
              {/* Bounding Box 1: Tam giác */}
              <div className={styles.boundingBox} style={{top: '30%', left: '30%', width: '120px', height: '120px', borderColor: '#F59E0B'}}>
                <div className={styles.boundingBoxLabel} style={{backgroundColor: '#F59E0B'}}>
                  Tam giác (91%)
                </div>
                {/* Internal shape indicator just for visual aid in mockup */}
                <svg width="100%" height="100%" viewBox="0 0 120 120" style={{position: 'absolute', top: 0, left: 0}}>
                  <polygon points="60,10 10,110 110,110" stroke="#F59E0B" strokeWidth="4" fill="none" />
                </svg>
              </div>

              {/* Bounding Box 2: Hình vuông */}
              <div className={styles.boundingBox} style={{top: '40%', left: '55%', width: '110px', height: '110px', borderColor: '#F59E0B'}}>
                <div className={styles.boundingBoxLabel} style={{backgroundColor: '#F59E0B'}}>
                  Hình vuông (95%)
                </div>
              </div>

              {/* Bounding Box 3: Hình tròn (Clipped) */}
              <div className={styles.boundingBox} style={{bottom: '-20px', left: '10%', width: '130px', height: '100px', borderColor: '#06B6D4'}}>
                <div className={styles.boundingBoxLabel} style={{backgroundColor: '#06B6D4', color: '#1A1A1A'}}>
                  Hình tròn (89%)
                </div>
                <svg width="100%" height="100%" viewBox="0 0 130 100" style={{position: 'absolute', top: 0, left: 0}}>
                  <circle cx="65" cy="80" r="60" stroke="#06B6D4" strokeWidth="4" fill="none" />
                </svg>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
