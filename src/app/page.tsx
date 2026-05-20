import Link from "next/link";
import { PenTool, FileImage, Camera, LayoutGrid, Cuboid, Layers } from "lucide-react";
import styles from "./page.module.css";

export default function LandingPage() {
  const features = [
    {
      title: "Canvas và tay toán học",
      desc: "Môi trường lưới tọa độ tương tác để vẽ và đo lượng trực tiếp.",
      icon: <PenTool size={24} color="#005bbf" strokeWidth={1.5} />
    },
    {
      title: "Upload ảnh phân tích contour",
      desc: "Trích xuất viền và đặc trưng hình học từ hình tải lên.",
      icon: <FileImage size={24} color="#005bbf" strokeWidth={1.5} />
    },
    {
      title: "Camera quét real time",
      desc: "Nhận diện và dán nhãn các khối hình học trong không gian thực, đo đạc trực tiếp qua webcam.",
      icon: <Camera size={24} color="#005bbf" strokeWidth={1.5} />
    },
    {
      title: "Nhận diện đa đối tượng",
      desc: "Phát hiện nhiều hình học phức tạp trong cùng một khung nền.",
      icon: <LayoutGrid size={24} color="#005bbf" strokeWidth={1.5} />
    },
    {
      title: "Mô hình hóa 3D wireframe",
      desc: "Giải tạo cấu trúc khung dây 3 chiều từ các phép chiếu 2D.",
      icon: <Cuboid size={24} color="#005bbf" strokeWidth={1.5} />
    },
    {
      title: "Trực quan hóa thuộc tính hình học",
      desc: "Hiển thị các góc, độ dài cạnh, vệ diện tích ngay trên bản vẽ.",
      icon: <Layers size={24} color="#005bbf" strokeWidth={1.5} />
    }
  ];

  return (
    <div className={styles.container}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <div className={styles.logo}>ShapeVision</div>
          <div className={styles.navLinks}>
            <Link href="/login" className={styles.navLink}>Đăng nhập</Link>
            <Link href="/register" className={styles.navLink}>Đăng ký</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.title}>ShapeVision Workspace</h1>
            <p className={styles.description}>
              Công cụ trực quan hóa, phân tích thuộc tính và nhận diện hình học bằng Neural Network.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/workspace/draw" className={styles.primaryButton}>
                Mở Workspace
              </Link>
              <Link href="/docs" className={styles.secondaryButton}>
                Tài liệu hướng dẫn
              </Link>
            </div>
          </div>
          
          <div className={styles.heroImage}>
            {/* Dark Mockup */}
            <div className={styles.mockup}>
              <div className={styles.mockupSidebar}>
                <div className={styles.sidebarIcon}>≡</div>
                <div className={styles.sidebarIconActive}>C</div>
                <div className={styles.sidebarIcon}>T</div>
                <div className={styles.sidebarIcon}>S</div>
                <div className={styles.sidebarIcon}>M</div>
              </div>
              <div className={styles.mockupMain}>
                <div className={styles.mockupHeader}>
                  <div className={styles.mockupHeaderTabs}>
                    <span className={styles.mockupTab}>Academic Workspace</span>
                    <span className={styles.mockupTab}>Projects ∨</span>
                  </div>
                  <div className={styles.mockupHeaderRight}>
                    <span className={styles.mockupIcon}>ⓘ</span>
                    <span className={styles.mockupIcon}>⚙ Project ∨</span>
                    <span className={styles.mockupBlueBtn}>Share</span>
                  </div>
                </div>
                <div className={styles.mockupBody}>
                  {/* Background Grid */}
                  <div className={styles.gridBackground}></div>
                  {/* Coordinate Axes */}
                  <div className={styles.axisY}></div>
                  <div className={styles.axisX}></div>
                  
                  {/* SVG Triangle with glowing neon effect */}
                  <svg className={styles.mockupSvg} viewBox="0 0 400 300">
                    <defs>
                      <linearGradient id="neonGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00e5ff" />
                        <stop offset="100%" stopColor="#b400ff" />
                      </linearGradient>
                      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    <polygon points="200,60 100,220 300,220" className={styles.neonTriangle} />
                    
                    {/* Angle Arc */}
                    <path d="M 120 220 A 20 20 0 0 0 115 200" fill="none" stroke="#00e5ff" strokeWidth="2" />
                    <text x="125" y="210" className={styles.angleText}>60°</text>
                    
                    {/* Side length */}
                    <text x="185" y="240" className={styles.sideText}>a=5</text>
                  </svg>
                  
                  {/* Analysis Panel */}
                  <div className={styles.mockupPanel}>
                    <div className={styles.panelTitle}>ANALYSIS_RESULT</div>
                    <div className={styles.panelRow}><span>Object:</span> <span className={styles.panelValue}>Triangle</span></div>
                    <div className={styles.panelRow}><span>Confidence:</span> <span className={styles.highlight}>99.8%</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* White wave at the bottom */}
        <div className={styles.waveContainer}>
          <svg className={styles.wave} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path fill="#ffffff" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.featuresHeader}>
          <h2>Features / Capabilities</h2>
          <div className={styles.underline}></div>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((feat, i) => (
            <div key={i} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feat.icon}</div>
              <div className={styles.featureText}>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
