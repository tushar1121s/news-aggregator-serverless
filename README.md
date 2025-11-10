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
  - `news.html` (News Page)
  - `about.html` (About Project)

---

## 🏗️ Architecture Diagram
*(See the `architecture/` folder for visual diagram)*  
**Flow:**  
User → S3 Website → API Gateway → Lambda → DynamoDB → Response → Frontend Display

---

## 📸 Screenshots
Add your images to the `screenshots/` folder and make sure filenames match. Example:

| Feature | Preview |
|----------|----------|
| Home Page | ![Home Page](screenshots/home.png) |
| News Page | ![News Page](screenshots/news.png) |
| AWS Architecture | ![Architecture](architecture/architecture-diagram.png) |

> **Tip:** Use `.png` for screenshots (not `.jpg`) for better clarity. Make sure the folder and filename are exactly the same.

---

## 🎥 Demo Video
https://youtu.be/3LIYVBY8ZL0



---

## 🚀 Deployment
- Frontend hosted on **Amazon S3**  
- Backend uses **AWS Lambda + API Gateway + DynamoDB**  
- **EventBridge** triggers Lambda for periodic updates  
- **CloudWatch** monitors logs and alerts

---

## 🔭 Future Improvements
- Add authentication using **AWS Cognito**  
- Deploy frontend via **CloudFront CDN** for faster access  
- Implement caching for faster news load

---

## 👨‍💻 Author
**Tushar Kumar**  
📧 [tusharkumarjuly14@gmail.com](mailto:tusharkumarjuly14@gmail.com)  
🔗 [LinkedIn Profile](https://www.linkedin.com/in/tushar1121s)  
🗂️ GitHub: [tushar1121s](https://github.com/tushar1121s)

