# Sales Analytics Dashboard App

Build a Sales Analytics Dashboard that demonstrates your ability to work with MongoDB aggregation pipelines, date-based filtering, data processing, and modern React Ul development.

> Demo 
> Link :  https://chaithu-sales-analytics-dashboard.netlify.app/

### Usage 

``` 
git clone <github repository link>  //to clone the github repository
npm install                         //to install all the dependencies required to run the application
npm start                           //to start the application
```  

## Development
## Tech Stack
**Frontend** - React JS (React Router, Redux or React Context API, CSS or CSS frameworks, Git, and GitHub for hosting the repository.)

## Backend Requirements
**1. MongoDB Database Setup**
- Create multiple collections with sample data
- Implement aggregation pipelines for data processing
- Build REST APIs for data retrieval and storage
**2. Data Processing & Aggregation**
- Aggregate data from multiple collections based on date ranges
- Save processed results to a new schema/collection
- Implement efficient data filtering mechanisms
**3. API Development**
- RESTful API endpoints using Express.js
- Date range filtering functionality
- Data validation and error handling

## Frontend Requirements
**1. React Application**
- Clean, responsive UI design
- Date range picker component
- Interactive data visualization
- Loading states and error handling
**2. User Experience**
- Intuitive navigation
- Real-time data updates
- Professional styling (CSS/Styled Components/Material-UI)
- Technical Implementation

## Backend Tasks
**1. Database Setup & Seeding**
- Create collections orders, customers, products
- Create a script to populate sample data with multiple collections
- Ensure data spans across different dates (for last 2 years)
- Include variety in regions, categories, and customer types
**2. Aggregation Pipeline Development**
Create MongoDB aggregation pipelines to:
- Calculate total revenue by date range
- Find top-selling products
- Identify most valuable customers
- Generate region-wise sales statistics
- Compute category-wise performance metrics
- Save all the aggregated data in a new collection named analytics_reports with fields reportDate, startDate, endDate, totalOrders, totalRevenue, avgOrderValue, topProducts, topCustomers, regionWiseStats, categoryWiseStats, createdAt


## Guidelines

* Followed Github Guidelines
  * Made the commits often and made sure the commit messages are concise and specific
  * Included a README file for explaining the project setup, usage instructions, and any additional information
* Followed Clean Code Guidelines
* The repo is well-organized and easy to navigate 
  * Followed the [create-react-app] folder structure
* The Application handled all the errors