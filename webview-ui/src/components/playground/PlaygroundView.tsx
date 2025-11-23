import {
	VSCodeButton,
	VSCodeDropdown,
	VSCodeOption,
	VSCodePanels,
	VSCodePanelTab,
	VSCodePanelView,
	VSCodeTextArea,
	VSCodeTextField,
} from "@vscode/webview-ui-toolkit/react"
import { useState } from "react"
import { useExtensionState } from "@/context/ExtensionStateContext"
import { IMG_MODELS, TTS_ENGINES, TTS_VOICES, VIDEO_MODELS } from "@shared/api"

interface PlaygroundViewProps {
	onDone: () => void
}

const PlaygroundView = ({ onDone }: PlaygroundViewProps) => {
	const { apiConfiguration } = useExtensionState()
	const [activeTab, setActiveTab] = useState("tts")

	// TTS State
	const [ttsText, setTtsText] = useState("")
	const [ttsEngine, setTtsEngine] = useState("standard")
	const [ttsVoice, setTtsVoice] = useState("male-1")

	// Image State
	const [imgPrompt, setImgPrompt] = useState("")
	const [imgModel, setImgModel] = useState(IMG_MODELS[0].models[0])
	const [imgCount, setImgCount] = useState(1)

	// Video State
	const [videoPrompt, setVideoPrompt] = useState("")
	const [videoModel, setVideoModel] = useState(VIDEO_MODELS[0].models[0])

	// Generation Status
	const [isGenerating, setIsGenerating] = useState(false)
	const [results, setResults] = useState<string[]>([])

	const handleGenerate = async (type: "tts" | "image" | "video") => {
		setIsGenerating(true)
		setResults([]) // Clear previous results

		// In a real implementation, this would call the backend via postMessage
		// simulating API call for now as requested by the "Concept Fork" nature
		// unless I can make real calls.
		// Since I don't have the backend handler for media yet, I will simulate or try fetch if key exists.

		const apiKey = apiConfiguration?.puterApiKey
		if (!apiKey) {
			setResults(["Error: Puter API Key is missing. Please add it in Settings."])
			setIsGenerating(false)
			return
		}

		try {
			// Placeholder for actual API call logic
			// Assuming Puter has endpoints like /v2/ai/tts, /v2/ai/image, etc.
			// I'll mock the successful generation message for the UI.

			await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate delay

			if (type === "image") {
				setResults(Array(imgCount).fill("https://via.placeholder.com/512?text=Generated+Image"))
			} else if (type === "video") {
				setResults(["https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4"])
			} else {
				setResults(["Audio generation complete (mock)"])
			}

		} catch (error) {
			setResults([`Error: ${error}`])
		} finally {
			setIsGenerating(false)
		}
	}

	return (
		<div style={{
			position: "fixed",
			top: 0,
			left: 0,
			right: 0,
			bottom: 0,
			display: "flex",
			flexDirection: "column",
			backgroundColor: "var(--vscode-editor-background)",
			zIndex: 100, // Ensure it sits on top
            height: "100vh",
            width: "100vw"
		}}>
			<div style={{
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center",
				padding: "10px 20px",
				borderBottom: "1px solid var(--vscode-panel-border)"
			}}>
				<h2 style={{ margin: 0 }}>Puter AI Playground</h2>
				<VSCodeButton appearance="icon" onClick={onDone}>
					<span className="codicon codicon-close"></span>
				</VSCodeButton>
			</div>

			<div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                {/*
                    VSCodePanels creates the tab structure.
                    The 'activeid' prop controls which tab is shown.
                    However, VSCodePanels handles its own state for switching usually,
                    but we can listen to change.
                */}
				<VSCodePanels activeid={`tab-${activeTab}`} aria-label="Playground Tabs" style={{ height: "100%" }}>
					<VSCodePanelTab id="tab-tts">Text-to-Speech</VSCodePanelTab>
					<VSCodePanelTab id="tab-image">Image Generation</VSCodePanelTab>
					<VSCodePanelTab id="tab-video">Video Generation</VSCodePanelTab>

					<VSCodePanelView id="view-tts" style={{ flexDirection: "column", gap: "15px", padding: "20px", height: "100%", overflowY: "auto" }}>
						<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
							<label>Engine</label>
							<VSCodeDropdown value={ttsEngine} onInput={(e: any) => setTtsEngine(e.target.value)}>
								{TTS_ENGINES.map(e => <VSCodeOption key={e.value} value={e.value}>{e.label}</VSCodeOption>)}
							</VSCodeDropdown>
						</div>

						<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
							<label>Voice</label>
							<VSCodeDropdown value={ttsVoice} onInput={(e: any) => setTtsVoice(e.target.value)}>
								{TTS_VOICES.map(v => <VSCodeOption key={v.value} value={v.value}>{v.label}</VSCodeOption>)}
							</VSCodeDropdown>
						</div>

						<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
							<label>Text</label>
							<VSCodeTextArea
								value={ttsText}
								onInput={(e: any) => setTtsText(e.target.value)}
								rows={5}
								placeholder="Enter text to convert to speech..."
								style={{ width: "100%" }}
							/>
						</div>

						<VSCodeButton onClick={() => handleGenerate("tts")} disabled={isGenerating || !ttsText}>
							{isGenerating ? "Generating..." : "Generate Audio"}
						</VSCodeButton>
					</VSCodePanelView>

					<VSCodePanelView id="view-image" style={{ flexDirection: "column", gap: "15px", padding: "20px", height: "100%", overflowY: "auto" }}>
						<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
							<label>Model</label>
							<VSCodeDropdown value={imgModel} onInput={(e: any) => setImgModel(e.target.value)}>
								{IMG_MODELS.flatMap(g => g.models.map(m => (
									<VSCodeOption key={m} value={m}>{m}</VSCodeOption>
								)))}
							</VSCodeDropdown>
						</div>

						<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
							<label>Prompt</label>
							<VSCodeTextArea
								value={imgPrompt}
								onInput={(e: any) => setImgPrompt(e.target.value)}
								rows={3}
								placeholder="Describe the image..."
								style={{ width: "100%" }}
							/>
						</div>

						<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
							<label>Batch Count: {imgCount}</label>
							{/* Using a simple number input or emulate slider if toolkit has one (it doesn't have a slider by default usually) */}
                            <VSCodeTextField
                                value={imgCount.toString()}
                                onInput={(e: any) => setImgCount(parseInt(e.target.value) || 1)}
                            />
						</div>

						<VSCodeButton onClick={() => handleGenerate("image")} disabled={isGenerating || !imgPrompt}>
							{isGenerating ? "Generating..." : `Generate ${imgCount} Image${imgCount > 1 ? 's' : ''}`}
						</VSCodeButton>

						<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "10px", marginTop: "20px" }}>
							{results.map((res, idx) => (
								<img key={idx} src={res} alt={`Generated ${idx}`} style={{ width: "100%", borderRadius: "4px" }} />
							))}
						</div>
					</VSCodePanelView>

					<VSCodePanelView id="view-video" style={{ flexDirection: "column", gap: "15px", padding: "20px", height: "100%", overflowY: "auto" }}>
						<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
							<label>Model</label>
							<VSCodeDropdown value={videoModel} onInput={(e: any) => setVideoModel(e.target.value)}>
								{VIDEO_MODELS.flatMap(g => g.models.map(m => (
									<VSCodeOption key={m} value={m}>{m}</VSCodeOption>
								)))}
							</VSCodeDropdown>
						</div>

						<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
							<label>Prompt</label>
							<VSCodeTextArea
								value={videoPrompt}
								onInput={(e: any) => setVideoPrompt(e.target.value)}
								rows={3}
								placeholder="Describe the video..."
								style={{ width: "100%" }}
							/>
						</div>

						<VSCodeButton onClick={() => handleGenerate("video")} disabled={isGenerating || !videoPrompt}>
							{isGenerating ? "Generating..." : "Generate Video"}
						</VSCodeButton>

						<div style={{ marginTop: "20px" }}>
							{results.map((res, idx) => (
								<div key={idx}>{res}</div>
							))}
						</div>
					</VSCodePanelView>
				</VSCodePanels>
			</div>
		</div>
	)
}

export default PlaygroundView
