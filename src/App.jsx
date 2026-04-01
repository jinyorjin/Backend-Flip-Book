import { useState } from "react";
import "./App.css";

const pages = [
  { title: "Backend Flip Book", type: "cover" },
  { title: "1. What is an API?", type: "api" },
  { title: "2. Request and Response Flow", type: "flow" },
  { title: "3. Common HTTP Methods", type: "methods" },
  { title: "4. Common Status Codes", type: "status" },
  { title: "5. Postman Testing Steps", type: "postman" },
  { title: "6. Postman Example Request", type: "postman-ui" },
  { title: "7. 404 Not Found Example", type: "error404" },
  { title: "8. Backend Structure Example", type: "structure" },
  { title: "9. Summary", type: "summary" },
];

function CoverPage() {
  return (
    <div className="cover-page">
      <div className="cover-top-deco"></div>

      <div className="cover-main-card">
        <p className="cover-label">SIT331 Visual Learning Guide</p>

        <h2 className="cover-title">Backend Concept Book</h2>

        <p className="cover-subtitle">
          A simple visual guide for understanding APIs, request flow, HTTP
          methods, status codes, and Postman testing.
        </p>

        <div className="cover-pill-row">
          <span className="cover-pill">API Basics</span>
          <span className="cover-pill">Request Flow</span>
          <span className="cover-pill">HTTP Methods</span>
          <span className="cover-pill">Status Codes</span>
          <span className="cover-pill">Postman</span>
        </div>
      </div>

      <div className="cover-diagram">
        <div className="cover-node blue-card">
          <h4>Client</h4>
          <p>Postman / App</p>
        </div>

        <div className="cover-arrow">→</div>

        <div className="cover-node purple-card">
          <h4>API</h4>
          <p>Endpoint</p>
        </div>

        <div className="cover-arrow">→</div>

        <div className="cover-node tan-card">
          <h4>Controller</h4>
          <p>Logic</p>
        </div>

        <div className="cover-arrow">→</div>

        <div className="cover-node green-card">
          <h4>Response</h4>
          <p>Result</p>
        </div>
      </div>

      <div className="cover-bottom-grid">
        <div className="cover-info-card">
          <h3>Purpose</h3>
          <p>
            This flip book was made to explain backend ideas in a more visual
            and easier way for students who are still getting used to the topic.
          </p>
        </div>

        <div className="cover-info-card">
          <h3>Focus</h3>
          <p>
            It connects theory with practice by showing how APIs, controllers,
            requests, and responses work together in a simple backend project.
          </p>
        </div>
      </div>
    </div>
  );
}

function ApiPage() {
  return (
    <div className="section-stack">
      <div className="info-card blue-card">
        <h3>What is an API?</h3>
        <p>
          An API is a way for a client and a backend service to communicate. The
          client sends a request, and the backend sends a response back.
        </p>
      </div>

      <div className="diagram-row">
        <div className="small-box blue-card">
          <h4>Client</h4>
          <p>Browser / App / Postman</p>
        </div>
        <div className="arrow-right">→</div>
        <div className="small-box purple-card">
          <h4>API</h4>
          <p>Receives request</p>
        </div>
        <div className="arrow-right">→</div>
        <div className="small-box red-card">
          <h4>Response</h4>
          <p>Returns result</p>
        </div>
      </div>

      <div className="info-card tan-card">
        <h3>Example</h3>
        <p className="pill-line">GET /api/robot-commands</p>
        <p>
          This request asks the backend to return the list of robot commands.
        </p>
      </div>

      <div className="info-card purple-card">
        <h3>Why it matters</h3>
        <p>
          APIs are important because the frontend usually cannot work directly
          with backend logic. It needs a clear way to ask for data and receive a
          result, and that is the role of an API.
        </p>
      </div>
    </div>
  );
}

function FlowPage() {
  return (
    <div className="section-stack">
      <div className="flow-diagram">
        <div className="flow-box client-box">
          <h3>Postman / Client</h3>
          <p>Sends an HTTP request</p>
          <span className="mini-label">GET / POST / PUT / DELETE</span>
        </div>

        <div className="arrow">↓</div>

        <div className="flow-box endpoint-box">
          <h3>API Endpoint</h3>
          <p>Receives the request URL</p>
          <span className="mini-label">/api/robot-commands</span>
        </div>

        <div className="arrow">↓</div>

        <div className="flow-box controller-box">
          <h3>Controller</h3>
          <p>Handles logic and checks the request</p>
          <span className="mini-label">
            MapsController / RobotCommandsController
          </span>
        </div>

        <div className="arrow">↓</div>

        <div className="flow-box data-box">
          <h3>Data / Memory</h3>
          <p>Reads or updates stored data</p>
          <span className="mini-label">List, object, or database</span>
        </div>

        <div className="arrow">↓</div>

        <div className="flow-box response-box">
          <h3>HTTP Response</h3>
          <p>Returns the final result to the client</p>
          <span className="mini-label">200 / 201 / 404</span>
        </div>
      </div>

      <div className="info-card purple-card">
        <h3>How this connects to the project</h3>
        <p>
          In this project, Postman sends a request to an endpoint such as
          /api/robot-commands. That request is handled by the controller, which
          checks the data and then sends back a response like 200 OK, 201
          Created, or 404 Not Found.
        </p>
      </div>
    </div>
  );
}

function MethodsPage() {
  return (
    <div className="section-stack">
      <div className="grid-two">
        <div className="info-card blue-card">
          <h3>GET</h3>
          <p>Used to read data from the backend.</p>
          <p className="pill-line">Example: GET /api/maps</p>
        </div>

        <div className="info-card purple-card">
          <h3>POST</h3>
          <p>Used to create new data.</p>
          <p className="pill-line">Example: POST /api/maps</p>
        </div>

        <div className="info-card tan-card">
          <h3>PUT</h3>
          <p>Used to update existing data.</p>
          <p className="pill-line">Example: PUT /api/maps/1</p>
        </div>

        <div className="info-card red-card">
          <h3>DELETE</h3>
          <p>Used to remove existing data.</p>
          <p className="pill-line">Example: DELETE /api/maps/1</p>
        </div>
      </div>

      <div className="info-card green-card">
        <h3>Main idea</h3>
        <p>
          HTTP methods show what action the client wants the backend to perform.
        </p>
      </div>

      <div className="info-card blue-card">
        <h3>Why using the right method matters</h3>
        <p>
          Each method has its own role. Using the correct method makes the API
          easier to understand, easier to test, and more consistent with normal
          backend design.
        </p>
      </div>
    </div>
  );
}

function StatusPage() {
  return (
    <div className="section-stack">
      <div className="grid-two">
        <div className="info-card green-card">
          <h3>200 OK</h3>
          <p>The request worked successfully.</p>
        </div>

        <div className="info-card blue-card">
          <h3>201 Created</h3>
          <p>A new resource was created successfully.</p>
        </div>

        <div className="info-card tan-card">
          <h3>204 No Content</h3>
          <p>The request worked, but nothing is returned in the body.</p>
        </div>

        <div className="info-card red-card">
          <h3>404 Not Found</h3>
          <p>The requested resource could not be found.</p>
        </div>
      </div>

      <div className="info-card purple-card">
        <h3>Why status codes matter</h3>
        <p>
          Status codes help the client understand what happened after a request.
          They make it easier to see whether the request was successful, whether
          data was created, or whether something went wrong.
        </p>
      </div>

      <div className="info-card tan-card">
        <h3>Connection to real apps</h3>
        <p>
          In a real application, the frontend can use these codes to decide what
          to show the user. For example, a 404 response can be used to display
          an error message when the requested data does not exist.
        </p>
      </div>
    </div>
  );
}

function PostmanPage() {
  return (
    <div className="section-stack">
      <div className="step-box blue-card">
        <span className="step-number">1</span>
        <div>
          <h3>Choose a Method</h3>
          <p>Select the request type such as GET, POST, PUT, or DELETE.</p>
        </div>
      </div>

      <div className="step-box purple-card">
        <span className="step-number">2</span>
        <div>
          <h3>Enter the Endpoint</h3>
          <p>Type the request URL, for example /api/robot-commands.</p>
        </div>
      </div>

      <div className="step-box tan-card">
        <span className="step-number">3</span>
        <div>
          <h3>Add a Body if Needed</h3>
          <p>For POST or PUT requests, include JSON data in the body.</p>
        </div>
      </div>

      <div className="step-box green-card">
        <span className="step-number">4</span>
        <div>
          <h3>Click Send</h3>
          <p>The request is sent to the backend service.</p>
        </div>
      </div>

      <div className="step-box red-card">
        <span className="step-number">5</span>
        <div>
          <h3>Check the Response</h3>
          <p>Read the response body and status code to see the result.</p>
        </div>
      </div>

      <div className="info-card blue-card">
        <h3>Why Postman is useful</h3>
        <p>
          Postman helps developers test backend APIs without building a frontend
          first. This makes it easier to check whether an endpoint is working
          properly before it is connected to another part of the system.
        </p>
      </div>
    </div>
  );
}

function PostmanUiPage() {
  return (
    <div className="section-stack">
      <div className="postman-window">
        <div className="postman-topbar">
          <span className="dot red-dot"></span>
          <span className="dot yellow-dot"></span>
          <span className="dot green-dot"></span>
          <span className="postman-title">Postman Example</span>
        </div>

        <div className="postman-request-row">
          <div className="method-badge">GET</div>
          <div className="url-box">
            http://localhost:5000/api/robot-commands
          </div>
          <div className="send-btn">Send</div>
        </div>

        <div className="postman-tabs">
          <span className="tab active-tab">Params</span>
          <span className="tab">Authorization</span>
          <span className="tab">Headers</span>
          <span className="tab">Body</span>
        </div>

        <div className="postman-response">
          <div className="response-header">
            <span className="status-ok">Status: 200 OK</span>
            <span className="response-time">Time: 32 ms</span>
          </div>

          <pre className="code-block">{`[
  {
    "id": 1,
    "name": "LEFT",
    "description": "turn left"
  },
  {
    "id": 2,
    "name": "RIGHT",
    "description": "turn right"
  }
]`}</pre>
        </div>
      </div>

      <div className="info-card blue-card">
        <h3>What this example shows</h3>
        <p>
          This page shows a simple Postman request. The client sends a GET
          request to the backend API, and the backend returns a 200 OK response
          with JSON data.
        </p>
      </div>

      <div className="info-card tan-card">
        <h3>Why this is helpful</h3>
        <p>
          Seeing the request and response together makes it easier to understand
          what the backend is actually doing, instead of only reading code.
        </p>
      </div>
    </div>
  );
}

function Error404Page() {
  return (
    <div className="section-stack">
      <div className="error-card">
        <div className="error-number">404</div>
        <h3>Not Found</h3>
        <p>The requested resource could not be found on the server.</p>
        <p className="pill-line">GET /api/robot-commands/999</p>
      </div>

      <div className="grid-two">
        <div className="info-card red-card">
          <h3>What happened?</h3>
          <p>
            The client requested an item with an ID that does not exist, so the
            backend returned a 404 response.
          </p>
        </div>

        <div className="info-card tan-card">
          <h3>Why it matters</h3>
          <p>
            Error responses are useful because they tell the client that the
            request was understood, but the requested data was not available.
          </p>
        </div>
      </div>

      <div className="info-card purple-card">
        <h3>Simple backend meaning</h3>
        <p>
          In a controller, this usually happens when the server looks for data,
          cannot find a matching item, and returns <strong>NotFound()</strong>.
        </p>
      </div>

      <div className="info-card blue-card">
        <h3>Why this test is important</h3>
        <p>
          This is a useful test case because it shows that the API can handle
          invalid requests properly and return the correct error response.
        </p>
      </div>
    </div>
  );
}

function StructurePage() {
  return (
    <div className="section-stack">
      <div className="diagram-row vertical-mobile">
        <div className="small-box blue-card">
          <h4>Postman</h4>
          <p>Testing tool</p>
        </div>
        <div className="arrow-right">→</div>
        <div className="small-box purple-card">
          <h4>Endpoint</h4>
          <p>Request URL</p>
        </div>
        <div className="arrow-right">→</div>
        <div className="small-box tan-card">
          <h4>Controller</h4>
          <p>Processes request</p>
        </div>
      </div>

      <div className="diagram-row vertical-mobile">
        <div className="small-box green-card">
          <h4>Model / Data</h4>
          <p>Stored information</p>
        </div>
        <div className="arrow-right">→</div>
        <div className="small-box red-card">
          <h4>Response</h4>
          <p>Result sent back to client</p>
        </div>
      </div>

      <div className="info-card tan-card">
        <h3>Simple explanation</h3>
        <p>
          The endpoint receives the request, the controller decides what to do,
          the data is read or updated, and then the backend sends a response
          back to the client.
        </p>
      </div>

      <div className="info-card purple-card">
        <h3>Why this structure helps</h3>
        <p>
          Breaking the backend into parts makes the system easier to understand,
          test, and manage. It also helps students see that a request does not
          go to one place only. It moves through several steps before a response
          is returned.
        </p>
      </div>
    </div>
  );
}

function SummaryPage() {
  return (
    <div className="section-stack">
      <div className="info-card green-card">
        <h3>Key ideas</h3>
        <ul>
          <li>APIs connect the client and the backend.</li>
          <li>HTTP methods show what action should happen.</li>
          <li>Status codes explain the result of a request.</li>
          <li>Postman helps test backend endpoints clearly.</li>
        </ul>
      </div>

      <div className="info-card blue-card">
        <h3>What I learned</h3>
        <p>
          Through this project, I built a clearer understanding of how backend
          systems work from request to response. I also learned how endpoints,
          controllers, HTTP methods, and status codes are connected in practice.
        </p>
      </div>

      <div className="info-card purple-card">
        <h3>Why this concept matters</h3>
        <p>
          Understanding backend flow is important because it helps developers
          build systems that are easier to test, easier to maintain, and easier
          to connect with frontend applications.
        </p>
      </div>

      <div className="hero-box">
        <h2>Thank You</h2>
        <p>This visual guide was created to support simple backend learning.</p>
      </div>
    </div>
  );
}

function renderPage(type) {
  switch (type) {
    case "cover":
      return <CoverPage />;
    case "api":
      return <ApiPage />;
    case "flow":
      return <FlowPage />;
    case "methods":
      return <MethodsPage />;
    case "status":
      return <StatusPage />;
    case "postman":
      return <PostmanPage />;
    case "postman-ui":
      return <PostmanUiPage />;
    case "error404":
      return <Error404Page />;
    case "structure":
      return <StructurePage />;
    case "summary":
      return <SummaryPage />;
    default:
      return null;
  }
}

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const page = pages[currentPage];

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="app">
      <h1 className="main-title">Backend Flip Book</h1>

      <div className="book-wrapper">
        <div className="book">
          <div className="page">
            <div className="page-number">
              Page {currentPage + 1} / {pages.length}
            </div>

            <h2>{page.title}</h2>

            {renderPage(page.type)}
          </div>
        </div>
      </div>

      <div className="controls">
        <button onClick={prevPage} disabled={currentPage === 0}>
          ⬅ Previous
        </button>

        <button onClick={nextPage} disabled={currentPage === pages.length - 1}>
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default App;
