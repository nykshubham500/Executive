export const projects = [
    {
        id: 1,
        name: 'Neo',
        status: 'Active',
        summary: 'Core infrastructure compliance monitoring for Neo project phase 1.',
        complianceRate: 94,
        reportsConfigured: 8,
        upcomingReport: 'Daily Generation Report',
        nextDue: '2023-10-26T10:00:00'
    },
    {
        id: 2,
        name: 'Serentica',
        status: 'Active',
        summary: 'Regulatory reporting and environmental impact assessments.',
        complianceRate: 88,
        reportsConfigured: 5,
        upcomingReport: 'Monthly MIS',
        nextDue: '2023-11-01T14:00:00'
    },
    {
        id: 3,
        name: 'Athena',
        status: 'Active',
        summary: 'External audit preparation and quarterly internal reviews.',
        complianceRate: 91,
        reportsConfigured: 12,
        upcomingReport: 'Quarterly Compliance',
        nextDue: '2023-12-31T23:59:59'
    },
    {
        id: 4,
        name: 'TCPL',
        status: 'Active',
        summary: 'Legal and financial reporting for TCPL joint venture.',
        complianceRate: 100,
        reportsConfigured: 3,
        upcomingReport: 'Annual Audit',
        nextDue: '2023-11-15T17:00:00'
    },
];

export const users = [
    { id: 1, name: 'Shubham Nayak', role: 'Admin', avatar: 'SN', email: 'shubham@truboard.com' },
    { id: 2, name: 'John Doe', role: 'Maker', avatar: 'JD', email: 'john.doe@example.com' },
    { id: 3, name: 'Jane Smith', role: 'Checker', avatar: 'JS', email: 'jane.smith@example.com' },
    { id: 4, name: 'Alice Cooper', role: 'Maker', avatar: 'AC', email: 'alice.c@example.com' },
    { id: 5, name: 'Bob Marley', role: 'Checker', avatar: 'BM', email: 'bob.m@example.com' },
];

export const reports = [
    {
        id: 101,
        title: 'Daily Generation Report',
        project: 'Neo',
        period: 'Daily',
        submittedBy: 'John Doe',
        submittedAt: '2023-10-25T10:30:00',
        status: 'Approved',
        version: 'v1.0',
        checker: 'Jane Smith',
        maker: 'John Doe',
        dueDate: '2023-10-25T10:00:00'
    },
    {
        id: 102,
        title: 'Monthly MIS',
        project: 'Serentica',
        period: 'Monthly',
        submittedBy: 'John Doe',
        submittedAt: '2023-10-01T14:15:00',
        status: 'Pending',
        version: 'v1.0',
        checker: 'Jane Smith',
        maker: 'John Doe',
        dueDate: '2023-11-01T12:00:00'
    },
    {
        id: 103,
        title: 'Quarterly Compliance',
        project: 'Athena',
        period: 'Quarterly',
        submittedBy: 'Alice Cooper',
        submittedAt: '2023-09-30T09:00:00',
        status: 'Rejected',
        version: 'v2.1',
        checker: 'Bob Marley',
        maker: 'Alice Cooper',
        dueDate: '2023-09-30T18:00:00'
    },
    {
        id: 104,
        title: 'Annual Audit',
        project: 'TCPL',
        period: 'Annual',
        status: 'Due',
        dueDate: '2023-11-15T17:00:00',
        maker: 'John Doe',
        checker: 'Jane Smith',
        dueDate: '2023-11-15T17:00:00'
    },
    {
        id: 105,
        title: 'Weekly Status',
        project: 'Neo',
        period: 'Weekly',
        submittedBy: 'John Doe',
        submittedAt: '2023-10-20T16:45:00',
        status: 'Approved',
        version: 'v1.0',
        checker: 'Jane Smith',
        maker: 'John Doe',
        dueDate: '2023-10-21T09:00:00'
    }
];

export const escalationMatrix = [
    { level: 'L1', user: 'Jane Smith', delay: '24 Hours', email: 'jane.smith@truboard.com' },
    { level: 'L2', user: 'Shubham Nayak', delay: '48 Hours', email: 'shubham.n@truboard.com' },
    { level: 'L3', user: 'Director', delay: '72 Hours', email: 'director@truboard.com' },
];

export const projectMembers = [
    { id: 1, name: 'Shubham Nayak', role: 'Admin', access: 'Full Access' },
    { id: 2, name: 'John Doe', role: 'Maker', access: 'Write Access' },
    { id: 3, name: 'Jane Smith', role: 'Checker', access: 'Review Access' },
    { id: 4, name: 'Alice Cooper', role: 'Maker', access: 'Write Access' },
    { id: 5, name: 'Bob Marley', role: 'Checker', access: 'Review Access' },
];
