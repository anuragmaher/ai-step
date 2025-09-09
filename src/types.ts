// Core types for the AI Step feature
export interface UploadedData {
  filename: string;
  rows: number;
  columns: string[];
  data?: any[];
}

export interface AIStepConfig {
  id: string;
  name: string;
  instructions: string;
  template?: Template;
  variables: ExtractedVariable[];
  testData?: TestEmail;
  uploadedData?: UploadedData[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  instructions: string;
  category: 'customer-feedback' | 'issue-tracking' | 'customer-sentiment' | 'operational-requests' | 'support-service' | 'sales-opportunities' | 'custom-workflows';
  variables: VariableDefinition[];
}

export interface VariableDefinition {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'array' | 'object';
  description: string;
  required: boolean;
  defaultValue?: any;
}

export interface ExtractedVariable {
  name: string;
  value: any;
  type: string;
  confidence?: number;
  extractedAt: Date;
}

export interface TestEmail {
  sender: string;
  subject: string;
  body: string;
  timestamp?: Date;
}

export interface AnalysisResult {
  success: boolean;
  variables: ExtractedVariable[];
  processingTime: number;
  errors?: string[];
}

export interface TabConfig {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  component: React.ComponentType<any>;
}

// Hook types for state management
export interface AIStepState {
  currentStep: AIStepConfig | null;
  templates: Template[];
  isLoading: boolean;
  error: string | null;
  activeTab: string;
}