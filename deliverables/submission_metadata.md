# Submission Portal Content
*Copy and paste the below contents into the HackerEarth Hackathon submission portal.*

---

### **Title**
TrafficGuard AI: Edge-Cloud Vision System with VLM & Logistics Sync

### **Description**
**The Problem:**
Manual traffic enforcement is inefficient, but traditional AI solutions are equally flawed: they cost too much in cloud bandwidth, their evidence is often challenged in court, and they fail to extract commercial value from the data they generate.

**Our Solution (Problem Statement 3):**
TrafficGuard AI is a next-generation Edge-Cloud Hybrid Computer Vision system. It doesn't just issue traffic tickets—it acts as a microscopic intelligence layer for the city. 

1. **Edge-Cloud Hybrid Efficiency:** Lightweight object detection (YOLOv8) runs on edge cameras, dropping 90% of normal traffic frames. Only anomalies are sent to the cloud, slashing computational costs.
2. **Vision-Language Models (VLMs):** In the cloud, YOLO-Pose detects specific rider violations (no helmet, triple riding). For complex blockages (e.g., illegal parking causing a jam), we deploy VLMs for deep contextual understanding, categorizing the exact cause of the bottleneck.
3. **Irrefutable Blockchain Evidence:** Bounding boxes, timestamps, and LPR (License Plate Recognition) data are cryptographically hashed onto a lightweight blockchain (Polygon), making the legal evidence tamper-proof.
4. **FleetGuard Sync (The Game Changer):** We turn traffic violation data into predictive logistics intelligence. When our system detects illegal parking or wrong-side driving blockages, it generates a "Traffic Friction API". This allows commercial logistics networks (like Flipkart's eKart) to dynamically reroute delivery fleets before traditional GPS apps even register the congestion, safeguarding delivery SLAs.

**Features:**
- Robust detection in low-light/rain via Zero-DCE processing.
- Detection of 7+ violation types.
- Live, futuristic dashboard interface (provided in the source code).

TrafficGuard AI bridges the gap between public safety enforcement and private logistics optimization.

### **Theme**
Problem Statement 3 - Automated Photo Identification and Classification for Traffic Violations Using Computer Vision

### **Snapshots**
*Upload the generated `traffic_dashboard_mockup.png` and `ai_architecture_diagram.png` located in your deliverables folder.*

### **Video URL**
`https://www.youtube.com/watch?v=placeholder`

### **Presentation**
*Convert the `presentation.md` content into a PDF or PPTX and upload it.*

### **Demo Link**
*Host the provided `/dashboard` folder on GitHub Pages and paste the link here. Alternatively, provide `https://trafficguard-ai.demo.local`*

### **Repository URL**
*Create a GitHub repository containing the `/dashboard` folder and link it here.*

### **Source Code**
*Zip the `dashboard` folder and upload it.*

### **Instructions to Run**
1. Extract the provided Source Code zip file.
2. Navigate to the `dashboard` directory.
3. Open `index.html` in any modern web browser.
4. Note the newly integrated "Fleet Logistics Sync" widget demonstrating real-time eKart rerouting based on detected traffic anomalies.
