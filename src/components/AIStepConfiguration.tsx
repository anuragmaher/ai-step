import React, { useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Tabs,
  Tab,
  Chip
} from '@mui/material';
import {
  Settings as SettingsIcon,
  PlayArrow as PlayIcon,
  Code as CodeIcon,
  CloudUpload as UploadIcon
} from '@mui/icons-material';
import type { AIStepConfig } from '../types';
import ConfigureTab from './tabs/ConfigureTab';
import TestTab from './tabs/TestTab';
import VariablesTab from './tabs/VariablesTab';
import UploadTab from './tabs/UploadTab';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`ai-step-tabpanel-${index}`}
      aria-labelledby={`ai-step-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
}

const AIStepConfiguration: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [aiStepConfig, setAiStepConfig] = useState<AIStepConfig>({
    id: '',
    name: 'Custom AI Step Configuration',
    instructions: '',
    variables: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              bgcolor: 'primary.light',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mr: 2
            }}
          >
            <SettingsIcon sx={{ color: 'primary.main', fontSize: 20 }} />
          </Box>
          <Typography variant="h5" component="h1" fontWeight="bold">
            {aiStepConfig.name}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          Create custom AI-powered automation steps to extract information from emails
        </Typography>
      </Box>

      {/* Main Content */}
      <Paper elevation={1} sx={{ borderRadius: 2 }}>
        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            aria-label="AI Step configuration tabs"
            sx={{ px: 2 }}
          >
            <Tab
              icon={<SettingsIcon />}
              label="Configure"
              iconPosition="start"
              sx={{ textTransform: 'none', fontWeight: 500 }}
            />
            <Tab
              icon={<PlayIcon />}
              label="Test"
              iconPosition="start"
              sx={{ textTransform: 'none', fontWeight: 500 }}
            />
            <Tab
              icon={<CodeIcon />}
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  Variables
                  {aiStepConfig.variables.length > 0 && (
                    <Chip
                      label={aiStepConfig.variables.length}
                      size="small"
                      color="primary"
                      sx={{ minWidth: 20, height: 20 }}
                    />
                  )}
                </Box>
              }
              iconPosition="start"
              sx={{ textTransform: 'none', fontWeight: 500 }}
            />
            <Tab
              icon={<UploadIcon />}
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  Upload Data
                  {aiStepConfig.uploadedData && aiStepConfig.uploadedData.length > 0 && (
                    <Chip
                      label={aiStepConfig.uploadedData.length}
                      size="small"
                      color="secondary"
                      sx={{ minWidth: 20, height: 20 }}
                    />
                  )}
                </Box>
              }
              iconPosition="start"
              sx={{ textTransform: 'none', fontWeight: 500 }}
            />
          </Tabs>
        </Box>

        {/* Tab Panels */}
        <TabPanel value={activeTab} index={0}>
          <ConfigureTab
            config={aiStepConfig}
            onConfigChange={setAiStepConfig}
          />
        </TabPanel>

        <TabPanel value={activeTab} index={1}>
          <TestTab
            config={aiStepConfig}
            onConfigChange={setAiStepConfig}
          />
        </TabPanel>

        <TabPanel value={activeTab} index={2}>
          <VariablesTab
            config={aiStepConfig}
            onConfigChange={setAiStepConfig}
          />
        </TabPanel>

        <TabPanel value={activeTab} index={3}>
          <UploadTab
            config={aiStepConfig}
            onConfigChange={setAiStepConfig}
          />
        </TabPanel>
      </Paper>
    </Container>
  );
};

export default AIStepConfiguration;