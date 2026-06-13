import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  {
    title: "Khởi tạo (Luồng = 0)",
    description: "Khởi tạo tất cả luồng trên các cung bằng 0. Giá trị luồng cực đại hiện tại = 0.",
    flow: 0,
    edges: [
      { id: '1-2', from: 1, to: 2, cap: 2, flow: 0, x1: 20, y1: 50, x2: 40, y2: 20 },
      { id: '1-3', from: 1, to: 3, cap: 3, flow: 0, x1: 20, y1: 50, x2: 40, y2: 80 },
      { id: '2-3', from: 2, to: 3, cap: 1, flow: 0, x1: 40, y1: 20, x2: 40, y2: 80 },
      { id: '2-5', from: 2, to: 5, cap: 3, flow: 0, x1: 40, y1: 20, x2: 70, y2: 20 },
      { id: '3-4', from: 3, to: 4, cap: 4, flow: 0, x1: 40, y1: 80, x2: 70, y2: 80 },
      { id: '3-6', from: 3, to: 6, cap: 2, flow: 0, x1: 40, y1: 80, x2: 90, y2: 50 },
      { id: '5-4', from: 5, to: 4, cap: 2, flow: 0, x1: 70, y1: 20, x2: 70, y2: 80 },
      { id: '5-6', from: 5, to: 6, cap: 3, flow: 0, x1: 70, y1: 20, x2: 90, y2: 50 },
      { id: '4-6', from: 4, to: 6, cap: 6, flow: 0, x1: 70, y1: 80, x2: 90, y2: 50 }
    ],
    highlightPath: []
  },
  {
    title: "Vòng lặp 1",
    description: "Tìm thấy đường tăng luồng: 1 → 2 → 3 → 6. Tăng luồng thêm 2 đơn vị.",
    flow: 2,
    edges: [
      { id: '1-2', from: 1, to: 2, cap: 2, flow: 2, x1: 20, y1: 50, x2: 40, y2: 20 },
      { id: '1-3', from: 1, to: 3, cap: 3, flow: 0, x1: 20, y1: 50, x2: 40, y2: 80 },
      { id: '2-3', from: 2, to: 3, cap: 1, flow: 1, x1: 40, y1: 20, x2: 40, y2: 80 },
      { id: '2-5', from: 2, to: 5, cap: 3, flow: 1, x1: 40, y1: 20, x2: 70, y2: 20 },
      { id: '3-4', from: 3, to: 4, cap: 4, flow: 0, x1: 40, y1: 80, x2: 70, y2: 80 },
      { id: '3-6', from: 3, to: 6, cap: 2, flow: 2, x1: 40, y1: 80, x2: 90, y2: 50 },
      { id: '5-4', from: 5, to: 4, cap: 2, flow: 0, x1: 70, y1: 20, x2: 70, y2: 80 },
      { id: '5-6', from: 5, to: 6, cap: 3, flow: 1, x1: 70, y1: 20, x2: 90, y2: 50 },
      { id: '4-6', from: 4, to: 6, cap: 6, flow: 0, x1: 70, y1: 80, x2: 90, y2: 50 }
    ],
    highlightPath: ['1-2', '2-3', '3-6']
  },
  {
    title: "Vòng lặp 2",
    description: "Tìm thấy đường tăng luồng: 1 → 3 → 4 → 6. Tăng luồng thêm 3 đơn vị. Tổng luồng = 5.",
    flow: 5,
    edges: [
      { id: '1-2', from: 1, to: 2, cap: 2, flow: 2, x1: 20, y1: 50, x2: 40, y2: 20 },
      { id: '1-3', from: 1, to: 3, cap: 3, flow: 3, x1: 20, y1: 50, x2: 40, y2: 80 },
      { id: '2-3', from: 2, to: 3, cap: 1, flow: 1, x1: 40, y1: 20, x2: 40, y2: 80 },
      { id: '2-5', from: 2, to: 5, cap: 3, flow: 1, x1: 40, y1: 20, x2: 70, y2: 20 },
      { id: '3-4', from: 3, to: 4, cap: 4, flow: 3, x1: 40, y1: 80, x2: 70, y2: 80 },
      { id: '3-6', from: 3, to: 6, cap: 2, flow: 2, x1: 40, y1: 80, x2: 90, y2: 50 },
      { id: '5-4', from: 5, to: 4, cap: 2, flow: 0, x1: 70, y1: 20, x2: 70, y2: 80 },
      { id: '5-6', from: 5, to: 6, cap: 3, flow: 1, x1: 70, y1: 20, x2: 90, y2: 50 },
      { id: '4-6', from: 4, to: 6, cap: 6, flow: 3, x1: 70, y1: 80, x2: 90, y2: 50 }
    ],
    highlightPath: ['1-3', '3-4', '4-6']
  },
  {
    title: "Tối ưu (Luồng Cực Đại)",
    description: "Không còn đường tăng luồng từ nguồn đến đích. Thuật toán kết thúc.",
    flow: 5,
    edges: [
      { id: '1-2', from: 1, to: 2, cap: 2, flow: 2, x1: 20, y1: 50, x2: 40, y2: 20 },
      { id: '1-3', from: 1, to: 3, cap: 3, flow: 3, x1: 20, y1: 50, x2: 40, y2: 80 },
      { id: '2-3', from: 2, to: 3, cap: 1, flow: 1, x1: 40, y1: 20, x2: 40, y2: 80 },
      { id: '2-5', from: 2, to: 5, cap: 3, flow: 1, x1: 40, y1: 20, x2: 70, y2: 20 },
      { id: '3-4', from: 3, to: 4, cap: 4, flow: 3, x1: 40, y1: 80, x2: 70, y2: 80 },
      { id: '3-6', from: 3, to: 6, cap: 2, flow: 2, x1: 40, y1: 80, x2: 90, y2: 50 },
      { id: '5-4', from: 5, to: 4, cap: 2, flow: 0, x1: 70, y1: 20, x2: 70, y2: 80 },
      { id: '5-6', from: 5, to: 6, cap: 3, flow: 1, x1: 70, y1: 20, x2: 90, y2: 50 },
      { id: '4-6', from: 4, to: 6, cap: 6, flow: 3, x1: 70, y1: 80, x2: 90, y2: 50 }
    ],
    highlightPath: []
  }
];

export default function MaxFlow() {
  const [currentStep, setCurrentStep] = useState(0);

  const renderGraph = () => {
    const step = steps[currentStep];
    return (
      <svg width="100%" height="300" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <defs>
          <marker id="arrowhead" markerWidth="5" markerHeight="4" refX="4" refY="2" orient="auto">
            <polygon points="0 0, 5 2, 0 4" fill="var(--color-text-secondary)" />
          </marker>
          <marker id="arrowhead-hl" markerWidth="5" markerHeight="4" refX="4" refY="2" orient="auto">
            <polygon points="0 0, 5 2, 0 4" fill="var(--color-primary)" />
          </marker>
        </defs>
        
        {step.edges.map(edge => {
          const isHighlighted = step.highlightPath.includes(edge.id);
          const isSaturated = edge.flow === edge.cap;
          return (
            <g key={edge.id}>
              <line 
                x1={edge.x1} y1={edge.y1} 
                x2={edge.x2} y2={edge.y2} 
                stroke={isHighlighted ? "var(--color-primary)" : isSaturated ? "var(--color-danger)" : "var(--color-text-secondary)"} 
                strokeWidth={isHighlighted ? "1" : "0.5"}
                markerEnd={isHighlighted ? "url(#arrowhead-hl)" : "url(#arrowhead)"}
                style={{ transition: 'all 0.5s ease' }}
              />
              <text 
                x={(edge.x1 + edge.x2) / 2} 
                y={(edge.y1 + edge.y2) / 2 - 2} 
                fill={isHighlighted ? "var(--color-primary)" : "var(--color-text-primary)"}
                fontSize="4"
                textAnchor="middle"
              >
                {edge.flow}/{edge.cap}
              </text>
            </g>
          );
        })}
        
        {/* Nodes */}
        {[
          { id: 1, x: 20, y: 50, label: 's', color: 'var(--color-accent)' },
          { id: 2, x: 40, y: 20, label: '2', color: 'var(--color-bg-secondary)' },
          { id: 3, x: 40, y: 80, label: '3', color: 'var(--color-bg-secondary)' },
          { id: 4, x: 70, y: 80, label: '4', color: 'var(--color-bg-secondary)' },
          { id: 5, x: 70, y: 20, label: '5', color: 'var(--color-bg-secondary)' },
          { id: 6, x: 90, y: 50, label: 't', color: 'var(--color-success)' }
        ].map(node => (
          <g key={node.id}>
            <circle cx={node.x} cy={node.y} r="4" fill={node.color} stroke="var(--color-text-primary)" strokeWidth="0.5" />
            <text x={node.x} y={node.y + 1.5} fontSize="4" textAnchor="middle" fill="white" fontWeight="bold">
              {node.label}
            </text>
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
      <h1 className="text-gradient">Bài toán Luồng Cực Đại</h1>
      
      <div className="card glass-panel" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Mô phỏng Phương pháp Ford-Fulkerson</h2>
          <div className="badge badge-blue" style={{ fontSize: '1.2rem' }}>
            Tổng Luồng: {steps[currentStep].flow}
          </div>
        </div>
        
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
          <strong>Ghi chú màu sắc:</strong> 
          <span style={{ color: 'var(--color-primary)', marginLeft: '1rem' }}>Cam: Đường tăng luồng hiện tại</span> | 
          <span style={{ color: 'var(--color-danger)', marginLeft: '1rem' }}>Đỏ: Cung đã bão hòa (flow = cap)</span>
        </div>
      </div>
    </motion.div>
  );
}
