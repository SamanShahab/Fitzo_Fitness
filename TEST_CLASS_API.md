# Test Class API

## Backend server restart karein:
```bash
cd backend
node server.js
```

## Test API directly:
```bash
# Test GET
curl http://localhost:5000/api/admin/classes

# Test POST
curl -X POST http://localhost:5000/api/admin/classes -H "Content-Type: application/json" -d "{\"name\":\"Test Class\",\"type\":\"hiit\",\"date\":\"2024-01-20\",\"startTime\":\"10:00\",\"endTime\":\"11:00\",\"instructor\":\"Test\",\"room\":\"Studio 1\",\"maxCapacity\":30,\"icon\":\"bolt\",\"color\":\"red\"}"
```

## Frontend mein class add karne ke liye:
1. Class Schedule page kholo
2. "Add Class" button click karo
3. Form fill karo
4. Submit karo
5. Console check karo (F12)

## Agar kaam nahi kar raha:
- Backend server running hai? (port 5000)
- MongoDB running hai?
- Console mein error hai?
