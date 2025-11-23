import { Empty, EmptyRequest } from "@shared/proto/cline/common"
import { getRequestRegistry, StreamingResponseHandler } from "../grpc-handler"
import type { Controller } from "../index"

// Keep track of active playground button clicked subscriptions
const activePlaygroundButtonClickedSubscriptions = new Set<StreamingResponseHandler<Empty>>()

/**
 * Subscribe to playground button clicked events
 * @param controller The controller instance
 * @param request The empty request
 * @param responseStream The streaming response handler
 * @param requestId The ID of the request (passed by the gRPC handler)
 */
export async function subscribeToPlaygroundButtonClicked(
	_controller: Controller,
	_request: EmptyRequest,
	responseStream: StreamingResponseHandler<Empty>,
	requestId?: string,
): Promise<void> {
	// Add this subscription to the active subscriptions
	activePlaygroundButtonClickedSubscriptions.add(responseStream)

	// Register cleanup when the connection is closed
	const cleanup = () => {
		activePlaygroundButtonClickedSubscriptions.delete(responseStream)
	}

	// Register the cleanup function with the request registry if we have a requestId
	if (requestId) {
		getRequestRegistry().registerRequest(
			requestId,
			cleanup,
			{ type: "playground_button_clicked_subscription" },
			responseStream,
		)
	}
}

/**
 * Send a playground button clicked event to all active subscribers
 */
export async function sendPlaygroundButtonClickedEvent(): Promise<void> {
	// Send the event to all active subscribers
	const promises = Array.from(activePlaygroundButtonClickedSubscriptions).map(async (responseStream) => {
		try {
			const event = Empty.create({})
			await responseStream(event, false) // Not the last message
		} catch (error) {
			console.error("Error sending playground button clicked event:", error)
			activePlaygroundButtonClickedSubscriptions.delete(responseStream)
		}
	})

	await Promise.all(promises)
}
