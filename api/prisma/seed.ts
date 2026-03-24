import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding reference data...');

  // Job Titles
  const jobTitles = [
    { code: 'ANALYST', label: 'Analyst' },
    { code: 'SR_ANALYST', label: 'Senior Analyst' },
    { code: 'MANAGER', label: 'Manager' },
    { code: 'SR_MANAGER', label: 'Senior Manager' },
    { code: 'DIRECTOR', label: 'Director' },
    { code: 'VP', label: 'Vice President' },
    { code: 'SVP', label: 'Senior Vice President' },
    { code: 'ENGINEER', label: 'Engineer' },
    { code: 'SR_ENGINEER', label: 'Senior Engineer' },
    { code: 'CONTRACTOR', label: 'Contractor' },
    { code: 'CONSULTANT', label: 'Consultant' },
    { code: 'ADMIN', label: 'Administrator' },
  ];

  for (const jt of jobTitles) {
    await prisma.referenceJobTitle.upsert({
      where: { code: jt.code },
      update: {},
      create: jt,
    });
  }

  // User Types
  const userTypes = [
    { code: 'STANDARD', label: 'Standard User' },
    { code: 'ADMIN', label: 'Administrator' },
    { code: 'SERVICE', label: 'Service Account' },
    { code: 'CONTRACTOR', label: 'Contractor' },
    { code: 'VENDOR', label: 'Vendor' },
    { code: 'TEMP', label: 'Temporary' },
  ];

  for (const ut of userTypes) {
    await prisma.referenceUserType.upsert({
      where: { code: ut.code },
      update: {},
      create: ut,
    });
  }

  // Applications
  const applications = [
    { code: 'SAP', name: 'SAP ERP', description: 'Enterprise Resource Planning', category: 'Finance' },
    { code: 'SALESFORCE', name: 'Salesforce CRM', description: 'Customer Relationship Management', category: 'Sales' },
    { code: 'WORKDAY', name: 'Workday HCM', description: 'Human Capital Management', category: 'HR' },
    { code: 'JIRA', name: 'Jira', description: 'Project & Issue Tracking', category: 'Engineering' },
    { code: 'CONFLUENCE', name: 'Confluence', description: 'Team Collaboration Wiki', category: 'Engineering' },
    { code: 'GITHUB', name: 'GitHub Enterprise', description: 'Source Control', category: 'Engineering' },
    { code: 'POWERBI', name: 'Power BI', description: 'Business Intelligence', category: 'Analytics' },
    { code: 'TABLEAU', name: 'Tableau', description: 'Data Visualization', category: 'Analytics' },
    { code: 'SERVICENOW', name: 'ServiceNow', description: 'IT Service Management', category: 'IT' },
    { code: 'ZOOM', name: 'Zoom', description: 'Video Conferencing', category: 'Communications' },
    { code: 'SLACK', name: 'Slack', description: 'Team Messaging', category: 'Communications' },
    { code: 'SHAREPOINT', name: 'SharePoint', description: 'Document Management', category: 'Productivity' },
  ];

  for (const app of applications) {
    await prisma.application.upsert({
      where: { code: app.code },
      update: {},
      create: app,
    });
  }

  // Application Classes
  const appClasses = [
    { code: 'SAP_FI', name: 'SAP Finance Module', description: 'SAP Financial Accounting access' },
    { code: 'SAP_MM', name: 'SAP Materials Management', description: 'SAP MM module access' },
    { code: 'SAP_HR', name: 'SAP HR Module', description: 'SAP Human Resources access' },
    { code: 'SF_ADMIN', name: 'Salesforce Admin', description: 'Salesforce administrative access' },
    { code: 'SF_READ', name: 'Salesforce Read-Only', description: 'Salesforce read-only access' },
    { code: 'PBI_AUTHOR', name: 'Power BI Author', description: 'Power BI report authoring' },
    { code: 'PBI_VIEWER', name: 'Power BI Viewer', description: 'Power BI report viewing' },
    { code: 'GH_WRITE', name: 'GitHub Write', description: 'GitHub repository write access' },
    { code: 'GH_ADMIN', name: 'GitHub Admin', description: 'GitHub organization admin' },
  ];

  for (const ac of appClasses) {
    await prisma.applicationClass.upsert({
      where: { code: ac.code },
      update: {},
      create: ac,
    });
  }

  // Data Shares
  const dataShares = [
    { path: '\\\\fileserver\\Finance', name: 'Finance Share', description: 'Finance department shared drive' },
    { path: '\\\\fileserver\\HR', name: 'HR Share', description: 'Human Resources shared drive' },
    { path: '\\\\fileserver\\Engineering', name: 'Engineering Share', description: 'Engineering shared drive' },
    { path: '\\\\fileserver\\Sales', name: 'Sales Share', description: 'Sales department shared drive' },
    { path: '\\\\fileserver\\Marketing', name: 'Marketing Share', description: 'Marketing shared drive' },
    { path: '\\\\fileserver\\Legal', name: 'Legal Share', description: 'Legal department shared drive' },
    { path: '\\\\fileserver\\Operations', name: 'Operations Share', description: 'Operations shared drive' },
    { path: '\\\\fileserver\\Executive', name: 'Executive Share', description: 'Executive team shared drive' },
  ];

  for (const ds of dataShares) {
    await prisma.dataShare.upsert({
      where: { path: ds.path },
      update: {},
      create: ds,
    });
  }

  // Public Folders
  const publicFolders = [
    { path: '\\\\exchange\\Finance\\Invoices', name: 'Finance Invoices', description: 'Finance invoice public folder' },
    { path: '\\\\exchange\\HR\\Policies', name: 'HR Policies', description: 'HR policies public folder' },
    { path: '\\\\exchange\\IT\\Helpdesk', name: 'IT Helpdesk', description: 'IT helpdesk public folder' },
    { path: '\\\\exchange\\Sales\\Leads', name: 'Sales Leads', description: 'Sales leads public folder' },
    { path: '\\\\exchange\\Operations\\Reports', name: 'Operations Reports', description: 'Operations reports folder' },
  ];

  for (const pf of publicFolders) {
    await prisma.publicFolder.upsert({
      where: { path: pf.path },
      update: {},
      create: pf,
    });
  }

  // Mail Lists
  const mailLists = [
    { email: 'all-staff@company.com', name: 'All Staff', description: 'Company-wide mailing list' },
    { email: 'engineering@company.com', name: 'Engineering Team', description: 'Engineering department list' },
    { email: 'finance@company.com', name: 'Finance Team', description: 'Finance department list' },
    { email: 'hr@company.com', name: 'HR Team', description: 'Human Resources list' },
    { email: 'sales@company.com', name: 'Sales Team', description: 'Sales department list' },
    { email: 'marketing@company.com', name: 'Marketing Team', description: 'Marketing department list' },
    { email: 'leadership@company.com', name: 'Leadership Team', description: 'Leadership/exec list' },
    { email: 'it-support@company.com', name: 'IT Support', description: 'IT support distribution list' },
    { email: 'security@company.com', name: 'Security Team', description: 'Security team list' },
    { email: 'compliance@company.com', name: 'Compliance', description: 'Compliance team list' },
  ];

  for (const ml of mailLists) {
    await prisma.mailList.upsert({
      where: { email: ml.email },
      update: {},
      create: ml,
    });
  }

  // Sample Users
  const users = [
    {
      employeeId: 'EMP001',
      userId: 'jsmith',
      firstName: 'John',
      lastName: 'Smith',
      middleInitial: 'A',
      workPhone: '555-0101',
      extension: '201',
      facilitator: 'Jane Doe',
      costCenter: 'CC-1001',
      companyCode: 'CORP',
      jobTitle: 'ENGINEER',
      userType: 'STANDARD',
      isEmployee: true,
    },
    {
      employeeId: 'EMP002',
      userId: 'mjones',
      firstName: 'Mary',
      lastName: 'Jones',
      middleInitial: 'B',
      workPhone: '555-0102',
      extension: '202',
      facilitator: 'Bob Wilson',
      costCenter: 'CC-1002',
      companyCode: 'CORP',
      jobTitle: 'MANAGER',
      userType: 'STANDARD',
      isEmployee: true,
    },
    {
      employeeId: 'EMP003',
      userId: 'rwilliams',
      firstName: 'Robert',
      lastName: 'Williams',
      workPhone: '555-0103',
      costCenter: 'CC-2001',
      companyCode: 'CORP',
      jobTitle: 'ANALYST',
      userType: 'CONTRACTOR',
      isEmployee: false,
    },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { userId: user.userId },
      update: {},
      create: user,
    });
  }

  console.log('Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
