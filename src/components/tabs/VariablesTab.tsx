import React, { useState } from 'react';
import {
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  IconButton,
  Alert,
  AlertTitle,
  Switch,
  FormControlLabel
} from '@mui/material';
import {
  Visibility as VisibilityIcon,
  ContentCopy as ContentCopyIcon,
  Info as InfoIcon
} from '@mui/icons-material';
import type { AIStepConfig } from '../../types';

interface VariablesTabProps {
  config: AIStepConfig;
  onConfigChange: (config: AIStepConfig) => void;
}

const VariablesTab: React.FC<VariablesTabProps> = ({ config }) => {
  const [showPreview, setShowPreview] = useState(false);
  const [copiedVariable, setCopiedVariable] = useState<string | null>(null);

  const copyToClipboard = (text: string, variableName?: string) => {
    navigator.clipboard.writeText(text);
    if (variableName) {
      setCopiedVariable(variableName);
      setTimeout(() => setCopiedVariable(null), 2000);
    }
  };

  const usageExamples = [
    {
      title: 'In Email Templates',
      example: 'Hello! Your request: {{feature_request}} has been received.',
      color: 'primary' as const,
      bgcolor: 'primary.light'
    },
    {
      title: 'In Conditional Logic',
      example: 'If {{is_feature_request}} == true, then assign to Product Team',
      color: 'success' as const,
      bgcolor: 'success.light'
    },
    {
      title: 'In Ticket Fields',
      example: 'Priority: {{priority_level}}, Component: {{affected_component}}',
      color: 'secondary' as const,
      bgcolor: 'secondary.light'
    }
  ];

  return (
    <Box sx={{ maxWidth: 'lg' }}>
      {/* Variable Usage Guide Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h5" component="h2" fontWeight="600">
          Variable Usage Guide
        </Typography>
        <FormControlLabel
          control={
            <Switch
              checked={showPreview}
              onChange={(e) => setShowPreview(e.target.checked)}
              color="primary"
            />
          }
          label="Show Preview"
        />
      </Box>

      {/* How to Use Variables */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h6" component="h3" fontWeight="600" sx={{ mb: 3 }}>
          How to Use Variables
        </Typography>
        
        <Grid container spacing={3}>
          {usageExamples.map((example, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card 
                elevation={1} 
                sx={{ 
                  height: '100%',
                  border: `1px solid`,
                  borderColor: `${example.color}.light`
                }}
              >
                <CardContent>
                  <Typography 
                    variant="subtitle1" 
                    fontWeight="600" 
                    color={`${example.color}.main`}
                    sx={{ mb: 2 }}
                  >
                    {example.title}
                  </Typography>
                  <Card 
                    variant="outlined" 
                    sx={{ 
                      bgcolor: `${example.color}.50`,
                      mb: 2
                    }}
                  >
                    <CardContent sx={{ py: 1.5 }}>
                      <Typography 
                        variant="body2" 
                        component="code"
                        sx={{ 
                          fontFamily: 'monospace',
                          fontSize: '0.875rem',
                          color: `${example.color}.main`
                        }}
                      >
                        {example.example}
                      </Typography>
                    </CardContent>
                  </Card>
                  <Button
                    size="small"
                    variant="text"
                    startIcon={<ContentCopyIcon />}
                    onClick={() => copyToClipboard(example.example)}
                    sx={{ textTransform: 'none', fontSize: '0.75rem' }}
                    color={example.color}
                  >
                    Copy
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Variable Naming Guidelines */}
      <Alert 
        severity="info" 
        icon={<InfoIcon />}
        sx={{ mb: 6 }}
      >
        <AlertTitle sx={{ fontWeight: 600 }}>
          Variable Naming Guidelines
        </AlertTitle>
        <Box component="ul" sx={{ mt: 1, mb: 0, pl: 2 }}>
          <li>Variables are automatically named based on your instructions</li>
          <li>Names use snake_case format (e.g., feature_request, priority_level)</li>
          <li>Boolean variables typically start with "is_" (e.g., is_feature_request)</li>
          <li>If extraction fails, variables will have null values</li>
        </Box>
      </Alert>

      {/* Current Variables */}
      {config.variables.length > 0 && (
        <Box sx={{ mb: 6 }}>
          <Typography variant="h6" component="h3" fontWeight="600" sx={{ mb: 3 }}>
            Current Variables
          </Typography>
          <Grid container spacing={2}>
            {config.variables.map((variable, index) => (
              <Grid item xs={12} key={index}>
                <Card variant="outlined" sx={{ bgcolor: 'grey.50' }}>
                  <CardContent sx={{ py: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box sx={{ flexGrow: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                          <Typography 
                            variant="subtitle1" 
                            component="code"
                            sx={{ 
                              fontFamily: 'monospace',
                              color: 'primary.main',
                              fontWeight: 600,
                              backgroundColor: 'primary.50',
                              px: 1,
                              py: 0.5,
                              borderRadius: 1
                            }}
                          >
                            {'{{' + variable.name + '}}'}
                          </Typography>
                          <Chip
                            label={variable.type}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: '0.75rem' }}
                          />
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          Current value: <Typography component="span" fontWeight={500} color="text.primary">
                            {typeof variable.value === 'boolean' 
                              ? variable.value.toString() 
                              : variable.value || 'null'}
                          </Typography>
                        </Typography>
                      </Box>
                      <IconButton
                        onClick={() => copyToClipboard(`{{${variable.name}}}`, variable.name)}
                        size="small"
                        color={copiedVariable === variable.name ? 'success' : 'default'}
                      >
                        <ContentCopyIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {/* Variable Preview */}
      {showPreview && config.variables.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" component="h3" fontWeight="600" sx={{ mb: 3 }}>
            Variable Preview
          </Typography>
          <Card 
            sx={{ 
              bgcolor: 'grey.900',
              color: 'common.white'
            }}
          >
            <CardContent sx={{ fontFamily: 'monospace' }}>
              <Typography 
                variant="body2" 
                sx={{ color: 'grey.400', mb: 2 }}
              >
                // Available variables:
              </Typography>
              {config.variables.map((variable, index) => (
                <Box key={index} sx={{ mb: 1 }}>
                  <Typography component="span" sx={{ color: 'info.light' }}>
                    {variable.name}
                  </Typography>
                  <Typography component="span" sx={{ color: 'grey.500' }}>
                    {': '}
                  </Typography>
                  <Typography component="span" sx={{ color: 'warning.light' }}>
                    {typeof variable.value === 'string' ? `"${variable.value}"` : 
                     typeof variable.value === 'boolean' ? variable.value.toString() :
                     variable.value || 'null'}
                  </Typography>
                  <Typography component="span" sx={{ color: 'grey.500' }}>
                    {' // ' + variable.type}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Box>
      )}

      {/* Empty State */}
      {config.variables.length === 0 && (
        <Card elevation={0} sx={{ bgcolor: 'grey.50', textAlign: 'center', py: 8 }}>
          <CardContent>
            <Box
              sx={{
                width: 80,
                height: 80,
                bgcolor: 'grey.200',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 3
              }}
            >
              <VisibilityIcon sx={{ fontSize: 40, color: 'grey.400' }} />
            </Box>
            <Typography variant="h6" component="h3" fontWeight="600" sx={{ mb: 2 }}>
              No Variables Yet
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Run a test in the Test tab to see extracted variables appear here.
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default VariablesTab;