# Vykup Paiv — Land Purchase and Rental Website

A responsive informational website developed for a business specializing in the purchase and rental of agricultural land shares in Ukraine.

**Live Website:** [https://vykup-paiv.vercel.app/](https://vykup-paiv.vercel.app/)

## About the Project

The website provides information about land purchase and rental services, explains the cooperation process, and allows landowners to submit requests for further consultation.

The project was developed to give the business a convenient online presence and make it easier for potential clients to contact the owner.

## Features

- Informational sections describing the company's services.
- Explanation of the land purchase and rental process.
- Application form for potential clients.
- Client-side and server-side form validation.
- Telegram Bot API integration for delivering applications directly to the business owner.
- Responsive design for desktop and mobile devices.
- Mobile navigation and interactive interface elements.
- FAQ section with expandable answers.

## Technologies Used

- **TypeScript** — programming language with static typing.
- **Next.js** — React framework using the App Router.
- **React** — component-based user interface.
- **Tailwind CSS** — styling and responsive layout.
- **Telegram Bot API** — application delivery and notifications.
- **Git and GitHub** — source code management and version control.
- **Vercel** — website deployment and hosting.

## Application Form and Telegram Integration

The website includes a form where visitors can provide their land information and contact details.

When a form is submitted:

1. The entered information is validated.
2. The data is sent to a server-side API route.
3. The server processes the request and sends the application to the business owner's Telegram chat using the Telegram Bot API.
4. The website displays a success or error message.

Applications are delivered directly to Telegram and are not stored in a database.

Sensitive API credentials are managed through environment variables.

## My Role

**Role: Sole Developer**

I independently developed the website with the assistance of Claude Code as an AI development tool.

My work included:

- Understanding the client's requirements.
- Planning the website structure and functionality.
- Guiding the development process and reviewing generated code.
- Implementing and refining website features with AI assistance.
- Working on responsive design and mobile usability.
- Integrating the application form with Telegram.
- Testing functionality and identifying issues.
- Choosing a free hosting solution based on the client's needs.

## Deployment

The website is deployed on **Vercel using the Free plan**.

The hosting solution was selected after discussing the client's requirements. Since the business needed a website that could be shared through direct links and social media rather than a paid SEO and marketing solution, free hosting was sufficient.

## Development Approach

Claude Code was used as an AI-assisted development tool throughout the project. I defined requirements, made development decisions, reviewed results, tested functionality, and requested improvements when necessary.
