# Claude Prompt Log — VibeCheck Project

---

## [1] Initial Project Setup & Planning

> Go through the whole project and all the files once and understand the project first
> what the project is about: I am building a web based extension where a notification pop up will happen. the application tries to predict the mood of the user based on different sources and combines it and then passes it through the LLM (I want to add a gemini api key and integrate it) and then the LLM gives a music recommendation by interpreting the mood and then give a music recommendation. I need to have a music api which is free and easy to integrate tell me the steps and I will get the api key and we will integrate it. tell me exact steps to get the api key. you pick the best option for me (I was thinking of sound cloud api). it should be easy and free and I want the whole flow to work end to end and that is my first priority
>
> Create a .env file for the api keys and fetch from there. you are a senior developer. think about the code end to end working but keep the code simple and not complicate it unnecessary. keep it easy and simple
>
> I want to go step by step as and go to the next step after the current step is completely working
>
> I have the api key for gemini LLM already I will paste it in the env file which you will create
>
> Added a screenshot of what I am seeing in the soundcloud api creating what do i need to enter for the website field?
>
> Also, Much of the code is already written so take care that you are not changing the already written code. I want you to create a new branch and write all the code there
>
> make sure everything is working without errors and the whole flow is integrated and working
>
> If you have questions take info from reference if unclear then ask me directly
>
> I dont want to make a complicated app but want to keep it simple but working
>
> Go step by step and lets make everything working locally first
> create a requirements.txt file i assume it should be required. go step by step after each step is running properly we will go to next step

---

## [2] API Key Pasted

> done pasted

*(Gemini API key added to `vibecheck/.env.local`)*

---

## [3] Hydration Error Report

> Got this error
> A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:
> - A server/client branch `if (typeof window !== 'undefined')`.
> - Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.
> ...
>
> what is this. the app still works, i dont know the issue

---

## [4] Additional Gemini API Info

> curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent" \
>   -H 'Content-Type: application/json' \
>   -H 'X-goog-api-key: ' \
>   -X POST \
>   -d '{ "contents": [{ "parts": [{ "text": "Explain how AI works in a few words" }] }] }'
>
> this is what i have created and added the api key to give you more information about connecting the LLM and models

---

## [5] Push to Collaborator Repo

> push the changes to the new branch and dont merge to main just push to a new branch in remote

---

## [6] Collaboration Question

> If I want to collaborate to the current project https://github.com/ananyashrimali03/MoodMusic_Notification-Popping-Recommendation
> can I just add my things here to a new branch I would want to do that

---

## [7] Push to Own Repo

> Okay scrpt that git plan
> Just simply push my changes here
> git remote add origin https://github.com/Ashay041/music-recommendation.git
> git branch -M main
> git push -u origin main

---

## [8] Prompt Log Request

> I want to create a prompt log file which just tells what all prompt I had entered to the claude
