<img width="1255" height="710" alt="Screenshot 2026-12-27 at 13 15 40" src="https://github.com/user-attachments/assets/ad6cfe6d-218c-42d4-963f-748ba20c8d10" />
<img width="766" height="604" alt="Screenshot 2026-12-27 at 13 15 29" src="https://github.com/user-attachments/assets/0c34bba4-8f8e-429c-8625-a5e294c667f7" />
# Doctors Nearby

A doctor appointment booking app: find a doctor, pick a day and a free time, and book it.

> Portfolio project. The doctors and times are sample data (no backend yet).

## What it does

- Search doctors by name or specialty, and filter with specialty chips
- See a doctor's next free time on each card
- Open a doctor to see free times by day, pick one and book it with your name
- See all your appointments on the "My appointments" page
- Separate pages with routes: `/`, `/doctors`, `/appointments`

## Built with

React, TypeScript, Vite, Tailwind CSS, React Router, lucide-react icons

## Run it locally

    git clone https://github.com/gdenisaaa/booking-app.git
    cd booking-app
    npm install
    npm run dev

Then open http://localhost:5173

## How it is built

All the data goes through one file, `api.ts`, which works like a data office: the
screens ask it for doctors, free times and bookings, and never touch the lists
directly. Right now it holds sample data, so when I add a backend, only that
file has to change. In `App.tsx` the app remembers only what the user did (the
search text, the chosen specialty, the chosen doctor and time). Everything else,
like the filtered doctors, the free times and the next free time on each card,
is calculated from that, so there is no second copy that can get out of sync.

## What I learned

- **State vs calculated.** I first thought the clicked doctor could be calculated.
  The test that helped me: if I can work it out from other things, I calculate
  it; if it comes from the user doing something, it is state.
- **TypeScript checks the shape, not the meaning.** It caught wrong types and a
  missing prop, but it did not catch a wrong `doctorId` in a slot or a typo in a
  date. Linking things by id needs care.
- **Check that data exists before using it.** `list[0]` can be `undefined`, and
  `find` can return nothing, so I guard these cases (`&&`, `?.`, `??`).
- **Small bugs that taught me things:** a selected doctor stayed marked after I
  changed the filter (hidden is not the same as unselected), a click handler
  was on the wrong element, and a booked time could stay picked on a day tab
  that was hidden.
- **Real tools aren't always smooth:** I spent time on a GitHub login problem that
  came from the repository not being created yet.
- I built this step by step: I wrote the rule in words first, then translated it
  into code.

## What is next

- A Node.js backend and a PostgreSQL database instead of the sample data in `api.ts`
- Prevent double booking in the database
