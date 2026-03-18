This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
pnpm/npm i
#or 
yarn add

npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Challenge

Setup, start the server, and the challenge instructions will be on the web page. 

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## My Implementation

## Overview

This project implements a production-ready contact form based on the given requirements, focusing on:

- User experience  
- Validation  
- Accessibility  
- Performance  
- Clean architecture  

---

## Features Implemented

### Contact Form (Modal-Based)
- Implemented inside a modal/dialog  
- Opens without navigating away from the page  
- Clean and seamless user experience  

### Form Validation
- Name (minimum 2 characters)  
- Email (valid format using regex)  
- Subject (minimum 5 characters)  
- Message (minimum 10 characters)  
- Errors clear dynamically as the user types  

### File Upload
- Supports multiple file attachments  
- Drag & drop functionality  
- Displays file names and sizes  
- Allows removing individual files  
- Validates total file size (max 25MB)  

### CAPTCHA Protection
- Dynamic math-based CAPTCHA  
- Prevents bot submissions  
- Real-time error clearing when corrected  

### API Simulation
- Simulated API call with 2-second delay  
- Loading state during submission  
- Displays success message after submission  

### Session Storage (Critical Requirement)
- Auto-saves form data while typing  
- Restores form after refresh or accidental close  
- Clears data after successful submission  
- Stores submitted results in session storage  

---

## Accessibility
- Proper labels for all inputs  
- Accessible form structure  
- Keyboard-friendly interactions  

---

## Responsive Design
- Fully responsive layout  
- Optimized for mobile and desktop  

---

## Key Decisions

### Modal vs Separate Page
- Implemented using a modal to match the requirement  
- Avoids unnecessary navigation  
- Provides a smoother user experience  

### State Management
- Used React hooks with TypeScript  
- Lazy initialization for session storage  
- Avoided unnecessary `useEffect` usage to prevent re-render issues  

---

## Project Structure

/app
page.tsx
/components
custom-form.tsx
/ui
dialog.tsx


---

## How to Test

1. Click **"Contact Us Form"**  
2. Fill out the form  
3. Refresh the page → data persists  
4. Upload multiple files (test 25MB limit)  
5. Try incorrect CAPTCHA  
6. Submit → success message appears  

---

## Submission Notes

- All requirements have been implemented  
- Focus on UX and accessibility  
- Clean, maintainable, and scalable code  
- Edge cases handled (validation, file limits, persistence)  

