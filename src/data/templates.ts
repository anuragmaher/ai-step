import type { Template } from '../types';

export interface TemplateCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  templates: Template[];
}

export const predefinedTemplates: Template[] = [
  {
    id: 'feature-request-detector',
    name: 'Feature Request Detector',
    description: 'Check if this email is about a feature request. If yes, extract the feature request details and classify the priority level.',
    category: 'customer-feedback',
    instructions: 'Check if this email is about a feature request. If yes, extract the feature request details and classify the priority level.',
    variables: [
      {
        name: 'is_feature_request',
        type: 'boolean',
        description: 'Whether this email contains a feature request',
        required: true
      },
      {
        name: 'feature_request',
        type: 'string',
        description: 'The specific feature being requested',
        required: false
      },
      {
        name: 'priority_level',
        type: 'string',
        description: 'Priority level (low, medium, high, critical)',
        required: false
      },
      {
        name: 'requestor_type',
        type: 'string',
        description: 'Type of requestor (customer, internal, partner)',
        required: false
      }
    ]
  },
  {
    id: 'bug-report-analyzer',
    name: 'Bug Report Analyzer',
    description: 'Determine if this is a bug report. If yes, extract the issue description, affected component, and severity level.',
    category: 'issue-tracking',
    instructions: 'Determine if this is a bug report. If yes, extract the issue description, affected component, and severity level.',
    variables: [
      {
        name: 'is_bug_report',
        type: 'boolean',
        description: 'Whether this email contains a bug report',
        required: true
      },
      {
        name: 'issue_description',
        type: 'string',
        description: 'Description of the bug or issue',
        required: false
      },
      {
        name: 'affected_component',
        type: 'string',
        description: 'The component or feature affected by the bug',
        required: false
      },
      {
        name: 'severity_level',
        type: 'string',
        description: 'Severity level (low, medium, high, critical)',
        required: false
      },
      {
        name: 'reproduction_steps',
        type: 'array',
        description: 'Steps to reproduce the bug',
        required: false
      }
    ]
  },
  {
    id: 'sentiment-analyzer',
    name: 'Sentiment Analyzer',
    description: 'Analyze the emotional tone and sentiment of the email. Extract satisfaction level and key concerns.',
    category: 'customer-sentiment',
    instructions: 'Analyze the emotional tone and sentiment of this email. Determine the overall satisfaction level and extract any key concerns or positive feedback mentioned.',
    variables: [
      {
        name: 'sentiment_score',
        type: 'number',
        description: 'Sentiment score from -1 (negative) to 1 (positive)',
        required: true
      },
      {
        name: 'satisfaction_level',
        type: 'string',
        description: 'Customer satisfaction level (very dissatisfied, dissatisfied, neutral, satisfied, very satisfied)',
        required: true
      },
      {
        name: 'key_concerns',
        type: 'array',
        description: 'List of main concerns or issues mentioned',
        required: false
      },
      {
        name: 'positive_feedback',
        type: 'array',
        description: 'List of positive comments or praise',
        required: false
      },
      {
        name: 'urgency_level',
        type: 'string',
        description: 'How urgent the matter seems (low, medium, high)',
        required: false
      }
    ]
  },
  {
    id: 'customer-inquiry-classifier',
    name: 'Customer Inquiry Classifier',
    description: 'Classify customer inquiries into categories and extract key information for routing.',
    category: 'custom-workflows',
    instructions: 'Classify this customer inquiry into appropriate categories (billing, technical support, general question, complaint, etc.) and extract relevant details for proper routing.',
    variables: [
      {
        name: 'inquiry_category',
        type: 'string',
        description: 'Main category of the inquiry',
        required: true
      },
      {
        name: 'subcategory',
        type: 'string',
        description: 'More specific subcategory if applicable',
        required: false
      },
      {
        name: 'customer_type',
        type: 'string',
        description: 'Type of customer (free, premium, enterprise)',
        required: false
      },
      {
        name: 'requires_urgent_attention',
        type: 'boolean',
        description: 'Whether this inquiry needs immediate attention',
        required: true
      },
      {
        name: 'suggested_department',
        type: 'string',
        description: 'Department best suited to handle this inquiry',
        required: false
      }
    ]
  },
  {
    id: 'product-improvement-suggestions',
    name: 'Product Improvement Suggestions',
    description: 'Extract product improvement suggestions and usability insights from customer emails.',
    category: 'customer-feedback',
    instructions: 'Analyze this email for product improvement suggestions, usability insights, or feature enhancement ideas. Extract specific suggestions and categorize them by product area.',
    variables: [
      {
        name: 'has_suggestions',
        type: 'boolean',
        description: 'Whether this email contains improvement suggestions',
        required: true
      },
      {
        name: 'suggestions',
        type: 'array',
        description: 'List of specific improvement suggestions',
        required: false
      },
      {
        name: 'product_area',
        type: 'string',
        description: 'Product area the suggestion relates to (UI, performance, features, etc.)',
        required: false
      }
    ]
  },
  {
    id: 'technical-troubleshooting',
    name: 'Technical Troubleshooting',
    description: 'Identify technical issues and extract troubleshooting information from support emails.',
    category: 'issue-tracking',
    instructions: 'Analyze this email for technical issues, errors, or system glitches. Extract error details, system information, and troubleshooting steps attempted.',
    variables: [
      {
        name: 'is_technical_issue',
        type: 'boolean',
        description: 'Whether this is a technical troubleshooting request',
        required: true
      },
      {
        name: 'error_type',
        type: 'string',
        description: 'Type of technical error (login, performance, crash, etc.)',
        required: false
      },
      {
        name: 'user_environment',
        type: 'object',
        description: 'User environment details (browser, OS, device)',
        required: false
      }
    ]
  },
  {
    id: 'positive-feedback-extractor',
    name: 'Positive Feedback Extractor',
    description: 'Extract and categorize positive customer feedback, testimonials, and praise.',
    category: 'customer-sentiment',
    instructions: 'Identify positive feedback, testimonials, or praise in this email. Extract specific compliments and categorize what aspects of the product/service are being praised.',
    variables: [
      {
        name: 'is_positive_feedback',
        type: 'boolean',
        description: 'Whether this email contains positive feedback',
        required: true
      },
      {
        name: 'praise_categories',
        type: 'array',
        description: 'Categories of praise (support quality, product features, user experience)',
        required: false
      },
      {
        name: 'testimonial_quality',
        type: 'string',
        description: 'Quality of testimonial for marketing use (high, medium, low)',
        required: false
      }
    ]
  },
  {
    id: 'complaint-analyzer',
    name: 'Complaint Analyzer',
    description: 'Analyze negative feedback and complaints to extract actionable insights.',
    category: 'customer-sentiment',
    instructions: 'Analyze this email for complaints, negative feedback, or dissatisfaction. Extract specific issues, severity level, and recommended actions.',
    variables: [
      {
        name: 'is_complaint',
        type: 'boolean',
        description: 'Whether this email contains a complaint',
        required: true
      },
      {
        name: 'complaint_severity',
        type: 'string',
        description: 'Severity of complaint (low, medium, high, critical)',
        required: false
      },
      {
        name: 'resolution_urgency',
        type: 'string',
        description: 'How urgently this needs resolution',
        required: false
      }
    ]
  },
  {
    id: 'account-billing-queries',
    name: 'Account & Billing Queries',
    description: 'Process account-related queries including login, subscription, and billing issues.',
    category: 'operational-requests',
    instructions: 'Identify and categorize account-related queries such as login issues, subscription changes, billing questions, or account access problems.',
    variables: [
      {
        name: 'query_type',
        type: 'string',
        description: 'Type of account query (login, billing, subscription, access)',
        required: true
      },
      {
        name: 'account_info_needed',
        type: 'boolean',
        description: 'Whether customer account information is needed to resolve',
        required: true
      },
      {
        name: 'urgency_level',
        type: 'string',
        description: 'Urgency of the request (low, medium, high)',
        required: false
      }
    ]
  },
  {
    id: 'escalation-detector',
    name: 'Escalation Detector',
    description: 'Detect when customer issues need to be escalated to higher support tiers.',
    category: 'support-service',
    instructions: 'Analyze this email to determine if it requires escalation to senior support, management, or specialized teams. Look for frustration indicators, complexity, and previous interaction history.',
    variables: [
      {
        name: 'needs_escalation',
        type: 'boolean',
        description: 'Whether this issue needs escalation',
        required: true
      },
      {
        name: 'escalation_reason',
        type: 'string',
        description: 'Reason for escalation (complexity, frustration, VIP customer, etc.)',
        required: false
      },
      {
        name: 'suggested_department',
        type: 'string',
        description: 'Department to escalate to',
        required: false
      }
    ]
  },
  {
    id: 'resolution-confirmation',
    name: 'Resolution Confirmation',
    description: 'Detect when customers are confirming that their issues have been resolved.',
    category: 'support-service',
    instructions: 'Identify emails where customers are confirming that their issues have been resolved, expressing satisfaction with the resolution, or closing support tickets.',
    variables: [
      {
        name: 'is_resolution_confirmed',
        type: 'boolean',
        description: 'Whether customer confirms issue is resolved',
        required: true
      },
      {
        name: 'satisfaction_level',
        type: 'string',
        description: 'Customer satisfaction with resolution (very satisfied, satisfied, neutral)',
        required: false
      },
      {
        name: 'can_close_ticket',
        type: 'boolean',
        description: 'Whether support ticket can be closed',
        required: true
      }
    ]
  },
  {
    id: 'sales-interest-detector',
    name: 'Sales Interest Detector',
    description: 'Identify potential sales opportunities and product interest inquiries.',
    category: 'sales-opportunities',
    instructions: 'Analyze this email for sales opportunities, product interest, upgrade inquiries, or purchasing intent. Extract lead quality and specific product interests.',
    variables: [
      {
        name: 'has_sales_interest',
        type: 'boolean',
        description: 'Whether this email indicates sales interest',
        required: true
      },
      {
        name: 'lead_quality',
        type: 'string',
        description: 'Quality of sales lead (hot, warm, cold)',
        required: false
      },
      {
        name: 'products_of_interest',
        type: 'array',
        description: 'Specific products or services mentioned',
        required: false
      },
      {
        name: 'timeline',
        type: 'string',
        description: 'Customer timeline for decision (immediate, 1-3 months, 3+ months)',
        required: false
      }
    ]
  },
  {
    id: 'demo-trial-requests',
    name: 'Demo & Trial Requests',
    description: 'Process requests for product demos, trials, and consultations.',
    category: 'sales-opportunities',
    instructions: 'Identify requests for product demos, free trials, consultations, or hands-on product experiences. Extract scheduling preferences and specific requirements.',
    variables: [
      {
        name: 'request_type',
        type: 'string',
        description: 'Type of request (demo, trial, consultation, meeting)',
        required: true
      },
      {
        name: 'preferred_timing',
        type: 'string',
        description: 'Customer preferred timing or urgency',
        required: false
      },
      {
        name: 'specific_requirements',
        type: 'array',
        description: 'Specific demo requirements or features to focus on',
        required: false
      }
    ]
  },
  {
    id: 'vip-customer-detector',
    name: 'VIP Customer Detector',
    description: 'Detect VIP customers and apply appropriate tags based on uploaded customer list.',
    category: 'custom-workflows',
    instructions: 'Check if the email sender is a VIP customer by matching their email address against the uploaded VIP customer list. If found, apply the "vip-customer" tag and extract any relevant VIP tier information.',
    variables: [
      {
        name: 'is_vip_customer',
        type: 'boolean',
        description: 'Whether the email sender is a VIP customer',
        required: true
      },
      {
        name: 'vip_tier',
        type: 'string',
        description: 'VIP tier level (gold, platinum, diamond, enterprise)',
        required: false
      },
      {
        name: 'customer_tags',
        type: 'array',
        description: 'Array of tags to apply (e.g., ["vip-customer", "high-priority"])',
        required: false
      },
      {
        name: 'priority_level',
        type: 'string',
        description: 'Priority level for handling (urgent, high, normal)',
        required: false
      },
      {
        name: 'account_manager',
        type: 'string',
        description: 'Assigned account manager for this VIP customer',
        required: false
      }
    ]
  }
];

export const templateCategories: TemplateCategory[] = [
  {
    id: 'customer-feedback',
    name: 'Customer Feedback',
    description: 'Feature requests, suggestions, improvements, and product usability insights',
    icon: '💬',
    templates: predefinedTemplates.filter(t => t.category === 'customer-feedback')
  },
  {
    id: 'issue-tracking',
    name: 'Issue Tracking',
    description: 'Bug reports, errors, glitches, and technical troubleshooting',
    icon: '🐛',
    templates: predefinedTemplates.filter(t => t.category === 'issue-tracking')
  },
  {
    id: 'customer-sentiment',
    name: 'Customer Sentiment',
    description: 'Positive feedback, negative feedback, complaints, and mixed responses',
    icon: '😊',
    templates: predefinedTemplates.filter(t => t.category === 'customer-sentiment')
  },
  {
    id: 'operational-requests',
    name: 'Operational Requests',
    description: 'Account queries, login issues, subscription, billing, and permissions',
    icon: '🔧',
    templates: predefinedTemplates.filter(t => t.category === 'operational-requests')
  },
  {
    id: 'support-service',
    name: 'Support & Service',
    description: 'Troubleshooting steps, escalation needs, and resolution confirmation',
    icon: '🎧',
    templates: predefinedTemplates.filter(t => t.category === 'support-service')
  },
  {
    id: 'sales-opportunities',
    name: 'Sales & Opportunities',
    description: 'Product interest, demo requests, trials, and upgrade inquiries',
    icon: '💰',
    templates: predefinedTemplates.filter(t => t.category === 'sales-opportunities')
  },
  {
    id: 'custom-workflows',
    name: 'Custom Workflows',
    description: 'Team-specific categories, domain-specific classifications, and free-form extraction',
    icon: '⚙️',
    templates: predefinedTemplates.filter(t => t.category === 'custom-workflows')
  }
];

export const sampleEmails = [
  {
    id: 'sample-1',
    sender: 'user@company.com',
    subject: 'Feature Request - Dark Mode Support',
    body: `Hi there,

I've been using your platform for several months now and I really love it! However, I spend long hours working late at night, and I would really appreciate if you could add dark mode support to the interface.

This would be a huge help for reducing eye strain during evening work sessions. I know many of my colleagues would also benefit from this feature.

Is this something you're considering for future releases?

Thanks for all your hard work!
Best regards,
Sarah`
  },
  {
    id: 'sample-2',
    sender: 'developer@techcorp.com',
    subject: 'Bug Report - Login Issues',
    body: `Hello Support Team,

I'm experiencing a critical issue with the login functionality. Here are the details:

Issue: Users cannot log in using their email addresses
Steps to reproduce:
1. Go to login page
2. Enter valid email and password
3. Click login button
4. Page refreshes but user remains logged out

This is affecting multiple users and needs immediate attention. The issue started this morning around 9 AM EST.

Browser: Chrome 91.0.4472.124
OS: macOS Big Sur 11.4

Please help ASAP as this is blocking our entire team.

Thanks,
Mike Johnson`
  },
  {
    id: 'sample-3',
    sender: 'happy.customer@email.com',
    subject: 'Thank you for the quick resolution!',
    body: `Dear Team,

I just wanted to reach out and thank you for resolving my issue so quickly yesterday. Your support team was incredibly helpful and professional.

The fix worked perfectly and I'm back to being productive. Your platform continues to exceed my expectations!

Keep up the excellent work!

Warm regards,
Jennifer Chen`
  },
  {
    id: 'sample-4',
    sender: 'ceo@acmecorp.com',
    subject: 'Urgent: System Integration Issues',
    body: `Hello,

We're experiencing critical integration issues that are affecting our entire workflow. As discussed in our enterprise agreement, we need immediate attention to resolve this.

Our production environment is down and we're losing significant revenue. Please escalate this to your senior technical team immediately.

I expect a call within the next hour with a resolution plan.

Best regards,
John Smith
CEO, Acme Corporation`
  }
];