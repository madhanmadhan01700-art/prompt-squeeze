export interface CompressionMetadata {
  summary: string;
  originalCharCount: number;
  compressedCharCount: number;
  actualRatio: number;
  tokenSavings: number;
  fallbackUsed?: boolean;
  fallbackModel?: string;
  originalFailingModel?: string;
}

export interface LogicNode {
  element: string;
  type: string;
  description: string;
}

export interface CompressionResult {
  metadata: CompressionMetadata;
  core_logic_graph: LogicNode[];
  dependencies: string[];
  edge_ready_token_string: string;
}

export interface CompressionRequest {
  text: string;
  ratio: number;
  model: string;
}

export interface TestReasoningRequest {
  compressedString: string;
  question: string;
  model: string;
}

export interface TestReasoningResponse {
  answer: string;
  fallbackUsed?: boolean;
  fallbackModel?: string;
  originalFailingModel?: string;
}

export interface EdgeSimulationMetrics {
  originalMemoryKb: number;
  compressedMemoryKb: number;
  memorySavingsPercent: number;
  latencyMsOriginal: number;
  latencyMsCompressed: number;
  latencySavingsPercent: number;
  costOriginalUsd: number;
  costCompressedUsd: number;
  costSavingsPercent: number;
}
