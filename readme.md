
# 🧩 App Name: Hero.IO - Your Smart App Store

## 📖 Description
**Hero.IO** is a modern and responsive web application that lets users explore, search, and install different apps.  
It acts as a demo **App Store UI**, displaying app details, reviews, ratings, and installation features.

### Features
- Display Top-Rated Apps
- Live Search Functionality
- Responsive Review Chart (Recharts)
- LocalStorage-Based Installation & Uninstallation
- Toast Notifications (Install/Uninstall)
- Sorting by Downloads (High-Low / Low-High)
- Fully Responsive Layout
- Custom 404 Page for Invalid Routes

---

## ⚙️ Technologies Used

| Category | Tools / Libraries |
|-----------|------------------|
| **Frontend** | React.js (Vite) |
| **Styling** | Tailwind CSS |
| **Routing** | React Router |
| **Charts** | Recharts |
| **Toast Notifications** | React-Toastify |
| **State Management** | React useState, useEffect |
| **Data Storage** | LocalStorage |
| **Deployment** | Netlify |

---

## 📱 Pages Overview

1. **🏠 Home Page**
   - Banner with App Store / Play Store buttons
   - States Cards Section
   - Top Apps Section (8 Apps)
   - “Show All” button navigates to All Apps Page

2. **📋 All Apps Page**
   - Live Search + Total App Count
   - Filtered results (Case-insensitive)
   - “No App Found” message for unmatched search
   - Click to view App Details

3. **📊 App Details Page**
   - Full App Information
   - Install Button (toast + disable after click)
   - Review Chart (Recharts)
   - Description Section

4. **📥 My Installation Page**
   - Installed Apps displayed from localStorage
   - Uninstall Button + Toast Notification
   - Sort Dropdown (Downloads High-Low / Low-High)

5. **⚠️ Error Page**
   - Custom 404 Page for invalid routes

---

## 🧠 LocalStorage Features
- When an app is installed → it’s saved in localStorage.  
- Installed apps are shown in “My Installation” page.  
- If already installed → button stays disabled (“Installed”).  
- Uninstall removes from both UI and localStorage.  

---

## 🚀 Deployment
- Fully deployed using **Netlify**  
- Run `npm run build` for production build  
- Routing handled properly to prevent 404 on reload

---

## 🧱 Commit Examples
1. feat: create project structure and basic layout
2. add: header, footer and home page UI
3. feat: all apps page with live search
4. feat: app details page with chart and toast
5. fix: responsive issues and deploy to netlify

---

## 👨‍💻 Developer
**Author:** Md. Fardin Rahman Sojon  
**GitHub:** [https://github.com/fardin-sojon](https://github.com/fardin-sojon)

## 
- [🌐 **Live Link**](https://hero-apps-assignment-8.netlify.app/) 

# Let's Code and Achieve your Dream 🎯
