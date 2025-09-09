import React from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Button,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper
} from '@mui/material';
import {
  Close as CloseIcon,
  PlayArrow as PlayIcon,
  Code as CodeIcon
} from '@mui/icons-material';
import type { Template } from '../types';

interface TemplateDrawerProps {
  open: boolean;
  template: Template | null;
  onClose: () => void;
  onUseTemplate: (template: Template) => void;
}

const TemplateDrawer: React.FC<TemplateDrawerProps> = ({
  open,
  template,
  onClose,
  onUseTemplate
}) => {
  if (!template) return null;

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'feature-request': return 'primary';
      case 'bug-report': return 'error';
      case 'sentiment-analysis': return 'success';
      default: return 'default';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'feature-request': return 'Feature Request';
      case 'bug-report': return 'Bug Report';
      case 'sentiment-analysis': return 'Sentiment Analysis';
      default: return 'Custom';
    }
  };

  const handleUseTemplate = () => {
    onUseTemplate(template);
    onClose();
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: 480,
          maxWidth: '90vw'
        }
      }}
    >
      <Box sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 3 }}>
          <Box sx={{ flex: 1, mr: 2 }}>
            <Typography variant="h5" fontWeight="600" sx={{ mb: 1 }}>
              {template.name}
            </Typography>
            <Chip
              label={getCategoryLabel(template.category)}
              color={getCategoryColor(template.category)}
              size="small"
              sx={{ mb: 2 }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
              {template.description}
            </Typography>
          </Box>
          <IconButton onClick={onClose} sx={{ mt: -1 }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Instructions */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" fontWeight="600" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <PlayIcon color="primary" fontSize="small" />
            Instructions
          </Typography>
          <Paper sx={{ p: 2, bgcolor: 'grey.50', border: '1px solid', borderColor: 'grey.200' }}>
            <Typography variant="body2" sx={{ fontFamily: 'monospace', lineHeight: 1.5 }}>
              {template.instructions}
            </Typography>
          </Paper>
        </Box>

        {/* Variables */}
        <Box sx={{ flex: 1, mb: 3 }}>
          <Typography variant="h6" fontWeight="600" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <CodeIcon color="primary" fontSize="small" />
            Variables ({template.variables.length})
          </Typography>
          <List dense sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'grey.200', borderRadius: 1 }}>
            {template.variables.map((variable, index) => (
              <React.Fragment key={variable.name}>
                <ListItem>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <Typography variant="body2" fontWeight="600" component="span">
                          {variable.name}
                        </Typography>
                        <Chip
                          label={variable.type}
                          size="small"
                          variant="outlined"
                          sx={{ height: 20, fontSize: '0.65rem' }}
                        />
                        {variable.required && (
                          <Chip
                            label="required"
                            size="small"
                            color="error"
                            variant="outlined"
                            sx={{ height: 20, fontSize: '0.65rem' }}
                          />
                        )}
                      </Box>
                    }
                    secondary={
                      <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.3 }}>
                        {variable.description}
                      </Typography>
                    }
                  />
                </ListItem>
                {index < template.variables.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </Box>

        {/* Actions */}
        <Box sx={{ mt: 'auto', pt: 2 }}>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            onClick={handleUseTemplate}
            sx={{
              py: 1.5,
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.95rem'
            }}
          >
            Use This Template
          </Button>
          <Button
            fullWidth
            variant="outlined"
            size="large"
            onClick={onClose}
            sx={{
              mt: 1,
              py: 1.5,
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '0.95rem'
            }}
          >
            Cancel
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
};

export default TemplateDrawer;