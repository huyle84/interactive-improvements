import React from 'react';
import { motion } from 'framer-motion';

export default function Introduction() {
  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-gradient">Kỹ thuật Cải tiến Lặp (Iterative Improvement)</h1>
      
      <div className="card glass-panel" style={{ marginBottom: '2rem' }}>
        <h2>Tổng quan</h2>
        <p>
          Kỹ thuật Cải tiến Lặp bắt đầu từ một <strong>nghiệm khả thi</strong> (feasible solution) và liên tục <strong>cải tiến</strong> nó qua các bước lặp đơn giản cho đến khi không còn cải tiến được nữa.
        </p>
        
        <h3 style={{ marginTop: '1.5rem', color: 'var(--color-primary)' }}>Cấu trúc chung:</h3>
        <ol style={{ paddingLeft: '1.5rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>Xuất phát từ một nghiệm khả thi ban đầu.</li>
          <li>Tại mỗi bước: thực hiện thay đổi <strong>nhỏ, cục bộ</strong> để được nghiệm khả thi mới tốt hơn.</li>
          <li>Khi không còn thay đổi nào cải thiện được &rarr; trả về nghiệm hiện tại là <strong>tối ưu</strong>.</li>
        </ol>
      </div>

      <div className="card glass-panel" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--color-danger)' }}>
        <h3 style={{ color: 'var(--color-danger)' }}>Ba thách thức chính</h3>
        <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li><strong>Tìm nghiệm khả thi ban đầu:</strong> Đôi khi không hiển nhiên.</li>
          <li><strong>Xác định bước cải tiến:</strong> Cần kiểm tra tối ưu cục bộ hiệu quả.</li>
          <li><strong>Cực trị cục bộ vs. toàn cục:</strong> Nghiệm cục bộ không đảm bảo là toàn cục.</li>
        </ul>
      </div>

      <div className="card glass-panel">
        <h2>So sánh với Kỹ thuật Tham lam (Greedy)</h2>
        <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '1rem', color: 'var(--color-accent)' }}>Đặc điểm</th>
                <th style={{ padding: '1rem', color: 'var(--color-secondary)' }}>Tham lam (Greedy)</th>
                <th style={{ padding: '1rem', color: 'var(--color-primary)' }}>Cải tiến Lặp</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>Xuất phát</td>
                <td style={{ padding: '1rem' }}>Nghiệm rỗng</td>
                <td style={{ padding: '1rem' }}>Nghiệm khả thi</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>Mỗi bước</td>
                <td style={{ padding: '1rem' }}>Thêm phần tử</td>
                <td style={{ padding: '1rem' }}>Điều chỉnh nghiệm</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>Hướng tiếp cận</td>
                <td style={{ padding: '1rem' }}>Xây dựng dần</td>
                <td style={{ padding: '1rem' }}>Cải thiện dần</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', fontWeight: 600 }}>Quay lui</td>
                <td style={{ padding: '1rem' }}>Không</td>
                <td style={{ padding: '1rem' }}>Không</td>
              </tr>
              <tr>
                <td style={{ padding: '1rem', fontWeight: 600 }}>Ví dụ điển hình</td>
                <td style={{ padding: '1rem' }}>Prim, Kruskal</td>
                <td style={{ padding: '1rem' }}>Đơn hình, Luồng cực đại</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
