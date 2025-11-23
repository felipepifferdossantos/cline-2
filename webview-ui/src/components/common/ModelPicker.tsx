import { VSCodeDropdown, VSCodeOption } from "@vscode/webview-ui-toolkit/react"
import React from "react"
import { ModelInfo } from "@shared/api"

interface ModelPickerProps {
	models: Record<string, ModelInfo>
	selectedModelId: string
	onModelChange: (modelId: string) => void
	defaultModelId: string
}

const ModelPicker = ({ models, selectedModelId, onModelChange, defaultModelId }: ModelPickerProps) => {
	return (
		<div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
			<label htmlFor="model-picker">
				<span style={{ fontWeight: 500 }}>Model</span>
			</label>
			<VSCodeDropdown
				id="model-picker"
				value={selectedModelId || defaultModelId}
				onInput={(e: any) => onModelChange(e.target.value)}
				style={{ width: "100%" }}
			>
				{Object.keys(models).map((modelId) => (
					<VSCodeOption key={modelId} value={modelId}>
						{modelId}
					</VSCodeOption>
				))}
			</VSCodeDropdown>
		</div>
	)
}

export default ModelPicker
