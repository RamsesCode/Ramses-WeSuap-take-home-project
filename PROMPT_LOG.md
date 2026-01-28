# PROMPT_LOG.md

---

## Entry 1

**Goal:**  
Create a feasible and testable React Native application using Expo, with an organized file structure and basic navigation.

**Prompt:**  
We are going to be creating a application. The application will be in react native and we must be able to test using expo. to begin fill in the necessary files we need to make this application be feasible and testable using expo, create organized folder such as our App.js file and create other files called Profile another called Skills, another page called Assets. also create a navbar component that will use the names of the previously created files to navigate to them. for instance if a user clicks on profile it should take them to profile, and so on and so on. create css files for each but keep them empty for now.

**Result:**  
A complete project skeleton was generated with all necessary components, navigation, and dependencies. The structure served as a strong starting point for the application.

**Edits/Verification:**  
The output was reviewed and confirmed to be usable as a starting foundation. Some Expo protections were disabled due to outdated library dependencies in order to run the application locally. Testing revealed limitations due to lack of an Android device, which influenced later design decisions.

---

## Entry 2

**Goal:**  
Pivot the project from React Native with Expo to a standard React JS application to allow browser-based testing.

**Prompt:**  
We are going to change approaches, by keeping it as a react js application for the time being in order test out application on the browser rather than on expo

**Result:**  
The application was successfully converted from an Expo-based React Native setup to a standard React JS application that runs in the web browser.

**Edits/Verification:**  
The new setup was tested in the browser and verified to function correctly. This approach was confirmed to be faster and more feasible for continued development.

---

## Entry 3

**Goal:**  
Improve application navigation by adding a Home page and simplifying the page structure.

**Prompt:**  
lets change something the navbar should have a Home page and this page will be the page that the user first sees when they open the web application. lets merger the profile page to absorb the components of skills and Assets

**Result:**  
The application now contains two main pages: Home and Profile. The Skills and Assets components were successfully merged into the Profile page, and Home was set as the default landing page.

**Edits/Verification:**  
Navigation was tested to ensure Home loads first and Profile correctly displays the merged content. The output was confirmed usable and development will continue from this structure. Future plans include adding two sub-pages to allow users to edit profile data.

---
## Entry 4

**Goal:**  
The goal is to give a better format for the profile page and so that users can edit the skills and assests at will.

**Prompt:**  
Lets focus on the profile page, the lements of Skills and Assets should be non floating boxes in this page and they should be aligned vertically. the words must be on the left side of the screen and on the right side aligned with each of its kind the words Add Skill + button should be placed there and the same for Add Assests +. when the user presses the button a prompt box should appear where they can add a skill and then once they write it out and click add skill button at the bottom of the pop up, the skill should be listed in their respective section.
**Result:**  
The results were good but we need to use some cache memory so that the skills and assets are able to remain there as i change between pages. At the moment they disappear if i switch scenes. 

**Edits/Verification:**  
We added some new style of style that we saw from https://www.sliderrevolution.com/resources/css-menu/ but we implemented on the right side. Just adding styling to help visualize what i want to do, but need to fix the fact that the buttons for some reason have disappeared. 

---

## Entry 5

**Goal:**  
Trying to find my elements for my nabvar for some reason they have disappeared but they are present in my code. 

**Prompt:**  
the buttons and the contents of this ul class no longer appear in my screen when i click to toggle the navabar: <ul class="menu__content"><li class="menu__item" style="--x: 30; --y: 23; --delay: 0.1;"><a class="menu__link" href="/">HOME</a></li><li class="menu__item" style="--x: 46; --y: 26; --delay: 0.2;"><a class="menu__link" href="/profile">PROFILE</a></li></ul>

**Result:**  
The results were not good i was able to narrow down the problem but it will need some adjusthing, it appears some elements are appearing in the Z-axis ahead of the nabvar components

**Edits/Verification:**  
Made the adjustments to the nabvar i was correct in assuming the z-axis was incorrect and the i also ensured that the colors will match of the navbar and the elements that pop up out of it.
---


## Entry 6

**Goal:**  
To create roulette system that will allow the user to move through different matches.

**Prompt:**  
lets focus on the home page which is the page that the user will see when they first come to the website. We will start by replacing the text of Welcome to Wesuap with "Welcome" and moving it to the top of the screen at the same level as the navbar below it the text see your matches should appear. and individual cards should show one card at the time in a roulette style and the user should also be able to have buttons in the card such as heart to like and save those matches and ignore button, a Send Offer button that when the user clicks on it, the button will change to "Offer Sent" and the button changes colors and is not allowed to click on it again. If the user decides to move on an arrow pointing to the right and to the left should be out side of the roulete so the user can navigate back and forthe between the matches. The next part is very important for demo purposes i need you to create 50 different cards the randomly appear in the home page for the roulette and that the user can skim through them, for each match card fill in a name of a cast member from the show Friends, the big bang theory, breaking bad, or marvel actors, but use the name from the show hey are in, the name section give the card a slot to fill in the image and add some skills below their name such as for example for rosee geller fill in skills palentologist, and so on. for assets perhaps fill in things they have worked in. and do the same with many more of the cards to fill with dummy data, as if they are potential partners in business for the user. 

**Result:**  
Its a usable starting point but i will have to go in and make some aesthetic changes that will allow the containers to move in transition better, at the moment they look very basic. 

**Edits/Verification:**  
i am working on making styling changes and i will add image address for some individuals so that the carousel looks nicer. I wll move some elements around to edit the overall look

---


## Entry 7

**Goal:**  
Tackling the profile page, change the look and how the functionality adapts to the rest of the app. 

**Prompt:**  
lets focus on the profile page i need the text that says Profile to move to the top of the screen, and for a form that is saved on the this page when the user fills it out, with their name email adress, and other things that may go in a the profile page, also i need to use web page memory when addint things to skills or assets and even the profile section so that when i switch between scenes i can return and still see that areas filled up.

**Result:**  
Created a basic form and was able to suscessfully add some cache memory usage so that data can be saved 

**Edits/Verification:**  
I will need to look in and edit some styling form the form and how things are listed. 

---
