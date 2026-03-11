import { useRef, useState } from 'react'
import './App.css'  

function App() {
  const [screen, setScreen] = useState<number>(1)
  const [isReady, setIsClickable] = useState<boolean>(false)

  const [file, setFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const ButtonClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0])
      setIsClickable(true)
    }
  }

  return (
    <>
    {screen === 1 && (
      <>
    <div className="Container">
      <h1>Fix Your Budgeting!</h1>
      {!file &&(
      <input
        type="file"
        accept=".pdf,.png,.jpg"
        ref={fileInputRef}
        onChange={handleFileUpload}
        style={{ display: "none" }}
      />
      )}
      {!file&&(
      <button className="uploadButton" onClick={ButtonClick}>
        Upload File
        </button>
      )}

      {file && file.type.startsWith("image/") && (
        <img
          src={URL.createObjectURL(file)}
          alt="Uploaded preview"
          className="previewImage"
        />
      )}
            
    </div>
        <button className="Analyze" disabled={!isReady} onClick={() => setScreen(2)}>
          Analyze Your Report
        </button>     
    </>
    )}  
    {screen === 2 && (
      <div className="analysisPage">
        <h1>Analysis Screen</h1>
        <p>Your report is being analyzed...</p>
      </div>
    )}
  </>
)
}
export default App
