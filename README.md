# 📰 News Aggregator - Serverless Website (AWS Cloud Project)

## 📌 Project Overview
This project is a **serverless news aggregator website** built entirely on **AWS Cloud services**.  
It fetches and displays the latest news from multiple sources using AWS-managed backend services, making it scalable, cost-efficient, and maintenance-free.

---

## ☁️ AWS Services Used
- **Amazon S3** → For static website hosting (frontend)
- **AWS Lambda** → Serverless backend logic (fetching & processing news)
- **Amazon DynamoDB** → NoSQL database for storing news data
- **Amazon API Gateway** → To expose Lambda as RESTful API
- **Amazon EventBridge** → To schedule periodic Lambda triggers
- **Amazon CloudWatch** → For monitoring and logging

---

## 💻 Frontend Stack
- HTML, CSS, JavaScript  
- Responsive design with multiple pages:
  - `index.html` (Home Page)
  - `news.html` (Latest News)
  - `about.html` (Project Overview)

---

## 🧠 Architecture Diagram
*(See the `architecture/` folder for visual diagram)*  
The flow is:
> User → S3 Website → API Gateway → Lambda → DynamoDB → Response → Frontend Display

---

## 📸 Screenshots
| Feature | Preview |
|----------|----------|
| Home Page | ![Home Page](screenshots/home.png) |
| News Page | ![News Page](screenshots/news.png) |
| AWS Architecture | ![Architecture](architecture/diagram.png) |

*(Note: Actual screenshots are available in the `/screenshots` and `/screenrecordings` folders.)*

---

## 🎥 Demo Video
Check the project demo video here → `screenrecordings/demo.mp4`

---

## 🚀 Deployment
The project frontend is hosted on **Amazon S3**, using:
- Static website hosting
- Public access policy
- Linked with AWS Lambda via **API Gateway**

---

## 🔍 Future Improvements
- Add personalized news categories (based on user interest)
- Enable authentication using Amazon Cognito
- Deploy frontend using AWS CloudFront (CDN for faster access)

---

## 👨‍💻 Author
**Tushar Kumar**  
📧 [tusharkumarjuly14@gmail.com](mailto:tusharkumarjuly14@gmail.com)  
🌐 [LinkedIn Profile](https://www.linkedin.com/in/tushaar-kumar-bb3ab128a/)  
🗂️ GitHub: [tushar1121s](https://github.com/tushar1121s)

---

⭐ *If you like this project, don't forget to star the repository!*
