const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
// In a real scenario, you'd use openai package here. We will simulate it realistically if no API key is set.
// const { OpenAI } = require('openai');
// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Uploads directory
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => cb(null, `${uuidv4()}-${file.originalname}`),
});
const upload = multer({ storage });

// In-memory data
const resumes = {};
const sites = {};

// --- NEW APIS FOR AI & ATS ---

// 1. AI Content Enhancer API
app.post('/api/ai/enhance', async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ success: false, message: 'Text is required.' });

  try {
    // REAL OPENAI INTEGRATION:
    // const completion = await openai.chat.completions.create({
    //   model: "gpt-4",
    //   messages: [{ role: "system", content: "Enhance this resume bullet point." }, { role: "user", content: text }],
    // });
    // const enhanced = completion.choices[0].message.content;

    // Simulated response for the project context
    const enhanced = text.split('\n').map(line => `✨ Optimized: Accomplished measurable results by improving "${line}"`).join('\n');
    setTimeout(() => res.json({ success: true, enhanced }), 1500);
  } catch (error) {
    res.status(500).json({ success: false, message: 'AI error' });
  }
});

// 2. AI Cover Letter Generator
app.post('/api/ai/cover-letter', async (req, res) => {
  const { jobTitle, companyName, skills } = req.body;
  if (!jobTitle || !companyName) return res.status(400).json({ success: false, message: 'Missing fields' });

  try {
    // Simulated AI writing
    const letter = `Dear Hiring Manager at ${companyName},\n\nI am writing to express my eager interest in the ${jobTitle} position. With my background and strong proficiency in ${skills || 'relevant technologies'}, I am well-prepared to contribute to your team immediately.\n\nIn my previous roles, I have consistently driven successful project outcomes and fostered collaborative environments. I am deeply impressed by ${companyName}'s innovation and want to bring my dedication to your mission.\n\nThank you for considering my application.\n\nSincerely,\n[Your Name]`;
    setTimeout(() => res.json({ success: true, letter }), 2000);
  } catch (error) {
    res.status(500).json({ success: false, message: 'AI error' });
  }
});

// 3. ATS Resume Checker API
app.post('/api/ai/ats-check', upload.single('resume'), async (req, res) => {
  const jobDescription = req.body.jobDescription || "";
  if (!req.file) return res.status(400).json({ success: false, message: 'No resume file uploaded.' });

  try {
    let resumeText = "";
    if (req.file.mimetype === 'application/pdf') {
      const dataBuffer = fs.readFileSync(req.file.path);
      const data = await pdfParse(dataBuffer);
      resumeText = data.text;
    } else {
      resumeText = "Simulated text for DOCX...";
    }

    // Typical ATS checking logic compares keywords. Here we simulate it.
    const jdWords = jobDescription.toLowerCase().split(/\s+/).filter(w => w.length > 4);
    let matchCount = 0;
    jdWords.forEach(word => {
      if (resumeText.toLowerCase().includes(word)) matchCount++;
    });

    // Randomize score a bit, capped at 98 for realism
    let baseScore = jdWords.length > 0 ? Math.min(Math.round((matchCount / jdWords.length) * 100) + 40, 98) : 85;
    
    setTimeout(() => {
      res.json({
        success: true,
        score: baseScore,
        details: {
          formattingValid: true,
          missingSkills: jdWords.length > 0 ? jdWords.slice(0, 2) : ['Leadership', 'Communication'],
          actionVerbs: 'Average'
        }
      });
    }, 2000);
  } catch (error) {
    res.status(500).json({ success: false, message: 'File processing error', error: error.message });
  }
});

// 4. Publish Personal Site API
app.post('/api/sites/publish', (req, res) => {
  const { customPath, theme, indexSearch } = req.body;
  if (!customPath) return res.status(400).json({ success: false, message: 'Path required' });

  sites[customPath] = { customPath, theme, indexSearch, publishedAt: new Date() };
  setTimeout(() => res.json({ success: true, url: `https://resumeforge.com/${customPath}` }), 1000);
});

// --- RESUME CRUD ROUTES ---

app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'API running' }));

app.get('/api/resumes', (req, res) => {
    const list = Object.values(resumes).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ success: true, resumes: list });
});

app.post('/api/resume/create', (req, res) => {
  const id = uuidv4();
  resumes[id] = { id, createdAt: new Date().toISOString(), ...req.body };
  res.json({ success: true, resumeId: id, resume: resumes[id] });
});

app.get('/api/resume/:id', (req, res) => {
    const resume = resumes[req.params.id];
    if (!resume) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, resume });
});

app.put('/api/resume/:id', (req, res) => {
    const { id } = req.params;
    if (!resumes[id]) return res.status(404).json({ success: false, message: 'Not found' });
    resumes[id] = { ...resumes[id], ...req.body, updatedAt: new Date().toISOString() };
    res.json({ success: true, resume: resumes[id] });
});

app.delete('/api/resume/:id', (req, res) => {
    delete resumes[req.params.id];
    res.json({ success: true });
});

app.use('/uploads', express.static(uploadsDir));

app.listen(PORT, () => console.log(`\n🚀 Advanced API running at http://localhost:${PORT}\n`));
