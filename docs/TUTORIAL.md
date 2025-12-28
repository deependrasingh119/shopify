# Better Reports Tutorial

This tutorial will guide you through running the Better Reports app and using its features.

## 1. Running the Application

To run the Better Reports app, you need to run three separate services: the frontend, the backend, and the AI service.

### Frontend

To run the frontend, navigate to the `frontend` directory and run the following commands:

```bash
npm install
npm start
```

The frontend will be available at `http://localhost:3000`.

### Backend

To run the backend, navigate to the `backend` directory and run the following commands:

```bash
bundle install
rails s
```

The backend will be available at `http://localhost:4000`.

### AI Service

To run the AI service, navigate to the `ai_service` directory and run the following commands:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The AI service will be available at `http://localhost:8000`.

## 2. Using the Report Builder

1.  Open your browser and go to `http://localhost:3000`.
2.  You will see the Better Reports dashboard.
3.  In the "Report Builder" section, enter a natural language query in the text area. For example, "Show me total sales last month".
4.  Click on the "Generate Query" button.
5.  The app will convert your natural language query into a ShopifyQL query and display it.

## 3. Viewing the Report

The "Report Visualizer" section will display a sample chart. In a future version, this will display the data from the generated ShopifyQL query.
