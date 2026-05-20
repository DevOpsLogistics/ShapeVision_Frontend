import styles from "./compare.module.css";

export default function CompareWorkspace() {
  return (
    <div className={styles.workspace}>
      {/* Header Section */}
      <header className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.titleHighlight}>ShapeVision</span> AI Model Comparison
        </h1>
        <p className={styles.subtitle}>
          Scientific AI workspace for geometric recognition performance analysis. Workspace: Geometric Shapes, Dataset: PolyNet-v2.
        </p>
      </header>

      {/* Main Grid Layout */}
      <div className={styles.mainGrid}>
        
        {/* Top Left: Performance Metrics Table */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Performance Metrics Summary</h2>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Accuracy</th>
                  <th>Inference Time</th>
                  <th>Model Size</th>
                  <th>Parameters</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CNN Custom</td>
                  <td className={styles.highlightText}>95.2%</td>
                  <td>15ms</td>
                  <td>25MB</td>
                  <td>10M</td>
                </tr>
                <tr>
                  <td>MobileNet</td>
                  <td>93.8%</td>
                  <td>10ms</td>
                  <td>18MB</td>
                  <td>6.5M</td>
                </tr>
                <tr>
                  <td>ResNet</td>
                  <td className={styles.highlightText}>96.1%</td>
                  <td>22ms</td>
                  <td className={styles.highlightText}>45MB</td>
                  <td>25M</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Top Right: Training Trends (Line Charts) */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Training Trends</h2>
          <div className={styles.chartsRow}>
            {/* Accuracy vs Epoch Chart */}
            <div className={styles.chartWrapper}>
              <h3 className={styles.chartTitle}>Accuracy vs Epoch</h3>
              <div className={styles.chartSvgContainer}>
                {/* Y-Axis Labels */}
                <div className={styles.yAxisLabels}>
                  <span>100%</span>
                  <span>80%</span>
                  <span>60%</span>
                  <span>40%</span>
                  <span>20%</span>
                  <span>0%</span>
                </div>
                {/* SVG Chart */}
                <div className={styles.svgArea}>
                  <svg viewBox="0 0 200 100" preserveAspectRatio="none" className={styles.lineSvg}>
                    <line x1="0" y1="0" x2="0" y2="100" stroke="#727785" strokeWidth="0.5" />
                    <line x1="0" y1="100" x2="200" y2="100" stroke="#727785" strokeWidth="0.5" />
                    {/* CNN Custom (Blue) */}
                    <path d="M0,80 Q20,20 100,10 T200,8" fill="none" stroke="#1A73E8" strokeWidth="1.5" />
                    {/* MobileNet (Red) */}
                    <path d="M0,80 Q20,30 100,15 T200,12" fill="none" stroke="#C5221F" strokeWidth="1.5" />
                    {/* ResNet (Green) */}
                    <path d="M0,80 Q15,10 100,5 T200,3" fill="none" stroke="#188038" strokeWidth="1.5" />
                  </svg>
                  {/* Legend inside chart area like in image */}
                  <div className={styles.chartLegend}>
                    <div className={styles.legendRow}><span style={{backgroundColor: '#1A73E8'}}></span> CNN Custom</div>
                    <div className={styles.legendRow}><span style={{backgroundColor: '#C5221F'}}></span> MobileNet</div>
                    <div className={styles.legendRow}><span style={{backgroundColor: '#188038'}}></span> ResNet</div>
                  </div>
                </div>
              </div>
              {/* X-Axis Labels */}
              <div className={styles.xAxisLabels}>
                <span>Epoch 1</span>
                <span>10</span>
                <span>20</span>
                <span>30</span>
                <span>40</span>
                <span>Epoch</span>
              </div>
            </div>

            {/* Loss vs Epoch Chart */}
            <div className={styles.chartWrapper}>
              <h3 className={styles.chartTitle}>Loss vs Epoch</h3>
              <div className={styles.chartSvgContainer}>
                {/* Y-Axis Labels */}
                <div className={styles.yAxisLabels}>
                  <span>1.0</span>
                  <span>0.8</span>
                  <span>0.6</span>
                  <span>0.4</span>
                  <span>0.2</span>
                  <span>0</span>
                </div>
                {/* SVG Chart */}
                <div className={styles.svgArea}>
                  <svg viewBox="0 0 200 100" preserveAspectRatio="none" className={styles.lineSvg}>
                    <line x1="0" y1="0" x2="0" y2="100" stroke="#727785" strokeWidth="0.5" />
                    <line x1="0" y1="100" x2="200" y2="100" stroke="#727785" strokeWidth="0.5" />
                    {/* CNN Custom (Blue) */}
                    <path d="M0,0 Q20,80 100,90 T200,92" fill="none" stroke="#1A73E8" strokeWidth="1.5" />
                    {/* MobileNet (Red) */}
                    <path d="M0,0 Q20,60 100,85 T200,88" fill="none" stroke="#C5221F" strokeWidth="1.5" />
                    {/* ResNet (Green) */}
                    <path d="M0,0 Q15,90 100,95 T200,97" fill="none" stroke="#188038" strokeWidth="1.5" />
                  </svg>
                  <div className={styles.chartLegendTopRight}>
                    <div className={styles.legendRow}><span style={{backgroundColor: '#1A73E8'}}></span> CNN Custom</div>
                    <div className={styles.legendRow}><span style={{backgroundColor: '#C5221F'}}></span> MobileNet</div>
                    <div className={styles.legendRow}><span style={{backgroundColor: '#188038'}}></span> ResNet</div>
                  </div>
                </div>
              </div>
              {/* X-Axis Labels */}
              <div className={styles.xAxisLabels}>
                <span>Epoch 1</span>
                <span>10</span>
                <span>20</span>
                <span>30</span>
                <span>40</span>
                <span>Epoch</span>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Left: Confusion Matrix */}
        <section className={styles.section} style={{ gridRow: '2', gridColumn: '1' }}>
          <h2 className={styles.sectionTitle}>Confusion Matrix - Shape Classification (ResNet)</h2>
          <div className={styles.confusionMatrixWrapper}>
            <div className={styles.matrixYLabels}>
              <span>Circle</span>
              <span>Square</span>
              <span>Triangle</span>
              <span>Polygon</span>
              <span>Star</span>
              <span>Cross</span>
            </div>
            <div className={styles.matrixMain}>
              {/* 6x6 Grid */}
              <div className={styles.matrixGrid}>
                {/* Row 1 */}
                <div className={styles.cell} style={{backgroundColor: '#1a569d', color: '#fff'}}>95</div>
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                <div className={styles.cell} style={{backgroundColor: '#ffffff'}}>0</div>
                <div className={styles.cell} style={{backgroundColor: '#e6eefa'}}>2</div>
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                {/* Row 2 */}
                <div className={styles.cell} style={{backgroundColor: '#e6eefa'}}>2</div>
                <div className={styles.cell} style={{backgroundColor: '#2665a8', color: '#fff'}}>93</div>
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                <div className={styles.cell} style={{backgroundColor: '#d8e5f5'}}>3</div>
                <div className={styles.cell} style={{backgroundColor: '#ffffff'}}>0</div>
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                {/* Row 3 */}
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                <div className={styles.cell} style={{backgroundColor: '#e6eefa'}}>2</div>
                <div className={styles.cell} style={{backgroundColor: '#154b8a', color: '#fff'}}>96</div>
                <div className={styles.cell} style={{backgroundColor: '#ffffff'}}>0</div>
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                <div className={styles.cell} style={{backgroundColor: '#ffffff'}}>0</div>
                {/* Row 4 */}
                <div className={styles.cell} style={{backgroundColor: '#b8d1ea'}}>3</div>
                <div className={styles.cell} style={{backgroundColor: '#e6eefa'}}>2</div>
                <div className={styles.cell} style={{backgroundColor: '#ffffff'}}>0</div>
                <div className={styles.cell} style={{backgroundColor: '#2e71b5', color: '#fff'}}>91</div>
                <div className={styles.cell} style={{backgroundColor: '#e6eefa'}}>2</div>
                <div className={styles.cell} style={{backgroundColor: '#e6eefa'}}>2</div>
                {/* Row 5 */}
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                <div className={styles.cell} style={{backgroundColor: '#ffffff'}}>0</div>
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                <div className={styles.cell} style={{backgroundColor: '#1e5f9d', color: '#fff'}}>94</div>
                <div className={styles.cell} style={{backgroundColor: '#b8d1ea'}}>3</div>
                {/* Row 6 */}
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                <div className={styles.cell} style={{backgroundColor: '#e6eefa'}}>2</div>
                <div className={styles.cell} style={{backgroundColor: '#f1f5fa'}}>1</div>
                <div className={styles.cell} style={{backgroundColor: '#b8d1ea'}}>3</div>
                <div className={styles.cell} style={{backgroundColor: '#e6eefa'}}>2</div>
                <div className={styles.cell} style={{backgroundColor: '#2e71b5', color: '#fff'}}>91</div>
              </div>
              <div className={styles.matrixXLabels}>
                <span>Circle</span>
                <span>Square</span>
                <span>Triangle</span>
                <span>Polygon</span>
                <span>Star</span>
                <span>Cross</span>
              </div>
            </div>
            
            {/* Color Legend */}
            <div className={styles.matrixLegend}>
              <span>High (100)</span>
              <div className={styles.gradientBar}></div>
              <span>Low (0)</span>
            </div>
          </div>
        </section>
        
        {/* Bottom Right: Empty block from image to maintain grid structure */}
        <section className={styles.emptySection} style={{ gridRow: '2', gridColumn: '2' }}>
        </section>

      </div>

      {/* Footer */}
      <footer className={styles.footer}>
        ShapeVision AI Workspace © 2024. Scientific Data Analysis.
      </footer>
    </div>
  );
}
