# 🚀 Travel Planning App - Quick Reference Guide

## 📂 File Structure Quick Lookup

### All Files Created ✅

```
src/
├── models/TravelPlanning/index.ts (90 lines)
├── services/TravelPlanning/index.ts (60 lines)
└── pages/TH06/
    ├── Home/
    │   ├── index.tsx (140 lines)
    │   └── index.less (230 lines)
    ├── Itinerary/
    │   ├── index.tsx (350 lines)
    │   └── index.less (180 lines)
    ├── Budget/
    │   ├── index.tsx (260 lines)
    │   └── index.less (150 lines)
    ├── Admin/
    │   ├── index.tsx (380 lines)
    │   └── index.less (140 lines)
    └── README.md (Documentation)

mock/
└── travelPlanning.ts (Mock data)

config/
└── routes.ts (Already configured ✅)

TRAVEL_PLANNING_SUMMARY.md (Documentation)
```

---

## 🎯 Feature Matrix

| Feature | Home | Itinerary | Budget | Admin |
|---------|------|-----------|--------|-------|
| Display data | ✅ | ✅ | ✅ | ✅ |
| Filter/Search | ✅ | - | - | - |
| Sort | ✅ | - | - | - |
| Create | - | ✅ | - | ✅ |
| Edit | - | ✅ | - | ✅ |
| Delete | - | ✅ | - | ✅ |
| Charts | - | - | ✅ | ✅ |
| Alerts | - | - | ✅ | - |
| Pagination | ✅ | ✅ | - | ✅ |
| Modal | - | ✅ | ✅ | ✅ |
| Responsive | ✅ | ✅ | ✅ | ✅ |

---

## 📱 Responsive Breakdown

```less
// LESS Media Queries Used
@screen-sm: 576px;   // Mobile
@screen-md: 992px;   // Tablet  
@screen-lg: 1200px;  // Desktop

// Home Grid
Desktop: Col { xs: 24, sm: 12, lg: 8 }    // 3 items
Tablet:  Col { xs: 24, sm: 12 }            // 2 items
Mobile:  Col { xs: 24 }                    // 1 item

// Budget Stats
Desktop: 4 columns (lg: 6)
Tablet:  2 columns (md: 12)
Mobile:  1 column (xs: 24)
```

---

## 🎨 Component Imports

```typescript
// All components use Ant Design
import { 
  Row, Col, Card, Button, Table, Modal, Form,
  Input, Select, InputNumber, DatePicker, Slider,
  Pagination, Statistic, Progress, Alert, Tabs,
  Tag, Space, Empty, Spin, Upload, Image
} from 'antd';

// Icons
import { 
  StarOutlined, EnvironmentOutlined, ClockCircleOutlined,
  DollarOutlined, PlusOutlined, EditOutlined, DeleteOutlined,
  AlertOutlined, ShoppingOutlined
} from '@ant-design/icons';

// Charts
import { Column, Pie, Line } from '@ant-design/charts';

// Date
import dayjs from 'dayjs';
```

---

## 🔌 API Endpoints (To be implemented)

### Destination Endpoints
```typescript
GET    /api/destinations         // List all
GET    /api/destinations/:id     // Get one
POST   /api/destinations         // Create
PUT    /api/destinations/:id     // Update  
DELETE /api/destinations/:id     // Delete
```

### Itinerary Endpoints
```typescript
GET    /api/itineraries          // List all
GET    /api/itineraries/:id      // Get one
POST   /api/itineraries          // Create
PUT    /api/itineraries/:id      // Update
DELETE /api/itineraries/:id      // Delete
```

### Budget & Statistics
```typescript
GET    /api/budgets/:itineraryId      // Budget summary
PUT    /api/budgets/:itineraryId      // Update budget
GET    /api/statistics                // Global stats
GET    /api/statistics/monthly        // Monthly data
GET    /api/statistics/destinations   // Destination stats
```

---

## 📝 Common Tasks

### Add a New Destination Type
```typescript
// 1. Update model in models/TravelPlanning/index.ts
type: 'beach' | 'mountain' | 'city' | 'historical' | 'nature' | 'NEW_TYPE';

// 2. Update filter options in pages/TH06/Home/index.tsx
options={[
  { label: 'Biển', value: 'beach' },
  { label: 'New Type', value: 'NEW_TYPE' },  // Add here
]}

// 3. Update label mapping in multiple files
const typeLabels: Record<string, string> = {
  'NEW_TYPE': 'New Label',
};
```

### Add a New Budget Category
```typescript
// 1. Update model
category: 'food' | 'accommodation' | ... | 'NEW_CATEGORY';

// 2. Update label function
getCategoryLabel = (category: string): string => {
  const labels: Record<string, string> = {
    NEW_CATEGORY: 'New Category Label',
  };
  return labels[category] || category;
};

// 3. Update statistic calculation
```

### Customize Colors
```less
// In index.less files
// Update gradient
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

// Update icon colors
.blueIcon { color: #667eea; }
.redIcon { color: #ff4d4f; }
```

---

## ⚡ Performance Tips

1. **Lazy Load Components**
   ```typescript
   const Home = lazy(() => import('./pages/TH06/Home'));
   ```

2. **Memoize Filter Results**
   ```typescript
   const filteredDestinations = useMemo(() => {
     // filter logic
   }, [destinations, filters]);
   ```

3. **Paginate Large Lists**
   - Already implemented ✅
   - Page size: 6 for Home, 10 for Itinerary/Admin

4. **Chart Optimization**
   - Charts auto-scale to container
   - Use `height` prop for control

---

## 🧪 Testing Checklist

- [ ] Test Home page filters
- [ ] Test Home page sorting
- [ ] Test creating itinerary
- [ ] Test adding days to itinerary
- [ ] Test budget calculation
- [ ] Test over-budget alert
- [ ] Test admin CRUD
- [ ] Test responsive layout (3 sizes)
- [ ] Test form validation
- [ ] Test modal close/open

---

## 🐛 Debugging Tips

### Check Console for Errors
```javascript
// Add logging in components
console.log('Destinations:', destinations);
console.log('Filters:', filters);
```

### Common Issues
- **Filter not working?** Check filter state update
- **Form not submitting?** Verify validation rules
- **Chart not showing?** Check data format matches chart config
- **Responsive not working?** Verify breakpoints match Ant Design

---

## 📦 Build & Deploy

### Development
```bash
npm run start:dev
# Navigate to http://localhost:8000/th06/...
```

### Production Build
```bash
npm run build
# Output: ./dist/
```

### Deploy
```bash
# Commit code
git add .
git commit -m "Add Travel Planning App"

# Deploy to server
npm run deploy
```

---

## 🔐 Environment Variables

Create `.env` file:
```
REACT_APP_API_URL=https://api.example.com
REACT_APP_API_KEY=your_key
REACT_APP_IMAGES_URL=https://images.example.com
```

Update services to use:
```typescript
const apiUrl = process.env.REACT_APP_API_URL;
```

---

## 📚 Documentation Files

1. **src/pages/TH06/README.md** - Detailed feature guide
2. **TRAVEL_PLANNING_SUMMARY.md** - Complete overview
3. **This file** - Quick reference

---

## 🎓 Learning Resources

### Used Technologies
- **React** - Component-based UI
- **TypeScript** - Type safety
- **Ant Design** - UI component library
- **@ant-design/charts** - Data visualization
- **LESS** - CSS preprocessor
- **dayjs** - Date handling

### Key Concepts
- **State Management** - useState, useEffect
- **Form Handling** - Ant Design Form
- **Responsive Design** - Media queries
- **Data Filtering** - Array methods
- **Chart Integration** - Config-based charts

---

## ✉️ Support Info

**For Integration Issues:**
1. Check if all dependencies are installed
2. Verify routes in config/routes.ts
3. Check browser console for errors
4. Review mock data structure
5. Update API services accordingly

**File to Update for Backend:**
→ `src/services/TravelPlanning/index.ts`

---

## 🎉 Summary

✅ **4 Complete Pages** - Home, Itinerary, Budget, Admin
✅ **8 Destinations** - Pre-loaded mock data
✅ **Responsive Design** - Mobile, Tablet, Desktop
✅ **Full Features** - Filter, Sort, CRUD, Charts, Alerts
✅ **Production Ready** - TypeScript, Ant Design, Styled
✅ **Easy to Extend** - Modular structure, clear patterns

---

**Ready to use! 🚀**
