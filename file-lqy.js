import React, { useState } from 'react';
import jsPDF from 'jspdf';

const CredentialFetcher = () => {
  const [url, setUrl] = useState('');
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCredentials = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/credentials?url=${encodeURIComponent(url)}`);
      const data = await response.json();
      setCredentials(data);
    } catch (error) {
      console.error('Error fetching credentials:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text('Login Credentials', 10, 10);
    let yOffset = 20;
    credentials.forEach((cred, index) => {
      doc.text(`Username: ${cred.username}`, 10, yOffset);
      doc.text(`Password: ${cred.password}`, 10, yOffset + 10);
      yOffset += 20;
    });
    doc.save('credentials.pdf');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Credential Fetcher</h1>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded mb-4"
          placeholder="Enter website URL"
        />
        <button
          onClick={fetchCredentials}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          disabled={loading}
        >
          {loading ? 'Fetching...' : 'Fetch Credentials'}
        </button>
        {credentials.length > 0 && (
          <div className="mt-4">
            <h2 className="text-xl font-semibold mb-2">Credentials:</h2>
            <ul>
              {credentials.map((cred, index) => (
                <li key={index} className="p-2 border-b border-gray-200">
                  <strong>Username:</strong> {cred.username} <br />
                  <strong>Password:</strong> {cred.password}
                </li>
              ))}
            </ul>
            <button
              onClick={downloadPDF}
              className="mt-4 bg-green-500 text-white p-2 rounded hover:bg-green-600"
            >
              Download as PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CredentialFetcher;