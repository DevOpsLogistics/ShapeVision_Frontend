import styles from "./upload.module.css";
import { Users, User, UploadCloud } from "lucide-react";

export default function WorkspaceUpload() {
  return (
    <div className={styles.workspace}>
      {/* Topbar */}
      <header className={styles.topbar}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            {/* Simple logo mark */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#1A73E8"/>
              <path d="M2 17L12 22L22 17" stroke="#1A73E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#1A73E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          ShapeVision
        </div>
        <div className={styles.topbarRight}>
          <button className={styles.iconBtn}><Users size={20} strokeWidth={1.5} /></button>
          <button className={styles.iconBtn}><User size={20} strokeWidth={1.5} /></button>
        </div>
      </header>

      <div className={styles.mainLayout}>
        {/* Left Sidebar */}
        <aside className={styles.sidebar}>
          {/* Dropzone */}
          <div className={styles.dropzone}>
            <UploadCloud size={32} color="#1A73E8" strokeWidth={1.5} />
            <p className={styles.dropzoneText}>
              Kéo thả ảnh hoặc <span className={styles.linkText}>Chọn file</span>
            </p>
          </div>

          {/* Metadata Card */}
          <div className={styles.card}>
            <div className={styles.cardTitle}>Metadata</div>
            <div className={styles.cardBody}>
              <div className={styles.metaRow}>
                Tên: <span>math_diagram.png</span>
              </div>
              <div className={styles.metaRow}>
                Kích thước: <span>1200x800px</span>
              </div>
            </div>
          </div>

          {/* Detection Results Card */}
          <div className={styles.card}>
            <div className={styles.cardTitle}>Kết Quả Phát Hiện</div>
            <div className={styles.cardBody}>
              <label className={styles.checkboxRow}>
                <input type="checkbox" defaultChecked className={styles.checkbox} />
                <span className={styles.checkboxLabel}>Hình Tròn (92%)</span>
              </label>
              <label className={styles.checkboxRow}>
                <input type="checkbox" className={styles.checkbox} />
                <span className={styles.checkboxLabel}>Hình Chữ Nhật (87%)</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Main Canvas Area */}
        <main className={styles.canvasArea}>
          <div className={styles.canvasGrid}></div>
          
          {/* Uploaded Image Container */}
          <div className={styles.imageWrapper}>
            {/* Simulated Image Content */}
            <div className={styles.simulatedImage}>
              {/* Drawing the overlapping shapes representing the image */}
              <svg width="300" height="200" viewBox="0 0 300 200" fill="none">
                <rect width="300" height="200" fill="#FFFFFF" />
                <rect x="120" y="30" width="160" height="80" stroke="#1A1A1A" strokeWidth="2" fill="none" />
                <polygon points="210,60 160,170 280,170" stroke="#1A1A1A" strokeWidth="2" fill="none" />
                <circle cx="120" cy="120" r="70" stroke="#1A1A1A" strokeWidth="2" fill="none" />
              </svg>
            </div>
            
            {/* Bounding Box Overlay */}
            <div className={styles.boundingBox}>
              <div className={styles.boundingBoxLabel}>
                Tròn - 92%
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
