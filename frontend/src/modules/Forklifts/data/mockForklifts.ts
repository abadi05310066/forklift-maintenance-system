import type { Forklift } from "../types/forklift";

const mockForklifts: Forklift[] = [
  {
    id: 1,

    code: "FL-001",
    name: "رافعة المستودع الرئيسي",

    brand: "Toyota",
    model: "8FG25",
    serialNumber: "TY-8FG25-001",
    manufactureYear: 2022,

    fuelType: "Gasoline",

    operatingHours: 4250,
    hourMeter: 4250,

    departmentId: 1,
department: {
  id: 1,
  name: "المستودع",
},
    location: "المصنع الرئيسي",

    status: "Working",
    healthScore: 96,

    purchaseCost: 185000,
   

    
    

    purchaseDate: "2022-02-15",
    

    image: "",
    qrCode: "",

    notes: "",
    createdAt: new Date().toISOString(),
updatedAt: new Date().toISOString(),
  },

  {
    id: 2,

    code: "FL-002",
    name: "رافعة الإنتاج",

    brand: "Hyster",
    model: "H2.5",
    serialNumber: "HY-H25-002",
    manufactureYear: 2021,

    fuelType: "Diesel",

    operatingHours: 6120,
    hourMeter: 6120,

    departmentId: 2,
department: {
  id: 2,
  name: "الإنتاج",
},
    location: "خط الإنتاج",

    status: "Maintenance",
    healthScore: 78,

    purchaseCost: 172000,
    

    
    

    purchaseDate: "2021-03-10",
    

    image: "",
    qrCode: "",

    notes: "",
    createdAt: new Date().toISOString(),
updatedAt: new Date().toISOString(),
  },

  {
    id: 3,

    code: "FL-003",
    name: "رافعة التحميل",

    brand: "CAT",
    model: "DP30",
    serialNumber: "CAT-DP30-003",
    manufactureYear: 2020,

    fuelType: "Diesel",

    operatingHours: 2180,
    hourMeter: 2180,

    departmentId: 3,
department: {
  id: 3,
  name: "الشحن",
},
    location: "ساحة التحميل",

    status: "Stopped",
    healthScore: 54,

    purchaseCost: 168000,
    

    
    

    purchaseDate: "2020-01-08",
   

    image: "",
    qrCode: "",

    notes: "",
    createdAt: new Date().toISOString(),
updatedAt: new Date().toISOString(),
  },
];

export default mockForklifts;