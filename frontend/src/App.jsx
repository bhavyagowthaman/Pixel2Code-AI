
import { useState } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [image, setImage] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [generated, setGenerated] = useState(false)
  const [activeTab, setActiveTab] = useState('HTML')
  const [previewDevice, setPreviewDevice] = useState('desktop')
  const [generatedCode, setGeneratedCode] = useState({
    HTML: '',
    CSS: '',
    React: ''
  })

  const menuItems = [
    { name: 'Dashboard', icon: '⌂' },
    { name: 'Upload Design', icon: '＋' },
    { name: 'Image Analysis', icon: '◈' },
    { name: 'Code Studio', icon: '</>' },
    { name: 'Live Preview', icon: '▣' },
    { name: 'Downloads', icon: '↓' }
  ]

  // Handles uploaded image and backend analysis
  const handleImage = async (file) => {
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.')
      return
    }

    setImage(URL.createObjectURL(file))
    setImageFile(file)
    setAnalysis(null)
    setGenerated(false)
    setError('')
    setLoading(true)

    const formData = new FormData()
    formData.append('image', file)

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000'}/upload`, {
        method: 'POST',
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Image upload failed.')
      }

      if (!data.analysis) {
        throw new Error('Analysis data was not received from backend.')
      }

      setAnalysis(data.analysis)
      setActivePage('Image Analysis')
    } catch (err) {
      setError(err.message || 'Unable to connect to backend.')
    } finally {
      setLoading(false)
    }
  }

  // Safely handles both string and object colour formats
  const getColorValue = (item) => {
    if (typeof item === 'string') return item
    if (item && typeof item === 'object') return item.color || '#9270ff'
    return '#9270ff'
  }

  const getColorPercentage = (item) => {
    if (item && typeof item === 'object') {
      return item.percentage ?? null
    }
    return null
  }

  // Generate HTML, CSS and React code
  const generateCode = () => {
    if (!analysis) {
      setError('Upload and analyse a design image first.')
      setActivePage('Upload Design')
      return
    }

    const colors = analysis.dominant_colors || []
    const primary = getColorValue(colors[0])
    const secondary = getColorValue(colors[1])

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated UI</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <nav class="navbar">
    <h2>My Website</h2>
    <div class="nav-links">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>

  <main class="hero" id="home">
    <p class="tagline">DESIGNED WITH UI2CODE</p>
    <h1>Welcome to My Website</h1>
    <p>Turn your creative ideas into beautiful digital experiences.</p>
    <button>Get Started</button>
  </main>

  <section class="features" id="about">
    <article class="feature-card">
      <h3>Creative Design</h3>
      <p>Build clean and attractive user interfaces.</p>
    </article>
    <article class="feature-card">
      <h3>Responsive Layout</h3>
      <p>Enjoy a smooth experience across devices.</p>
    </article>
    <article class="feature-card">
      <h3>Easy Experience</h3>
      <p>Simple layouts with clear navigation.</p>
    </article>
  </section>
  <section class="contact" id="contact">
    <h2>Contact Us</h2>
    <p>Have a project in mind? Let's connect!</p>
    <p>Email: hello@mywebsite.com</p>
    <button>Get in Touch</button>
  </section>
</body>
</html>`
    const css = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f7f7fb;
  color: #202033;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 8%;
  background: white;
}

.navbar h2 {
  color: ${primary};
}

.nav-links {
  display: flex;
  gap: 25px;
}

.nav-links a {
  color: #444;
  text-decoration: none;
}

.hero {
  text-align: center;
  padding: 100px 20px;
  background: linear-gradient(135deg, ${primary}, ${secondary});
  color: white;
}

.tagline {
  letter-spacing: 3px;
  font-size: 12px;
  margin-bottom: 18px;
}

.hero h1 {
  font-size: 42px;
  margin-bottom: 18px;
}

.hero p {
  margin-bottom: 25px;
}

button {
  border: none;
  border-radius: 25px;
  padding: 13px 28px;
  background: white;
  color: ${primary};
  font-weight: bold;
  cursor: pointer;
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  padding: 55px 8%;
}

.feature-card {
  background: white;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 8px 25px #20203312;
}

.feature-card h3 {
  margin-bottom: 12px;
}

@media (max-width: 700px) {
  .navbar {
    flex-direction: column;
    gap: 15px;
  }

  .features {
    grid-template-columns: 1fr;
  }

  .hero h1 {
    font-size: 30px;
  }
}`

    const react = `import React from 'react'
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>My Website</h2>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      <main className="hero">
        <p className="tagline">DESIGNED WITH UI2CODE</p>
        <h1>Welcome to My Website</h1>
        <p>Turn your creative ideas into beautiful digital experiences.</p>
        <button>Get Started</button>
      </main>

      <section className="features">
        <article className="feature-card">
          <h3>Creative Design</h3>
          <p>Build clean and attractive user interfaces.</p>
        </article>
        <article className="feature-card">
          <h3>Responsive Layout</h3>
          <p>Enjoy a smooth experience across devices.</p>
        </article>
        <article className="feature-card">
          <h3>Easy Experience</h3>
          <p>Simple layouts with clear navigation.</p>
        </article>
      </section>
    </div>
  )
}

export default App`

    setGeneratedCode({ HTML: html, CSS: css, React: react })
    setGenerated(true)
    setActiveTab('HTML')
    setError('')
    setActivePage('Code Studio')
  }

  // Download selected code
  const downloadCode = () => {
    if (!generated) return

    const fileDetails = {
      HTML: { content: generatedCode.HTML, filename: 'index.html' },
      CSS: { content: generatedCode.CSS, filename: 'style.css' },
      React: { content: generatedCode.React, filename: 'GeneratedUI.jsx' }
    }

    const selected = fileDetails[activeTab]
    const blob = new Blob([selected.content], {
      type: 'text/plain;charset=utf-8'
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = selected.filename
    link.click()
    URL.revokeObjectURL(url)
  }

  const previewDocument = `<!DOCTYPE html>
<html>
<head>
  <style>${generatedCode.CSS}</style>
</head>
<body>
  ${generatedCode.HTML
    .replace(/^[\s\S]*?<body>/i, '')
    .replace(/<\/body>[\s\S]*$/i, '')}
</body>
</html>`

  // Dashboard
  const renderDashboard = () => (
    <section className="page-content dashboard-page">
      <div className="welcome-banner">
        <div className="welcome-text">
          <span className="eyebrow">AI-POWERED DESIGN WORKSPACE</span>
          <h1>Welcome to <span>UI2CODE</span></h1>
          <p>Transform your UI designs into code with a smarter, simpler workflow.</p>
          <button className="primary-btn" onClick={() => setActivePage('Upload Design')}>
            Start Creating <span>→</span>
          </button>
        </div>

        <div className="welcome-art">
          <div className="art-circle circle-one"></div>
          <div className="art-circle circle-two"></div>
          <div className="art-window">
            <div className="window-dots"><i></i><i></i><i></i></div>
            <div className="art-line line-large"></div>
            <div className="art-line"></div>
            <div className="art-blocks"><i></i><i></i><i></i></div>
            <div className="art-footer"></div>
          </div>
          <div className="floating-code">&lt;/&gt;</div>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>
          <h2>Explore Features</h2>
        </div>
        <p>Choose a module to get started.</p>
      </div>

      <div className="feature-grid">
        {menuItems.slice(1).map((item, index) => (
          <button
            className={`dashboard-card card-${index + 1}`}
            key={item.name}
            onClick={() => setActivePage(item.name)}
          >
            <span className="feature-icon">{item.icon}</span>
            <span className="feature-title">{item.name}</span>
            <span className="feature-description">
              {[
                'Upload your screenshot or design image.',
                'View the detected image properties.',
                'Generate HTML, CSS and React code.',
                'See your generated design in action.',
                'Download your generated code files.'
              ][index]}
            </span>
            <span className="card-arrow">↗</span>
          </button>
        ))}
      </div>

      <div className="dashboard-bottom">
        <div>
          <span className="eyebrow">PROJECT STATUS</span>
          <h3>{image ? 'Design uploaded' : 'Your workspace is ready'}</h3>
          <p>{image ? 'Continue to analyse your design or generate code.' : 'Upload a design to begin your UI conversion workflow.'}</p>
        </div>
        <button
          className="outline-btn"
          onClick={() => setActivePage(image ? 'Image Analysis' : 'Upload Design')}
        >
          {image ? 'View Analysis' : 'Upload a Design'} →
        </button>
      </div>
    </section>
  )

  // Upload Design
  const renderUpload = () => (
    <section className="page-content">
      <div className="page-heading">
        <span className="eyebrow">MODULE 01</span>
        <h1>Upload Your Design</h1>
        <p>Choose a UI screenshot or design image to begin the conversion process.</p>
      </div>

      <div className="upload-layout">
        <div className="upload-panel">
          <label className="upload-dropzone" htmlFor="design-upload">
            <span className="upload-symbol">↑</span>
            <h2>Drop your design here</h2>
            <p>or click to browse files</p>
            <span className="browse-btn">Choose Image</span>
            <small>Supported formats: PNG, JPG, JPEG, WEBP</small>
          </label>

          <input
            id="design-upload"
            type="file"
            accept="image/*"
            onChange={(event) => handleImage(event.target.files[0])}
            hidden
          />

          {loading && <p className="status-message">Uploading and analysing your image...</p>}
          {error && <p className="error-message">{error}</p>}
        </div>

        {image && (
          <div className="image-preview-panel">
            <h3>Selected Design</h3>
            <img src={image} alt="Uploaded UI design" />
            <p>{imageFile?.name}</p>
            {analysis && <span className="success-message">✓ Upload and analysis completed</span>}
          </div>
        )}
      </div>
    </section>
  )

  // Image Analysis
  const renderAnalysis = () => (
    <section className="page-content">
      <div className="page-heading">
        <span className="eyebrow">MODULE 02</span>
        <h1>Image Analysis</h1>
        <p>Review the basic properties detected from your uploaded design.</p>
      </div>

      {!analysis ? (
        <div className="empty-state">
          <span className="empty-icon">◈</span>
          <h2>No design analysed yet</h2>
          <p>Upload an image first to view its analysis details.</p>
          <button className="primary-btn" onClick={() => setActivePage('Upload Design')}>
            Go to Upload →
          </button>
        </div>
      ) : (
        <div className="analysis-layout">
          <div className="analysis-image">
            <img src={image} alt="Analysed design" />
          </div>

          <div className="analysis-details">
            <div className="analysis-card">
              <span>Image Width</span>
              <strong>{analysis.width} px</strong>
            </div>

            <div className="analysis-card">
              <span>Image Height</span>
              <strong>{analysis.height} px</strong>
            </div>

            <div className="analysis-card">
              <span>Image Format</span>
              <strong>{analysis.format}</strong>
            </div>

            <div className="analysis-card">
              <span>Layout Type</span>
              <strong>{analysis.layout}</strong>
            </div>

            <div className="analysis-card">
              <span>Theme</span>
              <strong>{analysis.theme}</strong>
            </div>

            <div className="analysis-card">
              <span>Brightness</span>
              <strong>{analysis.brightness}</strong>
            </div>

            <div className="color-card">
              <span>Dominant Colours</span>

              <div className="color-list">
                {(analysis.dominant_colors || []).map((item, index) => {
                  const color = getColorValue(item)
                  const percentage = getColorPercentage(item)

                  return (
                    <div className="color-item" key={`${color}-${index}`}>
                      <i style={{ backgroundColor: color }}></i>
                      <small>
                        {color}
                        {percentage !== null && ` (${percentage}%)`}
                      </small>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )

  // Code Studio
  const renderCodeStudio = () => (
    <section className="page-content">
      <div className="page-heading">
        <span className="eyebrow">MODULE 03</span>
        <h1>Code Studio</h1>
        <p>Generate and view the HTML, CSS and React output for your design.</p>
      </div>

      {!generated ? (
        <div className="empty-state">
          <span className="empty-icon">&lt;/&gt;</span>
          <h2>Ready to generate code?</h2>
          <p>
            {analysis
              ? 'Your image is analysed. Generate the code to continue.'
              : 'Upload and analyse a design image before generating code.'}
          </p>
          <button
            className="primary-btn"
            onClick={analysis ? generateCode : () => setActivePage('Upload Design')}
          >
            {analysis ? 'Generate Code →' : 'Upload Design →'}
          </button>
        </div>
      ) : (
        <div className="code-workspace">
          <div className="code-toolbar">
            <div className="code-tabs">
              {['HTML', 'CSS', 'React'].map((tab) => (
                <button
                  key={tab}
                  className={activeTab === tab ? 'code-tab active' : 'code-tab'}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button className="outline-btn" onClick={downloadCode}>
              ↓ Download {activeTab}
            </button>
          </div>

<div className="editor-wrapper">
  <div className="editor-heading">
    <span>✦ Edit Your Code</span>
    <small>Changes are saved automatically</small>
  </div>

  <textarea
    className="code-editor"
    value={generatedCode[activeTab]}
    onChange={(event) =>
      setGeneratedCode((previous) => ({
        ...previous,
        [activeTab]: event.target.value
      }))
    }
    spellCheck={false}
    placeholder="Your generated code will appear here..."
  />
</div>


          <button className="primary-btn regenerate-btn" onClick={generateCode}>
            Regenerate Code
          </button>
        </div>
      )}
    </section>
  )

  // Live Preview
  
const renderPreview = () => (
  <section className="page-content">
    <div className="page-heading">
      <span className="eyebrow">MODULE 04</span>
      <h1>Design Comparison Studio</h1>
      <p>Compare your uploaded design with the generated website.</p>
    </div>

    {!generated ? (
      <div className="empty-state">
        <span className="empty-icon">▣</span>
        <h2>No generated preview yet</h2>
        <p>Upload your design and generate code first.</p>
        <button
          className="primary-btn"
          onClick={() => setActivePage(analysis ? 'Code Studio' : 'Upload Design')}
        >
          {analysis ? 'Open Code Studio →' : 'Upload Design →'}
        </button>
      </div>
    ) : (
      <div className="comparison-studio">
        <div className="comparison-toolbar">
          <h3>Responsive Preview</h3>
          <div className="device-controls">
            {['desktop', 'tablet', 'mobile'].map((device) => (
              <button
                key={device}
                className={previewDevice === device ? 'device-btn active' : 'device-btn'}
                onClick={() => setPreviewDevice(device)}
              >
                {device.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="comparison-grid">
          <div className="comparison-card">
            <h3>01. Original Design</h3>
            <div className="original-preview">
              {image ? (
                <img src={image} alt="Original uploaded design" />
              ) : <p>No image uploaded</p>}
            </div>
            <p className="comparison-caption">Uploaded screenshot</p>
          </div>

          <div className="comparison-card">
            <h3>02. Generated Output</h3>
            <div className="generated-preview">
              <div className="preview-topbar">
                <i></i><i></i><i></i>
                <span>UI2CODE Preview</span>
              </div>
              <div className={`responsive-frame ${previewDevice}`}>
                <iframe
                  title="Generated UI Preview"
                  srcDoc={previewDocument}
                />
              </div>
            </div>
            <p className="comparison-caption">
              {previewDevice} preview
            </p>
          </div>
        </div>

        <div className="comparison-footer">
          <div>
            <h3>Modify your generated code</h3>
            <p>View or download your HTML, CSS and React code.</p>
          </div>
          <button
            className="primary-btn"
            onClick={() => setActivePage('Code Studio')}
          >
            Open Code Studio →
          </button>
        </div>
      </div>
    )}
  </section>
)


  // Downloads
  const renderDownloads = () => (
    <section className="page-content">
      <div className="page-heading">
        <span className="eyebrow">MODULE 05</span>
        <h1>Downloads</h1>
        <p>Download the generated code files to your computer.</p>
      </div>

      {!generated ? (
        <div className="empty-state">
          <span className="empty-icon">↓</span>
          <h2>No generated files yet</h2>
          <p>Generate code in Code Studio before downloading.</p>
          <button className="primary-btn" onClick={() => setActivePage('Code Studio')}>
            Open Code Studio →
          </button>
        </div>
      ) : (
        <div className="download-grid">
          {[
            { tab: 'HTML', file: 'index.html', icon: '🌐' },
            { tab: 'CSS', file: 'style.css', icon: '🎨' },
            { tab: 'React', file: 'GeneratedUI.jsx', icon: '⚛' }
          ].map((item) => (
            <div className="download-card" key={item.tab}>
              <span className="download-icon">{item.icon}</span>
              <h3>{item.file}</h3>
              <p>{item.tab} source file</p>
              <button
                className="outline-btn"
                onClick={() => {
                  const blob = new Blob([generatedCode[item.tab]], {
                    type: 'text/plain;charset=utf-8'
                  })
                  const url = URL.createObjectURL(blob)
                  const link = document.createElement('a')
                  link.href = url
                  link.download = item.file
                  link.click()
                  URL.revokeObjectURL(url)
                }}
              >
                ↓ Download
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  )

  const pageRenderers = {
    Dashboard: renderDashboard,
    'Upload Design': renderUpload,
    'Image Analysis': renderAnalysis,
    'Code Studio': renderCodeStudio,
    'Live Preview': renderPreview,
    Downloads: renderDownloads
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">U</div>
          <div>
            <h2>UI2CODE</h2>
            <span>DESIGN TO CODE</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={activePage === item.name ? 'nav-item active' : 'nav-item'}
              onClick={() => {
                setActivePage(item.name)
                setError('')
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
              {activePage === item.name && <i className="active-indicator"></i>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-status">
            <span></span> Workspace Ready
          </div>
          <p>AI-Based UI Design Converter</p>
          <small>Version 1.0</small>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace /</span>
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-right">
            <span className="topbar-status"><i></i> System Online</span>
            <div className="profile-avatar">U</div>
          </div>
        </header>

        {pageRenderers[activePage]()}
      </main>
    </div>
  )
}

export default App
