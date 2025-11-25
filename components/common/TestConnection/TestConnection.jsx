import React, { useState } from 'react';
import axios from 'axios';
import PrimaryButton from '../../UI/Buttons/PrimaryButton';
import LoadingSpinner from '../../UI/Feedback/LoadingSpinner';
import AlertMessage from '../../UI/Feedback/AlertMessage';
import './TestConnection.css';

const TestConnection = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const testFullSystem = async () => {
    setLoading(true);
    setResults(null);

    const testResults = {
      backend: { success: false, message: '' },
      database: { success: false, message: '' },
      api: { success: false, message: '' },
      data: null
    };

    try {
      // 1. Test Backend Connection
      try {
        const healthResponse = await axios.get('http://localhost:5000/api/health');
        testResults.backend = {
          success: true,
          message: `✅ Backend đang chạy (${healthResponse.data.environment})`
        };
      } catch (error) {
        testResults.backend = {
          success: false,
          message: `❌ Lỗi kết nối backend: ${error.message}`
        };
        setResults(testResults);
        setLoading(false);
        return;
      }

      // 2. Test Database Connection via Backend
      try {
        const dbResponse = await axios.get('http://localhost:5000/api/database/test-connection');
        testResults.database = {
          success: true,
          message: `✅ Database kết nối thành công - ${dbResponse.data.tables.length} bảng`
        };
      } catch (error) {
        testResults.database = {
          success: false,
          message: `❌ Lỗi kết nối database: ${error.message}`
        };
      }

      // 3. Test API Data Retrieval với endpoints thực tế
      try {
        // Test các endpoints có sẵn
        const [booksResponse, usersResponse, dbDataResponse] = await Promise.all([
          axios.get('http://localhost:5000/api/books'),
          axios.get('http://localhost:5000/api/users'),
          axios.get('http://localhost:5000/api/database/check-data')
        ]);

        testResults.api = {
          success: true,
          message: `✅ API hoạt động - Books: ${booksResponse.data.data.length}, Users: ${usersResponse.data.data.length}`
        };

        testResults.data = {
          books: booksResponse.data.data,
          users: usersResponse.data.data,
          databaseInfo: dbDataResponse.data
        };
      } catch (error) {
        testResults.api = {
          success: false,
          message: `❌ Lỗi API: ${error.message}`
        };
      }

    } catch (error) {
      console.error('Lỗi kiểm tra hệ thống:', error);
    } finally {
      setResults(testResults);
      setLoading(false);
    }
  };

  const allTestsPassed = results && 
    results.backend.success && 
    results.database.success && 
    results.api.success;

  return (
    <div className="test-connection-container">
      <div className="test-connection-header">
        <h2>🧪 Kiểm Tra Kết Nối Hệ Thống</h2>
        <p>Xác minh kết nối Frontend → Backend → Database</p>
      </div>

      <div className="test-connection-actions">
        <PrimaryButton
          onClick={testFullSystem}
          disabled={loading}
          className="test-button"
        >
          {loading ? <LoadingSpinner size="small" /> : '🚀 Kiểm Tra Toàn Bộ Hệ Thống'}
        </PrimaryButton>
      </div>

      {loading && (
        <div className="test-loading">
          <LoadingSpinner text="Đang kiểm tra kết nối..." />
        </div>
      )}

      {results && (
        <div className="test-results">
          <div className={`test-summary ${allTestsPassed ? 'success' : 'error'}`}>
            <h3>
              {allTestsPassed ? '✅ HỆ THỐNG HOẠT ĐỘNG HOÀN CHỈNH' : '❌ CÓ LỖI KẾT NỐI'}
            </h3>
          </div>

          <div className="test-steps">
            <div className={`test-step ${results.backend.success ? 'success' : 'error'}`}>
              <h4>1. Kết Nối Backend</h4>
              <p>{results.backend.message}</p>
            </div>

            <div className={`test-step ${results.database.success ? 'success' : 'error'}`}>
              <h4>2. Kết Nối Database</h4>
              <p>{results.database.message}</p>
            </div>

            <div className={`test-step ${results.api.success ? 'success' : 'error'}`}>
              <h4>3. Truy Vấn Dữ Liệu</h4>
              <p>{results.api.message}</p>
            </div>
          </div>

          {results.data && (
            <div className="test-data">
              <h4>📊 Dữ Liệu Nhận Được</h4>
              
              <div className="data-section">
                <h5>📚 Books Endpoint</h5>
                <div className="data-item">
                  <strong>Status:</strong> {results.data.books.length > 0 ? 'Có dữ liệu' : 'Chưa có dữ liệu'}
                </div>
              </div>

              <div className="data-section">
                <h5>👥 Users Endpoint</h5>
                <div className="data-item">
                  <strong>Status:</strong> {results.data.users.length > 0 ? 'Có dữ liệu' : 'Chưa có dữ liệu'}
                </div>
              </div>

              <div className="data-section">
                <h5>🗄️ Database Info</h5>
                <div className="data-grid">
                  {results.data.databaseInfo && Object.entries(results.data.databaseInfo).map(([key, value]) => (
                    <div key={key} className="data-item">
                      <strong>{key}:</strong> {JSON.stringify(value)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {allTestsPassed && (
            <AlertMessage type="success" className="success-message">
              🎉 Tuyệt vời! Frontend đã kết nối hoàn toàn với Backend và Database SQL Server!
            </AlertMessage>
          )}
        </div>
      )}
    </div>
  );
};

export default TestConnection;