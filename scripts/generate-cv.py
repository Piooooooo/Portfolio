"""
Builds Affif Chowdhury's CV as a one-page, ATS-friendly PDF.

Content is taken ONLY from src/data/portfolio.ts (profile, about, education,
skillGroups, projects, experiences). No phone number. None of the sample
research/activity/blog content is included.

Regenerate with:  python3 scripts/generate-cv.py
"""

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_JUSTIFY
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    HRFlowable,
    ListFlowable,
    ListItem,
    PageTemplate,
    Paragraph,
    Spacer,
)

INK = HexColor("#12141A")
MUTED = HexColor("#4A5260")
ACCENT = HexColor("#0D7F76")
LINE = HexColor("#D9D5CE")

OUT = "/mnt/user-data/outputs/resume.pdf"

# ---------------------------------------------------------------- data
NAME = "Affif Chowdhury"
TITLE = "CSE Student & Full-Stack Developer"
EMAIL = "affifchowdhury96@gmail.com"
GITHUB = "github.com/Piooooooo"
LINKEDIN = "linkedin.com/in/affif-c-5453a9252"
LOCATION = "Bangladesh"

# Keep in step with `about` in src/data/portfolio.ts (lead + body joined).
ABOUT = (
    "Computer Science and Engineering undergraduate focused on software engineering, "
    "full-stack development and practical problem solving. I enjoy turning ideas into "
    "working products, collaborating in teams, and writing maintainable code that "
    "delivers clear user value."
)

EDUCATION = {
    "degree": "B.Sc. in Computer Science & Engineering",
    "institution": "United International University",
    "duration": "2022 - 2026",
    "details": (
        "Coursework across software engineering, algorithms, databases and modern web "
        "development, with active participation in project-based learning."
    ),
}

SKILLS = [
    ("Languages", "C, C++, Java, Python, JavaScript, TypeScript"),
    ("Frontend", "React, Next.js, Tailwind CSS, HTML, CSS"),
    ("Backend", "Node.js, Express.js, REST API design"),
    ("Databases", "MySQL, MongoDB, PostgreSQL"),
    ("Tools", "Git, GitHub, VS Code, Vercel, Linux"),
    (
        "CS Fundamentals",
        "Data Structures, Algorithms, OOP, DBMS, Operating Systems, Computer Networks",
    ),
]

PROJECTS = [
    (
        "Portfolio Website",
        "Solo Developer",
        "Next.js, TypeScript, Tailwind CSS, Framer Motion",
        "Personal portfolio with a light/dark theme system, static blog routes and "
        "generated SEO metadata, deployed on Vercel.",
    ),
    (
        "Student Management System",
        "Full-Stack Developer",
        "React, Node.js, Express, MongoDB",
        "Academic platform for managing student records, attendance and separate "
        "dashboards for students and faculty.",
    ),
    (
        "AI Study Assistant",
        "Solo Developer",
        "Next.js, OpenAI API, Tailwind CSS",
        "Study tool that summarises notes and generates quizzes to support adaptive "
        "learning workflows.",
    ),
    (
        "GitHub Activity Dashboard",
        "Frontend Developer",
        "React, GitHub API, Chart.js",
        "Dashboard visualising coding activity, repository insights and contribution "
        "trends across GitHub.",
    ),
]

EXPERIENCE = [
    (
        "Web Development Lead",
        "CSE Club",
        "2024 - Present",
        [
            "Mentored junior students on React fundamentals and collaborative Git "
            "workflows through hands-on sessions.",
            "Coordinated a student development team delivering event websites for "
            "university technical programmes.",
            "Introduced reusable UI patterns that improved consistency and reduced "
            "delivery time across projects.",
        ],
    ),
    (
        "Junior Project Contributor",
        "Hackathon Team",
        "2023 - 2024",
        [
            "Built full-stack prototypes in fast-paced hackathon environments under "
            "tight deadlines.",
            "Implemented authentication flows, API integrations and responsive UI "
            "modules.",
            "Presented technical demos and documented architecture decisions for team "
            "handover.",
        ],
    ),
]

# ---------------------------------------------------------------- styles
S = {
    "name": ParagraphStyle(
        "name", fontName="Helvetica-Bold", fontSize=23, leading=26,
        textColor=INK, spaceAfter=2,
    ),
    "title": ParagraphStyle(
        "title", fontName="Helvetica", fontSize=10.5, leading=13,
        textColor=ACCENT, spaceAfter=4,
    ),
    "contact": ParagraphStyle(
        "contact", fontName="Helvetica", fontSize=8.4, leading=11, textColor=MUTED,
    ),
    "section": ParagraphStyle(
        "section", fontName="Helvetica-Bold", fontSize=9, leading=11,
        textColor=ACCENT, spaceBefore=9, spaceAfter=3,
    ),
    "body": ParagraphStyle(
        "body", fontName="Helvetica", fontSize=8.9, leading=12.2,
        textColor=MUTED, alignment=TA_JUSTIFY,
    ),
    "role": ParagraphStyle(
        "role", fontName="Helvetica-Bold", fontSize=9.6, leading=12, textColor=INK,
    ),
    "meta": ParagraphStyle(
        "meta", fontName="Helvetica-Oblique", fontSize=8.3, leading=11, textColor=MUTED,
    ),
    "bullet": ParagraphStyle(
        "bullet", fontName="Helvetica", fontSize=8.7, leading=11.6, textColor=MUTED,
    ),
}


def rule():
    return HRFlowable(width="100%", thickness=0.6, color=LINE,
                      spaceBefore=2, spaceAfter=5)


def section(label):
    return [Paragraph(label.upper(), S["section"]), rule()]


story = []

# header
story.append(Paragraph(NAME, S["name"]))
story.append(Paragraph(TITLE, S["title"]))
story.append(
    Paragraph(
        f"{EMAIL} &nbsp;|&nbsp; {GITHUB} &nbsp;|&nbsp; {LINKEDIN} &nbsp;|&nbsp; {LOCATION}",
        S["contact"],
    )
)
story.append(Spacer(1, 7))
story.append(HRFlowable(width="100%", thickness=1.1, color=ACCENT, spaceAfter=3))

# summary
story += section("Summary")
story.append(Paragraph(ABOUT, S["body"]))

# education
story += section("Education")
story.append(
    Paragraph(
        f"{EDUCATION['degree']} &nbsp;<font color='#4A5260'>— {EDUCATION['institution']}</font>",
        S["role"],
    )
)
story.append(Paragraph(EDUCATION["duration"], S["meta"]))
story.append(Spacer(1, 2))
story.append(Paragraph(EDUCATION["details"], S["body"]))

# skills
story += section("Technical Skills")
for label, items in SKILLS:
    story.append(
        Paragraph(f"<b><font color='#12141A'>{label}:</font></b> {items}", S["body"])
    )
    story.append(Spacer(1, 1.5))

# projects
story += section("Projects")
for i, (title, role, stack, desc) in enumerate(PROJECTS):
    story.append(Paragraph(f"{title} &nbsp;<font color='#4A5260'>— {role}</font>", S["role"]))
    story.append(Paragraph(stack, S["meta"]))
    story.append(Spacer(1, 1.5))
    story.append(Paragraph(desc, S["body"]))
    if i < len(PROJECTS) - 1:
        story.append(Spacer(1, 5))

# experience
story += section("Experience & Leadership")
for i, (role, org, duration, points) in enumerate(EXPERIENCE):
    story.append(Paragraph(f"{role} &nbsp;<font color='#4A5260'>— {org}</font>", S["role"]))
    story.append(Paragraph(duration, S["meta"]))
    story.append(Spacer(1, 2))
    story.append(
        ListFlowable(
            [ListItem(Paragraph(p, S["bullet"]), leftIndent=10) for p in points],
            bulletType="bullet", bulletChar="\u2022", bulletFontSize=7,
            leftIndent=9, bulletOffsetY=-1.5,
        )
    )
    if i < len(EXPERIENCE) - 1:
        story.append(Spacer(1, 5))

doc = BaseDocTemplate(
    OUT, pagesize=A4,
    leftMargin=16 * mm, rightMargin=16 * mm,
    topMargin=13 * mm, bottomMargin=12 * mm,
    title=f"{NAME} - CV", author=NAME,
    subject="Curriculum Vitae", creator="generate-cv.py",
)
frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="main")
doc.addPageTemplates([PageTemplate(id="cv", frames=[frame])])
doc.build(story)

print("written:", OUT)
