import type { UploadedData } from '../types';

export interface VipCustomer {
  email: string;
  tier?: string;
  account_manager?: string;
  priority?: string;
  company?: string;
  [key: string]: any;
}

export const findVipCustomer = (
  senderEmail: string, 
  uploadedData: UploadedData[]
): VipCustomer | null => {
  if (!uploadedData || uploadedData.length === 0) return null;
  
  // Look through all uploaded CSV files for VIP customer data
  for (const file of uploadedData) {
    if (!file.data) continue;
    
    // Find a row where the email matches the sender
    const vipCustomer = file.data.find((row: any) => {
      // Check common email column names
      const emailFields = ['email', 'Email', 'EMAIL', 'customer_email', 'contact_email'];
      for (const field of emailFields) {
        if (row[field] && row[field].toLowerCase() === senderEmail.toLowerCase()) {
          return true;
        }
      }
      return false;
    });
    
    if (vipCustomer) {
      // Normalize the data structure
      const emailFields = ['email', 'Email', 'EMAIL', 'customer_email', 'contact_email'];
      const emailField = emailFields.find(field => vipCustomer[field]);
      
      return {
        email: vipCustomer[emailField || 'email'],
        tier: vipCustomer.tier || vipCustomer.Tier || vipCustomer.TIER || vipCustomer.vip_tier,
        account_manager: vipCustomer.account_manager || vipCustomer['Account Manager'] || vipCustomer.manager,
        priority: vipCustomer.priority || vipCustomer.Priority || vipCustomer.PRIORITY,
        company: vipCustomer.company || vipCustomer.Company || vipCustomer.organization,
        ...vipCustomer
      };
    }
  }
  
  return null;
};

export const simulateVipDetection = (
  senderEmail: string,
  uploadedData: UploadedData[]
): {
  is_vip_customer: boolean;
  vip_tier?: string;
  customer_tags: string[];
  priority_level?: string;
  account_manager?: string;
} => {
  const vipCustomer = findVipCustomer(senderEmail, uploadedData);
  
  if (vipCustomer) {
    const tags = ['vip-customer'];
    
    // Add tier-specific tags
    if (vipCustomer.tier) {
      tags.push(`tier-${vipCustomer.tier.toLowerCase()}`);
    }
    
    // Add priority tags
    if (vipCustomer.priority) {
      tags.push(`priority-${vipCustomer.priority.toLowerCase()}`);
    }
    
    return {
      is_vip_customer: true,
      vip_tier: vipCustomer.tier,
      customer_tags: tags,
      priority_level: vipCustomer.priority || 'high',
      account_manager: vipCustomer.account_manager
    };
  }
  
  return {
    is_vip_customer: false,
    customer_tags: []
  };
};