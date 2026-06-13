import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  {
    title: "Khởi tạo",
    action: "Tất cả nam và nữ đều tự do.",
    result: "M = {}",
    matching: {}
  },
  {
    title: "Bước 1",
    action: "Bob cầu hôn Lea (Lựa chọn #1 của Bob).",
    result: "Lea tự do nên chấp nhận. M = {(Bob, Lea)}",
    matching: { Bob: 'Lea', Lea: 'Bob' }
  },
  {
    title: "Bước 2",
    action: "Jim cầu hôn Lea (Lựa chọn #1 của Jim).",
    result: "Lea từ chối Jim vì Lea thích Bob hơn Jim (Bob > Jim).",
    matching: { Bob: 'Lea', Lea: 'Bob' }
  },
  {
    title: "Bước 3",
    action: "Jim cầu hôn Sue (Lựa chọn #2 của Jim).",
    result: "Sue tự do nên chấp nhận. M = {(Bob, Lea), (Jim, Sue)}",
    matching: { Bob: 'Lea', Lea: 'Bob', Jim: 'Sue', Sue: 'Jim' }
  },
  {
    title: "Bước 4",
    action: "Tom cầu hôn Sue (Lựa chọn #1 của Tom).",
    result: "Sue từ chối Tom vì Sue thích Jim hơn Tom (Jim > Tom).",
    matching: { Bob: 'Lea', Lea: 'Bob', Jim: 'Sue', Sue: 'Jim' }
  },
  {
    title: "Bước 5",
    action: "Tom cầu hôn Lea (Lựa chọn #2 của Tom).",
    result: "Lea so sánh: thích Tom hơn Bob hiện tại (Tom > Bob). Lea thay Bob bằng Tom. Bob trở lại tự do.",
    matching: { Tom: 'Lea', Lea: 'Tom', Jim: 'Sue', Sue: 'Jim' }
  },
  {
    title: "Bước 6",
    action: "Bob (đang tự do) cầu hôn Ann (Lựa chọn #2 của Bob).",
    result: "Ann tự do nên chấp nhận. Tất cả đều đã có cặp.",
    matching: { Bob: 'Ann', Ann: 'Bob', Tom: 'Lea', Lea: 'Tom', Jim: 'Sue', Sue: 'Jim' }
  },
  {
    title: "Tối ưu",
    action: "Không còn người nam nào tự do. Thuật toán kết thúc.",
    result: "Ghép cặp ổn định: M = {(Bob, Ann), (Jim, Sue), (Tom, Lea)}",
    matching: { Bob: 'Ann', Ann: 'Bob', Tom: 'Lea', Lea: 'Tom', Jim: 'Sue', Sue: 'Jim' }
  }
];

const menPrefs = {
  Bob: ['Lea', 'Ann', 'Sue'],
  Jim: ['Lea', 'Sue', 'Ann'],
  Tom: ['Sue', 'Lea', 'Ann']
};

const womenPrefs = {
  Ann: ['Jim', 'Tom', 'Bob'],
  Lea: ['Tom', 'Bob', 'Jim'],
  Sue: ['Jim', 'Tom', 'Bob']
};

export default function StableMarriage() {
  const [currentStep, setCurrentStep] = useState(0);
  const matching = steps[currentStep].matching;

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-gradient">Bài toán Hôn nhân Ổn định</h1>
      
      <div className="card glass-panel" style={{ marginBottom: '2rem' }}>
        <h2>Danh sách Ưu tiên</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '1rem' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h3 style={{ color: 'var(--color-secondary)' }}>Nhóm Nam</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {Object.entries(menPrefs).map(([man, prefs]) => (
                  <tr key={man} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>{man}</td>
                    <td style={{ padding: '0.5rem' }}>{prefs.join(' > ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h3 style={{ color: 'var(--color-primary)' }}>Nhóm Nữ</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {Object.entries(womenPrefs).map(([woman, prefs]) => (
                  <tr key={woman} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>{woman}</td>
                    <td style={{ padding: '0.5rem' }}>{prefs.join(' > ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card glass-panel" style={{ marginBottom: '2rem' }}>
        <h2>Mô phỏng Gale-Shapley</h2>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
          {/* Nam */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, alignItems: 'center' }}>
            {Object.keys(menPrefs).map(man => {
              const partner = matching[man];
              return (
                <div key={man} style={{
                  padding: '1rem 2rem',
                  background: partner ? 'rgba(70,130,180,0.4)' : 'rgba(255,255,255,0.1)',
                  borderRadius: 'var(--radius-md)',
                  border: partner ? '1px solid var(--color-secondary)' : '1px solid transparent',
                  width: '150px',
                  textAlign: 'center',
                  transition: 'all 0.3s ease'
                }}>
                  <strong style={{ display: 'block', fontSize: '1.2rem' }}>{man}</strong>
                  <span style={{ fontSize: '0.9rem', color: partner ? 'var(--color-text-primary)' : 'var(--color-text-secondary)' }}>
                    {partner ? `❤ ${partner}` : 'Tự do'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Connection Lines (Mental Model) - just visual spacing */}
          <div style={{ flex: 0.5, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'var(--color-text-secondary)' }}>
            &harr;
          </div>

          {/* Nữ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, alignItems: 'center' }}>
            {Object.keys(womenPrefs).map(woman => {
              const partner = matching[woman];
              return (
                <div key={woman} style={{
                  padding: '1rem 2rem',
                  background: partner ? 'rgba(255,140,0,0.4)' : 'rgba(255,255,255,0.1)',
                  borderRadius: 'var(--radius-md)',
                  border: partner ? '1px solid var(--color-primary)' : '1px solid transparent',
                  width: '150px',
                  textAlign: 'center',
                  transition: 'all 0.3s ease'
                }}>
                  <strong style={{ display: 'block', fontSize: '1.2rem' }}>{woman}</strong>
                  <span style={{ fontSize: '0.9rem', color: partner ? 'var(--color-text-primary)' : 'var(--color-text-secondary)' }}>
                    {partner ? `❤ ${partner}` : 'Tự do'}
                  </span>
                </div>
              );
            })}
          </div>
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
            style={{ padding: '1rem', background: 'rgba(50,180,50,0.1)', borderRadius: 'var(--radius-sm)' }}
          >
            <h4 style={{ color: 'var(--color-success)' }}>{steps[currentStep].title}</h4>
            <p style={{ marginTop: '0.5rem' }}><strong>Hành động:</strong> {steps[currentStep].action}</p>
            <p style={{ marginTop: '0.25rem' }}><strong>Kết quả:</strong> {steps[currentStep].result}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
