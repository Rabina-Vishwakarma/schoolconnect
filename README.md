# SchoolConnect

A school-finder prototype that helps parents search schools, compare fees and classes, and send an admission enquiry.

**Live site:** https://schoolconnect-gules.vercel.app/  
**API:** https://backend-ten-zeta-14.vercel.app/api/schools

## Features

- Search schools by name or city
- Filter by board (CBSE, ICSE)
- School details page view
- Admission enquiry form, saved to MongoDB Atlas
- Responsive layout for mobile and desktop

## Tech stack

- **Frontend:** React, Vite, Bootstrap, Bootstrap Icons
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas
- **Hosting:** Vercel

## Project structure

```
schoolconnect/
├── backend/
│   ├── server.js       API routes and database connection
│   └── schools.js      School data
├── public/images/      School and hero images
└── src/
    ├── components/     UI components
    ├── App.jsx         Shared state and data loading
    └── main.jsx        Entry point
```

## Run locally

You need Node.js and a MongoDB Atlas connection string.

```bash
git clone https://github.com/Rabina-Vishwakarma/schoolconnect.git
cd schoolconnect
```

**Backend**

```bash
cd backend
npm install
```

Create `backend/.env`:

```
MONGODB_URI=your-connection-string
```

```bash
node --env-file=.env server.js
```

**Frontend** (in a second terminal, from the project root)

```bash
npm install
```

Create `.env`:

```
VITE_API_URL=http://localhost:5000
```

```bash
npm run dev
```

Open http://localhost:5173.

## API

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/schools` | Returns the school list |
| POST | `/api/enquiries` | Saves an enquiry |

Example request body:

```json
{
  "schoolId": 1,
  "name": "Parent Name",
  "email": "parent@example.com",
  "phone": "9876543210",
  "message": "I would like admission details."
}
```

## Notes

This is a prototype. School names, fees and other details are sample data.

## Future improvements

- A separate URL for each school using React Router
- School data stored in the database
- A protected admin page to view enquiries
- Spam protection for the enquiry form

## Author

Rabina Vishwakarma — [GitHub](https://github.com/Rabina-Vishwakarma)
