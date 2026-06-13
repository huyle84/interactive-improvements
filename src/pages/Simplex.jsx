import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  {
    title: "Bảng 1 (Khởi tạo)",
    description: "Nghiệm cơ sở khả thi ban đầu: x=0, y=0, u=4, v=6. Giá trị mục tiêu: 0. Biến vào: y (cột có giá trị âm nhất -5). Biến ra: v (tỉ lệ nhỏ nhất 6/3=2).",
    table: [
      ["", "x", "y", "u", "v", "RHS"],
      ["u", "1", "1", "1", "0", "4"],
      ["v", "1", "3", "0", "1", "6"],
      ["Obj", "-3", "-5", "0", "0", "0"]
    ],
    highlightRow: 2,
    highlightCol: 2,
    point: [0, 0]
  },
  {
    title: "Bảng 2 (Sau vòng lặp 1)",
    description: "Pivoting trên phần tử 3. Biến vào: x (cột có giá trị âm nhất -4/3). Biến ra: u (tỉ lệ nhỏ nhất 2 / (2/3) = 3).",
    table: [
      ["", "x", "y", "u", "v", "RHS"],
      ["u", "2/3", "0", "1", "-1/3", "2"],
      ["y", "1/3", "1", "0", "1/3", "2"],
      ["Obj", "-4/3", "0", "0", "5/3", "10"]
    ],
    highlightRow: 1,
    highlightCol: 1,
    point: [0, 2]
  },
  {
    title: "Bảng 3 (Tối ưu)",
    description: "Tất cả phần tử hàng mục tiêu >= 0. Tối ưu đạt được! x = 3, y = 1, Hàm mục tiêu = 14.",
    table: [
      ["", "x", "y", "u", "v", "RHS"],
      ["x", "1", "0", "3/2", "-1/2", "3"],
      ["y", "0", "1", "-1/2", "1/2", "1"],
      ["Obj", "0", "0", "2", "1", "14"]
    ],
    highlightRow: -1,
    highlightCol: -1,
    point: [3, 1]
  }
];

export default function Simplex() {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-gradient">Phương pháp Đơn hình (Simplex Method)</h1>
      
      <div className="card glass-panel" style={{ marginBottom: '2rem' }}>
        <h2>Bài toán Quy hoạch Tuyến tính</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '1rem' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ color: 'var(--color-primary)' }}>Tối đa hóa</h3>
              <p style={{ fontSize: '1.25rem', fontFamily: 'monospace' }}>Z = 3x + 5y</p>
              
              <h3 style={{ marginTop: '1rem', color: 'var(--color-secondary)' }}>Ràng buộc:</h3>
              <ul style={{ listStyle: 'none', fontFamily: 'monospace', fontSize: '1.1rem' }}>
                <li>x + y &le; 4</li>
                <li>x + 3y &le; 6</li>
                <li>x, y &ge; 0</li>
              </ul>
            </div>
          </div>
          
          <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ marginBottom: '1rem' }}>Vùng Khả thi & Đường đi</h3>
            {/* Simple SVG Graph */}
            <svg width="250" height="250" viewBox="-1 -1 6 5" style={{ transform: 'scaleY(-1)', overflow: 'visible' }}>
              {/* Axes */}
              <line x1="0" y1="0" x2="5" y2="0" stroke="var(--color-text-secondary)" strokeWidth="0.05" />
              <line x1="0" y1="0" x2="0" y2="4" stroke="var(--color-text-secondary)" strokeWidth="0.05" />
              
              {/* Polygon (0,0) -> (4,0) -> (3,1) -> (0,2) */}
              <polygon points="0,0 4,0 3,1 0,2" fill="rgba(255, 140, 0, 0.2)" stroke="var(--color-primary)" strokeWidth="0.05" />
              
              {/* Grid Points */}
              <circle cx="0" cy="0" r="0.1" fill="var(--color-text-secondary)" />
              <circle cx="4" cy="0" r="0.1" fill="var(--color-text-secondary)" />
              <circle cx="3" cy="1" r="0.1" fill="var(--color-text-secondary)" />
              <circle cx="0" cy="2" r="0.1" fill="var(--color-text-secondary)" />
              
              {/* Current Point */}
              <circle 
                cx={steps[currentStep].point[0]} 
                cy={steps[currentStep].point[1]} 
                r="0.15" 
                fill="var(--color-success)" 
                style={{ transition: 'all 0.5s ease-in-out' }}
              />
            </svg>
            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
              <span className="badge badge-green">
                Điểm hiện tại: ({steps[currentStep].point[0]}, {steps[currentStep].point[1]})
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="card glass-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Mô phỏng Bảng Đơn hình</h2>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              className="btn btn-secondary" 
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              &larr; Bước trước
            </button>
            <button 
              className="btn btn-primary" 
              onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
              disabled={currentStep === steps.length - 1}
            >
              Bước tiếp &rarr;
            </button>
          </div>
        </div>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h3 style={{ color: 'var(--color-accent)' }}>{steps[currentStep].title}</h3>
            <p style={{ marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>
              {steps[currentStep].description}
            </p>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
                <tbody>
                  {steps[currentStep].table.map((row, rowIndex) => (
                    <tr key={rowIndex} style={{ 
                      borderBottom: '1px solid rgba(255,255,255,0.1)',
                      background: rowIndex === 3 ? 'rgba(0,0,0,0.3)' : 'transparent',
                      fontWeight: rowIndex === 3 ? 'bold' : 'normal'
                    }}>
                      {row.map((cell, colIndex) => {
                        const isPivot = rowIndex === steps[currentStep].highlightRow && colIndex === steps[currentStep].highlightCol;
                        const isObjCell = rowIndex === 3 && colIndex === steps[currentStep].highlightCol;
                        
                        return (
                          <td 
                            key={colIndex} 
                            style={{ 
                              padding: '1rem',
                              borderRight: colIndex === 0 || colIndex === 4 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                              color: isPivot ? 'var(--color-danger)' : isObjCell ? 'var(--color-primary)' : 'inherit',
                              background: isPivot ? 'rgba(200,60,60,0.2)' : 'transparent',
                              fontWeight: isPivot ? 'bold' : 'inherit'
                            }}
                          >
                            {cell}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
