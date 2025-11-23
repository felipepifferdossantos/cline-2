import {
	VSCodeButton,
	VSCodeTextField,
} from "@vscode/webview-ui-toolkit/react"
import { useEffect } from "react"
import { useExtensionState } from "@/context/ExtensionStateContext"
import { puterDefaultModelId, puterModels, type PuterModelId } from "@shared/api"
import ModelPicker from "../../common/ModelPicker"
import { useApiConfigurationHandlers } from "../utils/useApiConfigurationHandlers"
import { UiServiceClient } from "@/services/grpc-client"
import { StringRequest } from "@shared/proto/cline/common"

interface PuterProviderProps {
	isPopup?: boolean
	showModelOptions: boolean
	currentMode: "plan" | "act"
}

export const PuterProvider = ({ isPopup, showModelOptions, currentMode }: PuterProviderProps) => {
	const { apiConfiguration } = useExtensionState()
	const { handleFieldChange, handleModeFieldsChange } = useApiConfigurationHandlers()

	const fieldPrefix = currentMode === "plan" ? "planMode" : "actMode"
	const modelIdKey = `${fieldPrefix}PuterModelId` as const

	useEffect(() => {
		if (currentMode === "plan" && !apiConfiguration?.planModePuterModelId) {
			handleFieldChange("planModePuterModelId", puterDefaultModelId)
		} else if (currentMode === "act" && !apiConfiguration?.actModePuterModelId) {
			handleFieldChange("actModePuterModelId", puterDefaultModelId)
		}
	}, [apiConfiguration, currentMode, handleFieldChange])

	return (
		<div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
			<div style={{ display: "flex", gap: 5 }}>
				<VSCodeTextField
					value={apiConfiguration?.puterApiKey || ""}
					onInput={(e: any) => handleFieldChange("puterApiKey", e.target.value)}
					placeholder="Enter Puter API Key"
					type="password"
					style={{ flexGrow: 1 }}
				>
					<span style={{ fontWeight: 500 }}>Puter API Key</span>
				</VSCodeTextField>

				<VSCodeButton
					appearance="icon"
					title="Get Puter API Key"
					onClick={() => {
						UiServiceClient.openUrl(StringRequest.create({ value: "https://puter.com/account" }));
					}}
					style={{ marginTop: "auto", marginBottom: 2 }}
				>
					<span className="codicon codicon-link-external"></span>
				</VSCodeButton>
			</div>

			<p style={{ fontSize: 12, margin: 0, color: "var(--vscode-descriptionForeground)" }}>
				<a href="https://puter.com/account" onClick={(e) => {
					e.preventDefault();
					UiServiceClient.openUrl(StringRequest.create({ value: "https://puter.com/account" }));
				}}>
					Get your API key from Puter Account Settings
				</a>
			</p>

			{showModelOptions && (
				<ModelPicker
					defaultModelId={puterDefaultModelId}
					models={puterModels}
					selectedModelId={apiConfiguration?.[modelIdKey] || puterDefaultModelId}
					onModelChange={(modelId) => {
						handleModeFieldsChange(
							{
								puterModelId: { plan: "planModePuterModelId", act: "actModePuterModelId" },
								puterModelInfo: { plan: "planModePuterModelInfo", act: "actModePuterModelInfo" },
							},
							{
								puterModelId: modelId,
								puterModelInfo: puterModels[modelId as PuterModelId],
							},
							currentMode,
						)
					}}
				/>
			)}
		</div>
	)
}
