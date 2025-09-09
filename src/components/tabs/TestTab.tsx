import React, { useState } from 'react';
import {
  Typography,
  TextField,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  CircularProgress,
  Alert,
  AlertTitle,
  Divider
} from '@mui/material';
import {
  PlayArrow as PlayIcon,
} from '@mui/icons-material';
import type { AIStepConfig, TestEmail, AnalysisResult } from '../../types';
import { sampleEmails } from '../../data/templates';
import { simulateVipDetection } from '../../utils/vipCustomerUtils';

interface TestTabProps {
  config: AIStepConfig;
  onConfigChange: (config: AIStepConfig) => void;
}

const TestTab: React.FC<TestTabProps> = ({ config, onConfigChange }) => {
  const [selectedSample, setSelectedSample] = useState<string>('');
  const [testEmail, setTestEmail] = useState<TestEmail>({
    sender: 'sender@example.com',
    subject: 'Email subject',
    body: 'Email body content...'
  });
  const [isRunning, setIsRunning] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleSampleSelect = (sampleId: string) => {
    const sample = sampleEmails.find(email => email.id === sampleId);
    if (sample) {
      setSelectedSample(sampleId);
      setTestEmail({
        sender: sample.sender,
        subject: sample.subject,
        body: sample.body
      });
    }
  };

  const runAnalysis = async () => {
    if (!config.instructions.trim()) {
      alert('Please configure AI instructions first in the Configure tab.');
      return;
    }

    setIsRunning(true);
    setAnalysisResult(null);

    // Simulate AI analysis
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock analysis result based on the email content and instructions
      const mockResult: AnalysisResult = {
        success: true,
        processingTime: 1847,
        variables: generateMockVariables(testEmail, config.instructions)
      };

      setAnalysisResult(mockResult);
      
      // Update config with extracted variables
      onConfigChange({
        ...config,
        variables: mockResult.variables,
        testData: testEmail,
        updatedAt: new Date()
      });
    } catch (error) {
      setAnalysisResult({
        success: false,
        processingTime: 0,
        variables: [],
        errors: ['Analysis failed: ' + (error as Error).message]
      });
    } finally {
      setIsRunning(false);
    }
  };

  const generateMockVariables = (email: TestEmail, instructions: string) => {
    const variables = [];
    const now = new Date();

    // VIP Customer Detection
    if (instructions.toLowerCase().includes('vip customer') || 
        (config.template && config.template.id === 'vip-customer-detector')) {
      const vipResult = simulateVipDetection(email.sender, config.uploadedData || []);
      
      variables.push({
        name: 'is_vip_customer',
        value: vipResult.is_vip_customer,
        type: 'boolean',
        confidence: 0.98,
        extractedAt: now
      });

      if (vipResult.is_vip_customer) {
        if (vipResult.vip_tier) {
          variables.push({
            name: 'vip_tier',
            value: vipResult.vip_tier,
            type: 'string',
            confidence: 0.95,
            extractedAt: now
          });
        }

        variables.push({
          name: 'customer_tags',
          value: vipResult.customer_tags,
          type: 'array',
          confidence: 0.99,
          extractedAt: now
        });

        if (vipResult.priority_level) {
          variables.push({
            name: 'priority_level',
            value: vipResult.priority_level,
            type: 'string',
            confidence: 0.92,
            extractedAt: now
          });
        }

        if (vipResult.account_manager) {
          variables.push({
            name: 'account_manager',
            value: vipResult.account_manager,
            type: 'string',
            confidence: 0.97,
            extractedAt: now
          });
        }
      }
    }

    // Basic analysis based on content
    if (instructions.toLowerCase().includes('feature request')) {
      const isFeatureRequest = email.subject.toLowerCase().includes('feature') || 
                              email.body.toLowerCase().includes('feature');
      
      variables.push({
        name: 'is_feature_request',
        value: isFeatureRequest,
        type: 'boolean',
        confidence: 0.92,
        extractedAt: now
      });

      if (isFeatureRequest) {
        variables.push({
          name: 'feature_request',
          value: 'Dark mode support',
          type: 'string',
          confidence: 0.88,
          extractedAt: now
        });

        variables.push({
          name: 'priority_level',
          value: 'medium',
          type: 'string',
          confidence: 0.75,
          extractedAt: now
        });
      }
    }

    if (instructions.toLowerCase().includes('bug report')) {
      const isBugReport = email.subject.toLowerCase().includes('bug') || 
                         email.body.toLowerCase().includes('issue') ||
                         email.body.toLowerCase().includes('bug');
      
      variables.push({
        name: 'is_bug_report',
        value: isBugReport,
        type: 'boolean',
        confidence: 0.95,
        extractedAt: now
      });

      if (isBugReport) {
        variables.push({
          name: 'severity_level',
          value: 'critical',
          type: 'string',
          confidence: 0.87,
          extractedAt: now
        });

        variables.push({
          name: 'affected_component',
          value: 'Login system',
          type: 'string',
          confidence: 0.91,
          extractedAt: now
        });
      }
    }

    return variables;
  };

  return (
    <Box>
      {/* Load Sample Email */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="h6" component="h2" fontWeight="600" sx={{ mb: 2 }}>
          Load Sample Email
        </Typography>
        <Grid container spacing={2}>
          {sampleEmails.map((sample) => (
            <Grid item xs={12} sm={6} md={4} key={sample.id}>
              <Card
                elevation={0}
                onClick={() => handleSampleSelect(sample.id)}
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  border: '1px solid',
                  borderColor: selectedSample === sample.id ? 'primary.main' : 'grey.300',
                  bgcolor: selectedSample === sample.id ? 'primary.50' : 'background.paper',
                  borderRadius: 2,
                  '&:hover': {
                    borderColor: 'primary.main',
                    boxShadow: '0 2px 8px rgba(25, 118, 210, 0.15)',
                    transform: 'translateY(-1px)'
                  }
                }}
              >
                <CardContent sx={{ p: 2, textAlign: 'center' }}>
                  <Typography 
                    variant="body2" 
                    fontWeight={500}
                    color={selectedSample === sample.id ? 'primary.main' : 'text.primary'}
                    sx={{ fontSize: '0.875rem', lineHeight: 1.4 }}
                  >
                    {sample.subject}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Test Email Form */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="h6" component="h2" fontWeight="600" sx={{ mb: 2 }}>
          Test Email
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 2 }}>
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontSize: '0.875rem' }}>
              Sender
            </Typography>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'grey.300', borderRadius: 2 }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
                  {testEmail.sender}
                </Typography>
              </CardContent>
            </Card>
          </Box>
          
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontSize: '0.875rem' }}>
              Subject
            </Typography>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'grey.300', borderRadius: 2 }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
                  {testEmail.subject}
                </Typography>
              </CardContent>
            </Card>
          </Box>
          
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontSize: '0.875rem' }}>
              Body
            </Typography>
            <Card elevation={0} sx={{ border: '1px solid', borderColor: 'grey.300', borderRadius: 2 }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="body2" sx={{ fontSize: '0.875rem', lineHeight: 1.4 }}>
                  {testEmail.body}
                </Typography>
              </CardContent>
            </Card>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'center', pt: 1 }}>
            <Button
              variant="contained"
              onClick={runAnalysis}
              disabled={isRunning}
              startIcon={isRunning ? <CircularProgress size={18} color="inherit" /> : <PlayIcon />}
              sx={{ 
                textTransform: 'none', 
                fontWeight: 600,
                fontSize: '0.875rem',
                px: 3,
                py: 1,
                borderRadius: 2,
                minWidth: 200,
                background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                boxShadow: '0 2px 8px rgba(25, 118, 210, 0.3)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  background: 'linear-gradient(45deg, #1565c0 30%, #1976d2 90%)',
                  boxShadow: '0 3px 12px rgba(25, 118, 210, 0.4)',
                  transform: 'translateY(-1px)'
                },
                '&:disabled': {
                  background: 'linear-gradient(45deg, #90caf9 30%, #bbdefb 90%)',
                  color: 'white'
                }
              }}
            >
              {isRunning ? 'Running Analysis...' : 'Test AI Instructions'}
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Analysis Results */}
      {analysisResult && (
        <Card 
          elevation={2} 
          sx={{ 
            bgcolor: analysisResult.success ? 'success.50' : 'error.50',
            border: analysisResult.success ? '1px solid' : '1px solid',
            borderColor: analysisResult.success ? 'success.200' : 'error.200',
            borderRadius: 3,
            animation: 'fadeInUp 0.5s ease-out',
            '@keyframes fadeInUp': {
              '0%': {
                opacity: 0,
                transform: 'translateY(20px)'
              },
              '100%': {
                opacity: 1,
                transform: 'translateY(0)'
              }
            }
          }}
        >
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: analysisResult.success ? 'success.main' : 'error.main',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {analysisResult.success ? (
                  <Typography sx={{ color: 'white', fontSize: '16px' }}>✓</Typography>
                ) : (
                  <Typography sx={{ color: 'white', fontSize: '16px' }}>✗</Typography>
                )}
              </Box>
              <Box>
                <Typography 
                  variant="h6" 
                  component="h2" 
                  fontWeight="600"
                  color={analysisResult.success ? 'success.dark' : 'error.dark'}
                >
                  {analysisResult.success ? 'Extraction Successful' : 'Analysis Failed'}
                </Typography>
                {analysisResult.success && (
                  <Typography variant="body2" color="success.dark" sx={{ opacity: 0.8, fontSize: '0.75rem' }}>
                    Processing time: {analysisResult.processingTime}ms • {analysisResult.variables.length} variables extracted
                  </Typography>
                )}
              </Box>
            </Box>
            
            {analysisResult.success ? (
              <Box>
                {analysisResult.variables.length > 0 ? (
                  <Box>
                    <Typography variant="subtitle1" fontWeight="600" sx={{ mb: 2, color: 'text.primary' }}>
                      Extracted Variables
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      {analysisResult.variables.map((variable, index) => (
                        <Card 
                          key={index} 
                          elevation={0}
                          sx={{ 
                            bgcolor: 'white',
                            border: '1px solid',
                            borderColor: 'grey.200',
                            borderRadius: 1,
                            transition: 'all 0.2s ease',
                            '&:hover': {
                              borderColor: 'primary.main',
                              boxShadow: '0 2px 8px rgba(25, 118, 210, 0.1)'
                            }
                          }}
                        >
                          <CardContent sx={{ p: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                              <Typography 
                                variant="body2" 
                                component="code"
                                sx={{ 
                                  fontFamily: 'Menlo, Monaco, "Courier New", monospace',
                                  color: 'primary.main',
                                  fontWeight: 600,
                                  fontSize: '0.875rem',
                                  bgcolor: 'primary.50',
                                  px: 1.5,
                                  py: 0.5,
                                  borderRadius: 0.5
                                }}
                              >
                                {variable.name}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Chip
                                  label={variable.type}
                                  size="small"
                                  variant="outlined"
                                  color="secondary"
                                  sx={{ fontSize: '0.65rem', height: 20 }}
                                />
                                {variable.confidence && (
                                  <Chip
                                    label={`${Math.round(variable.confidence * 100)}%`}
                                    size="small"
                                    color="success"
                                    variant="outlined"
                                    sx={{ fontSize: '0.65rem', height: 20 }}
                                  />
                                )}
                              </Box>
                            </Box>
                            <Box sx={{ bgcolor: 'grey.50', p: 1.5, borderRadius: 1 }}>
                              {variable.name === 'customer_tags' && Array.isArray(variable.value) ? (
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                  {variable.value.map((tag, tagIndex) => (
                                    <Chip
                                      key={tagIndex}
                                      label={tag}
                                      size="small"
                                      color={tag === 'vip-customer' ? 'warning' : 'default'}
                                      variant={tag === 'vip-customer' ? 'filled' : 'outlined'}
                                      sx={{
                                        fontSize: '0.7rem',
                                        height: 24,
                                        fontWeight: tag === 'vip-customer' ? 600 : 400,
                                        ...(tag === 'vip-customer' && {
                                          background: 'linear-gradient(45deg, #ff9800, #ffb74d)',
                                          color: 'white',
                                          '& .MuiChip-label': {
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px'
                                          }
                                        })
                                      }}
                                    />
                                  ))}
                                </Box>
                              ) : (
                                <Typography 
                                  variant="body2" 
                                  fontWeight={500}
                                  sx={{ 
                                    color: variable.type === 'boolean' ? 'info.main' : 'text.primary',
                                    fontSize: '0.875rem',
                                    ...(variable.name === 'is_vip_customer' && variable.value === true && {
                                      color: 'warning.main',
                                      fontWeight: 600
                                    })
                                  }}
                                >
                                  {typeof variable.value === 'boolean' 
                                    ? (variable.value ? 'true' : 'false')
                                    : Array.isArray(variable.value)
                                    ? `[${variable.value.join(', ')}]`
                                    : `"${variable.value}"`
                                  }
                                </Typography>
                              )}
                            </Box>
                          </CardContent>
                        </Card>
                      ))}
                    </Box>
                    
                    {/* Usage Note */}
                    <Alert 
                      severity="info" 
                      sx={{ 
                        mt: 2, 
                        bgcolor: 'info.50',
                        border: '1px solid',
                        borderColor: 'info.200'
                      }}
                    >
                      <AlertTitle sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Variables Ready for Use</AlertTitle>
                      <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                        These variables will be available to downstream automation steps using the format: 
                        <Typography component="code" sx={{ 
                          fontFamily: 'monospace', 
                          bgcolor: 'info.100', 
                          px: 0.5, 
                          py: 0.25, 
                          borderRadius: 0.5, 
                          mx: 0.5,
                          fontSize: '0.75rem'
                        }}>
                          {'{{variable_name}}'}
                        </Typography>
                      </Typography>
                    </Alert>
                  </Box>
                ) : (
                  <Alert severity="warning" sx={{ bgcolor: 'warning.50', border: '1px solid', borderColor: 'warning.200' }}>
                    <AlertTitle sx={{ fontWeight: 600, fontSize: '0.875rem' }}>No Variables Extracted</AlertTitle>
                    <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                      No variables were extracted from this email based on your instructions. Try refining your AI instructions or use a different sample email.
                    </Typography>
                  </Alert>
                )}
              </Box>
            ) : (
              <Alert severity="error" sx={{ bgcolor: 'error.50', border: '1px solid', borderColor: 'error.200' }}>
                <AlertTitle sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Analysis Failed</AlertTitle>
                <Box sx={{ mt: 1 }}>
                  {analysisResult.errors?.map((error, index) => (
                    <Typography key={index} variant="body2" sx={{ mb: 0.5, fontSize: '0.75rem' }}>
                      • {error}
                    </Typography>
                  ))}
                </Box>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default TestTab;