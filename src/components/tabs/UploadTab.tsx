import React, { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Alert,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  CloudUpload as UploadIcon,
  Delete as DeleteIcon,
  Visibility as PreviewIcon,
  CheckCircle as SuccessIcon,
  Error as ErrorIcon
} from '@mui/icons-material';
import type { AIStepConfig } from '../../types';

interface UploadTabProps {
  config: AIStepConfig;
  onConfigChange: (config: AIStepConfig) => void;
}

interface UploadedFile {
  name: string;
  size: number;
  rows: number;
  columns: string[];
  uploadDate: Date;
  status: 'success' | 'error';
  data?: any[];
  error?: string;
}

const UploadTab: React.FC<UploadTabProps> = ({
  config,
  onConfigChange
}) => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [previewData, setPreviewData] = useState<any[] | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const parseCsv = (csvText: string): { data: any[], columns: string[] } => {
    const lines = csvText.split('\n').filter(line => line.trim());
    if (lines.length === 0) throw new Error('Empty CSV file');
    
    const columns = lines[0].split(',').map(col => col.trim().replace(/"/g, ''));
    const data = lines.slice(1).map((line, index) => {
      const values = line.split(',').map(val => val.trim().replace(/"/g, ''));
      if (values.length !== columns.length) {
        console.warn(`Row ${index + 2} has ${values.length} columns, expected ${columns.length}`);
      }
      
      const row: any = {};
      columns.forEach((col, i) => {
        row[col] = values[i] || '';
      });
      return row;
    });

    return { data, columns };
  };

  const processFile = async (file: File): Promise<UploadedFile> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const csvText = e.target?.result as string;
          const { data, columns } = parseCsv(csvText);
          
          resolve({
            name: file.name,
            size: file.size,
            rows: data.length,
            columns,
            uploadDate: new Date(),
            status: 'success',
            data
          });
        } catch (error) {
          resolve({
            name: file.name,
            size: file.size,
            rows: 0,
            columns: [],
            uploadDate: new Date(),
            status: 'error',
            error: error instanceof Error ? error.message : 'Failed to parse CSV'
          });
        }
      };
      reader.readAsText(file);
    });
  };

  const handleFileUpload = async (files: FileList) => {
    setIsUploading(true);
    
    const csvFiles = Array.from(files).filter(file => 
      file.type === 'text/csv' || file.name.toLowerCase().endsWith('.csv')
    );

    if (csvFiles.length === 0) {
      setIsUploading(false);
      return;
    }

    try {
      const processedFiles = await Promise.all(csvFiles.map(processFile));
      setUploadedFiles(prev => [...prev, ...processedFiles]);
      
      // Update config with uploaded data
      const successfulFiles = processedFiles.filter(f => f.status === 'success');
      if (successfulFiles.length > 0) {
        onConfigChange({
          ...config,
          uploadedData: successfulFiles.map(f => ({
            filename: f.name,
            rows: f.rows,
            columns: f.columns,
            data: f.data
          })),
          updatedAt: new Date()
        });
      }
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileUpload(e.target.files);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviewData(null);
  };

  const handlePreviewFile = (file: UploadedFile) => {
    if (file.data && file.data.length > 0) {
      setPreviewData(file.data.slice(0, 5)); // Show first 5 rows
    }
  };

  return (
    <Box>
      {/* Upload Area */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" component="h2" fontWeight="600" sx={{ mb: 2 }}>
          Upload CSV Data
        </Typography>
        
        <Paper
          sx={{
            p: 4,
            textAlign: 'center',
            border: '2px dashed',
            borderColor: dragActive ? 'primary.main' : 'grey.300',
            bgcolor: dragActive ? 'primary.50' : 'transparent',
            cursor: 'pointer',
            transition: 'all 0.2s',
            '&:hover': {
              borderColor: 'primary.main',
              bgcolor: 'primary.50'
            }
          }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <UploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 1 }}>
            Drop CSV files here or click to browse
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Only CSV files are supported. Maximum file size: 10MB
          </Typography>
          
          <Alert severity="info" sx={{ mt: 2, textAlign: 'left' }}>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
              💡 Use Case Example: VIP Customer Detection
            </Typography>
            <Typography variant="body2">
              Upload a CSV with VIP customer data including columns like: <strong>email</strong>, <strong>tier</strong>, <strong>account_manager</strong>, <strong>priority</strong>
              <br />
              Then use the "VIP Customer Detector" template to automatically tag emails from VIP customers.
            </Typography>
          </Alert>
          <Button
            variant="contained"
            startIcon={<UploadIcon />}
            disabled={isUploading}
          >
            {isUploading ? 'Uploading...' : 'Choose Files'}
          </Button>
        </Paper>
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          multiple
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
        
        {isUploading && (
          <Box sx={{ mt: 2 }}>
            <LinearProgress />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Processing files...
            </Typography>
          </Box>
        )}
      </Box>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" component="h2" fontWeight="600" sx={{ mb: 2 }}>
            Uploaded Files ({uploadedFiles.length})
          </Typography>
          
          <TableContainer component={Paper} elevation={1}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>File Name</TableCell>
                  <TableCell>Size</TableCell>
                  <TableCell>Rows</TableCell>
                  <TableCell>Columns</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Upload Date</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {uploadedFiles.map((file, index) => (
                  <TableRow key={index} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight="500">
                        {file.name}
                      </Typography>
                    </TableCell>
                    <TableCell>{formatFileSize(file.size)}</TableCell>
                    <TableCell>{file.rows.toLocaleString()}</TableCell>
                    <TableCell>
                      <Chip label={file.columns.length} size="small" variant="outlined" />
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={file.status === 'success' ? <SuccessIcon /> : <ErrorIcon />}
                        label={file.status === 'success' ? 'Success' : 'Error'}
                        color={file.status === 'success' ? 'success' : 'error'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {file.uploadDate.toLocaleString()}
                    </TableCell>
                    <TableCell align="right">
                      {file.status === 'success' && (
                        <Tooltip title="Preview data">
                          <IconButton 
                            size="small" 
                            onClick={() => handlePreviewFile(file)}
                            sx={{ mr: 1 }}
                          >
                            <PreviewIcon />
                          </IconButton>
                        </Tooltip>
                      )}
                      <Tooltip title="Remove file">
                        <IconButton 
                          size="small" 
                          color="error"
                          onClick={() => handleRemoveFile(index)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}

      {/* Error Messages */}
      {uploadedFiles.some(f => f.status === 'error') && (
        <Box sx={{ mb: 4 }}>
          {uploadedFiles.filter(f => f.status === 'error').map((file, index) => (
            <Alert severity="error" key={index} sx={{ mb: 1 }}>
              <strong>{file.name}:</strong> {file.error}
            </Alert>
          ))}
        </Box>
      )}

      {/* Data Preview */}
      {previewData && (
        <Box>
          <Typography variant="h6" component="h2" fontWeight="600" sx={{ mb: 2 }}>
            Data Preview (First 5 rows)
          </Typography>
          
          <TableContainer component={Paper} elevation={1} sx={{ maxHeight: 400 }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  {Object.keys(previewData[0] || {}).map((column) => (
                    <TableCell key={column} sx={{ fontWeight: 600 }}>
                      {column}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {previewData.map((row, index) => (
                  <TableRow key={index} hover>
                    {Object.values(row).map((value: any, cellIndex) => (
                      <TableCell key={cellIndex}>
                        <Typography variant="body2" sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {String(value)}
                        </Typography>
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}
    </Box>
  );
};

export default UploadTab;