import { Fragment, useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Code2, Smartphone, Layers3, Sparkles, MapPin, Globe, Bot, Network, Bug, Brain, FileText, Send, GraduationCap, Palette, Puzzle } from 'lucide-react'
import Sidebar from './components/Sidebar.jsx'
import Section from './components/Section.jsx'
import ProjectShowcase from './components/ProjectShowcase.jsx'
import Toolkit from './components/Toolkit.jsx'
import Interests from './components/Interests.jsx'
import TechStack from './components/TechStack.jsx'
import AboutMe from './components/AboutMe.jsx'
import Leadership from './components/Leadership.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import ContributionGraph from './components/ContributionGraph.jsx'
import ToonSky from './components/ToonSky.jsx'
import PortraitStage from './components/PortraitStage.jsx'
import { initSmoothScroll } from './lib/smoothScroll.js'
import { initInteractions } from './lib/interactions.js'
import { initEffects } from './lib/effects.js'
import Preloader from './components/Preloader.jsx'
import HeroField from './components/HeroField.jsx'
import SplitText, { ScrubText } from './components/SplitText.jsx'
import { siGithubpages, siWebrtc, siThreedotjs, siHtml5, siCss, siJavascript, siReact, siTypescript, siPhp, siLaravel, siMysql, siMongodb, siFlutter, siDart, siGit, siGithub, siPostman, siExpo, siPhpmyadmin, siVite, siFontawesome, siGoogle, siRender, siCloudflare, siApache, siPwa, siReactrouter, siNodedotjs, siExpress, siLivewire, siTailwindcss, siNginx, siPostgresql, siSupabase, siDocker, siChartdotjs, siBrevo, siAxios, siReactquery, siLeaflet, siCapacitor, siResend, siVitest, siTestinglibrary, siVercel, siOpenapiinitiative, siComposer, siAlpinedotjs, siGoogleanalytics } from 'simple-icons'

// Order on the page: the three live projects first, then the rest
const projects = [
  { platform: 'web', number: 4, accent: '#db2777', mock: 'shop', url: 'Crochet · Shop', live: 'https://jeny-crochet.onrender.com/home', demo: 'crochet', details: {
      overview: 'Jeny Crochet Co. is a live online shop for handmade crochet. Customers browse more than 240 pieces across 12 collections, save favourites, order with cash on delivery, and can request a custom piece in their own colours and size.',
      facts: [['Catalogue', '242+ pieces · 12 collections'], ['Payment', 'Cash on delivery'], ['Hosting', 'Render + Cloudflare']],
      features: [
        ['Shop the collection', 'Browse every piece by collection, search by name, and sort to find something quickly.'],
        ['Product pages', 'Each piece has photos, price, stock status and a description of how it is made and what it is made from.'],
        ['Cart and wishlist', 'Save favourites for later or add pieces to the cart and change quantities.'],
        ['Cash on delivery', 'Customers pay when the order arrives, and can follow the delivery step by step.'],
        ['Custom orders', 'A request form for one-of-a-kind pieces, with making time and reply time shown up front.'],
        ['Accounts', 'Sign up with email or continue with Google, with a forgot-password option.'],
        ['Reviews', 'Pieces show star ratings and customer reviews.'],
        ['Install as an app', 'The site can be added to a phone home screen and opened like an app.'],
      ],
      flow: ['Browse the collection', 'Open a piece', 'Add it to the cart', 'Check out with cash on delivery', 'Follow the delivery', 'Or request a custom piece'],
      stack: [
        ['Backend', [['Laravel', siLaravel], ['PHP', siPhp]]],
        ['Frontend', [['Tailwind CSS', siTailwindcss], ['Vite', siVite], ['Axios', siAxios], ['Font Awesome', siFontawesome], ['Lenis (smooth scrolling)']]],
        ['Sign-in', [['Google sign-in', siGoogle]]],
        ['App features', [['Installable web app (PWA)', siPwa]]],
        ['Hosting', [['Render', siRender], ['Apache', siApache], ['Cloudflare', siCloudflare]]],
      ],
    }, title: 'Crochet Shop System', category: 'E-commerce', symbol: '✳', description: 'An online shop where people can browse handmade crochet, place orders, and ask for custom pieces.', tags: ['E-commerce', 'Orders', 'Custom work'] },
  { platform: 'web', number: 8, accent: '#059669', mock: 'shop', url: 'SmartPOS · Shop', live: 'https://alingnena-minimart.vercel.app/shop/aling-nena-mini-mart', demo: 'pos', details: {
      overview: 'Unified SmartPOS is a multi-tenant point-of-sale system for Philippine businesses, shown here with the demo store Aling Nena Mini Mart. One Laravel API and one database serve the staff web app, the customer online shop and an Android app: staff run the till, stock and reports, while customers order online for pickup or delivery and pay in cash.',
      facts: [['Demo store', 'Aling Nena Mini Mart · 3 branches'], ['Catalogue', '200 products · 10 categories'], ['API', '87 documented endpoints'], ['Hosting', 'Vercel + Supabase']],
      features: [
        ['Online shop', 'Customers browse the catalogue, search, save favourites and fill a basket, then choose pickup at a branch or delivery, and pay in cash.'],
        ['Online orders for staff', 'New orders appear in the staff app to confirm and prepare; pickup is completed at the till.'],
        ['POS checkout', 'Shifts with opening float and Z reading, barcode or SKU search, senior citizen and PWD discounts, VAT, split payments, receipts, voids and refunds.'],
        ['Inventory', 'Stock per branch with a full history, adjustments, stock counts, transfers between branches and low-stock alerts.'],
        ['Purchasing', 'Suppliers, purchase orders and receiving, with protection against receiving more than was ordered.'],
        ['Reports and audit log', 'Daily and monthly sales, by branch, cashier and payment method, best sellers, profit, and an audit log.'],
        ['Staff and roles', 'Owner, manager, cashier, inventory and custom roles with branch-level access; staff sign in with a business code and username.'],
        ['Hiring', 'A public careers page, online applications and a full interview-to-onboarding pipeline.'],
      ],
      flow: ['Customer fills a basket online', 'Chooses pickup or delivery', 'Staff confirm and prepare the order', 'Cashier completes it at the POS', 'Stock and sales reports update'],
      stack: [
        ['Backend', [['Laravel 13', siLaravel], ['PHP 8.3', siPhp], ['Laravel Sanctum'], ['REST API (OpenAPI docs)', siOpenapiinitiative]]],
        ['Web app', [['React 19', siReact], ['TypeScript', siTypescript], ['React Router', siReactrouter], ['TanStack Query', siReactquery], ['Tailwind CSS 4', siTailwindcss], ['Vite', siVite], ['Leaflet maps', siLeaflet]]],
        ['Mobile app', [['Capacitor (Android app)', siCapacitor]]],
        ['Database & storage', [['PostgreSQL', siPostgresql], ['Supabase (database + file storage)', siSupabase], ['MySQL (development)', siMysql]]],
        ['Email', [['Resend', siResend], ['Brevo', siBrevo]]],
        ['Testing', [['PHPUnit'], ['Vitest', siVitest], ['Testing Library', siTestinglibrary], ['Playwright']]],
        ['Hosting', [['Vercel', siVercel], ['Docker', siDocker]]],
      ],
    }, title: 'Unified SmartPOS', category: 'Point of sale & online shop', symbol: 'POS', description: 'A point-of-sale system with an online shop. Staff run sales, stock and reports, and customers order online for pickup or delivery.', tags: ['Point of sale', 'Inventory', 'Online orders'] },
  { platform: 'web', number: 3, accent: '#16a34a', mock: 'booking', url: 'Mechanic · Book a service', live: 'https://dexter-auto.onrender.com/login', demo: 'mechanic', details: {
      overview: 'Dexter Auto Services is a live booking system for an auto repair shop. Customers sign in to book a service, follow their repair step by step, and see the price before any work begins.',
      facts: [['Shop hours', 'Mon–Sat · 8AM–6PM'], ['Sign-in', 'Email, Google, optional 2FA'], ['Database', 'PostgreSQL (Supabase)'], ['Hosting', 'Docker on Render']],
      features: [
        ['Online booking', 'Customers book a service online and pick their time.'],
        ['Live repair tracking', 'Customers can follow every step of their repair.'],
        ['Upfront prices', 'The price is shown before any work begins, so there are no bill surprises.'],
        ['Accounts', 'Create an account with name, email and password, or sign up with Google, and stay signed in.'],
        ['Two-step login', 'Customers can protect their account with a second sign-in step (2FA).'],
        ['Password reset', 'A reset link is emailed when a customer forgets their password.'],
        ['Call the shop', 'Customers who prefer to talk can call the shop straight from the sign-in page.'],
        ['Shop policies', 'Privacy, terms, cookie and refund policies are linked on every page.'],
      ],
      flow: ['Create an account or sign in', 'Book a service and pick a time', 'See the price before work begins', 'Follow the repair step by step'],
      stack: [
        ['Backend', [['Laravel 12', siLaravel], ['PHP 8.2', siPhp], ['Laravel Sanctum'], ['Laravel Breeze']]],
        ['Frontend', [['Livewire 3 + Volt', siLivewire], ['Tailwind CSS', siTailwindcss], ['Vite', siVite], ['Chart.js', siChartdotjs], ['Lenis (smooth scrolling)']]],
        ['Database', [['PostgreSQL', siPostgresql], ['Supabase', siSupabase]]],
        ['Sign-in & security', [['Google sign-in (Socialite)', siGoogle], ['Two-factor login (2FA)'], ['Roles & permissions (Spatie)']]],
        ['Email & notifications', [['Brevo email', siBrevo], ['Web push notifications']]],
        ['Extras', [['PDF generation (dompdf)'], ['QR codes'], ['Laravel Pulse monitoring']]],
        ['Hosting', [['Docker', siDocker], ['Render', siRender], ['nginx', siNginx], ['Cloudflare', siCloudflare]]],
      ],
    }, title: 'Mechanic Booking System', category: 'Booking platform', symbol: 'M—', description: 'Customers pick a repair and book a time, and the shop keeps its mechanics’ schedules organized.', tags: ['Booking', 'Scheduling', 'Services'] },
  { platform: 'web', number: 5, accent: '#dc2626', mock: 'scan', url: 'Gym · Check-in', live: 'https://ironclad-web.onrender.com/login', demo: 'gym', details: {
      overview: 'Ironclad is a live gym membership and attendance system. Members carry a digital pass with a QR code, staff scan it at the front desk to time them in and out, and the owner sees peak hours, revenue by plan and a full activity log.',
      facts: [['Users', 'Members · Staff · Owner'], ['Check-in', 'QR code or member ID'], ['Hosting', 'Render + Cloudflare']],
      features: [
        ['Digital member pass', 'Each member gets a pass with a QR code to show at the front desk, plus their membership status.'],
        ['QR check-in', 'Staff scan the member’s QR code, or type their ID, to time them in and out in seconds.'],
        ['Membership status', 'Members see how many days are left. Expired passes are asked to renew, and new ones wait for staff to activate them.'],
        ['Plans and schedules', 'The gym manages its membership plans and schedules in one place.'],
        ['Visit history', 'Every time-in and time-out is saved, with a day streak, and members can download theirs as a spreadsheet (CSV).'],
        ['Owner reports', 'Peak check-in hours, revenue by plan, and member lists to export.'],
        ['Activity log', 'An audit log keeps a history of actions taken in the system.'],
        ['Accounts', 'Sign up with email or Google, reset a forgotten password, and update email or password.'],
      ],
      flow: ['Member signs in', 'Shows their QR pass at the front desk', 'Staff scan it to time them in', 'Time out when leaving', 'Visit history and streak update', 'Owner checks peak hours and revenue'],
      stack: [
        ['Frontend', [['React', siReact], ['React Router', siReactrouter], ['Vite', siVite]]],
        ['Backend', [['Node.js', siNodedotjs], ['Express', siExpress]]],
        ['Sign-in', [['Google sign-in', siGoogle]]],
        ['Hosting', [['Render', siRender], ['Cloudflare', siCloudflare]]],
      ],
    }, title: 'Gym Time-In & Time-Out', category: 'Membership system', symbol: '05', description: 'Members check in and out with their own ID, and the gym keeps track of attendance and memberships.', tags: ['Attendance', 'Membership', 'Member ID'] },
  { platform: 'web', number: 1, accent: '#e11d74', live: 'https://itso.uic.edu.ph/', demo: 'itso', details: {
      overview: 'The UIC IP Management System is the university’s live platform for registering, monitoring and managing intellectual property, run by the Innovation and Technology Support Office (ITSO) together with the Research, Publication, and Innovation Center (RPIC). I worked on it as Quality Assurance in a seven-person student development team.',
      facts: [['My role', 'Quality Assurance'], ['Team', '7 student developers'], ['For', 'UIC · ITSO and RPIC'], ['Sign-in', 'Google']],
      features: [
        ['IP filing and tracking', 'Applications for patents, utility models, copyright, industrial designs and trademarks, followed from filing to approval.'],
        ['Real-time monitoring', 'Deadlines, statuses and filing checkpoints across the whole portfolio in one dashboard.'],
        ['Dashboards for every role', 'Separate views for RPIC, ITSO, faculty and students.'],
        ['Document management', 'Secure storage with version control for research papers and filing documents.'],
        ['Event scheduling', 'Seminars, research defenses and other academic events in one calendar.'],
        ['Notifications', 'Real-time alerts and updates for everyone involved in a filing.'],
        ['Analytics and reporting', 'Live insights on the IP portfolio, such as readiness across protection types.'],
        ['IP policy first', 'Users read and accept the university IP policy before signing in with Google.'],
      ],
      flow: ['Read and accept the IP policy', 'Sign in with Google', 'File an IP application with its documents', 'ITSO and RPIC review it', 'Track the status until approval'],
      stack: [
        ['Backend', [['Laravel 12', siLaravel], ['PHP 8.4', siPhp], ['Composer', siComposer]]],
        ['Frontend', [['Livewire 3', siLivewire], ['Alpine.js', siAlpinedotjs], ['Tailwind CSS', siTailwindcss], ['Vite', siVite], ['Chart.js', siChartdotjs], ['Font Awesome', siFontawesome]]],
        ['Database', [['MySQL', siMysql]]],
        ['Sign-in', [['Google sign-in', siGoogle]]],
        ['Hosting & analytics', [['Cloudflare', siCloudflare], ['Google Analytics', siGoogleanalytics]]],
      ],
    }, mock: 'tracker', url: 'ITSO · Applications', title: 'ITSO IP Management System', category: 'Office workflow', symbol: 'IP', description: 'Lets the university’s Innovation and Technology Support Office receive applications online and follow each one from submission to approval.', tags: ['Document tracking', 'Status monitoring', 'Workflows'] },
  { platform: 'web', number: 7, accent: '#0d9488', live: 'https://refluxcare-74st.onrender.com/', demo: 'reflux', details: {
      overview: 'RefluxCare is a private health workspace for people with acid reflux. Patients log their meals, symptoms, sleep and stress, and the app finds the patterns behind their flare-ups: likely triggers, an explainable risk score and personal recommendations. It runs on a Laravel REST API with a web portal, and admins manage users and food categories and review analytics.',
      facts: [['Users', 'Patients · Admins'], ['Tracks', 'Food · symptoms · sleep & stress'], ['Database', 'MySQL'], ['Hosting', 'Render']],
      features: [
        ['Quick daily logging', 'Patients log food, symptoms, and sleep and stress straight from their dashboard.'],
        ['Trigger detection', 'Shows which foods are usually followed by symptoms, so patients can see what sets them off.'],
        ['Explainable risk score', 'A daily reflux risk with the reasons behind it, not just a number.'],
        ['Recommendations', 'Personal steps built from what the patient has logged.'],
        ['Doctor-ready export', 'The full history can be downloaded as a CSV file to share with a doctor.'],
        ['Private by default', 'Logs are only visible to the patient, insights are worked out on the RefluxCare server, and data is never sold.'],
        ['Accounts', 'Register or sign in with email or Google, with a password-strength check and password reset by email.'],
        ['Admin tools', 'User management, analytics, activity logs and food-category management.'],
      ],
      flow: ['Sign up with Google or email', 'Log meals, symptoms and sleep', 'Review the timeline and history', 'See triggers and the risk score', 'Follow the recommendations'],
      stack: [
        ['Backend', [['Laravel 13', siLaravel], ['PHP 8.3', siPhp], ['Laravel Sanctum'], ['REST API']]],
        ['Frontend', [['Blade templates'], ['Tailwind CSS 4', siTailwindcss], ['Vite', siVite], ['Lenis (smooth scrolling)']]],
        ['Database', [['MySQL', siMysql]]],
        ['Sign-in', [['Google sign-in (Socialite)', siGoogle]]],
        ['Hosting', [['Render', siRender]]],
      ],
    }, mock: 'log', url: '', title: 'RefluxCare', category: 'Acid reflux tracker', symbol: '≈', description: 'A private health tracker for acid reflux. Patients log meals, symptoms and sleep, and it shows what might be causing their flare-ups.', tags: ['Health tracking', 'Trigger detection', 'Logging'] },
  { platform: 'mobile', number: 9, accent: '#f97316', live: 'https://matako.onrender.com/#download', demo: 'matako', details: {
      overview: 'MataKo is a free Android app that helps students and working professionals spot digital eye strain early. A short self-assessment gives a clear result with a care plan, and the app adds guided eye exercises, screen-break tracking and eye-friendly display modes, in English, Filipino and Cebuano. A Laravel API and a web admin console run everything behind it, so questions, tips and exercises can be changed without updating the app.',
      facts: [['Users', 'Students · Professionals · Admins'], ['Check-up', '16 questions'], ['Languages', 'English · Filipino · Cebuano'], ['Database', 'PostgreSQL (Neon)'], ['Hosting', 'Docker on Render'], ['Get it', 'Free APK for Android']],
      features: [
        ['Guided self-assessment', 'A 16-question check-up with a friendly character for each symptom, tailored to students or professionals.'],
        ['Clear results and care plans', 'Your strain level, a score breakdown and practical tips matched to it.'],
        ['Eye exercises', 'Five guided exercises, each with its own timer.'],
        ['Progress tracking', 'Screen breaks, time in the app, assessment history and milestones.'],
        ['Comfort display modes', 'Dark mode, high contrast, monochrome and a text-contrast slider for tired eyes.'],
        ['Three languages', 'The whole app works in English, Filipino and Cebuano.'],
        ['Web admin console', 'Admins edit questions, tips and exercises in one place and the changes reach the app right away, with suggested pictures and draft translations.'],
        ['Built to be safe', 'Two-factor sign-in for admins, account lockout after wrong passwords, a strict browser security policy and 98 automated tests.'],
      ],
      flow: ['Pick a language', 'Choose student or professional', 'Answer the 16-question check-up', 'See your result and care plan', 'Follow the tips and eye exercises'],
      stack: [
        ['Mobile app', [['React Native', siReact], ['Expo', siExpo], ['Google sign-in', siGoogle], ['Secure on-device storage']]],
        ['Backend & admin', [['Laravel 13', siLaravel], ['PHP 8.4', siPhp], ['Laravel Sanctum'], ['Blade templates'], ['Tailwind CSS 4', siTailwindcss], ['Vite', siVite]]],
        ['Database', [['PostgreSQL (Neon)', siPostgresql]]],
        ['Hosting', [['Docker', siDocker], ['Render', siRender], ['Apache', siApache]]],
        ['Security & testing', [['Two-factor sign-in (Google2FA)'], ['PHPUnit · 98 tests']]],
      ],
    }, mock: 'habit', url: '', title: 'MataKo', category: 'Eye strain check-up app', symbol: '◉', description: 'A free Android app that checks for digital eye strain in a few minutes, then gives a care plan, eye exercises and eye-friendly display modes.', tags: ['Android app', 'Eye health', 'Three languages'] },
  { platform: 'mobile', number: 10, accent: '#ca8a04', live: 'https://pocketplan-ibuc.onrender.com/', demo: 'pocket', details: {
      overview: 'PocketPlan is a free budgeting app for students. It divides what is left of an allowance by the days left, so you always know what you can safely spend today, and the amount updates every time you log something. There is no bank to connect and no password to remember: you sign in with a 6-digit code sent to your email and type in your own numbers.',
      facts: [['Users', 'Students · Admins'], ['Sign-in', '6-digit email code'], ['Database', 'MySQL (Aiven)'], ['Hosting', 'Docker on Render'], ['Get it', 'Free APK for Android']],
      features: [
        ['Daily safe-to-spend limit', 'Worked out from your budget, what you have spent and the days left, and updated as you log.'],
        ['Budgets per allowance', 'Each daily, weekly, monthly or yearly allowance gets its own budget, split into categories with a warning before one runs out.'],
        ['Repeating allowances', 'Enter it once and each new allowance is added for you, with a fresh budget.'],
        ['Income and expense tracking', 'Log money in and out by category, account (cash, bank or e-wallet), date and time.'],
        ['Savings goals', 'Set goals, add to them and see your progress. Unspent allowance moves to savings when a period ends.'],
        ['Activity history', 'Search, filters and day-by-day totals.'],
        ['Sign-in without a password', 'An email code signs you in, and a 4-digit PIN or fingerprint can lock the app.'],
        ['Your data stays yours', 'Export your transactions as a CSV file, or delete your account from settings.'],
      ],
      flow: ['Sign in with an email code', 'Enter your allowance', 'Set your budget categories', 'Log what you spend', 'Check what is safe to spend today'],
      stack: [
        ['Mobile app', [['React Native', siReact], ['Expo', siExpo], ['TypeScript', siTypescript], ['NativeWind', siTailwindcss], ['TanStack Query', siReactquery], ['Axios', siAxios], ['Zustand']]],
        ['Backend', [['Laravel 12', siLaravel], ['PHP 8.4', siPhp], ['Laravel Sanctum'], ['REST API']]],
        ['Database', [['MySQL (Aiven)', siMysql]]],
        ['Email', [['Brevo', siBrevo]]],
        ['Hosting', [['Docker', siDocker], ['Render', siRender]]],
      ],
    }, mock: 'habit', url: '', title: 'PocketPlan', category: 'Student budgeting app', symbol: '₱', description: 'A free budgeting app that turns a student allowance into a clear daily limit, so the money lasts until the next one.', tags: ['Android app', 'Budgeting', 'For students'] },
  { platform: 'web', number: 11, accent: '#65a30d', live: 'https://kertcainabajo.github.io/PickleBall-Game/', demo: 'pickle', details: {
      overview: 'Pickle Rally is a pickleball game that runs in the browser and follows the official USA Pickleball rules. You can play singles or doubles against computer players at three levels, practise with a ball machine, enter a tournament, learn the rules in short lessons, or play a friend on the same keyboard or online with a room code. It runs in 3D when the computer can handle it and switches to a lighter 2D view when it cannot.',
      facts: [['Modes', 'Match · Tournament · Practice · Online'], ['Players', 'Singles or doubles'], ['Rules', 'Official, side-out or rally scoring'], ['Graphics', '3D, with a 2D fallback'], ['Hosting', 'GitHub Pages'], ['Needs', 'Just a browser']],
      features: [
        ['Real rules', 'Two-bounce rule, kitchen faults, serve clock, side-out and rally scoring, and doubles server numbers, all called by the game.'],
        ['Computer players', 'Beginner, intermediate and advanced opponents and partners that use the same shots and controls as you.'],
        ['Practice drills', 'Serving, returns, dinking, volleys and court positioning against a ball machine, with your score and streak.'],
        ['Tournament', 'An 8-player bracket from quarterfinal to final, saved between visits.'],
        ['Lessons and quiz', 'Eight short lessons on the rules, each with a matching drill, plus a scoring quiz.'],
        ['Play with friends', 'Two players on one keyboard, or online with a 5-letter room code or link.'],
        ['Runs anywhere', 'Realistic 3D on a graphics card, an automatic switch to 2D on slower devices, and touch controls on phones.'],
        ['Tested rules engine', '30 automated tests check the scoring and the rules.'],
      ],
      flow: ['Pick a mode', 'Choose singles or doubles and the level', 'Serve and rally with the keyboard', 'The game calls faults and keeps score', 'Practise and learn between matches'],
      stack: [
        ['Game', [['JavaScript (no build step)', siJavascript], ['HTML', siHtml5], ['CSS', siCss]]],
        ['Graphics', [['Three.js (3D)', siThreedotjs], ['Canvas 2D fallback'], ['Web Audio sound effects']]],
        ['Online play', [['PeerJS', siWebrtc], ['WebRTC (browser to browser)', siWebrtc]]],
        ['Hosting', [['GitHub Pages', siGithubpages]]],
      ],
    }, mock: 'scan', url: '', title: 'Pickle Rally', category: 'Browser pickleball game', symbol: '●', description: 'A pickleball game for the browser, played to official rules, with computer players, practice drills, tournaments and online play.', tags: ['Browser game', '3D', 'Online play'] },
  { platform: 'web', number: 2, accent: '#6366f1', mock: 'calendar', url: 'RPIC · Defense schedule', title: 'RPIC Research Management System', category: 'Research management', symbol: 'R/', description: 'Keeps research papers, defense schedules, files, and publications in one place, so nothing gets lost along the way.', tags: ['Research', 'Scheduling', 'Data organization'] },
  { platform: 'mobile', number: 6, accent: '#10b981', mock: 'habit', url: '', details: { stack: [['Mobile app', [['Flutter', siFlutter], ['Dart', siDart]]]] }, title: 'TechSustain', category: 'Flutter app', symbol: '↗', description: 'A Flutter app that helps people build small eco-friendly habits, with simple tips and a personal tracker.', tags: ['Flutter', 'Sustainability', 'Habit tracking'] },

]

const skills = [
  { name: 'Building websites & web apps', icon: Globe, note: 'From the screens people click on to the data behind them.' },
  { name: 'Making mobile apps', icon: Smartphone, note: 'Apps for Android and iPhone, built with Flutter and Expo.' },
  { name: 'Working smarter with AI', icon: Bot, note: 'I use AI to get unstuck faster, and I still check every answer myself.' },
  { name: 'Planning how a system fits together', icon: Network, note: 'Deciding what each part does before writing the code.' },
  { name: 'Testing & fixing bugs', icon: Bug, note: 'Trying to break things on purpose, so users never have to.' },
  { name: 'Solving real problems', icon: Brain, note: 'Breaking a messy problem into small steps I can actually finish.' },
  { name: 'Writing clear guides & reports', icon: FileText, note: 'Plain write-ups that users, teammates, and teachers can follow.' },
]
const techs = [
  { name: 'HTML5', icon: siHtml5 }, { name: 'CSS3', icon: siCss }, { name: 'JavaScript', icon: siJavascript }, { name: 'React', icon: siReact },
  { name: 'TypeScript', icon: siTypescript }, { name: 'PHP', icon: siPhp }, { name: 'Laravel', icon: siLaravel }, { name: 'MySQL', icon: siMysql },
  { name: 'MongoDB', icon: siMongodb }, { name: 'Flutter', icon: siFlutter }, { name: 'Dart', icon: siDart }, { name: 'Git', icon: siGit },
  { name: 'GitHub', icon: siGithub }, { name: 'Postman', icon: siPostman }, { name: 'Expo Go', icon: siExpo }, { name: 'phpMyAdmin', icon: siPhpmyadmin },
]
// Each tool: [name, logo, what I use it for (plain words)]
const stack = [
  { name: 'Frontend', plain: 'What people see', icon: <Code2 size={20} />, items: [['HTML', siHtml5, 'Page structure'], ['CSS', siCss, 'Layout and style'], ['JavaScript', siJavascript, 'Makes pages interactive'], ['React', siReact, 'Reusable screen parts'], ['TypeScript', siTypescript, 'Catches mistakes early']] },
  { name: 'Backend & data', plain: 'What runs behind it', icon: <Layers3 size={20} />, items: [['PHP', siPhp, 'Server-side logic'], ['Laravel', siLaravel, 'Builds web apps faster'], ['MySQL', siMysql, 'Stores app data'], ['MongoDB', siMongodb, 'Flexible data storage']] },
  { name: 'Mobile & tools', plain: 'Phones and daily tools', icon: <Smartphone size={20} />, items: [['Flutter', siFlutter, 'Android and iPhone apps'], ['Dart', siDart, 'The language behind Flutter'], ['Expo Go', siExpo, 'Tries apps on a real phone'], ['Git', siGit, 'Tracks every change'], ['GitHub', siGithub, 'Shares and backs up code'], ['Postman', siPostman, 'Tests app connections'], ['phpMyAdmin', siPhpmyadmin, 'Manages the database']] },
]
const leadership = [
  { years: '2024 — 2025', role: 'Officer · Auditor', org: 'College of Computer Studies', mark: 'CCS' },
  { years: '2023 — 2024', role: 'Officer · Legislative', org: 'Society of Information Technology Education Students', mark: 'SITES' },
]
const heroTech = [['React', siReact], ['Laravel', siLaravel], ['TypeScript', siTypescript], ['Tailwind CSS', siTailwindcss], ['PHP', siPhp], ['MySQL', siMysql]]
const statement = [['Web development', Code2], ['Mobile apps', Smartphone], ['System design', Network], ['Clean design', Palette], ['Problem solving', Puzzle]]
// Tools that scroll the other way on the band crossing behind the word band
const bandTech = [['React', siReact], ['Laravel', siLaravel], ['Flutter', siFlutter], ['TypeScript', siTypescript], ['PHP', siPhp], ['MySQL', siMysql], ['Tailwind CSS', siTailwindcss], ['Node.js', siNodedotjs]]

// Types the name, holds it for 5s, erases it, then types it again.
// Kept in its own component so each keystroke re-renders only this span, not the whole page.
function TypedName({ text }) {
  const [typed, setTyped] = useState('')
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(text)
      return undefined
    }
    let index = 0
    let deleting = false
    let timer = 0
    const step = () => {
      index += deleting ? -1 : 1
      setTyped(text.slice(0, index))
      if (!deleting && index >= text.length) {
        deleting = true
        timer = window.setTimeout(step, 5000)
      } else if (deleting && index <= 0) {
        deleting = false
        timer = window.setTimeout(step, 450)
      } else {
        timer = window.setTimeout(step, deleting ? 26 : 48)
      }
    }
    timer = window.setTimeout(step, 48)
    return () => window.clearTimeout(timer)
  }, [text])
  return <span className="hero-name-typed" aria-hidden="true">{typed}<span className="typing-cursor" /></span>
}

function App() {
  const [ready, setReady] = useState(false)
  const title = 'Kert Cain Arvie P. Abajo'

  useEffect(() => initSmoothScroll(), [])
  useEffect(() => (ready ? initInteractions() : undefined), [ready])
  useEffect(() => (ready ? initEffects() : undefined), [ready])

  return (
    <div className="app-frame" id="top">
      <Preloader onReveal={() => setReady(true)} />
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-dot" aria-hidden="true" /><div className="cursor-ring" aria-hidden="true" />
      <div className="backdrop" aria-hidden="true">
        <span className="backdrop-grid" /><span className="backdrop-glow glow-a" /><span className="backdrop-glow glow-b" />
        {/* Beach panorama (day in light mode, moonlit night in dark mode) (sky with rays, clouds and gulls, islands and a sailboat on the horizon,
            a golden-hour sun setting on the horizon with its reflection on the water, rolling foam, wet sand,
            a swaying palm); switching themes sets the sun and raises the moon, or the reverse */}
        <span className="beach">
          <span className="beach-stars"><i /><i /></span><span className="beach-aurora" /><span className="beach-rays" /><span className="beach-cloud c1" /><span className="beach-cloud c2" /><span className="beach-cloud c3" />
          <span className="beach-gull g1"><i /></span><span className="beach-gull g2"><i /></span><span className="beach-gull g3"><i /></span>
          <span className="beach-haze" /><span className="beach-sun" /><span className="beach-moon" /><span className="beach-isles" /><span className="beach-boat" />
          <span className="beach-sea"><b className="beach-glint" /><i /><i /><i /></span><span className="beach-sand" />
          <span className="beach-palm-shadow" /><span className="beach-palm" />
        </span>
        <ToonSky />
      </div>
      <Sidebar />
      <main className="main-content">
        <div className="topbar hv-topbar">
          <a className="hv-logo" href="#top"><b>KCA</b><span>Portfolio<small>2026</small></span></a>
          <span className="status-pill"><span className="live-dot" /> Available for opportunities
            <svg className="hv-pulse" viewBox="0 0 40 16" aria-hidden="true"><path d="M1 8h9l3-6 4 12 4-9 3 3h15" /></svg></span>
        </div>

        <section id="about" className="hero-section hero-v3">
          <HeroField />
          <div className="hero-waves" aria-hidden="true"><i /><i /><i /></div>
          <span className="hero-sun" aria-hidden="true" />
          <div className="hero-copy hv-copy">
            <span className="hero-badge reveal" style={{ '--d': '150ms' }}><GraduationCap size={15} /> IT Graduate <i /> Web &amp; Mobile Developer</span>
            <span className="hv-hello reveal" style={{ '--d': '200ms' }}>Hi, I’m <i aria-hidden="true"><b /><b /><b /><b /></i></span>
            <h1 className="reveal" style={{ '--d': '250ms' }} aria-label={title}><span className="hero-name-ghost" aria-hidden="true">{title}</span><TypedName text={title} /></h1>
            <span className="hv-tagline reveal" style={{ '--d': '320ms' }}>Build <i /> Innovate <i /> Deliver</span>
            <p className="hero-description reveal" style={{ '--d': '380ms' }}>I build websites and mobile apps that make everyday tasks easier, like booking a service, tracking a request, or checking in at the gym.</p>
            <div className="hero-actions reveal" style={{ '--d': '480ms' }}>
              <a className="btn btn-primary" href="#projects" data-magnetic><ArrowRight size={16} /> Explore my work</a>
              <a className="btn btn-ghost" href="#contact" data-magnetic><Send size={15} /> Let’s connect</a>
            </div>
          </div>

          <div className="hero-visual hv-visual reveal" style={{ '--d': '300ms' }}>
            {/* A tilted ring circling the podium, with two points of light travelling round it */}
            <span className="hero-orbit" aria-hidden="true"><i /></span>
            {/* Cartoon podium the portrait stands on */}
            <span className="hv-podium" aria-hidden="true"><i /><i /><i /></span>
            {/* The portrait card leans back in 3D with two coloured plates stacked behind it; the whole stack tilts with the pointer */}
            <div className="pc-stack" data-tilt="7" data-tilt-x="2" data-tilt-y="-6">
            <span className="pc-plate pc-p2" aria-hidden="true" /><span className="pc-plate pc-p1" aria-hidden="true" />
            <div className="portrait-card">
              <div className="portrait-art" aria-label="Portrait of Kert Cain Arvie P. Abajo" role="img">
                <PortraitStage>
                  <div className="portrait-speedlines" />
                  <span className="pc-glare" aria-hidden="true" />
                  <img className="portrait-photo portrait-base" src="/assets/1p-cutout.webp" alt="Kert Cain Arvie P. Abajo" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                  <img className="portrait-photo portrait-base-head" src="/assets/1p-cutout.webp" alt="" aria-hidden="true" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                </PortraitStage>
              </div>
              <div className="visual-bottomline"><span>Information Technology</span><span><MapPin size={13} /> Davao City, PH</span></div>
            </div>
            </div>
            {/* Floating sticker cards around the portrait; they drift with the pointer (data-depth) */}
            <span className="hv-float hv-code" data-depth="22" aria-hidden="true"><span><b>&lt;/&gt;</b>Code today.<br />Build tomorrow.</span></span>
            <span className="hv-float hv-id" data-depth="-18" aria-hidden="true"><span><b>KCA</b><small>Developer</small><small>Problem solver</small><small>Builder</small></span></span>
            <a className="hv-float hv-tech" data-depth="-28" href="#technologies" aria-label="See all technologies">
              <span>{heroTech.map(([name, icon]) => <em key={name} style={{ '--brand': `#${icon.hex}` }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>{name}</em>)}<u>+ More</u></span>
            </a>
          </div>

          <div className="hv-foot">
            <a className="scroll-cue" href="#education"><ArrowDown size={14} /><span>Scroll down</span></a>
            <span className="hv-motto"><Sparkles size={14} /> Dream <i /> Develop <i /> Deliver</span>
            <span className="hv-loc"><MapPin size={13} /> Davao City, PH</span>
          </div>
        </section>

        {/* Two crossed bands: the yellow word band in front, the blue tools band behind it running the other way */}
        <div className="band-x" aria-hidden="true">
          <div className="statement-back"><div className="sb-track">{[0, 1].map((copy) => bandTech.map(([name, icon]) => <span key={`${copy}-${name}`}><svg viewBox="0 0 24 24"><path d={icon.path} /></svg>{name}<i>/</i></span>))}</div></div>
          <div className="statement">
            <span className="st-shine" />
            <div className="statement-track">{[0, 1].map((copy) => statement.map(([word, Icon], i) => <span key={`${copy}-${i}`} className={i % 2 ? 'outline' : ''} style={{ '--n': i }}><b><em>{String(i + 1).padStart(2, '0')}</em><Icon className="st-ico" strokeWidth={2.4} />{word}</b><i>✦</i></span>))}</div>
          </div>
        </div>

        <Section id="education" number="01" title="A little about me" eyebrow="About">
          <AboutMe />
        </Section>

        <Section id="stack" number="02" title="Tech stack" eyebrow="Stack" description="The languages and tools I use most, grouped by what they’re for.">
          <TechStack groups={stack} />
        </Section>

        <Section id="skills" number="03" title="Things I do well" eyebrow="Skills" description="What I can bring to your team. Pick one to see a quick example.">
          <Skills skills={skills} />
        </Section>

        <Section id="leadership" number="04" title="Student leadership" eyebrow="Leadership" description="Two years as an officer in student organizations at the University of the Immaculate Conception.">
          <Leadership items={leadership} />
        </Section>

        <Section id="projects" number="05" title="Selected projects" eyebrow="Work" description="Eight web apps and three mobile apps I built from 2023 to 2026, each one for a real need." className="projects-section">
          <ProjectShowcase projects={projects} />
        </Section>


        <Section id="interests" number="06" title="Always curious about" eyebrow="Interests" description="Things I’m learning more about. Pick one to see it up close.">
          <Interests />
        </Section>

        <Section id="technologies" number="07" title="In my toolkit" eyebrow="Technologies" description="Everything I’ve worked with so far. Hover a ring to see that group.">
          <Toolkit techs={techs} />
        </Section>

        <Section id="contributions" number="08" title="My GitHub activity" eyebrow="Activity">
          <ContributionGraph />
        </Section>

        <section className="quote-section reveal">
          <span className="quote-mark" aria-hidden="true">“</span>
          <ScrubText as="blockquote" text="Great things are done by a series of small things brought together." />
          <cite>— Vincent van Gogh</cite>
        </section>

        <Contact />
        <div className="footer-mark reveal" aria-hidden="true"><SplitText text="Kert Cain Abajo" /></div>
        <footer className="site-footer">
          <a className="footer-brand" href="#top"><span className="brand-mark">KA</span> Kert Cain Abajo</a>
          <a href="#top">Back to top ↑</a>
        </footer>
      </main>
    </div>
  )
}

export default App
