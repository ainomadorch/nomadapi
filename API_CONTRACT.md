# API Data Contract

## Endpoint: `/api/data`

**Method:** `GET`  
**Authentication:** None (public endpoint - MVP)  
**Content-Type:** `application/json`

---

## Request

### Query Parameters

| Parameter | Type | Default | Required | Range | Description |
|-----------|------|---------|----------|-------|-------------|
| `limit` | integer | 10 | No | 1-100 | Maximum number of items to return |

### Example Requests

```bash
# Default (returns 10 items)
GET http://localhost:3000/api/data

# Custom limit
GET http://localhost:3000/api/data?limit=5

# Get all available items
GET http://localhost:3000/api/data?limit=100
```

---

## Response

### Status Code
- `200 OK` - Successfully retrieved data

### Response Body

**Type:** JSON Array of objects

**Array Item Schema:**

```typescript
interface DataItem {
  id: string;           // Unique identifier (e.g., "item-001")
  title: string;        // Display title
  description: string;  // Brief description (1-200 characters)
  timestamp: string;    // ISO 8601 datetime (UTC)
  status: string;       // One of: "active" | "inactive" | "pending"
}
```

### Example Response (limit=5, default)

```json
[
  {
    "id": "item-001",
    "title": "Setup API Contract",
    "description": "Define REST endpoint for data display feature",
    "timestamp": "2026-03-09T11:50:00.000Z",
    "status": "active"
  },
  {
    "id": "item-002",
    "title": "Build React Component",
    "description": "Create data display component with TypeScript",
    "timestamp": "2026-03-09T12:00:00.000Z",
    "status": "pending"
  },
  {
    "id": "item-003",
    "title": "Integration Tests",
    "description": "End-to-end testing of API and frontend",
    "timestamp": "2026-03-08T15:30:00.000Z",
    "status": "inactive"
  },
  {
    "id": "item-004",
    "title": "API Documentation",
    "description": "Write Swagger docs and deployment guide",
    "timestamp": "2026-03-07T09:15:00.000Z",
    "status": "active"
  },
  {
    "id": "item-005",
    "title": "Code Review",
    "description": "Cross-team review of API and component",
    "timestamp": "2026-03-06T14:45:00.000Z",
    "status": "pending"
  }
]
```

### Example Response (limit=2)

```json
[
  {
    "id": "item-001",
    "title": "Setup API Contract",
    "description": "Define REST endpoint for data display feature",
    "timestamp": "2026-03-09T11:50:00.000Z",
    "status": "active"
  },
  {
    "id": "item-002",
    "title": "Build React Component",
    "description": "Create data display component with TypeScript",
    "timestamp": "2026-03-09T12:00:00.000Z",
    "status": "pending"
  }
]
```

---

## Field Descriptions

### `id` (string)
- **Unique identifier** for the data item
- Format: alphanumeric with hyphens (e.g., `item-001`)
- Sortable and filterable key
- **Frontend use:** Use as React key prop and URL slugs

### `title` (string)
- **Display name** of the item
- 1-100 characters
- Plain text, no markup
- **Frontend use:** Primary heading in component

### `description` (string)
- **Brief summary** of the item
- 1-200 characters
- Plain text, no markup
- **Frontend use:** Secondary text below title

### `timestamp` (string)
- **ISO 8601 datetime** in UTC timezone
- Format: `YYYY-MM-DDTHH:MM:SS.sssZ`
- Always includes milliseconds and Z suffix
- **Frontend use:** Parse with `new Date(timestamp)`, format for display

### `status` (string - enum)
- **Current state** of the item
- **Allowed values:**
  - `"active"` — Item is current and usable
  - `"pending"` — Item awaiting completion or review
  - `"inactive"` — Item archived or deprecated
- **Frontend use:** Conditional styling, filtering, badges

---

## TypeScript Interface for Frontend

```typescript
interface DataItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;  // ISO 8601 datetime
  status: 'active' | 'inactive' | 'pending';
}

// Usage in React
type DataResponse = DataItem[];
```

---

## Frontend Integration Notes

### Consuming the Data

```typescript
// React example
const [data, setData] = useState<DataItem[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch('/api/data?limit=10')
    .then(res => res.json())
    .then(data => setData(data))
    .finally(() => setLoading(false));
}, []);
```

### Key Assumptions
1. **Deterministic order:** Items maintain consistent order across requests (by timestamp descending)
2. **Immutable IDs:** Item IDs never change after creation
3. **Status is normalized:** Only three status values are used
4. **Timestamps are always UTC:** No timezone conversion needed
5. **No pagination tokens:** Use limit parameter only (MVP limitation)

---

## Testing the Endpoint

### Health Check
```bash
curl http://localhost:3000/health
```

### Get All Data
```bash
curl http://localhost:3000/api/data | jq
```

### Get Limited Data
```bash
curl "http://localhost:3000/api/data?limit=2" | jq
```

### View Swagger Documentation
Open browser: `http://localhost:3000/api-docs`

---

## Future Enhancements (Post-MVP)

- [ ] Offset/limit pagination (`?offset=10&limit=10`)
- [ ] Sorting (`?sortBy=timestamp&order=asc`)
- [ ] Filtering (`?status=active`)
- [ ] Search (`?q=search+term`)
- [ ] Authentication & authorization
- [ ] Database integration (replace mock data)
- [ ] Rate limiting
- [ ] Caching headers

---

## Implementation Details

**Current Backend:** Node.js/Express  
**Data Storage:** In-memory mock data (5 sample items)  
**Performance:** O(n) array slice by limit (acceptable for MVP)  
**Error Handling:** Invalid limit defaults to 10; out-of-range clamps to [1, 100]

---

**Specification Version:** 0.1.0  
**Last Updated:** 2026-03-09  
**Status:** Ready for frontend consumption
