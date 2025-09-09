import React, { useState } from 'react';
import {
  Typography,
  TextField,
  Box,
  Card,
  CardContent,
  Button,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  ChevronRight as ChevronRightIcon,
  ExpandMore as ExpandMoreIcon,
  Visibility as VisibilityIcon
} from '@mui/icons-material';
import type { AIStepConfig, Template } from '../../types';
import { templateCategories } from '../../data/templates';
import TemplateDrawer from '../TemplateDrawer';

interface ConfigureTabProps {
  config: AIStepConfig;
  onConfigChange: (config: AIStepConfig) => void;
}

const ConfigureTab: React.FC<ConfigureTabProps> = ({
  config,
  onConfigChange
}) => {
  const [instructions, setInstructions] = useState(
    config.instructions || 
    "Describe what you want the AI to extract from emails. For example: 'Check if this email is about a feature request. If yes, extract the feature request details and priority level.'"
  );
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleInstructionsChange = (value: string) => {
    setInstructions(value);
    onConfigChange({
      ...config,
      instructions: value,
      updatedAt: new Date()
    });
  };

  const handleTemplateView = (template: Template) => {
    setSelectedTemplate(template);
    setDrawerOpen(true);
  };

  const handleTemplateSelect = (template: Template) => {
    setInstructions(template.instructions);
    onConfigChange({
      ...config,
      instructions: template.instructions,
      template,
      updatedAt: new Date()
    });
    setDrawerOpen(false);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedTemplate(null);
  };

  return (
    <Box>
      {/* AI Instructions Section */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" component="h2" fontWeight="600" sx={{ mb: 2 }}>
          AI Instructions
        </Typography>
        
        <TextField
          fullWidth
          multiline
          rows={4}
          size="small"
          value={instructions}
          onChange={(e) => handleInstructionsChange(e.target.value)}
          placeholder="Describe what you want the AI to extract from emails. For example: 'Check if this email is about a feature request. If yes, extract the feature request details and priority level.'"
          variant="outlined"
          sx={{ mb: 1 }}
        />
        
        <Alert severity="info" sx={{ fontSize: '0.75rem' }}>
          <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
            Use natural language to describe what information you want to extract from emails.
          </Typography>
        </Alert>
      </Box>

      {/* Template Categories */}
      <Box>
        <Typography variant="h6" component="h2" fontWeight="600" sx={{ mb: 2 }}>
          📂 Suggested Categories for AI Extraction from Emails
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {templateCategories.map((category) => (
            <Accordion 
              key={category.id}
              elevation={1}
              sx={{
                '&:before': { display: 'none' },
                '&.Mui-expanded': { margin: '0' }
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{
                  '& .MuiAccordionSummary-content': {
                    alignItems: 'center'
                  }
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                  <Typography sx={{ fontSize: '1.2rem' }} component="span">
                    {category.icon}
                  </Typography>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" fontWeight="600">
                      {category.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                      {category.description}
                    </Typography>
                  </Box>
                  <Chip
                    label={`${category.templates.length} templates`}
                    size="small"
                    variant="outlined"
                    sx={{ mr: 1 }}
                  />
                </Box>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <List dense>
                  {category.templates.map((template, index) => (
                    <ListItem
                      key={template.id}
                      sx={{
                        borderRadius: 1,
                        mb: index < category.templates.length - 1 ? 0.5 : 0,
                        '&:hover': {
                          bgcolor: 'action.hover'
                        }
                      }}
                      secondaryAction={
                        <IconButton
                          edge="end"
                          onClick={() => handleTemplateView(template)}
                          sx={{ color: 'primary.main' }}
                        >
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                      }
                    >
                      <ListItemText
                        primary={
                          <Typography variant="body2" fontWeight="600">
                            {template.name}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.3 }}>
                            {template.description}
                          </Typography>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>

      {/* Template Drawer */}
      <TemplateDrawer
        open={drawerOpen}
        template={selectedTemplate}
        onClose={handleDrawerClose}
        onUseTemplate={handleTemplateSelect}
      />
    </Box>
  );
};

export default ConfigureTab;