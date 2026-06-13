import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  {
    title: "Khởi tạo",
    description: "Ghép cặp hiện tại M = {(4,8), (5,9)}. Các đỉnh tự do trong tập U: 1, 2, 3.",
    matching: ['4-8', '5-9'],
    augmentingPath: [],
    freeNodes: [1, 2, 3, 6, 7, 10]
  },
  {
    title: "Vòng 1: Tìm đường tăng cặp từ 1",
    description: "Đỉnh 1 tự do. Có đường nối đến 6 (cũng tự do). Đường tăng cặp: 1 → 6.",
    matching: ['4-8', '5-9'],
    augmentingPath: ['1-6'],
    freeNodes: [1, 2, 3, 6, 7, 10]
  },
  {
    title: "Kết quả Vòng 1",
    description: "Cập nhật ghép cặp. M = {(1,6), (4,8), (5,9)}. Đỉnh tự do còn: 2, 3.",
    matching: ['1-6', '4-8', '5-9'],
    augmentingPath: [],
    freeNodes: [2, 3, 7, 10]
  },
  {
    title: "Vòng 2: Tìm đường tăng cặp từ 2",
    description: "Đường tăng cặp: 2 → 6 ← 1 → 7 (Cạnh nét đứt là cạnh thuộc đường tăng cặp, cạnh xen kẽ với ghép cặp M).",
    matching: ['1-6', '4-8', '5-9'],
    augmentingPath: ['2-6', '1-6', '1-7'],
    freeNodes: [2, 3, 7, 10]
  },
  {
    title: "Kết quả Vòng 2",
    description: "Đảo trạng thái các cạnh trên đường tăng cặp. M mới = {(1,7), (2,6), (4,8), (5,9)}.",
    matching: ['1-7', '2-6', '4-8', '5-9'],
    augmentingPath: [],
    freeNodes: [3, 10]
  },
  {
    title: "Vòng 3 & Tối ưu",
    description: "Sau vòng 3, tìm được ghép cặp hoàn hảo M = {(1,7), (2,6), (3,8), (4,9), (5,10)}.",
    matching: ['1-7', '2-6', '3-8', '4-9', '5-10'],
    augmentingPath: [],
    freeNodes: []
  }
];

// Graph coords
const U_NODES = [1, 2, 3, 4, 5];
const V_NODES = [6, 7, 8, 9, 10];

const ALL_EDGES = [
  '1-6', '1-7', '2-6', '2-8', '3-8', '3-9', '4-8', '4-9', '5-9', '5-10'
];

export default function BipartiteMatching() {
  const [currentStep, setCurrentStep] = useState(0);

  const renderGraph = () => {
    const step = steps[currentStep];
    
    return (
      <svg width="100%" height="250" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid meet">
        {ALL_EDGES.map(edge => {
          const [u, v] = edge.split('-');
          const ux = parseInt(u) * 15;
          const uy = 15;
          const vx = (parseInt(v) - 5) * 15;
          const vy = 45;
          
          const isMatched = step.matching.includes(edge);
          const isAugmenting = step.augmentingPath.includes(edge);
          
          let stroke = "rgba(255,255,255,0.1)";
          let strokeWidth = "0.5";
          let strokeDasharray = "none";
          
          if (isMatched && !isAugmenting) {
            stroke = "var(--color-primary)";
            strokeWidth = "1.5";
          } else if (isAugmenting) {
            stroke = "var(--color-secondary)";
            strokeWidth = "1.5";
            strokeDasharray = "2,1"; // Dashed to show it's being considered
          }
          
          return (
            <line 
              key={edge}
              x1={ux} y1={uy}
              x2={vx} y2={vy}
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
              style={{ transition: 'all 0.4s' }}
            />
          );
        })}
        
        {U_NODES.map(n => (
          <g key={n}>
            <circle 
              cx={n * 15} cy={15} r="4" 
              fill={step.freeNodes.includes(n) ? "rgba(255,140,0,0.5)" : "var(--color-primary)"} 
              stroke="white" strokeWidth="0.5" 
            />
            <text x={n * 15} y={16.5} fontSize="3" textAnchor="middle" fill="white" fontWeight="bold">{n}</text>
          </g>
        ))}
        
        {V_NODES.map(n => (
          <g key={n}>
            <circle 
              cx={(n-5) * 15} cy={45} r="4" 
              fill={step.freeNodes.includes(n) ? "rgba(70,130,180,0.5)" : "var(--color-secondary)"} 
              stroke="white" strokeWidth="0.5" 
            />
            <text x={(n-5) * 15} y={46.5} fontSize="3" textAnchor="middle" fill="white" fontWeight="bold">{n}</text>
          </g>
        ))}
      </svg>
    );
  };

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-gradient">Ghép Cặp Cực Đại Đồ thị Hai Phía</h1>
      
      <div className="card glass-panel" style={{ marginBottom: '2rem' }}>
        <h2>Mô phỏng Đường Tăng Cặp (Augmenting Path)</h2>
        <div style={{ marginTop: '2rem', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
          {renderGraph()}
        </div>
      </div>

      <div className="card glass-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3>Điều khiển</h3>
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
            style={{ padding: '1rem', background: 'rgba(255,140,0,0.1)', borderRadius: 'var(--radius-sm)' }}
          >
            <h4 style={{ color: 'var(--color-primary)' }}>{steps[currentStep].title}</h4>
            <p>{steps[currentStep].description}</p>
          </motion.div>
        </AnimatePresence>

        <div style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong>Ghi chú:</strong> 
          <span style={{ marginLeft: '1rem' }}>Màu cam: Tập U</span> | 
          <span style={{ marginLeft: '1rem' }}>Màu xanh: Tập V</span> | 
          <span style={{ color: 'var(--color-primary)', marginLeft: '1rem' }}>Đường liền: Thuộc M</span> | 
          <span style={{ color: 'var(--color-secondary)', marginLeft: '1rem' }}>Đường đứt nét xanh: Đường tăng cặp</span>
        </div>
      </div>
    </motion.div>
  );
}
