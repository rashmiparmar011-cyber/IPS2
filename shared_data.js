/**
 * India Purchase System - Shared Data Layer
 * Models:
 *  - Level 1: Purchase Order (PO)
 *  - Level 2: Line Items
 *  - Level 3: Goods Receive / Batches
 */

const STORAGE_KEY = 'indiaPurchaseSystem_v2_data';

const DEFAULT_PURCHASE_DATA = [
    {
        poNo: "PO01",
        company: "GRPL",
        poDate: "2026-09-11",
        prNo: "PR-501",
        requestedBy: "Rashmi Parmar",
        supplierName: "Vimal Enterprises",
        supplierCode: "SUP-101",
        department: "Information Technology",
        projectCode: "PRJ-001",
        projectName: "Enterprise Systems Upgrade",
        totalCost: 30000,
        status: "Partial", // New, Partial, Complete
        paymentStatus: "Partially Paid", // Pending, Partially Paid, Fully Paid
        paymentTerm: "50% Payment",
        amountPaid: 15000,
        dueDate: "2026-09-30",
        lineItems: [
            {
                itemKey: "Item001",
                itemName: "MacBook Air M2",
                reqQty: 10,
                recQty: 10,
                uom: "Piece",
                cost: 10000,
                balance: 0,
                status: "Full", // New, Partial, Full
                userAcceptanceStatus: "Accepted", // Pending, Accepted, Rejected
                userAcceptedQty: 10,
                acceptanceRemarks: "All 10 units verified and accepted.",
                location: "IT Store - Rack A-01",
                issuedQty: 2,
                batches: [
                    {
                        grnNo: "GRN/2026/09/0001",
                        batchNo: "B001",
                        recDate: "2026-09-13",
                        recQty: 10,
                        expiryDate: "2027-09-13",
                        invoiceNo: "Inv001",
                        attachment: "inv001_macbook_b1.pdf"
                    }
                ],
                stockMovements: [
                    {
                        id: "MOV-1001",
                        date: "2026-09-13",
                        time: "10:30 AM",
                        type: "INWARD",
                        qty: 10,
                        balanceAfter: 10,
                        recipient: "IT Main Store",
                        department: "IT Store",
                        referenceNo: "GRN-PO01-B1",
                        location: "IT Store - Rack A-01",
                        remarks: "Goods inward received under Batch B001 (Invoice Inv001) - All 10 Accepted"
                    },
                    {
                        id: "MOV-1003",
                        date: "2026-09-17",
                        time: "11:00 AM",
                        type: "ISSUE",
                        qty: 2,
                        balanceAfter: 8,
                        recipient: "Amit Trivedi (Sr. Developer)",
                        department: "Information Technology",
                        project: "Enterprise Systems Upgrade",
                        referenceNo: "ISS-2026-001",
                        location: "IT Store - Rack A-01",
                        remarks: "Issued for Enterprise Systems Upgrade sprint delivery",
                        issuedBy: "ANISH"
                    },
                    {
                        id: "MOV-ADJ-001",
                        date: "2026-10-14",
                        time: "15:30 PM",
                        type: "ADJUSTMENT",
                        qty: 1,
                        balanceAfter: 8,
                        recipient: "ANISH",
                        department: "Information Technology",
                        referenceNo: "ADJ-2026-6651",
                        location: "IT Store - Rack A-01",
                        remarks: "[Surplus / Physical Audit] Physical stock count surplus — 1 spare unit verified during quarterly audit",
                        adjustedBy: "ANISH"
                    }
                ]
            },
            {
                itemKey: "Item002",
                itemName: "Dell Latitude Laptop",
                reqQty: 20,
                recQty: 5,
                uom: "Piece",
                cost: 20000,
                balance: 15,
                status: "Partial",
                userAcceptanceStatus: "Pending",
                userAcceptedQty: 0,
                acceptanceRemarks: "Awaiting physical delivery at desk.",
                location: "Receiving Bay 2",
                issuedQty: 0,
                batches: [
                    {
                        grnNo: "GRN/2026/09/0002",
                        batchNo: "B003",
                        recDate: "2026-09-13",
                        recQty: 5,
                        expiryDate: "2028-09-13",
                        invoiceNo: "Inv001",
                        attachment: "inv001_dell.pdf"
                    }
                ],
                stockMovements: [
                    {
                        id: "MOV-1004",
                        date: "2026-09-13",
                        time: "11:45 AM",
                        type: "INWARD",
                        qty: 5,
                        balanceAfter: 5,
                        recipient: "Receiving Bay",
                        department: "IT Store",
                        referenceNo: "GRN-PO01-B3",
                        location: "Receiving Bay 2",
                        remarks: "Received 5 units under Batch B003 - Awaiting Desk User Acceptance"
                    }
                ]
            }
        ]
    },
    {
        poNo: "PO02",
        company: "GHPL",
        poDate: "2026-09-14",
        prNo: "PR-502",
        requestedBy: "Vimal Kumar",
        supplierName: "Rashmi Tech Corp",
        supplierCode: "SUP-102",
        department: "Network & Infrastructure",
        projectCode: "PRJ-002",
        projectName: "Data Center Modernization",
        totalCost: 100000,
        status: "Complete",
        paymentStatus: "Fully Paid",
        paymentTerm: "Full Payment",
        amountPaid: 100000,
        dueDate: "2026-10-15",
        lineItems: [
            {
                itemKey: "Item003",
                itemName: "Server Rack 42U Enclosure",
                reqQty: 2,
                recQty: 2,
                uom: "Piece",
                cost: 60000,
                balance: 0,
                status: "Full",
                userAcceptanceStatus: "Accepted",
                userAcceptedQty: 2,
                acceptanceRemarks: "Server rack assembled and tested.",
                location: "Data Center - Bay 04",
                issuedQty: 1,
                batches: [
                    {
                        grnNo: "GRN/2026/09/0003",
                        batchNo: "B004",
                        recDate: "2026-09-15",
                        recQty: 2,
                        expiryDate: "N/A",
                        invoiceNo: "Inv003",
                        attachment: "inv003_server_rack.pdf"
                    }
                ],
                stockMovements: [
                    {
                        id: "MOV-1005",
                        date: "2026-09-15",
                        time: "09:30 AM",
                        type: "INWARD",
                        qty: 2,
                        balanceAfter: 2,
                        recipient: "DC Central Store",
                        department: "Network & Infrastructure",
                        referenceNo: "GRN-PO02-B4",
                        location: "Data Center - Bay 04",
                        remarks: "Received Batch B004 (Invoice Inv003) - Verified and Accepted"
                    },
                    {
                        id: "MOV-1006",
                        date: "2026-09-17",
                        time: "16:20 PM",
                        type: "ISSUE",
                        qty: 1,
                        balanceAfter: 1,
                        recipient: "Sanjay Verma (Lead Infra)",
                        department: "Network & Infrastructure",
                        project: "Data Center Modernization",
                        referenceNo: "ISS-2026-002",
                        location: "Data Center - Bay 04",
                        remarks: "Racked in Server Hall A - Row 4",
                        issuedBy: "ANISH"
                    },
                    {
                        id: "MOV-ADJ-002",
                        date: "2026-10-08",
                        time: "10:45 AM",
                        type: "ADJUSTMENT",
                        qty: -1,
                        balanceAfter: 1,
                        recipient: "ANISH",
                        department: "Network & Infrastructure",
                        referenceNo: "ADJ-2026-7732",
                        location: "Data Center - Bay 04",
                        remarks: "[Stock Reduction / Scrap] Cycle count physical audit — 1 unit side-panel transit defect written off per SOP-QA-40",
                        adjustedBy: "ANISH"
                    }
                ]
            },
            {
                itemKey: "Item004",
                itemName: "Cisco 48-Port Managed Switch",
                reqQty: 4,
                recQty: 4,
                uom: "Piece",
                cost: 40000,
                balance: 0,
                status: "Full",
                userAcceptanceStatus: "Accepted",
                userAcceptedQty: 4,
                acceptanceRemarks: "Configured and racked in DC.",
                location: "Network Lab - Rack N-03",
                issuedQty: 1,
                batches: [
                    {
                        grnNo: "GRN/2026/09/0004",
                        batchNo: "B005",
                        recDate: "2026-09-15",
                        recQty: 4,
                        expiryDate: "N/A",
                        invoiceNo: "Inv003",
                        attachment: "inv003_cisco_switch.pdf"
                    }
                ],
                stockMovements: [
                    {
                        id: "MOV-1007",
                        date: "2026-09-15",
                        time: "10:00 AM",
                        type: "INWARD",
                        qty: 4,
                        balanceAfter: 4,
                        recipient: "Network Lab",
                        department: "Network & Infrastructure",
                        referenceNo: "GRN-PO02-B5",
                        location: "Network Lab - Rack N-03",
                        remarks: "Received Batch B005 (Invoice Inv003) - Bench tested & Accepted"
                    },
                    {
                        id: "MOV-1008",
                        date: "2026-09-18",
                        time: "14:40 PM",
                        type: "ISSUE",
                        qty: 1,
                        balanceAfter: 3,
                        recipient: "Ramesh Joshi (Network Admin)",
                        department: "Network & Infrastructure",
                        project: "Data Center Modernization",
                        referenceNo: "ISS-2026-003",
                        location: "Network Lab - Rack N-03",
                        remarks: "Configured for DC aggregation rack",
                        issuedBy: "ANISH"
                    },
                    {
                        id: "MOV-ADJ-003",
                        date: "2026-10-12",
                        time: "14:15 PM",
                        type: "ADJUSTMENT",
                        qty: 1,
                        balanceAfter: 4,
                        recipient: "ANISH",
                        department: "Network & Infrastructure",
                        referenceNo: "ADJ-2026-9210",
                        location: "Network Lab - Rack N-03",
                        remarks: "[Surplus / Physical Audit] Physical inventory count surplus — 1 standby spare switch verified in lab rack N-03",
                        adjustedBy: "ANISH"
                    },
                    {
                        id: "MOV-ADJ-004",
                        date: "2026-10-25",
                        time: "11:30 AM",
                        type: "ADJUSTMENT",
                        qty: -1,
                        balanceAfter: 3,
                        recipient: "ANISH",
                        department: "Network & Infrastructure",
                        referenceNo: "ADJ-2026-8841",
                        location: "Network Lab - Rack N-03",
                        remarks: "[Stock Reduction / Scrap] Periodic cycle audit deduction — 1 defective port unit quarantined for vendor RMA",
                        adjustedBy: "ANISH"
                    }
                ]
            }
        ]
    },
    {
        poNo: "PO03",
        company: "LSPL",
        poDate: "2026-09-15",
        prNo: "PR-503",
        requestedBy: "Priya Sharma",
        supplierName: "TechnoSource Pvt Ltd",
        supplierCode: "SUP-103",
        department: "IT Infrastructure",
        projectCode: "PRJ-003",
        projectName: "LAN Cabling Overhaul",
        totalCost: 45000,
        status: "New",
        paymentStatus: "Pending",
        paymentTerm: "Full Payment",
        amountPaid: 0,
        dueDate: "2026-10-05",
        lineItems: [
            {
                itemKey: "Item005",
                itemName: "Cat6 UTP Cable Roll 305m",
                reqQty: 15,
                recQty: 0,
                uom: "Roll",
                cost: 30000,
                balance: 15,
                status: "New",
                userAcceptanceStatus: "Pending",
                userAcceptedQty: 0,
                acceptanceRemarks: "Awaiting shipment arrival.",
                location: "General Store - Bin C-12",
                issuedQty: 0,
                batches: [],
                stockMovements: []
            },
            {
                itemKey: "Item006",
                itemName: "RJ45 Connectors (Pack of 100)",
                reqQty: 30,
                recQty: 0,
                uom: "Pack",
                cost: 15000,
                balance: 30,
                status: "New",
                userAcceptanceStatus: "Pending",
                userAcceptedQty: 0,
                acceptanceRemarks: "Awaiting shipment arrival.",
                location: "General Store - Bin C-14",
                issuedQty: 0,
                batches: [],
                stockMovements: []
            }
        ]
    },
    {
        poNo: "PO04",
        company: "GRPL",
        poDate: "2026-09-16",
        prNo: "PR-504",
        requestedBy: "John Doe",
        supplierName: "Global Infotech Solutions",
        supplierCode: "SUP-104",
        department: "Administration",
        projectCode: "PRJ-004",
        projectName: "HQ Ergonomic Furniture",
        totalCost: 25000,
        status: "Partial",
        paymentStatus: "Pending",
        paymentTerm: "Partial Payment",
        amountPaid: 0,
        dueDate: "2026-09-25",
        lineItems: [
            {
                itemKey: "Item007",
                itemName: "Ergonomic High-Back Mesh Chair",
                reqQty: 5,
                recQty: 2,
                uom: "Piece",
                cost: 25000,
                balance: 3,
                status: "Partial",
                userAcceptanceStatus: "Rejected",
                userAcceptedQty: 0,
                acceptanceRemarks: "Quality defect / failed on testing — Defective armrest mechanism and torn lumbar cushion.",
                location: "Quarantine Area - Defect Bay",
                issuedQty: 0,
                batches: [
                    {
                        grnNo: "GRN/2026/09/0005",
                        batchNo: "B006",
                        recDate: "2026-09-16",
                        recQty: 2,
                        expiryDate: "N/A",
                        invoiceNo: "Inv004",
                        attachment: "inv004_chairs.pdf"
                    }
                ],
                stockMovements: [
                    {
                        id: "MOV-1009",
                        date: "2026-09-16",
                        time: "15:00 PM",
                        type: "INWARD",
                        qty: 2,
                        balanceAfter: 0,
                        recipient: "Quarantine Desk",
                        department: "Administration",
                        referenceNo: "GRN-PO04-B6",
                        location: "Quarantine Area - Defect Bay",
                        remarks: "Rejected during Desk User Acceptance (defective) - Not available for issue"
                    }
                ]
            }
        ]
    },
    {
        poNo: "PO05",
        company: "GHPL",
        poDate: "2026-09-17",
        prNo: "PR-505",
        requestedBy: "Anish Patel",
        supplierName: "Apex Hardware Systems",
        supplierCode: "SUP-105",
        department: "Operations & Safety",
        projectCode: "PRJ-005",
        projectName: "Facility Calibration & Tooling",
        totalCost: 18000,
        status: "Complete",
        paymentStatus: "Pending",
        paymentTerm: "Full Payment",
        amountPaid: 0,
        dueDate: "2026-10-10",
        lineItems: [
            {
                itemKey: "Item008",
                itemName: "Industrial Digital Calipers (Set of 6)",
                reqQty: 6,
                recQty: 6,
                uom: "Set",
                cost: 18000,
                balance: 0,
                status: "Full",
                userAcceptanceStatus: "Rejected",
                userAcceptedQty: 0,
                acceptanceRemarks: "Quality defect / failed on testing — Calibration certificate expired and sensor display flickering.",
                location: "Quarantine Area - Defect Bay",
                issuedQty: 0,
                batches: [
                    {
                        grnNo: "GRN/2026/09/0006",
                        batchNo: "B007",
                        recDate: "2026-09-17",
                        recQty: 6,
                        expiryDate: "2028-09-17",
                        invoiceNo: "Inv005",
                        attachment: "inv005_calipers.pdf"
                    }
                ],
                stockMovements: [
                    {
                        id: "MOV-1010",
                        date: "2026-09-17",
                        time: "16:45 PM",
                        type: "INWARD",
                        qty: 6,
                        balanceAfter: 0,
                        recipient: "Quarantine Desk",
                        department: "Operations & Safety",
                        referenceNo: "GRN-PO05-B7",
                        location: "Quarantine Area - Defect Bay",
                        remarks: "Rejected during Desk User Acceptance (expired cert) - Not available for issue"
                    }
                ]
            }
        ]
    },
    {
        poNo: "FOC-389102",
        poNumber: "N/A",
        company: "GRPL",
        poDate: "2026-09-25",
        entryDate: "2026-09-25",
        receivedDate: "2026-09-25",
        prNo: "FOC-PR-389",
        requestedBy: "Anish Patel",
        supplierName: "Biochem Labs",
        supplierCode: "SUP-BIO-01",
        department: "Quality Assurance",
        projectCode: "PRJ-TEST-01",
        projectName: "Laboratory Analytical Testing",
        totalCost: 0,
        status: "Complete",
        paymentStatus: "Fully Paid",
        paymentTerm: "Free of Charge (FOC)",
        amountPaid: 0,
        dueDate: "2026-09-25",
        isFOC: true,
        purpose: "Testing",
        lineItems: [
            {
                itemKey: "SVPL-01",
                itemName: "Ascorbic Acid Standard",
                reqQty: 2,
                recQty: 2,
                uom: "Vial",
                cost: 0,
                balance: 0,
                status: "Full",
                userAcceptanceStatus: "Accepted",
                userAcceptedQty: 2,
                acceptanceRemarks: "FOC reference sample received for laboratory assay testing.",
                location: "QA Lab Storage - Rack 1",
                issuedQty: 0,
                isFOC: true,
                purpose: "Testing",
                mfgDate: "2026-08-01",
                expiryDate: "2027-08-01",
                batchNo: "BX-9801",
                coaFile: "",
                batches: [
                    {
                        grnNo: "GRN/2026/09/0007",
                        batchNo: "BX-9801",
                        recDate: "2026-09-25",
                        mfgDate: "2026-08-01",
                        recQty: 2,
                        expiryDate: "2027-08-01",
                        invoiceNo: "DC-BIO-389102",
                        attachment: ""
                    }
                ],
                stockMovements: [
                    {
                        id: "MOV-FOC-389102",
                        date: "2026-09-25",
                        time: "09:30 AM",
                        type: "INWARD_FOC",
                        qty: 2,
                        balanceAfter: 2,
                        recipient: "QA Lab Storage",
                        department: "Quality Assurance",
                        referenceNo: "DC-BIO-389102",
                        location: "QA Lab Storage - Rack 1",
                        remarks: "Goods-In FOC Sample Receipt: Testing - Ascorbic Acid Standard",
                        handledBy: "ANISH"
                    }
                ]
            }
        ]
    },
    {
        poNo: "FOC-411209",
        poNumber: "PO-DUMMY-89",
        company: "GRPL",
        poDate: "2026-09-23",
        entryDate: "2026-09-23",
        receivedDate: "2026-09-23",
        prNo: "PR-DEMO-89",
        requestedBy: "Anish Patel",
        supplierName: "Apex Hardware Systems",
        supplierCode: "SUP-APX-89",
        department: "Health & Safety",
        projectCode: "PRJ-DEMO-89",
        projectName: "Safety Equipment Trial",
        totalCost: 0,
        status: "Complete",
        paymentStatus: "Fully Paid",
        paymentTerm: "Free of Charge (FOC)",
        amountPaid: 0,
        dueDate: "2026-09-23",
        isFOC: true,
        purpose: "Evaluation",
        lineItems: [
            {
                itemKey: "T-045",
                itemName: "Safety Goggles (Demo)",
                reqQty: 5,
                recQty: 5,
                uom: "Piece",
                cost: 0,
                balance: 0,
                status: "Full",
                userAcceptanceStatus: "Accepted",
                userAcceptedQty: 5,
                acceptanceRemarks: "FOC demo sample units received for workshop safety trial.",
                location: "Main Store - Rack A-01",
                issuedQty: 1,
                isFOC: true,
                purpose: "Evaluation",
                mfgDate: "-",
                expiryDate: "-",
                batchNo: "DEMO-01",
                coaFile: "",
                batches: [
                    {
                        grnNo: "GRN/2026/09/0008",
                        batchNo: "DEMO-01",
                        recDate: "2026-09-23",
                        mfgDate: "-",
                        recQty: 5,
                        expiryDate: "-",
                        invoiceNo: "DC-APX-411209",
                        attachment: ""
                    }
                ],
                stockMovements: [
                    {
                        id: "MOV-FOC-411209-1",
                        date: "2026-09-23",
                        time: "11:15 AM",
                        type: "INWARD_FOC",
                        qty: 5,
                        balanceAfter: 5,
                        recipient: "Main Store",
                        department: "Health & Safety",
                        referenceNo: "DC-APX-411209",
                        location: "Main Store - Rack A-01",
                        remarks: "Goods-In FOC Sample Receipt: Evaluation - Safety Goggles (Demo)",
                        handledBy: "ANISH"
                    },
                    {
                        id: "MOV-FOC-411209-2",
                        date: "2026-09-24",
                        time: "15:40 PM",
                        type: "ISSUE",
                        qty: 1,
                        balanceAfter: 4,
                        recipient: "Sunil Rao (Safety Officer)",
                        department: "Health & Safety",
                        referenceNo: "ISS-2026-4112",
                        location: "Main Store - Rack A-01",
                        remarks: "Issued 1 unit for workshop safety evaluation trial",
                        issuedBy: "ANISH"
                    }
                ]
            }
        ]
    }
];

class PurchaseDataManager {
    constructor() {
        this.data = this.loadData();
    }

    loadData() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    let needsSave = false;
                    // Migrate: ensure Item007 is rejected with reason
                    parsed.forEach(po => {
                        if (po.lineItems) {
                            po.lineItems.forEach(li => {
                                if (li.itemKey === 'Item007' && (!li.userAcceptanceStatus || li.userAcceptanceStatus !== 'Rejected')) {
                                    li.userAcceptanceStatus = 'Rejected';
                                    li.acceptanceRemarks = 'Quality defect / failed on testing — Defective armrest mechanism and torn lumbar cushion.';
                                    needsSave = true;
                                }
                            });
                        }
                    });

                    // Migrate: ensure PO05 exists so Rejected tab has rich sample records
                    const hasPo5 = parsed.some(p => p.poNo === 'PO05');
                    if (!hasPo5) {
                        const po5Default = DEFAULT_PURCHASE_DATA.find(p => p.poNo === 'PO05');
                        if (po5Default) {
                            parsed.push(JSON.parse(JSON.stringify(po5Default)));
                            needsSave = true;
                        }
                    }

                    // Migrate: Clean up old FOC-001 and ensure FOC-389102 and FOC-411209 exist for FOC section
                    const oldFocIndex = parsed.findIndex(p => p.poNo === 'FOC-001');
                    if (oldFocIndex !== -1) {
                        parsed.splice(oldFocIndex, 1);
                        needsSave = true;
                    }

                    const focDefaults = DEFAULT_PURCHASE_DATA.filter(p => p.isFOC || (p.poNo && p.poNo.startsWith('FOC')));
                    focDefaults.forEach(def => {
                        const exists = parsed.some(p => p.poNo === def.poNo);
                        if (!exists) {
                            parsed.push(JSON.parse(JSON.stringify(def)));
                            needsSave = true;
                        }
                    });

                    // Migrate: Ensure company field exists on all POs
                    parsed.forEach(po => {
                        if (!po.company) {
                            if (po.poNo === 'PO01') po.company = 'GRPL';
                            else if (po.poNo === 'PO02') po.company = 'GHPL';
                            else if (po.poNo === 'PO03') po.company = 'LSPL';
                            else if (po.poNo === 'PO04') po.company = 'GRPL';
                            else if (po.poNo === 'PO05') po.company = 'GHPL';
                            else po.company = 'GRPL';
                            needsSave = true;
                        }
                    });

                    // Migrate: Ensure inventory fields (location, issuedQty, stockMovements) exist on all items
                    parsed.forEach(po => {
                        if (po.lineItems) {
                            po.lineItems.forEach(li => {
                                if (li.issuedQty === undefined) {
                                    if (li.itemKey === 'Item001') li.issuedQty = 2;
                                    else if (li.itemKey === 'Item003') li.issuedQty = 1;
                                    else if (li.itemKey === 'Item004') li.issuedQty = 1;
                                    else li.issuedQty = 0;
                                    needsSave = true;
                                }
                                if (!li.location) {
                                    if (li.itemKey === 'Item001') li.location = 'IT Store - Rack A-01';
                                    else if (li.itemKey === 'Item002') li.location = 'Receiving Bay 2';
                                    else if (li.itemKey === 'Item003') li.location = 'Data Center - Bay 04';
                                    else if (li.itemKey === 'Item004') li.location = 'Network Lab - Rack N-03';
                                    else if (li.userAcceptanceStatus === 'Rejected') li.location = 'Quarantine Area - Defect Bay';
                                    else li.location = 'Main Store - General Rack';
                                    needsSave = true;
                                }
                                if (li.coaFile === undefined) {
                                    if (li.itemKey === 'Item001') li.coaFile = 'COA-B001-QA-Cert.pdf';
                                    else if (li.itemKey === 'Item004') li.coaFile = 'COA-B005-Compliance.pdf';
                                    else li.coaFile = '';
                                    needsSave = true;
                                }

                                // Clean up test batches on Item001 so only clean primary batch B001 (10) remains
                                if (po.poNo === 'PO01' && li.itemKey === 'Item001') {
                                    if (!li.batches || li.batches.length > 1 || li.batches.some(b => b.batchNo !== 'B001' || b.recQty !== 10)) {
                                        li.batches = [
                                            {
                                                grnNo: "GRN/2026/09/0001",
                                                batchNo: "B001",
                                                recDate: "2026-09-13",
                                                recQty: 10,
                                                expiryDate: "2027-09-13",
                                                invoiceNo: "Inv001",
                                                attachment: "inv001_macbook_b1.pdf"
                                            }
                                        ];
                                        li.recQty = 10;
                                        li.userAcceptedQty = 10;
                                        needsSave = true;
                                    }
                                }
                                if (!li.stockMovements || li.stockMovements.length === 0) {
                                    const defaultPO = DEFAULT_PURCHASE_DATA.find(p => p.poNo === po.poNo);
                                    const defaultItem = defaultPO ? defaultPO.lineItems.find(i => i.itemKey === li.itemKey) : null;
                                    if (defaultItem && defaultItem.stockMovements && defaultItem.stockMovements.length > 0) {
                                        li.stockMovements = JSON.parse(JSON.stringify(defaultItem.stockMovements));
                                    } else {
                                        li.stockMovements = [];
                                        if (li.batches && li.batches.length > 0) {
                                            let runningBal = 0;
                                            li.batches.forEach(b => {
                                                runningBal += Number(b.recQty) || 0;
                                                li.stockMovements.push({
                                                    id: `MOV-IN-${b.batchNo}`,
                                                    date: b.recDate || po.poDate,
                                                    time: '10:00 AM',
                                                    type: 'INWARD',
                                                    qty: Number(b.recQty) || 0,
                                                    balanceAfter: runningBal,
                                                    recipient: 'Warehouse Store',
                                                    department: po.department || 'Store',
                                                    referenceNo: `GRN-${po.poNo}-${b.batchNo}`,
                                                    location: li.location,
                                                    remarks: `Inward receipt Batch ${b.batchNo}`
                                                });
                                            });
                                        }
                                    }
                                    needsSave = true;
                                }

                                // Ensure stock adjustment seed movements exist
                                if (li.stockMovements && !li.stockMovements.some(m => m.type === 'ADJUSTMENT')) {
                                    if (li.itemKey === 'Item004') {
                                        li.stockMovements.push(
                                            {
                                                id: "MOV-ADJ-003",
                                                date: "2026-10-12",
                                                time: "14:15 PM",
                                                type: "ADJUSTMENT",
                                                qty: 1,
                                                balanceAfter: 4,
                                                recipient: "ANISH",
                                                department: "Network & Infrastructure",
                                                referenceNo: "ADJ-2026-9210",
                                                location: "Network Lab - Rack N-03",
                                                remarks: "[Surplus / Physical Audit] Physical inventory count surplus — 1 standby spare switch verified in lab rack N-03",
                                                adjustedBy: "ANISH"
                                            },
                                            {
                                                id: "MOV-ADJ-004",
                                                date: "2026-10-25",
                                                time: "11:30 AM",
                                                type: "ADJUSTMENT",
                                                qty: -1,
                                                balanceAfter: 3,
                                                recipient: "ANISH",
                                                department: "Network & Infrastructure",
                                                referenceNo: "ADJ-2026-8841",
                                                location: "Network Lab - Rack N-03",
                                                remarks: "[Stock Reduction / Scrap] Periodic cycle audit deduction — 1 defective port unit quarantined for vendor RMA",
                                                adjustedBy: "ANISH"
                                            }
                                        );
                                        needsSave = true;
                                    } else if (li.itemKey === 'Item003') {
                                        li.stockMovements.push({
                                            id: "MOV-ADJ-002",
                                            date: "2026-10-08",
                                            time: "10:45 AM",
                                            type: "ADJUSTMENT",
                                            qty: -1,
                                            balanceAfter: 1,
                                            recipient: "ANISH",
                                            department: "Network & Infrastructure",
                                            referenceNo: "ADJ-2026-7732",
                                            location: "Data Center - Bay 04",
                                            remarks: "[Stock Reduction / Scrap] Cycle count physical audit — 1 unit side-panel transit defect written off per SOP-QA-40",
                                            adjustedBy: "ANISH"
                                        });
                                        needsSave = true;
                                    } else if (li.itemKey === 'Item001') {
                                        li.stockMovements.push({
                                            id: "MOV-ADJ-001",
                                            date: "2026-10-14",
                                            time: "15:30 PM",
                                            type: "ADJUSTMENT",
                                            qty: 1,
                                            balanceAfter: 8,
                                            recipient: "ANISH",
                                            department: "Information Technology",
                                            referenceNo: "ADJ-2026-6651",
                                            location: "IT Store - Rack A-01",
                                            remarks: "[Surplus / Physical Audit] Physical stock count surplus — 1 spare unit verified during quarterly audit",
                                            adjustedBy: "ANISH"
                                        });
                                        needsSave = true;
                                    }
                                }
                            });
                        }
                    });

                    // Migrate: Ensure every batch has a formatted GRN No. (GRN/YYYY/MM/NNNN)
                    parsed.forEach(po => {
                        (po.lineItems || []).forEach(li => {
                            (li.batches || []).forEach(b => {
                                if (!b.grnNo || !/^GRN\/\d{4}\/\d{2}\/\d{4}$/.test(b.grnNo)) {
                                    b.grnNo = this.generateNextGrnNo(b.recDate || po.poDate, parsed);
                                    needsSave = true;
                                }
                            });
                        });
                    });

                    if (needsSave) {
                        this.saveData(parsed);
                    }
                    return parsed;
                }
            }
        } catch (e) {
            console.warn("Could not read localStorage, using default data", e);
        }
        this.saveData(DEFAULT_PURCHASE_DATA);
        return JSON.parse(JSON.stringify(DEFAULT_PURCHASE_DATA));
    }

    // Generate sequential GRN No. in GRN/YYYY/MM/NNNN format
    generateNextGrnNo(recDate, dataList) {
        const source = dataList || this.data || DEFAULT_PURCHASE_DATA;
        const dateStr = (recDate && /^\d{4}-\d{2}/.test(recDate)) ? recDate : new Date().toISOString().split('T')[0];
        const parts = dateStr.split('-');
        const year = parts[0] || String(new Date().getFullYear());
        const month = parts[1] || String(new Date().getMonth() + 1).padStart(2, '0');
        const prefix = `GRN/${year}/${month}/`;
        let maxSeq = 0;

        source.forEach(po => {
            (po.lineItems || []).forEach(li => {
                (li.batches || []).forEach(b => {
                    if (b.grnNo && typeof b.grnNo === 'string' && b.grnNo.startsWith(prefix)) {
                        const segs = b.grnNo.split('/');
                        const seq = parseInt(segs[3], 10);
                        if (!isNaN(seq) && seq > maxSeq) maxSeq = seq;
                    }
                });
            });
        });

        return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`;
    }

    saveData(data) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.error("Failed to save to localStorage", e);
        }
        this.data = data;
    }

    resetToDefault() {
        localStorage.removeItem(STORAGE_KEY);
        this.data = JSON.parse(JSON.stringify(DEFAULT_PURCHASE_DATA));
        this.saveData(this.data);
        return this.data;
    }

    getAllPOs() {
        return this.data;
    }

    getPO(poNo) {
        return this.data.find(p => p.poNo.toLowerCase() === poNo.toLowerCase());
    }

    // Goods-In: flatten to line items
    getGoodsInLineItems() {
        const items = [];
        this.data.forEach(po => {
            const isFocPo = Boolean(po.isFOC || (po.poNo && po.poNo.startsWith('FOC')));
            po.lineItems.forEach(li => {
                const isFocItem = Boolean(isFocPo || li.isFOC);
                const batches = li.batches || [];
                const batchRecDate = (batches.length > 0 && batches[batches.length - 1].recDate)
                    ? batches[batches.length - 1].recDate
                    : (batches.length > 0 && batches[0].recDate ? batches[0].recDate : '');
                const reportReceivedDate = batchRecDate || (isFocItem ? (po.receivedDate || po.poDate) : '') || '-';
                const acceptedBy = li.acceptedBy || (li.userAcceptanceStatus === 'Accepted' ? (po.requestedBy || 'ANISH') : '-');
                const rejectedBy = li.rejectedBy || (li.userAcceptanceStatus === 'Rejected' ? (po.requestedBy || 'ANISH') : '-');

                items.push({
                    poNo: po.poNo,
                    focEntryNo: po.poNo,
                    poNumber: po.poNumber || (po.poNo && !po.poNo.startsWith('FOC') ? po.poNo : 'N/A'),
                    poDate: po.poDate,
                    entryDate: po.entryDate || po.poDate,
                    receivedDate: po.receivedDate || po.poDate,
                    reportReceivedDate: reportReceivedDate,
                    supplierName: po.supplierName,
                    requestedBy: po.requestedBy,
                    projectCode: po.projectCode || '',
                    projectName: po.projectName || '',
                    department: po.department || '',
                    prNo: po.prNo || 'N/A',
                    totalCost: po.totalCost,
                    poStatus: po.status,
                    itemKey: li.itemKey,
                    itemName: li.itemName,
                    reqQty: li.reqQty,
                    recQty: li.recQty,
                    balance: li.balance,
                    uom: li.uom,
                    cost: li.cost,
                    status: li.status,
                    userAcceptanceStatus: li.userAcceptanceStatus || 'Pending',
                    acceptedBy: acceptedBy,
                    rejectedBy: rejectedBy,
                    acceptanceRemarks: li.acceptanceRemarks || '',
                    rejectionReason: li.acceptanceRemarks || '',
                    userAcceptedQty: li.userAcceptedQty || 0,
                    batches: batches,
                    isFOC: isFocItem,
                    purpose: li.purpose || po.purpose || 'Testing',
                    mfgDate: li.mfgDate || (batches[0] ? batches[0].mfgDate : '-') || '-',
                    expiryDate: li.expiryDate || (batches[0] ? batches[0].expiryDate : '-') || '-',
                    batchNo: li.batchNo || (batches[0] ? batches[0].batchNo : '-') || '-',
                    company: po.company || 'GRPL'
                });
            });
        });
        return items;
    }

    // User Acceptance: line items from requester perspective
    getUserAcceptanceItems() {
        const items = [];
        this.data.forEach(po => {
            po.lineItems.forEach(li => {
                items.push({
                    poNo: po.poNo,
                    poDate: po.poDate,
                    prNo: po.prNo,
                    supplierName: po.supplierName,
                    requestedBy: po.requestedBy,
                    itemKey: li.itemKey,
                    itemName: li.itemName,
                    reqQty: li.reqQty,
                    recQty: li.recQty,
                    userAcceptedQty: li.userAcceptedQty || 0,
                    uom: li.uom,
                    userAcceptanceStatus: li.userAcceptanceStatus || 'Pending',
                    acceptanceRemarks: li.acceptanceRemarks || '',
                    batches: li.batches || []
                });
            });
        });
        return items;
    }

    // Add batch to a line item in Goods-In
    addBatch(poNo, itemKey, batchData) {
        const po = this.getPO(poNo);
        if (!po) return { success: false, message: 'PO not found' };

        const lineItem = po.lineItems.find(li => li.itemKey.toLowerCase() === itemKey.toLowerCase());
        if (!lineItem) return { success: false, message: 'Line item not found' };

        const qty = Number(batchData.recQty) || 0;
        if (qty <= 0) return { success: false, message: 'Received quantity must be greater than 0' };

        if (!lineItem.batches) lineItem.batches = [];
        const recDate = batchData.recDate || new Date().toISOString().split('T')[0];
        const grnNo = (batchData.grnNo && batchData.grnNo.trim()) ? batchData.grnNo.trim() : this.generateNextGrnNo(recDate);
        lineItem.batches.push({
            grnNo: grnNo,
            batchNo: batchData.batchNo || `B-${Date.now().toString().slice(-4)}`,
            recDate: recDate,
            recQty: qty,
            expiryDate: batchData.expiryDate || 'N/A',
            invoiceNo: batchData.invoiceNo || 'N/A',
            attachment: batchData.attachment || 'attachment.pdf'
        });

        // Recalculate line item received qty and balance
        const totalReceived = lineItem.batches.reduce((sum, b) => sum + Number(b.recQty), 0);
        lineItem.recQty = totalReceived;
        lineItem.balance = Math.max(0, lineItem.reqQty - totalReceived);

        if (lineItem.balance === 0) {
            lineItem.status = 'Full';
        } else if (lineItem.recQty > 0) {
            lineItem.status = 'Partial';
        } else {
            lineItem.status = 'New';
        }

        // Recalculate parent PO status
        const allItemsFull = po.lineItems.every(li => li.status === 'Full');
        const anyItemReceived = po.lineItems.some(li => li.recQty > 0);

        if (allItemsFull) {
            po.status = 'Complete';
        } else if (anyItemReceived) {
            po.status = 'Partial';
        } else {
            po.status = 'New';
        }

        this.saveData(this.data);
        return { success: true, lineItem, po };
    }

    // Update an existing batch
    updateBatch(poNo, itemKey, batchIndex, updatedBatchData) {
        const po = this.getPO(poNo);
        if (!po) return { success: false, message: 'PO not found' };
        const lineItem = po.lineItems.find(li => li.itemKey.toLowerCase() === itemKey.toLowerCase());
        if (!lineItem || !lineItem.batches || !lineItem.batches[batchIndex]) return { success: false, message: 'Batch not found' };

        const newQty = Number(updatedBatchData.recQty);
        if (!newQty || newQty <= 0) {
            return {
                success: false,
                message: 'Received quantity must be greater than 0.'
            };
        }

        const nextRecDate = updatedBatchData.recDate || lineItem.batches[batchIndex].recDate;
        lineItem.batches[batchIndex] = {
            ...lineItem.batches[batchIndex],
            grnNo: (updatedBatchData.grnNo && updatedBatchData.grnNo.trim())
                ? updatedBatchData.grnNo.trim()
                : (lineItem.batches[batchIndex].grnNo || this.generateNextGrnNo(nextRecDate)),
            recDate: nextRecDate,
            recQty: newQty,
            batchNo: updatedBatchData.batchNo || lineItem.batches[batchIndex].batchNo,
            expiryDate: updatedBatchData.expiryDate || lineItem.batches[batchIndex].expiryDate,
            invoiceNo: updatedBatchData.invoiceNo || lineItem.batches[batchIndex].invoiceNo,
            attachment: updatedBatchData.attachment || lineItem.batches[batchIndex].attachment
        };

        // Recalculate
        const totalReceived = lineItem.batches.reduce((sum, b) => sum + Number(b.recQty), 0);
        lineItem.recQty = totalReceived;
        lineItem.balance = Math.max(0, lineItem.reqQty - totalReceived);

        if (lineItem.balance === 0 && lineItem.recQty > 0) {
            lineItem.status = 'Full';
        } else if (lineItem.recQty > 0) {
            lineItem.status = 'Partial';
        } else {
            lineItem.status = 'New';
        }

        const allItemsFull = po.lineItems.every(li => li.status === 'Full');
        const anyItemReceived = po.lineItems.some(li => li.recQty > 0);
        po.status = allItemsFull ? 'Complete' : (anyItemReceived ? 'Partial' : 'New');

        this.saveData(this.data);
        return { success: true, lineItem, po };
    }

    // Delete a batch
    deleteBatch(poNo, itemKey, batchIndex) {
        const po = this.getPO(poNo);
        if (!po) return { success: false };
        const lineItem = po.lineItems.find(li => li.itemKey.toLowerCase() === itemKey.toLowerCase());
        if (!lineItem || !lineItem.batches || !lineItem.batches[batchIndex]) return { success: false };

        lineItem.batches.splice(batchIndex, 1);
        const totalReceived = lineItem.batches.reduce((sum, b) => sum + Number(b.recQty), 0);
        lineItem.recQty = totalReceived;
        lineItem.balance = Math.max(0, lineItem.reqQty - totalReceived);

        if (lineItem.balance === 0 && lineItem.recQty > 0) {
            lineItem.status = 'Full';
        } else if (lineItem.recQty > 0) {
            lineItem.status = 'Partial';
        } else {
            lineItem.status = 'New';
        }

        const allItemsFull = po.lineItems.every(li => li.status === 'Full');
        const anyItemReceived = po.lineItems.some(li => li.recQty > 0);
        po.status = allItemsFull ? 'Complete' : (anyItemReceived ? 'Partial' : 'New');

        this.saveData(this.data);
        return { success: true, lineItem, po };
    }

    // User acceptance update
    updateUserAcceptance(poNo, itemKey, status, remarks = '', acceptedQty = null) {
        const po = this.getPO(poNo);
        if (!po) return { success: false };
        const lineItem = po.lineItems.find(li => li.itemKey.toLowerCase() === itemKey.toLowerCase());
        if (!lineItem) return { success: false };

        lineItem.userAcceptanceStatus = status;
        lineItem.acceptanceRemarks = remarks;
        if (status === 'Accepted') {
            lineItem.userAcceptedQty = acceptedQty !== null ? acceptedQty : lineItem.recQty;
            if (!lineItem.stockMovements) lineItem.stockMovements = [];
            // Check if acceptance inward movement already exists
            const hasAcceptMov = lineItem.stockMovements.some(m => m.type === 'INWARD_ACCEPT');
            if (!hasAcceptMov && lineItem.userAcceptedQty > 0) {
                lineItem.stockMovements.push({
                    id: `MOV-ACC-${Date.now().toString().slice(-5)}`,
                    date: new Date().toISOString().split('T')[0],
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    type: 'INWARD_ACCEPT',
                    qty: lineItem.userAcceptedQty,
                    balanceAfter: Math.max(0, lineItem.userAcceptedQty - (lineItem.issuedQty || 0)),
                    recipient: 'Inventory Active Stock',
                    department: po.department || 'Store',
                    referenceNo: `ACC-${po.poNo}`,
                    location: lineItem.location || 'Main Store',
                    remarks: `Accepted at Desk by Requester: ${remarks || 'Material inspected and approved'}`
                });
            }
        } else if (status === 'Rejected') {
            lineItem.userAcceptedQty = 0;
            if (!lineItem.stockMovements) lineItem.stockMovements = [];
            lineItem.stockMovements.push({
                id: `MOV-REJ-${Date.now().toString().slice(-5)}`,
                date: new Date().toISOString().split('T')[0],
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                type: 'REJECTION',
                qty: 0,
                balanceAfter: 0,
                recipient: 'Quarantine Desk',
                department: po.department || 'Store',
                referenceNo: `REJ-${po.poNo}`,
                location: 'Quarantine Area - Defect Bay',
                remarks: `Material rejected by desk user: ${remarks || 'Defect reported'}`
            });
        }

        this.saveData(this.data);
        return { success: true, lineItem, po };
    }

    // Finance payment recording
    recordPayment(poNo, amount, paymentTerm, referenceNo = '') {
        const po = this.getPO(poNo);
        if (!po) return { success: false };

        po.amountPaid = (po.amountPaid || 0) + Number(amount);
        if (po.amountPaid >= po.totalCost) {
            po.paymentStatus = 'Fully Paid';
            po.amountPaid = po.totalCost;
        } else if (po.amountPaid > 0) {
            po.paymentStatus = 'Partially Paid';
        } else {
            po.paymentStatus = 'Pending';
        }

        if (paymentTerm) po.paymentTerm = paymentTerm;

        this.saveData(this.data);
        return { success: true, po };
    }

    // ==========================================
    // INVENTORY MODULE METHODS
    // ==========================================

    // Get inventory items filtered by PO, available stock, and query
    getInventoryItems(options = {}) {
        const {
            poNo = 'All',
            supplier = 'All',
            company = 'All',
            availableOnly = true,
            search = '',
            department = 'All',
            status = 'All'
        } = options;

        const results = [];

        this.data.forEach(po => {
            if (company && company !== 'All' && (po.company || 'GRPL').toUpperCase() !== company.toUpperCase()) {
                return;
            }

            if (supplier && supplier !== 'All' && (po.supplierName || '').trim().toLowerCase() !== supplier.trim().toLowerCase()) {
                return;
            }

            if (poNo && poNo !== 'All' && po.poNo.toLowerCase() !== poNo.toLowerCase()) {
                return;
            }

            if (!po.lineItems || !Array.isArray(po.lineItems)) return;

            po.lineItems.forEach(li => {
                const isFocItem = Boolean(po.isFOC || li.isFOC || (po.poNo && po.poNo.startsWith('FOC')));
                const recQty = Number(li.recQty) || 0;
                let acceptedQty = 0;
                if (li.userAcceptanceStatus === 'Accepted') {
                    acceptedQty = Number(li.userAcceptedQty > 0 ? li.userAcceptedQty : li.recQty) || 0;
                }

                const issuedQty = Number(li.issuedQty) || 0;
                const availableQty = Math.max(0, acceptedQty - issuedQty);
                const reqQty = Number(li.reqQty) || 1;
                const totalCost = Number(li.cost) || 0;
                const unitCost = reqQty > 0 ? (totalCost / reqQty) : totalCost;
                const availableValue = availableQty * unitCost;

                let stockStatus = 'In Stock';
                if (li.userAcceptanceStatus === 'Rejected') {
                    stockStatus = 'Rejected / Defective';
                } else if (li.userAcceptanceStatus === 'Pending') {
                    stockStatus = 'Pending Acceptance';
                } else if (recQty === 0) {
                    stockStatus = 'Awaiting Delivery';
                } else if (availableQty === 0 && acceptedQty > 0) {
                    stockStatus = 'Fully Dispatched';
                } else if (availableQty <= 2 && availableQty > 0) {
                    stockStatus = 'Low Stock';
                } else {
                    stockStatus = 'In Stock';
                }

                // If availableOnly is true, skip items with no available stock (unless viewing FOC tab)
                if (availableOnly && availableQty <= 0 && status !== 'FOC') {
                    return;
                }

                // Search query filter (Item code, Item name, PO No, Supplier, Location)
                if (search && search.trim() !== '') {
                    const q = search.trim().toLowerCase();
                    const match = (
                        (li.itemKey && li.itemKey.toLowerCase().includes(q)) ||
                        (li.itemName && li.itemName.toLowerCase().includes(q)) ||
                        (po.poNo && po.poNo.toLowerCase().includes(q)) ||
                        (po.supplierName && po.supplierName.toLowerCase().includes(q)) ||
                        (li.location && li.location.toLowerCase().includes(q))
                    );
                    if (!match) return;
                }

                // Department filter
                if (department && department !== 'All') {
                    if (po.department !== department) return;
                }

                // Stock status filter (including new FOC tab filter)
                if (status && status !== 'All') {
                    if (status === 'FOC') {
                        if (!isFocItem) return;
                    } else {
                        if (isFocItem) return;
                        if (status === 'Low Stock' && stockStatus !== 'Low Stock') return;
                        if (status === 'In Stock' && stockStatus !== 'In Stock') return;
                        if (status === 'Fully Dispatched' && stockStatus !== 'Fully Dispatched') return;
                        if (status === 'Rejected' && stockStatus !== 'Rejected / Defective') return;
                        if (status === 'Pending' && stockStatus !== 'Pending Acceptance') return;
                    }
                } else if (status === 'All') {
                    // For standard All Inventory Items tab, exclude FOC so it displays cleanly in the FOC tab,
                    // unless querying a specific PO directly or includeFoc is true
                    if (isFocItem && options.includeFoc !== true && (!poNo || poNo === 'All')) return;
                }

                results.push({
                    company: po.company || 'GRPL',
                    poNo: po.poNo,
                    focEntryNo: po.poNo,
                    poNumber: po.poNumber || (po.poNo && !po.poNo.startsWith('FOC') ? po.poNo : 'N/A'),
                    poDate: po.poDate,
                    entryDate: po.entryDate || po.poDate,
                    receivedDate: po.receivedDate || po.poDate,
                    prNo: po.prNo || 'N/A',
                    supplierName: po.supplierName,
                    supplierCode: po.supplierCode,
                    department: po.department,
                    projectCode: po.projectCode,
                    projectName: po.projectName,
                    totalPoCost: po.totalCost,
                    poStatus: po.status,
                    itemKey: li.itemKey,
                    itemName: li.itemName,
                    reqQty: reqQty,
                    recQty: recQty,
                    userAcceptanceStatus: li.userAcceptanceStatus || 'Pending',
                    userAcceptedQty: acceptedQty,
                    acceptanceRemarks: li.acceptanceRemarks || '',
                    issuedQty: issuedQty,
                    availableQty: availableQty,
                    uom: li.uom || 'Piece',
                    cost: totalCost,
                    unitCost: Math.round(unitCost * 100) / 100,
                    availableValue: Math.round(availableValue * 100) / 100,
                    location: li.location || 'Main Warehouse',
                    stockStatus: stockStatus,
                    batches: li.batches || [],
                    stockMovements: li.stockMovements || [],
                    coaFile: li.coaFile || '',
                    isFOC: isFocItem,
                    purpose: li.purpose || po.purpose || 'Testing',
                    batchNo: li.batchNo || (li.batches && li.batches[0] ? li.batches[0].batchNo : '-') || '-',
                    mfgDate: li.mfgDate || (li.batches && li.batches[0] ? li.batches[0].mfgDate : '-') || '-',
                    expiryDate: li.expiryDate || (li.batches && li.batches[0] ? li.batches[0].expiryDate : '-') || '-'
                });
            });
        });

        return results;
    }

    // Get KPI counts for Inventory dashboard
    getInventoryKPIs(poNo = 'All') {
        const allItems = this.getInventoryItems({ poNo, availableOnly: false });
        let totalAvailableUnits = 0;
        let totalInventoryValue = 0;
        let inStockItemCount = 0;
        let totalIssuedUnits = 0;
        const poSet = new Set();

        allItems.forEach(item => {
            totalAvailableUnits += item.availableQty;
            totalInventoryValue += item.availableValue;
            totalIssuedUnits += item.issuedQty;
            if (item.availableQty > 0) {
                inStockItemCount++;
                poSet.add(item.poNo);
            }
        });

        return {
            totalAvailableUnits,
            totalInventoryValue: Math.round(totalInventoryValue),
            inStockItemCount,
            totalIssuedUnits,
            totalPOsWithStock: poSet.size,
            totalItems: allItems.length
        };
    }

    // Issue stock from available inventory to user / department / project
    issueStock(poNo, itemKey, issueDetails) {
        const po = this.getPO(poNo);
        if (!po) return { success: false, message: `PO "${poNo}" not found.` };

        const li = po.lineItems.find(i => i.itemKey.toLowerCase() === itemKey.toLowerCase());
        if (!li) return { success: false, message: `Item "${itemKey}" not found in PO "${poNo}".` };

        const qty = Number(issueDetails.qty) || 0;
        if (qty <= 0) return { success: false, message: 'Issue quantity must be at least 1 unit.' };

        const acceptedQty = li.userAcceptanceStatus === 'Accepted' ? Number(li.userAcceptedQty > 0 ? li.userAcceptedQty : li.recQty) : 0;
        const currentIssued = Number(li.issuedQty) || 0;
        const currentAvailable = Math.max(0, acceptedQty - currentIssued);

        if (qty > currentAvailable) {
            return {
                success: false,
                message: `Cannot issue ${qty} units. Only ${currentAvailable} units are available in stock.`
            };
        }

        li.issuedQty = currentIssued + qty;
        const newAvailable = currentAvailable - qty;

        if (!li.stockMovements) li.stockMovements = [];

        const now = new Date();
        const dateStr = issueDetails.date || now.toISOString().split('T')[0];
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const movement = {
            id: `ISS-${Date.now().toString().slice(-6)}`,
            date: dateStr,
            time: timeStr,
            type: 'ISSUE',
            qty: qty,
            balanceAfter: newAvailable,
            recipient: issueDetails.recipient || 'N/A',
            department: issueDetails.department || po.department || 'N/A',
            project: issueDetails.project || po.projectName || 'N/A',
            referenceNo: issueDetails.referenceNo || `ISS-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
            location: issueDetails.location || li.location || 'Main Store',
            remarks: issueDetails.remarks || 'Stock issued from available inventory',
            issuedBy: issueDetails.issuedBy || 'ANISH'
        };

        li.stockMovements.push(movement);
        this.saveData(this.data);

        return { success: true, item: li, movement, po };
    }

    // Return previously issued stock back to available inventory, or return available stock to vendor
    returnStock(poNo, itemKey, returnDetails) {
        const po = this.getPO(poNo);
        if (!po) return { success: false, message: `PO "${poNo}" not found.` };

        const li = po.lineItems.find(i => i.itemKey.toLowerCase() === itemKey.toLowerCase());
        if (!li) return { success: false, message: `Item "${itemKey}" not found in PO "${poNo}".` };

        const qty = Number(returnDetails.qty) || 0;
        if (qty <= 0) return { success: false, message: 'Return quantity must be at least 1 unit.' };

        const returnType = returnDetails.type || 'STORE'; // 'STORE' or 'VENDOR'
        const acceptedQty = li.userAcceptanceStatus === 'Accepted' ? Number(li.userAcceptedQty > 0 ? li.userAcceptedQty : li.recQty) : 0;
        const currentIssued = Number(li.issuedQty) || 0;
        const currentAvailable = Math.max(0, acceptedQty - currentIssued);

        if (!li.stockMovements) li.stockMovements = [];
        const now = new Date();
        const dateStr = returnDetails.date || now.toISOString().split('T')[0];
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        if (returnType === 'VENDOR') {
            if (qty > currentAvailable) {
                return {
                    success: false,
                    message: `Cannot return ${qty} units to vendor. Maximum available stock to return is ${currentAvailable}.`
                };
            }
            if (li.userAcceptedQty !== undefined && li.userAcceptedQty !== null && li.userAcceptedQty > 0) {
                li.userAcceptedQty = Math.max(0, Number(li.userAcceptedQty) - qty);
            } else {
                li.recQty = Math.max(0, Number(li.recQty) - qty);
            }
            const newAccepted = li.userAcceptanceStatus === 'Accepted' ? Number(li.userAcceptedQty > 0 ? li.userAcceptedQty : li.recQty) : 0;
            const newAvailable = Math.max(0, newAccepted - currentIssued);

            const movement = {
                id: `RTV-${Date.now().toString().slice(-6)}`,
                date: dateStr,
                time: timeStr,
                type: 'RETURN_VENDOR',
                qty: qty,
                balanceAfter: newAvailable,
                recipient: po.supplierName,
                department: po.department || 'Stores',
                project: po.projectName || 'N/A',
                referenceNo: returnDetails.referenceNo || `RTV-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
                location: li.location || 'Main Store',
                remarks: returnDetails.remarks || 'Stock returned to vendor / supplier (RTV)',
                receivedBy: returnDetails.receivedBy || 'ANISH'
            };

            li.stockMovements.push(movement);
            this.saveData(this.data);
            return { success: true, message: `Successfully returned ${qty} units to vendor ${po.supplierName}!`, item: li, movement, po };
        } else {
            if (qty > currentIssued) {
                return {
                    success: false,
                    message: `Cannot return ${qty} units. Maximum issued units available to return is ${currentIssued}.`
                };
            }

            li.issuedQty = currentIssued - qty;
            const newAvailable = Math.max(0, acceptedQty - li.issuedQty);

            const movement = {
                id: `RET-${Date.now().toString().slice(-6)}`,
                date: dateStr,
                time: timeStr,
                type: 'RETURN',
                qty: qty,
                balanceAfter: newAvailable,
                recipient: returnDetails.returnedBy || 'N/A',
                department: returnDetails.department || po.department || 'N/A',
                project: po.projectName || 'N/A',
                referenceNo: returnDetails.referenceNo || `RET-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
                location: li.location || 'Main Store',
                remarks: returnDetails.remarks || 'Stock returned back to available inventory',
                receivedBy: returnDetails.receivedBy || 'ANISH'
            };

            li.stockMovements.push(movement);
            this.saveData(this.data);
            return { success: true, message: `Successfully returned ${qty} units back to store!`, item: li, movement, po };
        }
    }

    // Adjust physical stock count (Audits, scrap, discrepancy)
    adjustStock(poNo, itemKey, adjustDetails) {
        const po = this.getPO(poNo);
        if (!po) return { success: false, message: `PO "${poNo}" not found.` };

        const li = po.lineItems.find(i => i.itemKey.toLowerCase() === itemKey.toLowerCase());
        if (!li) return { success: false, message: `Item "${itemKey}" not found in PO "${poNo}".` };

        const qty = Number(adjustDetails.qty) || 0;
        if (qty <= 0) return { success: false, message: 'Adjustment quantity must be greater than zero.' };

        const adjustType = adjustDetails.type || 'DEDUCT'; // 'ADD' or 'DEDUCT'
        const acceptedQty = li.userAcceptanceStatus === 'Accepted' ? Number(li.userAcceptedQty > 0 ? li.userAcceptedQty : li.recQty) : 0;
        const currentIssued = Number(li.issuedQty) || 0;
        const currentAvailable = Math.max(0, acceptedQty - currentIssued);

        if (adjustType === 'DEDUCT') {
            if (qty > currentAvailable) {
                return {
                    success: false,
                    message: `Cannot deduct ${qty} units. Current available stock is only ${currentAvailable}.`
                };
            }
            li.issuedQty = currentIssued + qty;
        } else {
            // Surplus adjustment
            li.issuedQty = Math.max(0, currentIssued - qty);
        }

        const newAvailable = Math.max(0, acceptedQty - li.issuedQty);

        if (!li.stockMovements) li.stockMovements = [];

        const now = new Date();
        const dateStr = adjustDetails.date || now.toISOString().split('T')[0];
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const movement = {
            id: `ADJ-${Date.now().toString().slice(-6)}`,
            date: dateStr,
            time: timeStr,
            type: 'ADJUSTMENT',
            qty: (adjustType === 'DEDUCT' ? -qty : qty),
            balanceAfter: newAvailable,
            recipient: adjustDetails.adjustedBy || 'ANISH',
            department: po.department || 'Store Audit',
            project: po.projectName || 'Audit',
            referenceNo: adjustDetails.referenceNo || `ADJ-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
            location: li.location || 'Main Store',
            remarks: `[${adjustType === 'DEDUCT' ? 'Stock Reduction / Scrap' : 'Surplus / Physical Audit'}] ${adjustDetails.remarks || 'Stock count adjustment'}`,
            adjustedBy: adjustDetails.adjustedBy || 'ANISH'
        };

        li.stockMovements.push(movement);
        this.saveData(this.data);

        return { success: true, item: li, movement, po };
    }

    // Update storage location / rack / bin
    updateItemLocation(poNo, itemKey, newLocation) {
        const po = this.getPO(poNo);
        if (!po) return { success: false, message: `PO "${poNo}" not found.` };

        const li = po.lineItems.find(i => i.itemKey.toLowerCase() === itemKey.toLowerCase());
        if (!li) return { success: false, message: `Item "${itemKey}" not found.` };

        li.location = (newLocation || 'Main Store').trim();
        this.saveData(this.data);
        return { success: true, item: li };
    }

    // Update COA file attachment
    updateItemCOA(poNo, itemKey, fileName) {
        const po = this.getPO(poNo);
        if (!po) return { success: false, message: `PO "${poNo}" not found.` };

        const li = po.lineItems.find(i => i.itemKey.toLowerCase() === itemKey.toLowerCase());
        if (!li) return { success: false, message: `Item "${itemKey}" not found.` };

        li.coaFile = (fileName || '').trim();
        this.saveData(this.data);
        return { success: true, item: li };
    }

    // Get item stock movements
    getItemStockMovements(poNo, itemKey) {
        const po = this.getPO(poNo);
        if (!po) return [];

        const li = po.lineItems.find(i => i.itemKey.toLowerCase() === itemKey.toLowerCase());
        if (!li) return [];

        return li.stockMovements || [];
    }

    // Add Manual Goods-In Entry for FOC (Free of Charge) item
    addManualFocEntry(focData) {
        const now = new Date();
        const dateStr = focData.recDate || focData.receivedDate || focData.entryDate || now.toISOString().split('T')[0];
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        // Calculate next FOC PO identifier if not provided (e.g. FOC-389102 format)
        let focPoNo = (focData.focEntryNo || focData.focNo || focData.poNo || '').trim();
        if (!focPoNo) {
            focPoNo = `FOC-${Math.floor(100000 + Math.random() * 900000)}`;
        }

        const poNumber = (focData.poNumber || 'N/A').trim();
        const purpose = focData.purpose || 'Testing';
        const mfgDate = focData.mfgDate || '-';
        const expiryDate = focData.expiryDate || '-';
        const batchNo = (focData.batchNo || '').trim() || `BX-${Math.floor(1000 + Math.random() * 9000)}`;
        const dcNo = (focData.dcNo || focData.invoiceNo || '').trim() || `DC-FOC-${Math.floor(1000 + Math.random() * 9000)}`;
        const location = (focData.location || '').trim() || 'QA Lab Storage - Rack 1';
        const department = focData.department || 'Quality Assurance';
        const supplierName = (focData.supplierName || '').trim() || 'Vendor FOC';
        const itemName = (focData.itemName || focData.productName || '').trim() || 'FOC Sample Material';
        const itemKey = (focData.itemKey || focData.productCode || '').trim() || `FOC-ITM-${Math.floor(100 + Math.random() * 900)}`;
        const recQty = Number(focData.recQty || focData.qty) || 1;
        const uom = focData.uom || 'Piece';
        const remarks = (focData.remarks || '').trim() || `Free of Charge (FOC) sample received for ${purpose}`;
        const projectName = (focData.projectName || '').trim() || `${purpose} Sample Evaluation`;
        const company = focData.company || 'GRPL';

        const newPo = {
            poNo: focPoNo,
            focEntryNo: focPoNo,
            poNumber: poNumber,
            company: company,
            poDate: dateStr,
            entryDate: dateStr,
            receivedDate: dateStr,
            prNo: `FOC-${dcNo}`,
            requestedBy: focData.receivedBy || 'ANISH',
            supplierName: supplierName,
            supplierCode: focData.supplierCode || 'SUP-FOC',
            department: department,
            projectCode: 'PRJ-FOC',
            projectName: projectName,
            totalCost: 0,
            status: 'Complete',
            paymentStatus: 'Fully Paid',
            paymentTerm: 'Free of Charge (FOC)',
            amountPaid: 0,
            dueDate: dateStr,
            isFOC: true,
            purpose: purpose,
            lineItems: [
                {
                    itemKey: itemKey,
                    itemName: itemName,
                    reqQty: recQty,
                    recQty: recQty,
                    uom: uom,
                    cost: 0,
                    balance: 0,
                    status: 'Full',
                    userAcceptanceStatus: 'Accepted',
                    userAcceptedQty: recQty,
                    acceptanceRemarks: remarks,
                    location: location,
                    issuedQty: 0,
                    isFOC: true,
                    purpose: purpose,
                    mfgDate: mfgDate,
                    expiryDate: expiryDate,
                    batchNo: batchNo,
                    coaFile: focData.coaFile || '',
                    batches: [
                        {
                            grnNo: (focData.grnNo && focData.grnNo.trim()) ? focData.grnNo.trim() : this.generateNextGrnNo(dateStr),
                            batchNo: batchNo,
                            recDate: dateStr,
                            mfgDate: mfgDate,
                            recQty: recQty,
                            expiryDate: expiryDate,
                            invoiceNo: dcNo,
                            attachment: ''
                        }
                    ],
                    stockMovements: [
                        {
                            id: `MOV-FOC-${Date.now().toString().slice(-6)}`,
                            date: dateStr,
                            time: timeStr,
                            type: 'INWARD_FOC',
                            qty: recQty,
                            balanceAfter: recQty,
                            recipient: location,
                            department: department,
                            referenceNo: dcNo,
                            location: location,
                            remarks: `Goods-In FOC Sample Receipt: ${purpose} - ${itemName}`,
                            handledBy: focData.receivedBy || 'ANISH'
                        }
                    ]
                }
            ]
        };

        this.data.unshift(newPo);
        this.saveData(this.data);

        // Dispatch storage/update events for real-time reactivity
        try {
            window.dispatchEvent(new CustomEvent('ips_data_updated', { detail: { poNo: focPoNo, itemKey } }));
            window.dispatchEvent(new CustomEvent('ips_inventory_updated', { detail: { poNo: focPoNo, itemKey } }));
        } catch (e) {}

        return { success: true, po: newPo, item: newPo.lineItems[0] };
    }
}

// Global instance
window.PurchaseData = new PurchaseDataManager();
