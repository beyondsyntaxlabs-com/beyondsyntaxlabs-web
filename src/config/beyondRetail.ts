export type Location = {
  locationId: string;
  locationName: string;
  description: string;
};

export type Product = {
  productId: string;
  productName: string;
  description: string;
};

export type Supplier = {
  supplierId: string;
  supplierName: string;
  description: string;
};

export const beyondRetail = {
  company: {
    companyId: "BEYOND-RETAIL",
    companyName: "Beyond Retail",
    description: "A fictional retail supply-chain company used to teach software engineering.",
    headOffice: "New Delhi, India",
  },
  warehouses: [
    { locationId: "DEL-WH-001", locationName: "Okhla Warehouse", description: "Primary Distribution Center" },
    { locationId: "DEL-WH-002", locationName: "Bawana Warehouse", description: "North Delhi Distribution Center" },
    { locationId: "DEL-WH-003", locationName: "Narela Warehouse", description: "Reserve Warehouse" },
  ],
  stores: [
    { locationId: "DEL-ST-CP-001", locationName: "Connaught Place Flagship Store", description: "Flagship retail store" },
    { locationId: "DEL-ST-SKT-001", locationName: "Saket Store", description: "Retail store" },
    { locationId: "DEL-ST-DWK-001", locationName: "Dwarka Store", description: "Retail store" },
    { locationId: "DEL-ST-RHN-001", locationName: "Rohini Store", description: "Retail store" },
    { locationId: "DEL-ST-KBG-001", locationName: "Karol Bagh Store", description: "Retail store" },
    { locationId: "DEL-ST-LJN-001", locationName: "Lajpat Nagar Store", description: "Retail store" },
  ],
  products: [
    { productId: "PRD-LAP-001", productName: "Dell Latitude 5450", description: "Laptop" },
    { productId: "PRD-MON-001", productName: "Dell 27 Monitor", description: "Monitor" },
    { productId: "PRD-KBD-001", productName: "Dell Wireless Keyboard", description: "Keyboard" },
    { productId: "PRD-MSE-001", productName: "Logitech Wireless Mouse", description: "Mouse" },
    { productId: "PRD-SSD-001", productName: "Samsung SSD 1TB", description: "Storage" },
  ],
  suppliers: [
    { supplierId: "DEL-SUP-001", supplierName: "Dell India", description: "Supplier" },
    { supplierId: "DEL-SUP-002", supplierName: "HP India", description: "Supplier" },
    { supplierId: "DEL-SUP-003", supplierName: "Lenovo India", description: "Supplier" },
  ],
  businessModules: ["Inventory", "Warehouse", "Orders", "Stores", "Suppliers", "Purchase Orders", "Sales Orders", "Transfers", "Shipments", "Returns", "Forecasting", "Pricing", "Notifications", "Dashboard", "Analytics"],
} as const;
