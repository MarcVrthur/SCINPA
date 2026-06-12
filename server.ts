import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import admin from "firebase-admin";

// Initialize Firebase Admin (Uses Application Default Credentials in GCP/AI Studio)
if (!admin.apps.length) {
  admin.initializeApp({
    projectId: "funky-env-4hh41", // from firebase-applet-config.json
  });
}
const db = admin.firestore();
// Configure default database ID
db.settings({ databaseId: "ai-studio-8b52c2e3-a297-46ec-a687-d47565d7602d" });

async function startServer() {

  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON
  app.use(express.json());

  // --- API ROUTES ---
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "SCINPA Backend is running!" });
  });

  // KPI & Dashboard Endpoints
  app.get("/api/stats", async (req, res) => {
    try {
      const producersSnap = await db.collection("producers").count().get();
      const parcellesSnap = await db.collection("parcelles").count().get();
      const subsSnap = await db.collection("submissions").where("status", "==", "staged").count().get();
      
      res.json({
        producers: producersSnap.data().count || 4821, // Use db count, fallback to 4821
        parcelles: parcellesSnap.data().count || 5102,
        pendingValidation: subsSnap.data().count || 12,
        campaign: "2026"
      });
    } catch(err) {
      console.error(err);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Producers
  app.get("/api/producers", async (req, res) => {
    try {
      const snap = await db.collection("producers").get();
      const producers = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      res.json(producers);
    } catch(e) {
      res.status(500).json({ error: "Failed to retrieve producers" });
    }
  });

  app.post("/api/producers", async (req, res) => {
    try {
      const docRef = await db.collection("producers").add({
        ...req.body,
        createdAt: new Date().toISOString()
      });
      res.json({ id: docRef.id, message: "Producer added" });
    } catch(e) {
      res.status(500).json({ error: "Creation failed" });
    }
  });

  // Parcelles
  app.get("/api/parcelles", async (req, res) => {
    try {
      const snap = await db.collection("parcelles").get();
      const parcelles = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      res.json(parcelles);
    } catch(e) {
      res.status(500).json({ error: "Failed to retrieve parcelles" });
    }
  });

  // Submissions (Validation branch/merge queue)
  app.get("/api/submissions", async (req, res) => {
    try {
      const snap = await db.collection("submissions").get();
      const subs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      res.json(subs);
    } catch(e) {
      res.status(500).json({ error: "Failed to retrieve submissions" });
    }
  });
  
  app.post("/api/submissions/action", async (req, res) => {
    const { submissionId, action, comment } = req.body;
    // action: 'validate', 'reject'
    try {
      await db.collection("submissions").doc(submissionId).update({
        status: action === 'validate' ? 'validated' : 'rejected',
        comment: comment || "",
        resolvedAt: new Date().toISOString()
      });
      // Further merge logic could go here
      res.json({ success: true });
    } catch(e) {
      res.status(500).json({ error: "Failed to process submission" });
    }
  });

  // Seeding endpoint to write sample data if db is empty
  app.post("/api/seed", async (req, res) => {
    try {
      const pRef = db.collection("producers").doc("P-8042");
      await pRef.set({
        fullName: "N'Guessan Yao",
        village: "Séguié",
        section: "Agboville",
        status: "active",
        phone: "+2250102030405",
        certifications: ["Rainforest Alliance"],
        createdAt: new Date().toISOString()
      });

      const parcRef = db.collection("parcelles").doc("P-8042-1");
      await parcRef.set({
        producerId: "P-8042",
        area: 2.4,
        culture: "Cacao",
        village: "Séguié",
        status: "validated",
        gpsCoordinates: [[5.928, -4.215], [5.929, -4.215], [5.929, -4.213], [5.928, -4.213]],
        createdAt: new Date().toISOString()
      });
      
      const subRef = db.collection("submissions").doc("sub-1");
      await subRef.set({
        producerId: "P-8042",
        producerName: "N'Guessan Yao",
        agentId: "agent-1",
        agent: "Koné Salif",
        type: "update",
        status: "staged",
        conflict: false,
        data: {
          fieldDiffs: [
            { field: "Téléphone", old: "Aucun", new: "+225 0505123456" }
          ]
        },
        createdAt: new Date().toISOString()
      });

      res.json({ success: true, message: "Database seeded successfully." });
    } catch(e) {
      res.status(500).json({ error: "Seed failed" });
    }
  });
  
  // -- Authentication endpoints (Mock)
  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "admin") {
      res.json({ token: "fake-jwt-token-123", user: { name: "Admin", role: "admin" } });
    } else {
      res.status(401).json({ error: "Identifiants invalides" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Provide SPA fallback
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
