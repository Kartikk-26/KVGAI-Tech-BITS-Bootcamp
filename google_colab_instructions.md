# Google Colab Instructions — KVGAI x BITS Pilani Bootcamp

## Hands-On Notebook: MCP, A2A & A2UI Protocols

---

## Step 1: Get Your Free Groq API Key (2 minutes)

1. Open your browser and go to **[console.groq.com](https://console.groq.com)**
2. Click **Sign Up** — use your Google account (fastest)
3. After login, click **API Keys** on the left sidebar
4. Click **Create API Key**
5. Give it any name (e.g., `bootcamp`) and click **Submit**
6. You'll see a key starting with `gsk_...` — **copy it and save it in Notepad**

> No credit card needed. The free tier gives you 14,400 requests/day.

---

## Step 2: Open Google Colab (30 seconds)

1. Go to **[colab.research.google.com](https://colab.research.google.com)**
2. Sign in with your Google account if asked

---

## Step 3: Upload the Notebook (1 minute)

1. Click **File → Upload notebook** (or you'll see an "Open notebook" popup)
2. Click the **Upload** tab
3. Click **Browse**
4. Find and select the file: **`KVGAI_Bootcamp_HandsOn.ipynb`**
5. Wait for it to load — you'll see text and grey code cells

---

## Step 4: How to Run a Cell

This is the **only skill** you need for the entire bootcamp:

- Click on a grey code cell
- Press **Shift + Enter** on your keyboard
- Wait for the spinning circle to stop
- Move to the next cell and repeat

> **Always run cells from top to bottom. Don't skip any!**

---

## Step 5: Run the Notebook (Cell by Cell)

### Part 0 — Setup (3 cells)

| # | Cell | What to Do | Expected Output |
|---|------|-----------|-----------------|
| 1 | Install packages | Shift+Enter, wait 15 sec | `All packages installed!` |
| 2 | Read instructions | Nothing — just read how to paste your API key | — |
| 3 | API Key | Double-click the cell, replace `PASTE_YOUR_KEY_HERE` with your `gsk_...` key, then Shift+Enter | `Connected! Response: API key works.` |
| 4 | Read free tier table | Nothing — just read | — |
| 5 | Helper function | Shift+Enter | `Helper function ready!` |

**How to paste your API key in Cell 3:**

```python
# Change this:
GROQ_API_KEY = "PASTE_YOUR_KEY_HERE"

# To this (with YOUR key):
GROQ_API_KEY = "gsk_your_actual_key_here"
```

---

### Part 1 — MCP: Model Context Protocol (8 cells)

| # | Cell | What to Do | Wait | What You'll See |
|---|------|-----------|------|-----------------|
| 1 | Tool Registry | Shift+Enter | 1s | 4 MCP tools registered |
| 2 | Tool Functions | Shift+Enter | 1s | 7 algorithms in database |
| 3 | MCP Client | Shift+Enter | 1s | `MCP Client ready!` |
| 4 | Test: Quick Sort | Shift+Enter | 5s | AI picks `get_algorithm_info` tool → shows Quick Sort complexity |
| 5 | Test: List Algorithms | Shift+Enter | 5s | AI picks `list_algorithms` tool → shows all categories |
| 6 | Test: Bubble Sort | Shift+Enter | 5s | AI picks `visualize_sorting` → shows step-by-step array changes with swaps |
| 7 | Test: Complexity | Shift+Enter | 5s | AI picks `calculate_complexity` → compares O(n) vs O(n²) for 10,000 elements |
| 8 | Native Tool Calling | Shift+Enter | 8s | Groq API itself decides which function to call |

**What you're learning:** MCP = AI connects to external tools. The AI reads your question, picks the right tool, executes it, and formats the answer.

---

### Part 2 — A2A: Agent-to-Agent Protocol (8 cells)

| # | Cell | What to Do | Wait | What You'll See |
|---|------|-----------|------|-----------------|
| 1 | Agent Cards | Shift+Enter | 1s | 3 agents registered: Atlas, Nova, Sage |
| 2 | Agent Classes | Shift+Enter | 1s | `Multi-agent system ready!` |
| 3 | Orchestrator | Shift+Enter | 1s | `Orchestrator ready!` |
| 4 | Test: Code Question | Shift+Enter | 8s | Atlas routes to **Nova** → palindrome function with code |
| 5 | Test: Knowledge Question | Shift+Enter | 8s | Atlas routes to **Sage** → explains MCP vs A2A |
| 6 | Test: Greeting | Shift+Enter | 3s | **Atlas** handles it directly — no delegation |
| 7 | Test: Your Own Query | Shift+Enter | 8s | Change the text and see which agent handles it! |
| 8 | Agent Chain | Shift+Enter | 10s | Sage explains → Nova codes → Atlas combines. 3 agents collaborate! |

**What you're learning:** A2A = AI agents talk to each other. Atlas (router) decides who handles each question, and agents can build on each other's work.

---

### Part 3 — A2UI: Agent-to-UI Protocol (6 cells)

| # | Cell | What to Do | Wait | What You'll See |
|---|------|-----------|------|-----------------|
| 1 | A2UI Agent | Shift+Enter | 1s | `A2UI Agent ready!` |
| 2 | Form Renderer | Shift+Enter | 1s | `Form renderer ready!` |
| 3 | Test: Flight | Shift+Enter | 5s | JSON schema + **dark-themed flight booking form** with Delhi/Mumbai pre-filled |
| 4 | Test: Movie | Shift+Enter | 5s | JSON schema + **movie booking form** with Avengers pre-filled |
| 5 | Test: Doctor | Shift+Enter | 5s | JSON schema + **doctor form** with Dermatology and skin rash pre-filled |
| 6 | Test: Custom | Shift+Enter | 5s | JSON schema + **yoga retreat form** — change the text to try anything! |
| 7 | Full Pipeline | Shift+Enter | 8s | Complete 7-stage pipeline: request → schema → form → **green confirmation card** |

**What you're learning:** A2UI = AI generates forms dynamically. No hardcoded templates — the same system creates flight forms, movie forms, doctor forms, or anything else from plain English.

---

### Part 4 — All Three Protocols Combined (4 cells)

| # | Cell | What to Do | Wait | What You'll See |
|---|------|-----------|------|-----------------|
| 1 | Unified Setup | Shift+Enter | 1s | `Unified system ready!` |
| 2 | Test: All Three | Shift+Enter | 12s | A2A routes → MCP fetches merge sort data → A2UI generates workshop form |
| 3 | Test: MCP Only | Shift+Enter | 5s | Only MCP activates for Dijkstra's algorithm |
| 4 | Test: A2UI Only | Shift+Enter | 8s | Only A2UI activates — generates hotel booking form for Goa |

**What you're learning:** All three protocols work together in one system!

---

### Part 5 — Challenges (Try These!)

| Challenge | Difficulty | What to Do |
|-----------|-----------|-----------|
| Challenge 1: New MCP Tool | Medium | Fill in the `# TODO` to build a `search_web` tool |
| Challenge 2: New A2A Agent | Medium | Fill in the `# TODO` to build a "Pixel" design agent |
| Challenge 3: Creative Bookings | Easy | Just change the text and Shift+Enter — try "Book a space tourism flight to Mars"! |
| Challenge 4: Memory Agent | Easy | Just Shift+Enter — watch the AI remember a 4-turn conversation |

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| **Red error: AuthenticationError** | Your API key is wrong. Go back to [console.groq.com/keys](https://console.groq.com/keys), create a new key, paste it in Cell 3 |
| **Red error: RateLimitError** | You sent too many requests. Wait 60 seconds, then re-run the cell |
| **Red error: JSONDecodeError** | The AI gave a bad response. Just re-run the same cell (Shift+Enter again) |
| **Cell keeps spinning forever** | Click the **Stop button** (square icon) on the left of the cell, then re-run it |
| **No output appears** | The cell is still running — look for the spinning circle. Just wait. |
| **Forms don't look pretty** | Make sure you're in Google Colab (not a text editor). Forms render as HTML. |
| **"Module not found" error** | You skipped the first cell. Go back and run the `pip install` cell first. |
| **Everything broke** | Click **Runtime → Restart runtime** at the top menu, then re-run from Cell 1 |

---

## Quick Summary

```
Total cells to run:  ~35 code cells
Total time:          ~60-90 minutes
Skills needed:       Shift+Enter (that's it!)
API cost:            Free (zero cost)
```

### The 3 Protocols You'll Learn:

```
MCP  = How AI uses external tools     (like USB-C for AI)
A2A  = How AI agents talk to each other (like phone calls between agents)
A2UI = How AI generates UIs for humans  (like AI becoming a form designer)
```

---

**Built with ❤️ by KVGAI for BITS Pilani Tech Bits Bootcamp**
