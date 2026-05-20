import styles from "./settings.module.css";
import { ChevronDown, MousePointer2 } from "lucide-react";

export default function Settings() {
  return (
    <div className={styles.workspace}>
      {/* Topbar */}
      <header className={styles.topbar}>
        <h1 className={styles.title}>ShapeVision System Settings</h1>
      </header>

      <div className={styles.mainLayout}>
        {/* Left Sidebar Menu */}
        <aside className={styles.sidebar}>
          <nav className={styles.navMenu}>
            <a href="#" className={`${styles.navItem} ${styles.active}`}>Cấu hình Model</a>
            <a href="#" className={styles.navItem}>Cài đặt Canvas</a>
            <a href="#" className={styles.navItem}>Tài khoản</a>
            <a href="#" className={styles.navItem}>Quản lý lịch sử</a>
          </nav>
        </aside>

        {/* Right Content Area */}
        <main className={styles.content}>
          
          {/* Section 1: Cấu hình Model */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cấu hình Model</h2>
            
            <div className={styles.formGroup}>
              <div className={styles.dropdownWrapper}>
                <label className={styles.label}>Select Default Model</label>
                
                {/* Mockup of closed dropdown on the left */}
                <div className={styles.dropdownBox} style={{width: '300px'}}>
                  <span>Custom CNN</span>
                  <ChevronDown size={16} />
                </div>
              </div>

              {/* Mockup of Open Dropdown Overlay (positioned absolutely for visualization based on the image) */}
              <div className={styles.dropdownOverlayMock}>
                <label className={styles.label}>Select Default Model</label>
                <div className={styles.dropdownOpenBox}>
                  <div className={styles.dropdownItemActive}>
                    Custom CNN
                    <MousePointer2 size={16} className={styles.mouseCursor} fill="#ffffff" />
                  </div>
                  <div className={styles.dropdownItem}>On-device Inference (TensorFlow.js)</div>
                  <div className={styles.dropdownItem}>MobileNet V2</div>
                </div>
              </div>
            </div>

            <div className={styles.toggleGroup}>
              <div className={styles.toggleItem}>
                <div className={`${styles.toggleSwitch} ${styles.toggleOn}`}>
                  <div className={styles.toggleKnob}></div>
                </div>
                <span className={styles.toggleLabel}>On-device Inference (TensorFlow.js)</span>
              </div>
              <div className={styles.toggleItem}>
                <div className={`${styles.toggleSwitch} ${styles.toggleOff}`}>
                  <div className={styles.toggleKnob}></div>
                </div>
                <span className={styles.toggleLabel}>Server API</span>
              </div>
            </div>
          </section>

          <div className={styles.divider}></div>

          {/* Section 2: Cài đặt Canvas */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cài đặt Canvas</h2>
            
            <div className={styles.toggleGroup} style={{marginBottom: '24px'}}>
              <div className={styles.toggleItem}>
                <div className={`${styles.toggleSwitch} ${styles.toggleOn}`}>
                  <div className={styles.toggleKnob}></div>
                </div>
                <span className={styles.toggleLabel}>Hiển thị lưới tọa độ</span>
              </div>
              <div className={styles.toggleItem} style={{marginLeft: '24px'}}>
                <div className={`${styles.toggleSwitch} ${styles.toggleOn}`}>
                  <div className={styles.toggleKnob}></div>
                </div>
                <span className={styles.toggleLabel}>Hiển thị nhãn số đo</span>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Màu nét vẽ</label>
              <div className={styles.colorPicker}>
                <div className={`${styles.colorCircle} ${styles.colorSelected}`} style={{backgroundColor: '#000000'}}></div>
                <div className={styles.colorCircle} style={{backgroundColor: '#0000FF'}}></div>
                <div className={styles.colorCircle} style={{backgroundColor: '#FF0000'}}></div>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Độ nhạy tự động nhận diện</label>
              <div className={styles.sliderContainer}>
                <div className={styles.sliderTrack}>
                  <div className={styles.sliderFill} style={{width: '40%'}}></div>
                  <div className={styles.sliderThumb} style={{left: '40%'}}></div>
                </div>
                <div className={styles.sliderLabels}>
                  <span>0.5s</span>
                  <span style={{fontWeight: 600, color: '#1a1a1a', marginLeft: '-5%'}}>1.5s</span>
                  <span>3s</span>
                </div>
              </div>
            </div>
          </section>

          <div className={styles.divider}></div>

          {/* Section 3: Quản lý lịch sử */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Quản lý lịch sử</h2>
            <div className={styles.buttonGroup}>
              <button className={styles.actionBtn}>Xuất dữ liệu (JSON)</button>
              <button className={styles.actionBtn}>Xuất dữ liệu (CSV)</button>
              <button className={`${styles.actionBtn} ${styles.dangerBtn}`}>Xóa toàn bộ lịch sử</button>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
