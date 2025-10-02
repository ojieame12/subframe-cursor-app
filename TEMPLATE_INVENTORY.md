# Portfolio Template - Complete Dynamic Elements Inventory

## 🎯 Overview
This document maps every dynamic element in our portfolio template that needs AI-generated content.

---

## 📸 IMAGE INJECTION POINTS

### 1. Header Logo/Avatar
- **Location**: Header (line 503-506 App.tsx)
- **Current**: Static placeholder image
- **AI Input**: Profile photo variant (casual entrepreneur, 48x48px)
- **Path**: `https://res.cloudinary.com/subframe/image/upload/v1759069788/uploads/13740/pnlmshvthjedose3czuw.png`

### 2. Hero Background Image
- **Location**: Background section (line 718 App.tsx)
- **Current**: Static background image
- **AI Input**: Professional working variant (2400x720px)
- **Desktop**: `bg-[url('...sthrevquh56mih0uoryw.png')]`
- **Mobile**: `mobile:bg-[url('...q2iaz5jubrb1altwyvix.png')]`

### 3. Achievement Card Backgrounds
- **Locations**:
  - Dark feature card (line 876)
  - Heritage Foundation card (line 1020)
  - Galaxosmithkline card (line 1100)
- **AI Input**: Style-generated transparent backgrounds

### 4. Decorative Elements
- **Flower motif**: (line 678) - Style choice dependent
- **Skills background**: (line 1224) - Style choice dependent
- **Certifications woman**: `/professional-woman-black.png`
- **Contact pattern**: Background SVG pattern

---

## 📝 TEXT CONTENT INJECTION POINTS

### 1. HEADER/NAVIGATION
- **Brand Name**: "Favour" (line 525, 117 Preloader)
- **Font Choice**: Blesson (randomized from: Blesson, Robertson, Masculin, Jaming)

### 2. HERO SECTION
- **Full Name**: `${firstName} ${lastName}` (line 310)
- **Name Highlight**: "eze" in "Chiebueze" (lines 315-320)
- **Role**: "Chief Technology Officer" (line 628)
- **Years Experience**: "15 Years" (line 632)
- **Location**: "New York" (line 638)
- **Subtitle**: 144-char max professional tagline (line 646)

### 3. STORY SECTION
- **Section Title**: "MY STORY" (line 731)
- **Opening Question**: Italicized hook (line 749)
- **Paragraph 1**: Personal origin story (line 766)
- **Paragraph 2**: Current role with metrics (line 784)
- **Metrics**:
  - Team size (150+)
  - Transaction volume ($2B)
  - Cost reduction (95%)

### 4. ACHIEVEMENTS SECTION

#### Main Achievement Cards:
1. **Galaxosmithkline Card** (Black featured)
   - Metric: "$21M"
   - Label: "Communication strategy"
   - Description: "Impact Reports to International Development Organizations"

2. **MTN Card**
   - Metric: "100%"
   - Label: "Communication strategy"
   - Description: "Cohesive Crisis Management Communication..."

3. **Paystack Card**
   - Metric: "140+"
   - Label: "Internal Stakeholder Updates"

4. **Globacom Card**
   - Metric: "$5M+"
   - Label: "Change Management Communications"

5. **Heritage Foundation Card**
   - Metric: "$21M"
   - Label: "Communication strategy"
   - Description: Full width description

### 5. WORK EXPERIENCE TIMELINE
**Data Structure** (lines 365-459):
```javascript
{
  year: "2024",
  role: "Chief Technology Officer",
  company: "FINVERSE",
  description: "Leading digital transformation...",
  teamSize: 150,
  achievements: [
    "Scaled platform to handle $10B+",
    "Reduced infrastructure costs by 40%",
    "Launched AI-powered fraud detection"
  ]
}
```
- 8 positions total (2024-2011)

### 6. SKILLS SECTION
**Interactive Skills List** (lines 31-77):
1. Strategic Communications
2. Crisis Management
3. Media Relations
4. Digital Marketing
5. Public Speaking

Each with:
- Number (01-05)
- Skill name
- 2 detailed description paragraphs

### 7. TESTIMONIALS
**Structure** (TestimonialsHorizontal.tsx):
```javascript
{
  id: 1,
  quote: "Working with [Name] transformed...",
  author: "Sarah Chen",
  role: "CEO",
  company: "TechVentures Inc",
  image: "avatar.jpg"
}
```
- 6 testimonials minimum

### 8. EDUCATION SECTION
**Data Points**:
- Degree: "Master of Science, Finance"
- Institution: "Wharton School"
- Year: "2019"
- Description: 2-3 sentences
- Logo: Institution logo

### 9. CERTIFICATIONS SECTION
**Structure**:
```javascript
{
  title: "Executive Program",
  institution: "Stanford Business",
  year: "2019",
  description: "Advanced leadership...",
  logo: "logo.svg"
}
```
- 3-6 certifications

### 10. CONTACT SECTION
- Email: "contact@example.com"
- Location: "San Francisco, CA"
- Contact form fields

### 11. FOOTER
- About text (280 char max)
- Social links (LinkedIn, Twitter/X, GitHub, Email)
- Navigation columns

---

## 🎨 STYLE VARIABLES

### Colors (Accent Color Choice)
- **Primary**: `#FC3637` (red) - Customizable
- **Text colors**: Neutral scale
- **Dark mode**: Full support

### Fonts (Dynamic Loading)
- **Logo fonts**: Blesson, Robertson, Jaming, Masculin
- **Body fonts**: Geist, Inter
- **Quote font**: SpectralJF (italic)
- **Display fonts**: TT Gateral (various weights)

### Company Logos
- **Logo Carousel**: 15-20 company logos
- **Sources**:
  - Fetched from Clearbit/Brandfetch
  - Generated wordmarks as fallback
  - Theme-aware variants (dark/light)

---

## 🔄 DYNAMIC SECTIONS (Toggleable)

### Section Visibility Control
Each section can be individually toggled on/off via `SectionVisibility` configuration:

```typescript
sectionVisibility: {
  hero: boolean,           // Hero section with name, role, CTA
  logos: boolean,          // Company logo carousel
  story: boolean,          // Personal narrative section
  achievements: boolean,   // Achievement cards (2 instances)
  experience: boolean,     // Work timeline
  skills: boolean,         // Interactive skills list
  education: boolean,      // Education credentials
  certifications: boolean, // Professional certifications
  testimonials: boolean,   // Client testimonials carousel
  contact: boolean,        // Contact form/mailing list
}
```

### Special Toggle Rules:
1. **Education/Certifications Mode**:
   - `eduMode: "education"` - Shows only education
   - `eduMode: "certifications"` - Shows only certifications
   - `eduMode: "both"` - Shows both sections

2. **Contact Mode**:
   - `contactsMode: "contact_me"` - Shows contact form
   - `contactsMode: "mailing_list"` - Shows newsletter signup

3. **Testimonials**:
   - Controlled by both `sectionVisibility.testimonials` AND `preferences.showTestimonials`
   - Must have actual testimonial data to display

### Always Present (Cannot be hidden):
1. Header/Navigation - Essential for site navigation
2. Footer - Contains important links and info

---

## 📊 CONTENT CONTEXT SCHEMA

From `SiteContentContext.tsx`:
```typescript
interface SiteContent {
  intake: {
    firstName: string
    lastName: string
    email: string
    role: string
    location: string
    yearsExperience: number
  }
  hero: {
    fullName: string
    role: string
    subtitle: string
    location: string
    yearsExperience: number
  }
  story: {
    hook: string
    paragraphs: string[]
  }
  achievements: Achievement[]
  workExperience: WorkExperience[]
  skills: Skill[]
  testimonials: Testimonial[]
  education: Education[]
  certifications: Certification[]
  logos: CompanyLogo[]
  motifs: BackgroundMotif[]
  style: {
    accentColor: string
    fontChoice: string
    backgroundImages: string[]
  }
}
```

---

## 🚀 AI PIPELINE MAPPING

### LlamaParse (Resume) →
- Work Experience Timeline
- Skills extraction
- Education/Certifications
- Company names for logos
- Achievement metrics

### Claude Sonnet 4 (Story) →
- Story hook question
- Story paragraphs
- Achievement descriptions
- Skill descriptions

### Gemini 2.5 Flash (Images) →
- 4 profile variants
- Identity consistency

### GPT-4o (Style) →
- 5 transparent backgrounds
- Style-specific decorations

### Logo Pipeline →
- Fetch from Clearbit/Brandfetch
- Generate SVG wordmarks
- Create dark/light variants

---

## 📋 IMPLEMENTATION NOTES

1. **All text content** flows through `SiteContentContext`
2. **Images** stored in Cloudinary or Supabase Storage
3. **Fonts** dynamically loaded based on style choice
4. **Sections** conditionally rendered based on config
5. **Animations** preserved regardless of content
6. **Dark mode** automatically adapts all elements

---

## ✅ READY FOR WIRING
- Template structure: ✅ Complete
- Content injection points: ✅ Identified
- AI pipeline outputs: ✅ Mapped
- Dynamic sections: ✅ Toggleable
- Style system: ✅ Parameterized

Next step: Connect intake form → AI pipelines → populate SiteContent → render template