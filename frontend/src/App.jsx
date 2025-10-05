// Project/frontend/src/App.jsx

import React, { useState, useEffect } from 'react';
import InputPanel from './components/InputPanel';
import LiveDemoFeed from './components/LiveDemoFeed';

// Define the FastAPI Base URL
const API_BASE_URL = 'http://localhost:8000'; 

function App() {
    // --- New Theme State ---
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    
    // --- Existing States ---
    const [imageFile, setImageFile] = useState(null);
    const [textInput, setTextInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState(null); 

    // Effect to update localStorage whenever the theme changes
    useEffect(() => {
        localStorage.setItem('theme', theme);
        document.documentElement.className = theme; // Apply class to the <html> tag
    }, [theme]);
    
    // Theme Toggle Function
    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    const handleAnalyze = async () => {
        setAnalysisResult('loading'); 
        setIsLoading(true);

        let endpoint = '';
        let data;
        let headers = {};

        // 1. Determine Endpoint and Data Format
        if (imageFile) {
            endpoint = textInput.trim() ? '/predict-meme' : '/predict-image';
            data = new FormData();
            data.append('file', imageFile);
            if (textInput.trim()) {
                data.append('text', textInput.trim()); 
            }
        } else {
            endpoint = '/predict-text';
            data = JSON.stringify({ text: textInput.trim() });
            headers = { 'Content-Type': 'application/json' };
        }

        // 2. Fetch Request
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'POST',
                headers: headers,
                body: data,
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => null); // Gracefully handle non-JSON errors
                throw new Error(errorData?.detail || `API Error: ${response.statusText}`);
            }

            const result = await response.json();
            setAnalysisResult(result);
            // Clear inputs on success for better UX
            setImageFile(null);
            setTextInput('');
            
        } catch (error) {
            console.error('Analysis failed:', error);
            setAnalysisResult({ 
                error: true, 
                message: `Error connecting to API: ${error.message}. Check if your FastAPI server is running on ${API_BASE_URL}.` 
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container">
            <header className="header">
                <div className="header-content">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <img src="/logo.png.jpg" alt="Kindnet Logo" style={{ height: '70px', width: '70px', borderRadius: '30%'}} />
                       <h1> KINDNET </h1>
                       </div>
                    {/* Theme Toggle Button */}
                    <button 
                        onClick={toggleTheme} 
                        className="theme-toggle-button"
                    >
                        {theme === 'light' ? '☀ Switch to Dark' : '🌙 Switch to Light'}
                    </button>
                </div>
               
            </header>

            <main className="main-content">
                <InputPanel
                    imageFile={imageFile}
                    setImageFile={setImageFile}
                    textInput={textInput}
                    setTextInput={setTextInput}
                    handleAnalyze={handleAnalyze}
                    isLoading={isLoading}
                />
                <LiveDemoFeed result={analysisResult} />
            </main>
            
            
            
            
        </div>
    );
}

export default App;
