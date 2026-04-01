// src/components/SlideData.js
const slides = [
  {
    id: 1,
    title: "Understanding Backend Services",
    description: "The API Journey Begins",
    content:
      "Backend services are the invisible layer of a web application. They manage databases, handle logic, and expose APIs to the frontend.",
    image: "/images/api-cycle.png", // 나중에 이미지 넣을 곳
    postmanTip: "Backend focus: Server-side logic, data security.",
  },
  {
    id: 2,
    title: "How APIs Work: Request & Response",
    description: "Connecting Frontend & Backend",
    content:
      "An API (Application Programming Interface) is like a contract. The Frontend (Client) sends a *Request* (order), and the Backend (Server) returns a *Response* (result) in JSON format.",
    image: "/images/json-structure.png",
    postmanTip: "Frontend is the diner, Backend is the kitchen.",
  },
  {
    id: 3,
    title: "HTTP Methods: The Verbs of the Web",
    description: "GET, POST, PUT, DELETE",
    content:
      "GET: Retrieve data | POST: Create new data | PUT: Update existing data | DELETE: Remove data.",
    image: "/images/http-verbs.png",
    postmanTip: "Know your methods, or you'll create chaos.",
  },
  {
    id: 4,
    title: "Introduction to Postman",
    description: "The Best API Testing Tool",
    content:
      "Postman allows developers to easily create, share, and test API requests without writing code. Think of it as a frontend for testing your backend logic.",
    image: "/images/postman-ui.png",
    postmanTip: "A developer's best friend for API development.",
  },
  {
    id: 5,
    title: "Your First Request in Postman",
    description: "Let's Get a Response!",
    content:
      "Set up a GET request: 1. Enter the API URL (endpoint). 2. Choose the GET method. 3. Click 'Send'. Watch the Status Code (200 OK) and the Response Body (JSON data)!",
    image: "/images/first-request.png",
    postmanTip: "Watch the status code; it tells the whole story.",
  },
];

export default slides;
