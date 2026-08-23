// import { createGateway } from "ai"

// export const aiGateway = createGateway({
//   apiKey: process.env.AI_GATEWAY_API_KEY,
// })

// export const googleModel = aiGateway("google/gemini-3.1-pro-preview")





// vercel gatway-ov


// import { createGateway } from "ai"


// console.log("=== GATEWAY KEY:", process.env.AI_GATEWAY_API_KEY ?? "UNDEFINED")


// export const aiGateway = createGateway({
//   apiKey: process.env.AI_GATEWAY_API_KEY,
// })

// export const lunaModel = aiGateway("openai/gpt-5.6-luna")





import { openai } from "@ai-sdk/openai"

export const lunaModel = openai("gpt-5.6-luna")