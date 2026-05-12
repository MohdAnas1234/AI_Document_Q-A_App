import { useState } from "react"
import axios from "axios"
import ReactPlayer from "react-player"

function App() {

  const [file, setFile] = useState(null)
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const [fileName, setFileName] = useState("")
  const [fileUrl, setFileUrl] = useState("")

  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")

  const [summary, setSummary] = useState("")

  const [keyword, setKeyword] = useState("")
  const [timestamp, setTimestamp] = useState(null)
  const [timestampText, setTimestampText] = useState("")

  const uploadFile = async () => {

    if (!file) {
      alert("Please select a file")
      return
    }

    setLoading(true)

    const formData = new FormData()

    formData.append("file", file)

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/upload",
        formData
      )

      setMessage(response.data.message)

      setFileName(response.data.filename)

      setFileUrl(response.data.file_url)

    } catch (error) {

      setMessage("Upload failed")

    }

    setLoading(false)
  }

  const askQuestion = async () => {

    const response = await axios.post(
      `http://127.0.0.1:8000/chat?file_name=${fileName}&question=${question}`
    )

    setAnswer(response.data.answer)
  }

  const getSummary = async () => {

    const response = await axios.get(
      `http://127.0.0.1:8000/summary?file_name=${fileName}`
    )

    setSummary(response.data.summary)
  }

  const searchTimestamp = async () => {

    const response = await axios.get(
      `http://127.0.0.1:8000/timestamp?file_name=${fileName}&keyword=${keyword}`
    )

    setTimestamp(response.data.timestamp)

    setTimestampText(response.data.text)
  }

  return (

    <div className="min-h-screen bg-slate-950 flex justify-center items-center p-6">

      <div className="bg-slate-900 w-full max-w-3xl rounded-2xl shadow-2xl p-8">

        <h1 className="text-4xl font-bold text-white text-center mb-3">
          AI Document & Multimedia Q&A
        </h1>

        <p className="text-slate-400 text-center mb-8">
          Upload PDF, Audio or Video Files
        </p>

        <div className="space-y-4">

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full bg-slate-800 text-white p-3 rounded-xl border border-slate-700"
          />

          <button
            onClick={uploadFile}
            className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white py-3 rounded-xl font-semibold"
          >
            {loading ? "Uploading..." : "Upload File"}
          </button>

          {message && (
            <div className="bg-emerald-600 text-white text-center py-3 rounded-xl">
              {message}
            </div>
          )}

        </div>

        {fileUrl && (

          <div className="mt-8">

            <ReactPlayer
             url={fileUrl}
            controls
            width="100%"
            playing={false}
            config={{
              file: {
                attributes: {
                controlsList: "nodownload"
                      }
                  }
                }}
  onReady={(player) => {
    if (timestamp) {
      player.seekTo(timestamp)
    }
  }}
/>

          </div>

        )}

        <div className="mt-10 space-y-4">

          <input
            type="text"
            placeholder="Ask question from uploaded file..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full bg-slate-800 text-white p-3 rounded-xl border border-slate-700"
          />

          <button
            onClick={askQuestion}
            className="w-full bg-violet-600 hover:bg-violet-700 transition-all duration-300 text-white py-3 rounded-xl font-semibold"
          >
            Ask AI
          </button>

          <button
            onClick={getSummary}
            className="w-full bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 text-white py-3 rounded-xl font-semibold"
          >
            Generate Summary
          </button>

        </div>

        <div className="mt-10 space-y-4">

          <input
            type="text"
            placeholder="Search keyword in audio/video..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full bg-slate-800 text-white p-3 rounded-xl border border-slate-700"
          />

          <button
            onClick={searchTimestamp}
            className="w-full bg-orange-600 hover:bg-orange-700 transition-all duration-300 text-white py-3 rounded-xl font-semibold"
          >
            Find Timestamp
          </button>

        </div>

        {timestamp && (

          <div className="mt-8 bg-slate-800 rounded-2xl p-6 border border-slate-700">

            <h2 className="text-2xl font-semibold text-white mb-3">
              Timestamp Result
            </h2>

            <p className="text-orange-400 font-bold">
              Timestamp: {timestamp} sec
            </p>

            <p className="text-slate-300 mt-3">
              {timestampText}
            </p>

          </div>

        )}

        {answer && (

          <div className="mt-8 bg-slate-800 rounded-2xl p-6 border border-slate-700">

            <h2 className="text-2xl font-semibold text-white mb-3">
              AI Response
            </h2>

            <p className="text-slate-300 leading-7">
              {answer}
            </p>

          </div>

        )}

        {summary && (

          <div className="mt-8 bg-slate-800 rounded-2xl p-6 border border-slate-700">

            <h2 className="text-2xl font-semibold text-white mb-3">
              Document Summary
            </h2>

            <p className="text-slate-300 leading-7 whitespace-pre-line">
              {summary}
            </p>

          </div>

        )}

      </div>

    </div>
  )
}

export default App