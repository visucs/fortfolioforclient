# Update Social Media Links

Update the GitHub, LinkedIn, and X (Twitter) links throughout the portfolio to reflect the new user information.

## Changes Required

### 1. Contact.tsx (lines 9-14)

Update the `contacts` array:

- **GitHub**: Change `href: "#"` to `href: "https://github.com/visucs"` and update value display
- **LinkedIn**: Change `href: "#"` to `href: "https://www.linkedin.com/in/vishal-kumar-123b09276/"` and update value display  
- **Twitter/X**: Change `href: "#"` to `href: "https://x.com/visu9294"` and update value to `@visu9294`

### 2. Footer.tsx (lines 3-8)

Update the `socials` array with the same URLs:

- **GitHub**: `href: "https://github.com/visucs"`
- **LinkedIn**: `href: "https://www.linkedin.com/in/vishal-kumar-123b09276/"`
- **Twitter/X**: `href: "https://x.com/visu9294"`

## Technical Details

- Both files use Lucide React icons (Github, Linkedin, Twitter)
- URLs will open in new tabs (standard behavior for external links)
- No additional dependencies needed

&nbsp;

and aslo the contact page sending massege for my  email address setup this also 